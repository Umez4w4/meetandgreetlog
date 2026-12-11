#!/usr/bin/env python3
"""Discover uploaded person/template JSON files; emit only file paths (never embedded images/fonts)."""
from pathlib import Path
import json, os

ROOT=Path(__file__).resolve().parents[1]
people=[]
for folder in ('sakurazaka','hinatazaka','nogizaka','others'):
    for path in sorted((ROOT/'data'/'people'/folder).rglob('*.json')):
        if path.name.startswith('.'):
            continue
        people.append({'path':path.relative_to(ROOT).as_posix(),'group':folder,'name':path.stem})
templates=[]
for path in sorted((ROOT/'data'/'templates').rglob('*.json')):
    if path.name.startswith('.'):
        continue
    templates.append({'path':path.relative_to(ROOT).as_posix(),'name':path.stem,'bytes':path.stat().st_size})
source='// Generated automatically from data/people and data/templates. Do not add member data here.\n'
source+='window.MEEGURI_CATALOG='+json.dumps({'people':people,'templates':templates},ensure_ascii=False,separators=(',',':'))+';\n'
(ROOT/'data'/'catalog.js').write_text(source,encoding='utf-8')
print(f'Catalog: {len(people)} people, {len(templates)} templates')
