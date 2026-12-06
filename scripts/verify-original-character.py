"""Verify original artwork against the previously packaged reference archive."""
import hashlib
import json
from pathlib import Path
import sys
import zipfile

archive = Path(sys.argv[1]) if len(sys.argv) > 1 else Path.home() / 'Downloads/GP_WORLD_Character_References.zip'
checked = []
with zipfile.ZipFile(archive) as source:
    for name in source.namelist():
        entry = Path(name)
        if name.startswith('active-character-assets/'):
            target = Path('public/assets/character') / entry.name
        elif name.startswith('png-masters/'):
            target = Path('private/assets/gp-world-3/masters/character') / entry.name
        elif name == 'references/approved-standalone-seated.png':
            target = Path('private/assets/gp-world-3/masters/character/seated.png')
        elif name == 'references/approved-full-scene.png':
            target = Path('private/assets/approved-world-reference-original.png')
        else:
            continue
        expected = hashlib.sha256(source.read(name)).hexdigest()
        actual = hashlib.sha256(target.read_bytes()).hexdigest()
        if actual != expected:
            raise RuntimeError(f'Original changed: {target}')
        checked.append({'path': target.as_posix(), 'sha256': actual})
if len(checked) != 28:
    raise RuntimeError('Expected all 28 original image entries')
report = {'unchanged': True, 'imageEntriesChecked': len(checked), 'files': checked}
output = Path('private/assets/outfit-packs/original-preservation.json')
output.write_text(json.dumps(report, indent=2) + '\n')
print(json.dumps({'unchanged': True, 'imageEntriesChecked': len(checked)}))
