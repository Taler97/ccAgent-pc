#!/usr/bin/env python3
"""
拆包脚本 v3 — 收集所有替换区间后，从后往前一次性替换，避免位置偏移。
"""

import os, re, base64, shutil

SRC = "/workspace/.uploads/84b6bc3c-be8d-40be-9c26-1b80eb75390a_圣诞平安夜-专属礼物（浏览器打开） (3).html"
OUT = "/workspace/christmas"

if os.path.exists(OUT):
    shutil.rmtree(OUT)
os.makedirs(f"{OUT}/src", exist_ok=True)
os.makedirs(f"{OUT}/assets", exist_ok=True)

original = open(SRC, "rb").read()
total = len(original)
print(f"输入文件: {total:,} bytes")

# ─── COLLECT ALL REPLACEMENTS (position-based, no string matching) ─────
# Each replacement is (start, end, new_bytes) where [start, end) is replaced

replacements = []  # sorted by start, descending at the end

# ── 1. Three.js script block ────────────────────────────────────────────
# From scanning: <script type="module" crossorigin> starts at @226
# The tag ends at first '>' after 226
open_tag_start = 226
open_tag_end = original.index(b'>', open_tag_start) + 1
# Close tag: we know from scanning it's at @2710468
close_tag_start = 2710468
close_tag_end = close_tag_start + 9  # len('</script>')

three_body = original[open_tag_end:close_tag_start]
with open(f"{OUT}/src/three.js", "wb") as f:
    f.write(three_body)
print(f"\n[0] Three.js script: body {len(three_body):,} bytes → src/three.js")

new_script0 = b'<script type="module" crossorigin src="./src/three.js"></script>'
replacements.append((open_tag_start, close_tag_end, new_script0))

# ── 2. Main bundle script ───────────────────────────────────────────────
# First <script> after close_tag_end (2710468+9 = 2710477)
script1_open = original.index(b'<script>', close_tag_end)
script1_open_end = script1_open + len(b'<script>')
script1_close = original.index(b'</script>', script1_open_end)
script1_close_end = script1_close + 9

main_body = original[script1_open_end:script1_close]
with open(f"{OUT}/src/main.js", "wb") as f:
    f.write(main_body)
print(f"[1] Main bundle script: body {len(main_body):,} bytes → src/main.js")

new_script1 = b'<script src="./src/main.js"></script>'
replacements.append((script1_open, script1_close_end, new_script1))

# ── 3. Parlour addons script ────────────────────────────────────────────
script2_open = original.index(b'<script>', script1_close_end)
script2_open_end = script2_open + len(b'<script>')
script2_close = original.index(b'</script>', script2_open_end)
script2_close_end = script2_close + 9

parlour_body = original[script2_open_end:script2_close]
with open(f"{OUT}/src/parlour_addons.js", "wb") as f:
    f.write(parlour_body)
print(f"[2] Parlour addons script: body {len(parlour_body):,} bytes → src/parlour_addons.js")

new_script2 = b'<script src="./src/parlour_addons.js"></script>'
replacements.append((script2_open, script2_close_end, new_script2))

# ── 4. ALL <style> blocks ───────────────────────────────────────────────
pos = 0
style_count = 0
css_parts = []
while True:
    open_pos = original.find(b'<style', pos)
    if open_pos == -1:
        break
    tag_end = original.index(b'>', open_pos) + 1
    close_pos = original.find(b'</style>', tag_end)
    if close_pos == -1:
        break
    
    body = original[tag_end:close_pos]
    css_parts.append(body)
    
    line = original[:open_pos].count(b'\n') + 1
    print(f"  style [{style_count}] Line {line:4d}: +{len(body):,} bytes")
    
    # Replace entire style block with empty
    replacements.append((open_pos, close_pos + 8, b''))
    style_count += 1
    pos = close_pos + 8

combined_css = b"\n".join(css_parts)
with open(f"{OUT}/src/style.css", "wb") as f:
    f.write(combined_css)
print(f"\n合并 {style_count} 个 style → src/style.css  ({len(combined_css):,} bytes)")

# ── 5. Base64 assets ────────────────────────────────────────────────────
print("\n=== Base64 资源 ===")
asset_seq = 0
pattern = re.compile(rb'(["\x27])(data:[a-zA-Z0-9/]+;base64,)([A-Za-z0-9+/=]+)(["\x27])')

for m in pattern.finditer(original):
    open_q, mime_part, b64_data, close_q = m.group(1), m.group(2), m.group(3), m.group(4)
    mime_type = mime_part.decode().split(';')[0].replace('data:', '')
    ext_map = {
        'image/jpeg': 'jpg', 'image/png': 'png', 'image/gif': 'gif',
        'image/webp': 'webp', 'image/svg+xml': 'svg',
        'audio/mpeg': 'mp3', 'audio/ogg': 'ogg', 'audio/wav': 'wav',
    }
    ext = ext_map.get(mime_type, mime_type.split('/')[-1])
    
    fname = f"asset_{asset_seq:02d}.{ext}"
    asset_seq += 1
    
    asset_bytes = base64.b64decode(b64_data)
    with open(f"{OUT}/assets/{fname}", "wb") as f:
        f.write(asset_bytes)
    
    # The replacement: just the quoted path
    new_bytes = open_q + f"./assets/{fname}".encode() + close_q
    replacements.append((m.start(), m.end(), new_bytes))

print(f"  还原 {asset_seq} 个文件 → assets/")

# ── 6. Sort ALL replacements by start position, DESCENDING ─────────────
replacements.sort(key=lambda x: x[0], reverse=True)
print(f"\n共 {len(replacements)} 个替换区间，从后往前应用...")

# ── 7. Apply all replacements ───────────────────────────────────────────
final = original
for start, end, new_bytes in replacements:
    final = final[:start] + new_bytes + final[end:]

# ── 8. Clean up broken script scraps from original HTML ─────────────────
# The original had leftover strings like '<script type="module" src="./src/main.js"><\/script>'
# These are ESCAPED strings inside other scripts. After extraction they remain as text.
# Let's find and remove these broken remnants.

# Pattern 1: <script ...><\/script>  (escaped closing tag, means it's not a real script)
# Pattern 2: standalone <script src="..."> tags followed by </script> that have NO body
# These should already be matched by our script replacements (script 1 and 2 used find()
# which found the real first ones). But there might be extras.

# Let's just scan for remaining non-functional script tags
remnants = re.findall(rb'<script[^>]*>.*?</script>', final, re.DOTALL)
if remnants:
    print(f"\n⚠️ 发现 {len(remnants)} 个可能的残留 <script> 块:")
    for r in remnants:
        tag = r[:80].decode('utf-8', errors='replace')
        has_slash = b'<\\/' in r
        print(f"  {tag[:80]}...  escaped={has_slash}")
        
        # If it's an escaped remnant, remove it
        if has_slash or len(r) < 200:
            # Replace carefully
            final = final.replace(r, b'')
            print(f"    → 已移除")

# ── 9. Ensure proper <link> tag in <head> ────────────────────────────────
# Remove any broken existing link tag
final = re.sub(rb'<link\s+rel=["\x27]stylesheet["\x27][^>]*>', b'', final)

# Insert fresh one before </head>
link_tag = b'<link rel="stylesheet" href="./src/style.css" />'
head_close = final.find(b'</head>')
if head_close >= 0:
    final = final[:head_close] + b'\n  ' + link_tag + b'\n' + final[head_close:]
else:
    final = link_tag + b'\n' + final

# ── 10. Write final index.html ───────────────────────────────────────────
out_html = f"{OUT}/index.html"
with open(out_html, "wb") as f:
    f.write(final)

print(f"\n{'='*60}")
print(f"  最终 HTML → {out_html}")
print(f"  大小: {len(final):,} bytes (原始 {total:,})")
print(f"  内联抽出: {total - len(final):,} bytes")
print(f"{'='*60}")

# ── 11. Directory listing ────────────────────────────────────────────────
print(f"\n{'='*60}")
print(f"  最终目录结构")
print(f"{'='*60}")
total_size = 0
for root, dirs, files in os.walk(OUT):
    level = root.replace(OUT, '').count(os.sep)
    indent = ' ' * 2 * level
    print(f"{indent}{os.path.basename(root)}/")
    subindent = ' ' * 2 * (level + 1)
    for file in sorted(files):
        fpath = os.path.join(root, file)
        size = os.path.getsize(fpath)
        total_size += size
        print(f"{subindent}{file:40s}  {size:>10,} bytes")

print(f"\n总计: {total_size:,} bytes ({total_size/1024/1024:.2f} MB)")

# ── 12. Verification ─────────────────────────────────────────────────────
print(f"\n{'='*60}")
print(f"  完整性检查")
print(f"{'='*60}")
checks = [
    ("DOCTYPE", b'<!DOCTYPE html>'),
    ("HTML open", b'<html'),
    ("HTML close", b'</html>'),
    ("CSS link", b'<link rel="stylesheet" href="./src/style.css"'),
    ("Three.js ref", b'src="./src/three.js"'),
    ("main.js ref", b'src="./src/main.js"'),
    ("parlour ref", b'src="./src/parlour_addons.js"'),
    ("__GIFT_PRESET__", b'window.__GIFT_PRESET__'),
    ("__PARLOUR__ bridge", b'window.__PARLOUR__'),
    ("Three.js NOT inline", b'Copyright 2010-2024 Three.js'),
    ("canvas-wrap div", b'canvas-wrap'),
]
all_ok = True
for label, check in checks:
    found = check in final
    # For "NOT inline" check, invert
    if label == "Three.js NOT inline":
        found = not check in final
    status = "✓" if found else "✗"
    if not found:
        all_ok = False
    print(f"  {status} {label}")

if all_ok:
    print("\n✅ 全部检查通过！拆包成功。")
else:
    print("\n⚠️ 有检查未通过，需要进一步修复。")
