# 원작 냥코 성(BCU 000001.asset.bcuzip의 org/castle)을 대포별 한 장으로 합친다: 몸통 003 + 장식 002 + 대포 머리 000.
#   python scripts/build-ally-castle.py reference-sheets/ally-castle/raw
import sys
from pathlib import Path
from PIL import Image
src=Path(sys.argv[1]);out=Path(__file__).resolve().parents[1]/'assets/ally-castle';out.mkdir(parents=True,exist_ok=True)
W,H,BODY=136,250,122 # 몸통 그림이 놓이는 위쪽 y
for name,n in {'basic':0,'slow':1,'thunder':3,'water':4,'holy':5,'breaker':6}.items():
    im=lambda k:Image.open(src/f'nyankoCastle_{k}_0{n}.png').convert('RGBA')
    c=Image.new('RGBA',(W,H));c.alpha_composite(im('003'),(0,BODY));c.alpha_composite(im('002'),(0,BODY+8));
    c.alpha_composite(im('000').crop((0,0,128,190)),(3,0))
    c=c.crop((8,0,132,H-1));c.save(out/f'{name}.webp',lossless=True,method=6);print(name,c.size,c.getbbox())
