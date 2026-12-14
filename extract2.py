#!/usr/bin/env python3
"""
拆包脚本 v2 — 用精确字节位置，避免内部字符串误匹配。

已通过扫描确认原始结构：
  [0] script type=module  @226    → @2710468   ← Three.js r172 + 主 bundle
  [1] script              @2728443 → @6787336   ← __GIFT_PRESET__ + 主业务代码
  [2] script              @6787346 → @6981645   ← Noel Parlour Plus V3

  style blocks (内部真正的, 不是字符串字面量):
    在 @2710468 和 @2728443 之间
    在 @6981645 之后还有额外 style

  Base64 assets: data:image/jpeg ×15, data:image/png ×1, data:audio/mpeg ×1
"""

import os, re, base64

SRC = "/workspace/.uploads/84b6bc3c-be8d-40be-9c26-1b80eb75390a_圣诞平安夜-专属礼物（浏览器打开） (3).html"
OUT = "/workspace/christmas"

# Clean output dir
import shutil
if os.path.exists(OUT):
    shutil.rmtree(OUT)
os.makedirs(f"{OUT}/src", exist_ok=True)
os.makedirs(f"{OUT}/assets", exist_ok=True)

content = open(SRC, "rb").read()
total = len(content)
print(f"输入文件: {total:,} bytes")

# ── Step 1: Extract the 3 real script blocks by byte position ───────────
# Precise boundaries from scanning:

# [0] Three.js + bundle
OPEN0 = 226    # <script type="module" crossorigin>
CLOSE0 = 2710468  # </script>
# tag ends at first '>' after OPEN0
open_tag_end0 = content.index(b'>', OPEN0) + 1
close_tag0 = content[CLOSE0:CLOSE0+9]  # b'</script>'
print(f"\n[0] Three.js script: body @{open_tag_end0} → @{CLOSE0}  len={CLOSE0-open_tag_end0:,}")

# [1] __GIFT_PRESET__ + main bundle  
# Need to find actual <script> and </script> between these
# From scan: <script>@2728443 and </script>@6787336
# But first, find <script> after CLOSE0
script1_open_start = content.index(b'<script>', CLOSE0)
script1_close_start = content.index(b'</script>', script1_open_start)
open_tag_end1 = script1_open_start + len(b'<script>')
print(f"[1] Main bundle script: body @{open_tag_end1} → @{script1_close_start}  len={script1_close_start-open_tag_end1:,}")

# [2] Parlour addons
script2_open_start = content.index(b'<script>', script1_close_start)
script2_close_start = content.index(b'</script>', script2_open_start)
open_tag_end2 = script2_open_start + len(b'<script>')
print(f"[2] Parlour addons script: body @{open_tag_end2} → @{script2_close_start}  len={script2_close_start-open_tag_end2:,}")

# Extract and write each body
three_js_body = content[open_tag_end0:CLOSE0]
with open(f"{OUT}/src/three.js", "wb") as f:
    f.write(three_js_body)

main_js_body = content[open_tag_end1:script1_close_start]
with open(f"{OUT}/src/main.js", "wb") as f:
    f.write(main_js_body)

parlour_body = content[open_tag_end2:script2_close_start]
with open(f"{OUT}/src/parlour_addons.js", "wb") as f:
    f.write(parlour_body)

# ── Step 2: Extract ALL style blocks (real ones, not in strings) ────────
# Strategy: find all <style...>...</style> using non-greedy matching
# But we know the first one is between CLOSE0 and script1_open_start
# Let's just find ALL actual ones

def find_all_style_blocks(content):
    """Find all real <style>...</style> blocks by checking actual HTML positions."""
    styles = []
    pos = 0
    while True:
        # Find next <style tag
        open_pos = content.find(b'<style', pos)
        if open_pos == -1:
            break
        # Skip if inside a script (rough heuristic: if open_pos is between any known script boundaries)
        # Get the tag end
        tag_end = content.index(b'>', open_pos) + 1
        # Find matching </style> — non-greedy stop at first one
        close_pos = content.find(b'</style>', tag_end)
        if close_pos == -1:
            break
        styles.append((open_pos, tag_end, close_pos, content[tag_end:close_pos]))
        pos = close_pos + 8  # skip </style>
    return styles

style_blocks = find_all_style_blocks(content)
print(f"\n找到 {len(style_blocks)} 个 <style> 块")

all_css = []
for i, (open_pos, tag_end, close_pos, body) in enumerate(style_blocks):
    line = content[:open_pos].count(b'\n') + 1
    print(f"  [{i}] Line {line:4d} @{open_pos:>10} → @{close_pos}  +{len(body):,} bytes")
    all_css.append(body)

combined_css = b"\n".join(all_css)
with open(f"{OUT}/src/style.css", "wb") as f:
    f.write(combined_css)
print(f"\n合并 → src/style.css  {len(combined_css):,} bytes")

# ── Step 3: Extract Base64 assets ───────────────────────────────────────
print("\n=== Base64 资源提取 ===")
asset_seq = 0
replacement_map = []

# Pattern: quoted string containing data:...;base64,...
# Need to match: "data:xxx;base64,AAAA..." or 'data:xxx;base64,AAAA...'
pattern = re.compile(rb'(["\x27])(data:[a-zA-Z0-9/]+;base64,)([A-Za-z0-9+/=]+)(["\x27])')

# Collect ALL matches with positions (to handle overlapping replacement correctly)
matches = [(m.start(), m.end(), m.group(1), m.group(2), m.group(3), m.group(4)) for m in pattern.finditer(content)]
print(f"  找到 {len(matches)} 个 Base64 data URI")

for idx, (m_start, m_end, open_q, mime_part, b64_data, close_q) in enumerate(matches):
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
    
    replacement = open_q + f"./assets/{fname}".encode() + close_q
    replacement_map.append((m_start, m_end, replacement))

# Now apply replacements from back to front (to preserve offsets)
replacement_map.sort(key=lambda x: x[0], reverse=True)
new_content = content
for start, end, replacement in replacement_map:
    new_content = new_content[:start] + replacement + new_content[end:]

asset_count = {}
for _, _, replacement in replacement_map:
    fname = replacement.decode().strip('"').strip("'").split('/')[-1]
    ext = fname.split('.')[-1]
    asset_count[ext] = asset_count.get(ext, 0) + 1
for ext, cnt in sorted(asset_count.items()):
    print(f"  .{ext}: {cnt}")

# ── Step 4: Rebuild HTML ─────────────────────────────────────────────────
# Now replace the script/style blocks with external references in new_content

print("\n=== 重建 HTML ===")

# We need to apply the same script/style replacements to new_content (which has base64 replaced)
# The positions should be the same since we're only replacing equal-length strings... wait, 
# base64 replacement changes content length! That's a problem.
# 
# Solution: redo all replacements on the ORIGINAL content, but handle base64 FIRST.
# Then script/style replacements use positions that need to be shifted.
#
# Better solution: apply all replacements by MATCHING (not positions), using the ORIGINAL content.

# Let me restart the rebuild from original content, applying all replacements together.
# But we need to handle base64 replacement first, then use new positions for scripts/styles.

# Actually, let's just rebuild from scratch:
# 1. Start with original content
# 2. Replace base64 data URIs (this shifts positions)
# 3. Replace the 3 script blocks using their known positions (shifted)
# 4. Replace all style blocks

# Since base64 strings vary in length, let's recompute positions after base64 replacement.
# Better: do all replacements via string MATCHING, not positions.

# Restart rebuild
original = content

# Step A: Apply base64 replacements first
final_content = original
for start, end, replacement in replacement_map:
    original_match = original[start:end]
    final_content = final_content.replace(original_match, replacement, 1)

# Step B: Now replace script blocks (match the EXACT content, not positions)
# We match the full <script...>body</script> pattern

# For script[0]: Three.js module (type="module" crossorigin)
script0_open_tag = original[OPEN0:open_tag_end0]  # <script type="module" crossorigin>
script0_close_tag = b'</script>'
script0_full = script0_open_tag + three_js_body + script0_close_tag
script0_new = b'<script type="module" crossorigin src="./src/three.js"></script>'
final_content = final_content.replace(script0_full, script0_new, 1)
print(f"  替换 Three.js script: {len(script0_full):,} → {len(script0_new):,} bytes")

# For script[1]: Main bundle
script1_open_tag = b'<script>'
script1_close_tag = b'</script>'
script1_full = script1_open_tag + main_js_body + script1_close_tag
script1_new = b'<script src="./src/main.js"></script>'
final_content = final_content.replace(script1_full, script1_new, 1)
print(f"  替换 Main bundle script: {len(script1_full):,} → {len(script1_new):,} bytes")

# For script[2]: Parlour addons  
script2_full = b'<script>' + parlour_body + b'</script>'
script2_new = b'<script src="./src/parlour_addons.js"></script>'
final_content = final_content.replace(script2_full, script2_new, 1)
print(f"  替换 Parlour addons script: {len(script2_full):,} → {len(script2_new):,} bytes")

# Step C: Replace all style blocks
for i, (open_pos, tag_end, close_pos, body) in enumerate(style_blocks):
    style_tag_open = content[open_pos:tag_end]  # <style...>
    style_tag_close = b'</style>'
    style_full = style_tag_open + body + style_tag_close
    # Remove inline style entirely (we have one merged file)
    final_content = final_content.replace(style_full, b'', 1)
    line = content[:open_pos].count(b'\n') + 1
    print(f"  移除 style block [{i}] Line {line}")

# Step D: Ensure we have <link href="./src/style.css"> in the HTML head
# Remove any existing broken link first
final_content = re.sub(rb'<link\s+rel=["\x27]stylesheet["\x27][^>]*>', b'', final_content)
# Insert fresh one right before <body> or after </head>
link_tag = b'<link rel="stylesheet" href="./src/style.css" />'

# Check if </head> exists
head_close_pos = final_content.find(b'</head>')
if head_close_pos >= 0:
    final_content = final_content[:head_close_pos] + link_tag + b'\n' + final_content[head_close_pos:]
else:
    # No </head>? Insert right after <title> or at start
    final_content = link_tag + b'\n' + final_content

# Write final HTML
out_html = f"{OUT}/index.html"
with open(out_html, "wb") as f:
    f.write(final_content)

print(f"\n最终 HTML → {out_html}  {len(final_content):,} bytes")
print(f"  (原始: {total:,}, 减少: {total-len(final_content):,} bytes 内联被抽出)")

# ── Step 5: Verify ──────────────────────────────────────────────────────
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

print(f"\n{'='*60}")
print(f"  总计: {total_size:,} bytes ({total_size/1024/1024:.2f} MB)")
print(f"{'='*60}")

# Verify HTML is valid by checking key markers
checks = [
    b'<!DOCTYPE html>',
    b'<html',
    b'</html>',
    b'<link rel="stylesheet" href="./src/style.css"',
    b'<script type="module" crossorigin src="./src/three.js"',
    b'<script src="./src/main.js"',
    b'<script src="./src/parlour_addons.js"',
    b'window.__GIFT_PRESET__',
    b'window.__PARLOUR__',
]
print("\n=== HTML 完整性检查 ===")
for check in checks:
    found = check in final_content
    status = "✓" if found else "✗"
    print(f"  {status} {check.decode('utf-8', errors='replace')[:50]}")

print("\n✅ 拆包完成！")
