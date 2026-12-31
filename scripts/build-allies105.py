# 10.5 그래스(1·2진)와 울슈레 3진 사파이어·로즈: 시트를 webp로 줄이고 allies-105-atlases.js를 만든다. 인자: 미리보기 PNG 경로(선택)
# grass-1.png는 칸마다 어두운 배경이 남아 있어, 배경이 깨끗한 원본 그림(grass-1-source.png)에서 20칸을 다시 잘라 grass-1-clean.png를 만들어 쓴다.
import json,re
from pathlib import Path
import cv2
import numpy as np
from PIL import Image
ROOT=Path(__file__).resolve().parents[1];G=ROOT/'assets/grass105'
S=Image.open(G/'grass-1-source.png').convert('RGBA');m=json.loads((G/'grass-1.json').read_text());a=np.array(S)
n,lab,st,cen=cv2.connectedComponentsWithStats((a[:,:,3]>60).astype(np.uint8))
big=[i for i in range(1,n) if st[i][4]>4000];assert len(big)==20,len(big)
rows=[];[rows[-1].append(i) if rows and abs(st[i][1]+st[i][3]-(st[rows[-1][0]][1]+st[rows[-1][0]][3]))<60 else rows.append([i]) for i in sorted(big,key=lambda i:st[i][1]+st[i][3])]
rows=[sorted(r,key=lambda i:st[i][0]) for r in rows];assert [len(r) for r in rows]==[6,4,5,5],[len(r) for r in rows]
cells=[c for k in ('walk','idle','attack','hurt') for c in m['motions'][k]['cells']];cw,ch=m['cellSize'];P=m['outerPadding'];sx,sy=m['cellStride'];ax,ay=m['anchor']
out=Image.new('RGBA',tuple(m['sheetSize']));hs=[st[i][3] for i in rows[1]];f=min(1,(ch-12)/max(st[i][3] for i in big),(cw-8)/max(st[i][2] for i in big));src=[i for r in rows for i in r]
for i,(c,r) in zip(src,sorted(cells,key=lambda c:(c[1],c[0]))):
    x,y,w,h=map(int,st[i][:4]);keep=cv2.dilate((lab[y:y+h,x:x+w]==i).astype(np.uint8),np.ones((5,5)))
    p=a[y:y+h,x:x+w].copy();p[keep==0]=0;im=Image.fromarray(p).resize((round(w*f),round(h*f)),Image.LANCZOS)
    out.alpha_composite(im,(P+c*sx+min(max(0,ax-im.width//2),cw-im.width),P+r*sy+ay-im.height))
out.save(G/'grass-1-clean.png');print('그래스 1진 배율',round(f,3))
src=(Path(__file__).with_name('build-allies104.py')).read_text(encoding='utf-8')
def sub(a,b):
    global src
    assert src.count(a)==1,a
    src=src.replace(a,b)
src=re.sub(r"SPEC=\{f'.*?\n","SPEC={'grass_1':('assets/grass105/grass-1-clean.png','assets/grass105/grass-1.json'),'grass_2':('assets/grass105/grass-2.png','assets/grass105/grass-2.json'),'sapphire':('assets/third-forms105/sapphire-3.png','assets/third-forms105/sapphire.json'),'rose':('assets/third-forms105/rose-3.png','assets/third-forms105/rose.json')}\n",src)
src=re.sub(r"TALL=\{.*?\}","TALL={'grass_1':94,'grass_2':100,'sapphire':98,'rose':98}",src)
src=re.sub(r"FACE=\{.*?\}","FACE={'grass':(100,158,48),'sapphire':(0,80,225),'rose':(250,45,105)}",src)
sub("FACE[n[:-2]]","FACE[n.split('_')[0]]")
sub("allies-104-atlases.js').write_text('// scripts/build-allies104.py가 만든 파일\\nconst ALLIES104_ATLASES=","allies-105-atlases.js').write_text('// scripts/build-allies105.py가 만든 파일\\nconst ALLIES105_ATLASES=")
exec(compile(src,__file__,'exec'))
