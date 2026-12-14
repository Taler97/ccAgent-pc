#!/usr/bin/env python3
"""
拆包脚本 v4 — 用已知的精确字节位置，绝不猜测。

通过扫描原始 HTML，已知：
  Three.js     真正开: 226 真正关: 2710468 (不含 </script> 9 bytes)
  Main bundle  真正开: 2728443 真正关: 6787336
  Parlour      真正开: 6787346 真正关: 6981645

所有 style 块用 find() 找但验证不在 script 区间内。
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

# ── KNOWN EXACT POSITIONS (verified by scanning) ──────────────────────────
# These are the ACTUAL HTML tag boundaries, not string-literal fakes.

# Three.js <script type="module" crossorigin>...</script>
THREE_OPEN = 226
THREE_CLOSE = 2710468  # start of </script>

# Main bundle <script>...</script>
MAIN_OPEN = 2728443
MAIN_CLOSE = 6787336

# Parlour addons <script>...</script>
PARLOUR_OPEN = 6787346
PARLOUR_CLOSE = 6981645

# Helper to get full block (including open tag start to close tag end)
def block(open_start, close_start):
    """Return (start, end, body) for a script block."""
    # Find end of open tag (the '>' character)
    tag_end = content.index(b'>', open_start) + 1
    body_start = tag_end
    body_end = close_start  # right before </script>
    close_end = close_start + 9  # '</script>' is 9 bytes
    return open_start, close_end, content[body_start:body_end]

# ── Extract scripts ──────────────────────────────────────────────────────
three_start, three_end, three_body = block(THREE_OPEN, THREE_CLOSE)
print(f"\n[0] Three.js  body={len(three_body):,} bytes  → src/three.js")
with open(f"{OUT}/src/three.js", "wb") as f:
    f.write(three_body)

main_start, main_end, main_body = block(MAIN_OPEN, MAIN_CLOSE)
print(f"[1] Main bundle  body={len(main_body):,} bytes  → src/main.js")
with open(f"{OUT}/src/main.js", "wb") as f:
    f.write(main_body)

parlour_start, parlour_end, parlour_body = block(PARLOUR_OPEN, PARLOUR_CLOSE)
print(f"[2] Parlour addons  body={len(parlour_body):,} bytes  → src/parlour_addons.js")
with open(f"{OUT}/src/parlour_addons.js", "wb") as f:
    f.write(parlour_body)

# ── Find REAL style blocks (NOT inside script content) ───────────────────
# (three_start/end etc. are already set above in script extraction)

# First build a set of "forbidden" byte ranges that are inside scripts
script_ranges = [
    (three_start, three_end),
    (main_start, main_end),
    (parlour_start, parlour_end),
]

def in_any_script(pos):
    for s, e in script_ranges:
        if s <= pos < e:
            return True
    return False

# Find all <style...>...</style> blocks, verify they're NOT inside scripts
style_blocks = []  # (open_start, close_end, body)
pos = 0
while True:
    open_pos = content.find(b'<style', pos)
    if open_pos == -1:
        break
    tag_end = content.index(b'>', open_pos) + 1
    close_pos = content.find(b'</style>', tag_end)
    if close_pos == -1:
        break
    close_end = close_pos + 8  # '</style>' = 8 bytes
    
    # Verify NOT inside any script range
    if in_any_script(open_pos) or in_any_script(close_pos):
        pos = close_end
        continue
    
    body = content[tag_end:close_pos]
    line = content[:open_pos].count(b'\n') + 1
    print(f"  style  Line {line:4d}  +{len(body):,} bytes")
    style_blocks.append((open_pos, close_end, body))
    pos = close_end

print(f"\n提取 {len(style_blocks)} 个 style 块")

all_css = b"\n".join(body for _, _, body in style_blocks)
with open(f"{OUT}/src/style.css", "wb") as f:
    f.write(all_css)
print(f"合并 → src/style.css  ({len(all_css):,} bytes)")

# ── Find ALL Base64 data URIs (they're in JS strings, NOT in HTML attrs) ─
print("\n=== Base64 资源 ===")
asset_seq = 0
pattern = re.compile(rb'(["\x27])(data:[a-zA-Z0-9/]+;base64,)([A-Za-z0-9+/=]+)(["\x27])')

# These are inside JS, so they WILL be inside script ranges - that's fine
# because we're REPLACING them in the ORIGINAL content, not extracting.
base64_items = []  # (match_start, match_end, new_bytes)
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
    base64_items.append((m.start(), m.end(), new_bytes))

print(f"  还原 {asset_seq} 个文件 → assets/")

# ── BUILD ALL REPLACEMENTS (position-based, descending order) ─────────────
replacements = []

# Three.js: replace full block
replacements.append((three_start, three_end, 
    b'<script type="module" crossorigin src="./src/three.js"></script>'))

# Main bundle: replace full block
replacements.append((main_start, main_end,
    b'<script src="./src/main.js"></script>'))

# Parlour addons: replace full block
replacements.append((parlour_start, parlour_end,
    b'<script src="./src/parlour_addons.js"></script>'))

# All style blocks: replace with empty
for open_pos, close_end, _ in style_blocks:
    replacements.append((open_pos, close_end, b''))

# All base64 replacements
replacements.extend(base64_items)

# Sort DESCENDING by start position
replacements.sort(key=lambda x: x[0], reverse=True)
print(f"\n共 {len(replacements)} 个替换区间，从后往前应用...")

# ── Apply replacements ──────────────────────────────────────────────────
result = content
for start, end, new_bytes in replacements:
    result = result[:start] + new_bytes + result[end:]

# ── Clean up: remove any leftover REAL broken HTML tags ──────────────────
# There might be leftover external refs like '<script src="./src/main.js">' 
# from the original template — but they should have been inside script strings,
# so our range-based replacement shouldn't have touched them. Let's verify
# and remove any broken remnants that escaped.

# Find any standalone empty <script src="..."> followed by </script>
# (These are real HTML tags, left because they were near but not exactly our targets)
# But be careful NOT to remove our new script tags!
def is_our_new_script(tag_bytes):
    return b'src="./src/' in tag_bytes or b'crossorigin src="./src/three' in tag_bytes

# Cleanup pattern: <script ...>EMPTY OR ESCAPED</script>
# Look for script tags with no meaningful body
cleanup_pattern = re.compile(rb'<script([^>]*)>(.*?)</script>', re.DOTALL)
for m in list(cleanup_pattern.finditer(result)):
    open_tag, body = m.group(1), m.group(2)
    full = m.group(0)
    
    # Skip if it's one of our new replacements
    if b'src="./src/' in open_tag or b'src="./assets/' in open_tag:
        continue
    
    # Skip if body is substantial (more than 200 chars of real code)
    # "Real code" means non-whitespace, non-escape content
    real_content = re.sub(rb'\\[/]|<\\/', b'', body).strip()
    if len(real_content) > 50:
        continue
    
    # It's a remnant — remove it
    result = result.replace(full, b'', 1)

# ── Add proper <link> tag ────────────────────────────────────────────────
# Remove any existing broken stylesheet link
result = re.sub(rb'<link\s+rel=["\x27]stylesheet["\x27][^>]*>', b'', result)

# Insert before </head>
link_tag = b'  <link rel="stylesheet" href="./src/style.css" />'
head_close = result.find(b'</head>')
if head_close >= 0:
    result = result[:head_close] + b'\n' + link_tag + b'\n' + result[head_close:]
else:
    result = link_tag + b'\n' + result

# ── Write final HTML ─────────────────────────────────────────────────────
out_html = f"{OUT}/index.html"
with open(out_html, "wb") as f:
    f.write(result)

# ── Report ───────────────────────────────────────────────────────────────
print(f"\n{'='*60}")
print(f"  最终 HTML: {len(result):,} bytes  (原始 {total:,}, 抽出 {total-len(result):,})")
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
print(f"总计: {total_size:,} bytes ({total_size/1024/1024:.2f} MB)")

# ── Verify ───────────────────────────────────────────────────────────────
print(f"\n{'='*60}")
print(f"  完整性检查")
print(f"{'='*60}")
checks = [
    ("DOCTYPE", b'<!DOCTYPE html>'),
    ("HTML close", b'</html>'),
    ("CSS link", b'href="./src/style.css"'),
    ("Three.js ref", b'src="./src/three.js"'),
    ("main.js ref", b'src="./src/main.js"'),
    ("parlour ref", b'src="./src/parlour_addons.js"'),
    ("__GIFT_PRESET__", b'window.__GIFT_PRESET__'),
    ("__PARLOUR__", b'window.__PARLOUR__'),
    ("canvas-wrap", b'canvas-wrap'),
    ("NO Three.js inline", b'Copyright 2010-2024 Three.js'),
]
all_ok = True
for label, check in checks:
    if label == "NO Three.js inline":
        found = not check in result
    else:
        found = check in result
    status = "✓" if found else "✗"
    if not found: all_ok = False
    print(f"  {status} {label}")

# Show head of HTML
print(f"\n{'='*60}")
print(f"  HTML HEAD (前 1500 bytes)")
print(f"{'='*60}")
print(result[:1500].decode('utf-8', errors='replace'))

# Show tail of HTML  
print(f"\n{'='*60}")
print(f"  HTML TAIL (最后 800 bytes)")
print(f"{'='*60}")
print(result[-800:].decode('utf-8', errors='replace'))

if all_ok:
    print("\n✅ 拆包成功！所有检查通过。")
else:
    print("\n⚠️ 部分检查未通过，需要修复。")
