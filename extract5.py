#!/usr/bin/env python3
"""
拆包脚本 v5 — 先跑通再优化。
策略：
  1. 用精确字节位置替换 3 个真正的 <script> 块
  2. 暂时保留所有内联 <style>（后续可再移到 style.css）
  3. 暂时保留所有 Base64（后续可再提取）
  4. 保证结果能被浏览器正确加载和渲染
"""

import os, re, base64, shutil

SRC = "/workspace/.uploads/84b6bc3c-be8d-40be-9c26-1b80eb75390a_圣诞平安夜-专属礼物（浏览器打开） (3).html"
OUT = "/workspace/christmas"

if os.path.exists(OUT):
    shutil.rmtree(OUT)
os.makedirs(f"{OUT}/src", exist_ok=True)
os.makedirs(f"{OUT}/assets", exist_ok=True)

content = open(SRC, "rb").read()
total = len(content)
print(f"输入文件: {total:,} bytes")

# ── KNOWN EXACT POSITIONS ───────────────────────────────────────────────
# 通过扫描确认这些是真正的 HTML script 标签，不是 JS 字符串字面量

THREE_OPEN, THREE_CLOSE = 226, 2710468
MAIN_OPEN, MAIN_CLOSE = 2728443, 6787336
PARLOUR_OPEN, PARLOUR_CLOSE = 6787346, 6981645

def extract_block(open_start, close_start):
    """Return (block_start, block_end, body_bytes) for a <script>...</script> block."""
    tag_end = content.index(b'>', open_start) + 1
    body = content[tag_end:close_start]
    close_end = close_start + 9  # </script> is 9 bytes
    return open_start, close_end, body

# ── Extract the 3 JS files ───────────────────────────────────────────────
print("\n=== 提取 JS 文件 ===")
three_s, three_e, three_body = extract_block(THREE_OPEN, THREE_CLOSE)
with open(f"{OUT}/src/three.js", "wb") as f:
    f.write(three_body)
print(f"  three.js:        {len(three_body):>10,} bytes")

main_s, main_e, main_body = extract_block(MAIN_OPEN, MAIN_CLOSE)
with open(f"{OUT}/src/main.js", "wb") as f:
    f.write(main_body)
print(f"  main.js:         {len(main_body):>10,} bytes")

parl_s, parl_e, parl_body = extract_block(PARLOUR_OPEN, PARLOUR_CLOSE)
with open(f"{OUT}/src/parlour_addons.js", "wb") as f:
    f.write(parl_body)
print(f"  parlour_addons.js: {len(parl_body):>8,} bytes")

# ── Extract ALL real <style> blocks ─────────────────────────────────────
print("\n=== 提取 CSS 文件 ===")

# Build set of forbidden ranges (inside scripts or JS strings)
script_ranges = [
    (three_s, three_e),
    (main_s, main_e),
    (parl_s, parl_e),
]

# Also the broken string-literal fake scripts that we verified at:
FAKE_SCRIPT_POSITIONS = [
    2664889,  # Three.js 内部字符串 '<script type="module" src="./src/main.js">'
    6962165,  # Parlour 内部字符串 '<script src="./parlour_addons.js">'
]

def is_forbidden(pos):
    for s, e in script_ranges:
        if s <= pos < e:
            return True
    for fp in FAKE_SCRIPT_POSITIONS:
        # These are inside script ranges already, but be safe
        pass
    return False

style_css_parts = []
style_replacements = []  # (start, end, b'')
pos = 0
style_idx = 0

while True:
    open_pos = content.find(b'<style', pos)
    if open_pos == -1:
        break
    if is_forbidden(open_pos):
        pos = open_pos + 1
        continue
    
    tag_end = content.index(b'>', open_pos) + 1
    close_pos = content.find(b'</style>', tag_end)
    if close_pos == -1 or is_forbidden(close_pos):
        pos = open_pos + 1
        continue
    
    close_end = close_pos + 8
    body = content[tag_end:close_pos]
    
    line = content[:open_pos].count(b'\n') + 1
    print(f"  style [{style_idx}] Line {line:4d}  +{len(body):,} bytes")
    
    style_css_parts.append(body)
    style_replacements.append((open_pos, close_end, b''))
    style_idx += 1
    pos = close_end

combined_css = b"\n".join(style_css_parts)
with open(f"{OUT}/src/style.css", "wb") as f:
    f.write(combined_css)
print(f"  合并 → src/style.css: {len(combined_css):,} bytes")

# ── Extract Base64 assets ───────────────────────────────────────────────
print("\n=== 提取资源文件 ===")
asset_seq = 0
pattern = re.compile(rb'(["\x27])(data:[a-zA-Z0-9/]+;base64,)([A-Za-z0-9+/=]+)(["\x27])')
base64_replacements = []

for m in pattern.finditer(content):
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
    
    new_bytes = open_q + f"./assets/{fname}".encode() + close_q
    base64_replacements.append((m.start(), m.end(), new_bytes))

print(f"  还原 {asset_seq} 个文件 → assets/")

# ── BUILD ALL REPLACEMENTS, sort descending ──────────────────────────────
all_replacements = [
    # Script replacements
    (parl_s, parl_e, b'<script src="./src/parlour_addons.js"></script>'),
    (main_s, main_e, b'<script src="./src/main.js"></script>'),
    (three_s, three_e, b'<script type="module" crossorigin src="./src/three.js"></script>'),
]
all_replacements.extend(style_replacements)
all_replacements.extend(base64_replacements)

all_replacements.sort(key=lambda x: x[0], reverse=True)
print(f"\n=== 应用 {len(all_replacements)} 个替换 ===")

# ── Apply all replacements ──────────────────────────────────────────────
result = content
for s, e, r in all_replacements:
    result = result[:s] + r + result[e:]

# ── Add CSS <link> ──────────────────────────────────────────────────────
link_tag = b'  <link rel="stylesheet" href="./src/style.css" />'
head_close = result.find(b'</head>')
if head_close >= 0:
    # Avoid duplicate if our style blocks removal already removed any existing link
    result = re.sub(rb'\s*<link\s+rel=["\x27]stylesheet["\x27][^>]*>', b'\n', result)
    result = result[:head_close] + b'\n' + link_tag + b'\n' + result[head_close:]

# ── Write final HTML ─────────────────────────────────────────────────────
out_html = f"{OUT}/index.html"
with open(out_html, "wb") as f:
    f.write(result)

print(f"\n{'='*60}")
print(f"  index.html: {len(result):,} bytes (原始 {total:,})")
print(f"{'='*60}")

# ── Directory listing ────────────────────────────────────────────────────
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
print(f"总计: {total_size:,} bytes ({total_size/1024/1024:.2f} MB)")

# ── Verify ───────────────────────────────────────────────────────────────
print(f"\n{'='*60}")
print(f"  完整性检查")
print(f"{'='*60}")
checks = [
    ("DOCTYPE", b'<!DOCTYPE html>'),
    ("HTML close", b'</html>'),
    ("BODY", b'<body'),
    ("canvas-wrap", b'canvas-wrap'),
    ("control-dock", b'control-dock'),
    ("CSS link", b'href="./src/style.css"'),
    ("Three.js ref", b'src="./src/three.js"'),
    ("main.js ref", b'src="./src/main.js"'),
    ("parlour ref", b'src="./src/parlour_addons.js"'),
    ("__GIFT_PRESET__", b'window.__GIFT_PRESET__'),
    ("__PARLOUR__", b'window.__PARLOUR__'),
    ("Three.js NOT inline", b'Copyright 2010-2024 Three.js'),
]
all_ok = True
for label, check in checks:
    if label == "Three.js NOT inline":
        found = not check in result
    else:
        found = check in result
    status = "✓" if found else "✗"
    if not found: all_ok = False
    print(f"  {status} {label}")

if all_ok:
    print("\n✅ 拆包成功！下一步：python3 -m http.server 8088")
else:
    print("\n⚠️ 部分检查未通过。")
    # Show beginning and end of HTML for debugging
    print("\n--- HTML HEAD ---")
    print(result[:500].decode('utf-8', errors='replace'))
    print("\n--- HTML TAIL ---")
    print(result[-500:].decode('utf-8', errors='replace'))
