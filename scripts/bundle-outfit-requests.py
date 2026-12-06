"""Package only the named outfit's original image references and exact requests."""
import json,sys,zipfile,hashlib
from pathlib import Path
identifier=sys.argv[1] if len(sys.argv)>1 else 'vibe-coding'
collection=json.loads(Path('content/outfit-collection.json').read_text(encoding='utf-8'))
assert identifier in [o['id'] for o in collection if o['id']!='original']
root=Path('private/assets/outfit-packs')/identifier
requests=json.loads((root/'requests.json').read_text(encoding='utf-8'))
archive=root/(identifier+'-generation-inputs.zip')
if archive.exists():
    print(str(archive)+' already preserved; not overwritten')
    sys.exit(0)
mapping={}
for request in requests:
    for reference in request['referenceImages']:
        source=Path(reference['path'])
        if source.is_file():
            mapping[str(source)]=('references/pose-masters/' if 'masters/character' in source.as_posix() else 'references/')+source.name
with zipfile.ZipFile(archive,'x',compression=zipfile.ZIP_DEFLATED,compresslevel=6) as bundle:
    checksums=[]
    for source,entry in mapping.items():
        data=Path(source).read_bytes();bundle.writestr(entry,data)
        checksums.append(hashlib.sha256(data).hexdigest()+'  '+entry)
    for request in requests:
        portable={**request,'bundleReferenceImages':[{**ref,'bundlePath':mapping.get(str(Path(ref['path']))),'available':Path(ref['path']).is_file()} for ref in request['referenceImages']]}
        bundle.writestr('requests/'+request['asset'].replace('.webp','.json'),json.dumps(portable,indent=2))
    bundle.writestr('SHA256SUMS.txt','\n'.join(checksums)+'\n')
    bundle.writestr('README.txt','Exact generation requests and unchanged original pose PNGs.\nNo generated outfit artwork is included.\nStart with seated.json, then poses.json, walking sheets, stand.json and remaining activities.\nSubsequent requests require the reviewed generated seated anchor.\nThe approved Vibe Coding reference is currently missing and MUST be added before Vibe Coding generation.\nThe final pack needs all 13 standard files plus the dedicated six-cell coding loop.\nNever approve or release missing or unreviewed artwork.\n')
with zipfile.ZipFile(archive) as bundle:
    assert bundle.testzip() is None
    for source,entry in mapping.items():assert bundle.read(entry)==Path(source).read_bytes()
print(json.dumps({'archive':str(archive),'originalImages':len(mapping),'requests':len(requests),'bytes':archive.stat().st_size}))
