# 10.4 울슈레 3진 바닐라·에메랄드·앰버: build-allies104.py와 같은 방식으로 webp와 third-forms-104-atlases.js를 만든다. 인자: 미리보기 PNG 경로(선택)
import re
from pathlib import Path
src=(Path(__file__).with_name('build-allies104.py')).read_text(encoding='utf-8')
def sub(a,b):
    global src
    assert src.count(a)==1,a
    src=src.replace(a,b)
sub("T='assets/new-allies104/'","T='assets/third-forms104/'")
sub("NEW=('tyrianpurple','ochre')","NEW=('vanilla','emerald','amber')")
sub("SPEC={f'{n}_{k}':(T+f'{n}-{k}.png',T+f'{n}-{k}.json') for n in NEW for k in (1,2)}","SPEC={n:(T+f'{n}-3.png',T+f'{n}.json') for n in NEW}")
src=re.sub(r"TALL=\{.*?\}","TALL={'vanilla':98,'emerald':98,'amber':96}",src)
src=re.sub(r"FACE=\{.*?\}","FACE={'vanilla':(248,226,172),'emerald':(24,190,106),'amber':(250,170,20)}",src)
sub("FACE[n[:-2]]","FACE[n]")
sub("allies-104-atlases.js').write_text('// scripts/build-allies104.py가 만든 파일\\nconst ALLIES104_ATLASES=","third-forms-104-atlases.js').write_text('// scripts/build-third-forms104.py가 만든 파일\\nconst THIRD104_ATLASES=")
exec(compile(src,__file__,'exec'))
