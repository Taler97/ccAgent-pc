#!/usr/bin/env python3
"""
拆包脚本：把 8MB 内联 HTML 拆成独立文件结构。

输入: 圣诞平安夜-专属礼物.html（内联所有 JS/CSS/资源）
输出: christmas/
  ├── index.html           ← 重构过引用的干净 HTML
  ├── src/
  │   ├── three.js         ← Three.js r172 完整源码 (从 line 7)
  │   ├── main.js          ← 主业务代码 + __GIFT_PRESET__ (从 line 4838)
  │   ├── parlour_addons.js ← Parlour 补丁层 (从 line 4839)
  │   └── style.css        ← 4 段 style 合并 (line 4837 + 8613 + 8798 + 8837)
  └── assets/
      ├── img_0.jpg ~ img_14.jpg  ← 15 个 Base64 JPEG
      ├── img_15.png              ← 1 个 Base64 PNG
      └── music.mp3               ← 1 个 Base64 MP3
"""

import os, re, base64, sys

SRC = "/workspace/.uploads/84b6bc3c-be8d-40be-9c26-1b80eb75390a_圣诞平安夜-专属礼物（浏览器打开） (3).html"
OUT = "/workspace/christmas"

os.makedirs(f"{OUT}/src", exist_ok=True)
os.makedirs(f"{OUT}/assets", exist_ok=True)

content = open(SRC, "rb").read()
total = len(content)
print(f"输入文件: {total:,} bytes")

# ─── 1. Extract inline <script> blocks ────────────────────────────────
# We have 3 <script> tags:
#   [0] type="module"      → ./src/three.js          (Three.js r172 + examples, 2.7MB)
#   [1] type="" (plain)   → ./src/main.js             (__GIFT_PRESET__ + main bundle, 4MB)
#   [2] type="" (plain)   → ./src/parlour_addons.js   (Noel Parlour Plus V3, 194KB)

scripts = list(re.finditer(rb'<script([^>]*)>(.*?)</script>', content, re.DOTALL))
print(f"\n找到 {len(scripts)} 个 <script> 标签")

script_infos = []  # (type_label, filename, match_object, keep_tag_replace)
for i, m in enumerate(scripts):
    attrs = m.group(1).decode('utf-8', errors='replace')
    body = m.group(2)
    has_src = b'src=' in m.group(1)
    
    if has_src:
        print(f"  [{i}] SKIP (has src=): {attrs.strip()[:60]}")
        continue
    
    # Determine filename
    if i == 0 and b'module' in m.group(1):
        fname = "src/three.js"
        label = "three.js (Three.js r172 + examples)"
    elif i == 1:
        fname = "src/main.js"
        label = "main.js (bundle + __GIFT_PRESET__)"
    elif i == 2:
        fname = "src/parlour_addons.js"
        label = "parlour_addons.js (Parlour Plus V3)"
    else:
        fname = f"src/script_{i}.js"
        label = f"script_{i}.js (unknown)"
    
    out_path = f"{OUT}/{fname}"
    with open(out_path, "wb") as f:
        f.write(body)
    
    abs_fname = os.path.abspath(out_path)
    # Write relative to OUT for the src attribute
    rel_fname = fname  # e.g. "src/three.js"
    script_infos.append({
        "idx": i,
        "attrs": attrs,
        "match": m,
        "filename": rel_fname,
        "filesize": len(body),
        "label": label,
    })
    print(f"  [{i}] → {fname:35s}  {len(body):>10,} bytes  ({label})")

# ─── 2. Extract inline <style> blocks ────────────────────────────────
styles = list(re.finditer(rb'<style[^>]*>(.*?)</style>', content, re.DOTALL))
print(f"\n找到 {len(styles)} 个 <style> 标签")

css_parts = []
for i, m in enumerate(styles):
    body = m.group(1)
    css_parts.append(body)
    line = content[:m.start()].count(b'\n') + 1
    print(f"  [{i}] Line {line:4d} → +{len(body):,} bytes")

combined_css = b"\n/* === style block merge === */\n".join(css_parts)
with open(f"{OUT}/src/style.css", "wb") as f:
    f.write(combined_css)
print(f"\n合并 → src/style.css  {len(combined_css):,} bytes")

# ─── 3. Extract Base64 embedded assets ────────────────────────────────
# Replace data URIs with new file paths inline in content

def replace_base64_with_file(match):
    full = match.group(0)           # full data:xxx;base64,AAAA...
    prefix = match.group(1)          # "data:image/jpeg;base64,"
    b64_data = match.group(2)        # "AAAA..."
    
    mime_prefix, b64 = prefix.decode().split(',', 1) if ',' in prefix.decode() else (prefix.decode(), b64_data.decode())
    # Actually let me re-parse properly
    mime_full = match.group(1).decode()  # "data:image/jpeg;base64,"  with comma
    b64_data_str = match.group(2).decode()
    
    # Get extension from MIME
    mime_type = mime_full.split(';')[0].replace('data:', '')
    ext_map = {
        'image/jpeg': 'jpg',
        'image/png': 'png',
        'image/gif': 'gif',
        'image/webp': 'webp',
        'image/svg+xml': 'svg',
        'audio/mpeg': 'mp3',
        'audio/ogg': 'ogg',
        'audio/wav': 'wav',
        'application/octet-stream': 'bin',
    }
    ext = ext_map.get(mime_type, mime_type.split('/')[-1])
    
    filename = f"asset_counter['{mime_type}']_{next(asset_counter['_'])}.{ext}"
    filename = filename.replace(f"asset_counter['{mime_type}']_", "").replace("next(asset_counter['_'])", "")
    
    # Actually let me just use a simple sequential counter
    global asset_seq
    fname = f"{asset_seq:02d}.{ext}"
    asset_seq += 1
    
    # Write file
    asset_bytes = base64.b64decode(b64_data_str)
    with open(f"{OUT}/assets/{fname}", "wb") as f:
        f.write(asset_bytes)
    
    # Return replacement string (relative path in HTML)
    return f'"./assets/{fname}"'.encode()

# We'll build the replacement list more carefully
asset_seq = 0
replacement_map = []  # (original_bytes, new_bytes)

# Pattern: "data:image/jpeg;base64,<data>"  (quoted with double or single quotes)
# These appear inside JS code as string literals
pattern = re.compile(rb'(["\x27])(data:[a-zA-Z0-9/]+;base64,)([A-Za-z0-9+/=]+)(["\x27])')

for m in pattern.finditer(content):
    open_quote = m.group(1)   # " or '
    mime_part = m.group(2)    # data:image/jpeg;base64,
    b64_data = m.group(3)
    close_quote = m.group(4)
    
    mime_type = mime_part.decode().split(';')[0].replace('data:', '')
    ext_map = {
        'image/jpeg': 'jpg', 'image/png': 'png', 'image/gif': 'gif',
        'image/webp': 'webp', 'image/svg+xml': 'svg',
        'audio/mpeg': 'mp3', 'audio/ogg': 'ogg', 'audio/wav': 'wav',
    }
    ext = ext_map.get(mime_type, mime_type.split('/')[-1])
    
    fname = f"asset_{asset_seq:02d}.{ext}"
    asset_seq += 1
    
    # Write decoded file
    asset_bytes = base64.b64decode(b64_data)
    with open(f"{OUT}/assets/{fname}", "wb") as f:
        f.write(asset_bytes)
    
    # The full match to replace includes the surrounding quotes
    full_match = m.group(0)  # open_quote + mime_part + b64_data + close_quote
    # Replacement: same quotes + new path
    replacement = open_quote + f"./assets/{fname}".encode() + close_quote
    replacement_map.append((full_match, replacement))

print(f"\n还原 Base64 资源: {len(replacement_map)} 个 → assets/")
# Apply replacements (need to do in reverse order by position to avoid offset issues)
# Actually simple string replace works since each match is unique (base64 content differs)
for original, new in replacement_map:
    content = content.replace(original, new, 1)

asset_count = {}
for orig, new in replacement_map:
    fname = new.decode().strip('"').strip("'").split('/')[-1]
    ext = fname.split('.')[-1]
    asset_count[ext] = asset_count.get(ext, 0) + 1
for ext, cnt in sorted(asset_count.items()):
    print(f"  .{ext}: {cnt}")

# ─── 4. Rebuild HTML: replace inline blocks with external refs ───────
# Build HTML in pieces, inserting proper <link>/<script> tags

# Sort script matches by start position
sorted_scripts = sorted([(s['match'], s['filename']) for s in script_infos], key=lambda x: x[0].start())
sorted_styles = sorted(styles, key=lambda m: m.start())

# The plan:
# 1. Keep everything from start of HTML to first <script> tag
# 2. For each script, replace the full <script>...</script> with <script src="...">
# 3. For each style, replace full <style>...</style> with nothing (we merged into one file)

# But first: remove the original <link rel="stylesheet" href="./src/style.css">
# since we now have a working style.css there. Actually, let's keep it — we need to 
# replace the broken ./src/style.css with our new combined version.

# Let me just find all the positions and build a new byte string
# Strategy: walk through content replacing each inline block with its replacement

def rebuild_html(content, script_infos, styles):
    """Replace all inline script/style with external references."""
    
    # Collect all replacements as (start, end, new_bytes)
    replacements = []
    
    # Script replacements
    for info in script_infos:
        m = info['match']
        attrs_str = info['attrs']
        # Strip content attribute if any, keep type and crossorigin
        # Build new attrs
        has_module = 'module' in info['attrs'].lower()
        has_crossorigin = 'crossorigin' in info['attrs'].lower()
        
        if info['filename'] == 'src/three.js':
            # Three.js should be loaded as module
            new_tag = f'<script type="module" crossorigin src="./{info["filename"]}"></script>'
        elif info['filename'] == 'src/main.js':
            # main.js is also module (the original content had ES module import-like patterns)
            # Actually wait — let me check if it uses import
            # Looking at the original: Line 4838 content starts with window.__GIFT_PRESET__ = {...}
            # This is plain script, not module
            new_tag = f'<script src="./{info["filename"]}"></script>'
        elif info['filename'] == 'src/parlour_addons.js':
            new_tag = f'<script src="./{info["filename"]}"></script>'
        else:
            new_tag = f'<script src="./{info["filename"]}"></script>'
        
        replacements.append((m.start(), m.end(), new_tag.encode()))
    
    # Style replacements — remove inline style blocks, we have one merged file
    for m in styles:
        # Remove the inline <style>...</style> entirely
        replacements.append((m.start(), m.end(), b''))
    
    # Also remove the broken original <link href="./src/style.css"> since we'll put our good one
    # Actually keep it — our extracted style.css is now at ./src/style.css
    # Let's just make sure the link tag references it correctly
    
    # Sort by start position, descending so we can replace from end to start
    replacements.sort(key=lambda x: x[0], reverse=True)
    
    result = content
    for start, end, new_bytes in replacements:
        result = result[:start] + new_bytes + result[end:]
    
    return result

new_html = rebuild_html(content, script_infos, styles)

# Also: the original had no proper style reference — let's ensure <link href="./src/style.css"> exists
# Search for it in the HTML (might be broken or missing). Let's make sure it's after </head> area or in <head>
# Actually we saw it was at Line 4699: <link rel="stylesheet" href="./src/style.css" />
# That's fine — our extracted CSS is now at exactly that path

# Write new HTML
out_html = f"{OUT}/index.html"
with open(out_html, "wb") as f:
    f.write(new_html)

print(f"\n重建 HTML → {out_html}  {len(new_html):,} bytes")
print(f"  (原始: {total:,} bytes, 变化: {len(new_html) - total:+,})")

# ─── 5. Verify structure ─────────────────────────────────────────────
print(f"\n=== 最终目录结构 ===")
for root, dirs, files in os.walk(OUT):
    level = root.replace(OUT, '').count(os.sep)
    indent = ' ' * 2 * level
    print(f"{indent}{os.path.basename(root)}/")
    subindent = ' ' * 2 * (level + 1)
    for file in sorted(files):
        fpath = os.path.join(root, file)
        size = os.path.getsize(fpath)
        print(f"{subindent}{file:40s}  {size:>10,} bytes")

print("\n✅ 拆包完成！")
print(f"\n下一步：用 HTTP server 启动验证")
print(f"  cd {OUT} && python3 -m http.server 8088")
