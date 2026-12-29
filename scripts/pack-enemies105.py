from pathlib import Path
src=(Path(__file__).parent/'pack-enemies89.py').read_text(encoding='utf-8').replace('reference-sheets/content89','reference-sheets/content105').replace("['hannya','miniundeadcyclone','angeldober','metalkoala']","['baronseal','legrim','megamooth','superhyppoh','archexiel','bigpengz']").replace('enemies-89-atlases.js','enemies-105-atlases.js').replace('ENEMIES89_ATLASES','ENEMIES105_ATLASES')
src=src.replace("    a['sheetSize']=list(sheet.size)","    out=ROOT/f'assets/anim_{name}.webp'\n    if out.stat().st_size>1_000_000:sheet.save(out,quality=80,alpha_quality=100,method=6)\n    print(name,sheet.size,out.stat().st_size)\n    a['sheetSize']=list(sheet.size)")
old="step=2 if mode=='attack' else 4 if mode=='walk' else 1"
assert old in src
src=src.replace(old,"step=2 if mode=='attack' else (1 if len(files)<=12 else 2 if len(files)<=24 else 4) if mode=='walk' else 1")
exec(compile(src,__file__,'exec'))
