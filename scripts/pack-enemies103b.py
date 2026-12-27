from pathlib import Path
src=(Path(__file__).parent/'pack-enemies89.py').read_text(encoding='utf-8').replace('reference-sheets/content89','reference-sheets/content104').replace("['hannya','miniundeadcyclone','angeldober','metalkoala']","['countchi','tesser','okame','saintpopo','ancientbee']").replace('enemies-89-atlases.js','enemies-103b-atlases.js').replace('ENEMIES89_ATLASES','ENEMIES103B_ATLASES')
# 대형 보스는 빛 효과가 커서 무손실이면 시트가 너무 크다: 1MB를 넘으면 품질 80 손실(투명도는 무손실)로 다시 저장한다.
src=src.replace("    a['sheetSize']=list(sheet.size)","    out=ROOT/f'assets/anim_{name}.webp'\n    if out.stat().st_size>1_000_000:sheet.save(out,quality=80,alpha_quality=100,method=6)\n    print(name,sheet.size,out.stat().st_size)\n    a['sheetSize']=list(sheet.size)")
# 걷기가 짧은 적은 원작 그림을 더 촘촘히 쓴다(2프레임 간격까지).
old="step=2 if mode=='attack' else 4 if mode=='walk' else 1"
assert old in src
# 성자 뚱땡이는 그림이 아주 커서 장면을 성기게 쓴다.
src=src.replace(old,"step=(3 if mode=='attack' else 6 if mode=='walk' else 1) if name=='saintpopo' else 2 if mode=='attack' else (1 if len(files)<=12 else 2 if len(files)<=24 else 4) if mode=='walk' else 1")
exec(compile(src,__file__,'exec'))
