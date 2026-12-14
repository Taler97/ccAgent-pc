#!/usr/bin/env python3
"""
拆包脚本 v6 — 正确的替换顺序。

核心思路：
  1. 先把 3 个 script body 提取出来
  2. 在每个 script body 内部做 base64 替换
  3. 把新的 script body 写入独立的 .js 文件
  4. 用精确的原始位置替换掉整段 <script>...</script>
  5. 替换 style blocks（在 script 替换之后，位置还没变）
  6. 替换 HTML body 里剩余的 base64（script 范围之外的）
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

# ── EXACT POSITIONS ────────────────────────────────────────────────────
THREE_OPEN, THREE_CLOSE = 226, 2710468
MAIN_OPEN, MAIN_CLOSE = 2728443, 6787336
PARLOUR_OPEN, PARLOUR_CLOSE = 6787346, 6981645

def extract_block(open_start, close_start):
    tag_end = original.index(b'>', open_start) + 1
    body = original[tag_end:close_start]
    close_end = close_start + 9
    return open_start, close_end, body

def replace_base64_in_bytes(data_bytes, asset_seq_start, asset_dir):
    """Replace all base64 data URIs in a byte string with file paths.
    Returns (new_bytes, asset_seq_end, extracted_files_list)."""
    pattern = re.compile(rb'(["\x27])(data:[a-zA-Z0-9/]+;base64,)([A-Za-z0-9+/=]+)(["\x27])')
    out_bytes = data_bytes
    matches = list(pattern.finditer(data_bytes))
    new_asset_seq = asset_seq_start
    files = []
    
    # Process from end to start so positions don't shift
    for m in reversed(matches):
        open_q, mime_part, b64_data, close_q = m.group(1), m.group(2), m.group(3), m.group(4)
        mime_type = mime_part.decode().split(';')[0].replace('data:', '')
        ext_map = {
            'image/jpeg': 'jpg', 'image/png': 'png', 'image/gif': 'gif',
            'image/webp': 'webp', 'image/svg+xml': 'svg',
            'audio/mpeg': 'mp3', 'audio/ogg': 'ogg', 'audio/wav': 'wav',
        }
        ext = ext_map.get(mime_type, mime_type.split('/')[-1])
        
        fname = f"asset_{new_asset_seq:02d}.{ext}"
        new_asset_seq += 1
        
        asset_bytes = base64.b64decode(b64_data)
        asset_path = os.path.join(asset_dir, fname)
        with open(asset_path, "wb") as f:
            f.write(asset_bytes)
        
        new_match = open_q + f"./assets/{fname}".encode() + close_q
        out_bytes = out_bytes[:m.start()] + new_match + out_bytes[m.end():]
    
    return out_bytes, new_asset_seq

# ── Step 1: Extract script bodies + do internal base64 replacement ──────
print("\n=== 提取 JS 文件 (含内部 base64 替换) ===")
asset_seq = 0

def process_script(open_pos, close_pos, filename, label):
    global asset_seq
    block_start, block_end, body = extract_block(open_pos, close_pos)
    
    # Do base64 replacement inside body
    new_body, asset_seq = replace_base64_in_bytes(body, asset_seq, f"{OUT}/assets")
    
    # Write to file
    filepath = f"{OUT}/src/{filename}"
    with open(filepath, "wb") as f:
        f.write(new_body)
    
    print(f"  {label:20s}: {len(body):>10,} → {len(new_body):>10,} bytes  → src/{filename}")
    return block_start, block_end

three_s, three_e = process_script(THREE_OPEN, THREE_CLOSE, "three.js", "three.js")
main_s, main_e = process_script(MAIN_OPEN, MAIN_CLOSE, "main.js", "main.js (bundle)")
parl_s, parl_e = process_script(PARLOUR_OPEN, PARLOUR_CLOSE, "parlour_addons.js", "parlour_addons.js")

# ── Step 2: Build script replacements (using ORIGINAL positions) ───────────
# These positions are still valid because we haven't modified the source content yet
script_replacements = [
    (parl_s, parl_e, b'<script src="./src/parlour_addons.js"></script>'),
    (main_s, main_e, b'<script src="./src/main.js"></script>'),
    (three_s, three_e, b'<script type="module" crossorigin src="./src/three.js"></script>'),
]

# ── Step 3: Find real <style> blocks ────────────────────────────────────
print("\n=== 提取 CSS 文件 ===")
script_ranges = [(three_s, three_e), (main_s, main_e), (parl_s, parl_e)]
def is_in_script(pos):
    for s, e in script_ranges:
        if s <= pos < e: return True
    return False

style_blocks = []  # (open_pos, close_end, body)
css_parts = []
pos = 0
while True:
    open_pos = original.find(b'<style', pos)
    if open_pos == -1: break
    if is_in_script(open_pos):
        pos = open_pos + 1; continue
    tag_end = original.index(b'>', open_pos) + 1
    close_pos = original.find(b'</style>', tag_end)
    if close_pos == -1 or is_in_script(close_pos):
        pos = open_pos + 1; continue
    close_end = close_pos + 8
    body = original[tag_end:close_pos]
    line = original[:open_pos].count(b'\n') + 1
    print(f"  style  Line {line:4d}  +{len(body):,} bytes")
    style_blocks.append((open_pos, close_end, body))
    css_parts.append(body)
    pos = close_end

combined_css = b"\n".join(css_parts)
with open(f"{OUT}/src/style.css", "wb") as f:
    f.write(combined_css)
print(f"  合并 {len(css_parts)} 个 style → src/style.css  ({len(combined_css):,} bytes)")

style_replacements = [(s, e, b'') for s, e, _ in style_blocks]

# ── Step 4: Replace remaining base64 OUTSIDE script ranges ──────────────
# These are base64 in HTML body (not inside <script> blocks)
print("\n=== 处理 HTML body 里的 base64 ===")
body_b64_replacements = []
pattern = re.compile(rb'(["\x27])(data:[a-zA-Z0-9/]+;base64,)([A-Za-z0-9+/=]+)(["\x27])')

for m in pattern.finditer(original):
    m_start = m.start()
    if is_in_script(m_start):
        # Already handled in script body processing
        continue
    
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
    body_b64_replacements.append((m.start(), m.end(), new_bytes))

print(f"  处理 {len(body_b64_replacements)} 个 HTML body 里的 base64")

# ── Step 5: Apply ALL replacements, descending by start position ────────
all_replacements = script_replacements + style_replacements + body_b64_replacements
all_replacements.sort(key=lambda x: x[0], reverse=True)

print(f"\n=== 应用 {len(all_replacements)} 个替换 (从后往前) ===")
result = original
for s, e, r in all_replacements:
    result = result[:s] + r + result[e:]

# ── Step 6: Add CSS link ───────────────────────────────────────────────
link_tag = b'  <link rel="stylesheet" href="./src/style.css" />'
head_close = result.find(b'</head>')
if head_close >= 0:
    result = re.sub(rb'\s*<link\s+rel=["\x27]stylesheet["\x27][^>]*>', b'\n', result)
    result = result[:head_close] + b'\n' + link_tag + b'\n' + result[head_close:]

# ── Step 7: Write index.html ───────────────────────────────────────────
out_html = f"{OUT}/index.html"
with open(out_html, "wb") as f:
    f.write(result)

# ── Report ─────────────────────────────────────────────────────────────
print(f"\n{'='*60}")
print(f"  index.html: {len(result):,} bytes (原始 {total:,}, 抽出 {total-len(result):,})")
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

# Asset summary
print(f"\nassets/ 共 {asset_seq} 个文件")
print(f"总计: {total_size:,} bytes ({total_size/1024/1024:.2f} MB)")

# ── Verify ──────────────────────────────────────────────────────────────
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
    ("NO base64 in HTML", b'data:'),
]
all_ok = True
for label, check in checks:
    if label == "Three.js NOT inline" or label == "NO base64 in HTML":
        found = not check in result
    else:
        found = check in result
    status = "✓" if found else "✗"
    if not found: all_ok = False
    print(f"  {status} {label}")

if all_ok:
    print("\n✅ 拆包成功！")
    print("\n下一步：")
    print("  cd /workspace/christmas && python3 -m http.server 8088")
else:
    print("\n⚠️ 部分检查未通过。")
    print("\n--- HTML HEAD ---")
    print(result[:800].decode('utf-8', errors='replace'))
    print("\n--- HTML TAIL ---")
    print(result[-800:].decode('utf-8', errors='replace'))
