import os
import re
from pathlib import Path

ROOT = Path('/mnt/personal/Projects/Clinix-Angular-lens/src/app')
OUTPUT_DIR = Path('/mnt/personal/Projects/Clinix-Angular-lens/docs/page-designs')
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

def slugify(name):
    return re.sub(r'[^a-z0-9]+', '-', name.lower()).strip('-')

def component_tags(html):
    # Find tags that contain dash (custom Angular components)
    tags = re.findall(r'<([a-zA-Z0-9-]+)(\s|>)', html)
    comps = set()
    for tag, _ in tags:
        if '-' in tag and not tag.startswith('mat-'):
            comps.add(tag)
    return sorted(comps)

def generate_markdown(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    # Basic title from filename without extension
    title = file_path.stem.replace('-', ' ').title()
    # Identify Angular component tags
    comps = component_tags(content)
    # Identify structural elements like div classes
    classes = re.findall(r'class=\"([^\"]+)\"', content)
    class_list = sorted(set(cls for group in classes for cls in group.split()))
    md = []
    md.append(f"# {title} Page Design\n")
    md.append(f"**File Path**: `{file_path.relative_to(Path('/mnt/personal/Projects/Clinix-Angular-lens'))}`\n")
    md.append("## Overview\n")
    md.append(f"This page renders a top‑level container with the following primary sections derived from its markup.\n")
    md.append("## Component Hierarchy\n")
    if comps:
        md.append("The page composes the following Angular components (custom tags):\n")
        for c in comps:
            md.append(f"* `<{c}>` – custom component\n")
    else:
        md.append("No custom Angular components detected.\n")
    md.append("## Layout Details\n")
    md.append("Key CSS class names used in the markup (helpful for mapping to styles in another framework):\n")
    for cls in class_list:
        md.append(f"* `{cls}`\n")
    md.append("\n### Structural Description\n")
    md.append("The raw HTML snippet is provided for reference (truncated to the first 200 characters for brevity).\n")
    snippet = content.replace('`', '\`')[:200]
    md.append(f"```html\n{snippet}...\n```\n")
    # Write file
    out_path = OUTPUT_DIR / f"{slugify(file_path.stem)}.md"
    with open(out_path, 'w', encoding='utf-8') as out:
        out.write('\n'.join(md))
    print(f"Generated {out_path}")

if __name__ == '__main__':
    for html_file in ROOT.rglob('*.html'):
        generate_markdown(html_file)
