# 10.2 신규 3명(1·2진)과 3진 6명: 원본 PNG를 webp로 줄이고, 프레임마다 머리와 발 위치를 재서 allies-102-atlases.js를 만든다.
# 몸 가운데는 머리(얼굴색 원)로 맞추고, 화면 배율은 서 있는 키로 정한다. 인자: 미리보기 PNG 경로(선택)
import json,sys
from pathlib import Path
import cv2
import numpy as np
from PIL import Image
ROOT=Path(__file__).resolve().parents[1]
H=lambda s:tuple(int(s[i:i+2],16) for i in (0,2,4))
N='assets/new-allies102/';T='assets/third-forms102/'
SPEC={**{f'{n}_{k}':(N+f'{n}-{k}.png',N+f'{n}-{k}.json') for n in ('terracotta','rust','indiaink') for k in (1,2)},**{n:(T+f'{n}-3.png',T+f'{n}.json') for n in ('white','burgundy','mustard','tangerine','teal','royalblue')}}
# 얼굴색(그림 요청서), 원본 얼굴 반지름, 화면 키(px)
FACE={'terracotta':('d86838',64,92),'rust':('b85028',50,92),'indiaink':('2b2f3a',64,92),'white':('f8f8f8',62,84),'burgundy':('800828',40,92),'mustard':('f8c848',46,92),'tangerine':('f88808',46,92),'teal':('089098',52,92),'royalblue':('2858f8',50,92)}
def head(a,rads,col):
    m=((a[:,:,3]>200)&(np.abs(a[:,:,:3].astype(int)-col).max(2)<60)).astype(np.float32);ys=np.where((a[:,:,3]>150).sum(1)>2)[0];m[int(ys[0]+(ys[-1]-ys[0])*.62):]=0;best=None
    for rad in rads:
        k=np.zeros((2*rad+17,)*2,np.float32);cv2.circle(k,(rad+8,)*2,rad+8,-.6,-1);cv2.circle(k,(rad+8,)*2,rad,1,-1)
        r=cv2.filter2D(m,-1,k,borderType=cv2.BORDER_CONSTANT);v=r.max()
        if best is None or v>best[0]:best=(v,rad,int(np.unravel_index(r.argmax(),r.shape)[1]))
    return best
out={}
for n,(png,js) in SPEC.items():
    m=json.loads((ROOT/js).read_text());S=Image.open(ROOT/png).convert('RGBA');web=png[:-3]+'webp';S.save(ROOT/web,quality=92,alpha_quality=100,method=4)
    cw,ch=m['cellSize'];P=m['outerPadding'];sx,sy=m['cellStride'];crop=lambda c,r:np.array(S.crop((P+c*sx,P+r*sy,P+c*sx+cw,P+r*sy+ch)))
    idle=[crop(*c) for c in m['motions']['idle']['cells']];hexa,rad,tall=FACE[n.split('_')[0]];col=np.array(H(hexa))
    A={'sheet':web+'?v=1','sheetSize':m['sheetSize'],'scale':1,'left':32,'lift':0,'bodyWidth':64,'groundAnchor':True,'flip':False,'continuousAttack':True,'strike':4};log=[]
    for k,v in m['motions'].items():
        A[k]=[]
        for c,r in v['cells']:
            x0,y0=P+c*sx,P+r*sy;a=crop(c,r);al=a[:,:,3]>150;hx=head(a,[rad],col)[2];bot=int(np.where(al.sum(1)>2)[0][-1])
            f=al.copy();f[:bot-10]=False;xs=np.where(f.sum(0)>1)[0];xs=xs[(xs>hx-105)&(xs<hx+105)];mid=(xs.min()+xs.max())/2 if len(xs) else hx
            x=hx if k!='attack' else (hx+mid)/2
            A[k].append([x0,y0,cw,ch,round(float(x)),bot+1-ch]);log.append(int(hx))
    for k in ('walk','idle'):
        low=max(f[5] for f in A[k])
        for f in A[k]:f[5]=low
    A['walkStep']=4/30;A['idleStep']=8/30
    a=idle[0];hh=np.where((a[:,:,3]>150).sum(1)>2)[0];out[n]=A;A['_body']=int(hh[-1]-hh[0]);A['scale']=round(tall/A.pop('_body'),3)
    print(n,'얼굴색',col,'반지름',rad,'배율',A['scale'],(ROOT/web).stat().st_size//1024,'KB',log)
(ROOT/'allies-102-atlases.js').write_text('// scripts/build-allies102.py가 만든 파일\nconst ALLIES102_ATLASES='+json.dumps(out,separators=(',',':'))+';\n',encoding='utf-8')
if len(sys.argv)>1:
    sheet=Image.new('RGB',(20*110,12*120),(120,190,120))
    for r,(n,A) in enumerate(out.items()):
        S=Image.open(ROOT/A['sheet'].split('?')[0]).convert('RGBA');i=0;s=A['scale']
        for k in ('walk','idle','attack','hurt'):
            for x,y,w,h,ax,dy in A[k]:
                im=S.crop((x,y,x+w,y+h)).resize((round(w*s),round(h*s)));sheet.paste(im,(i*110+55-round(ax*s),(r+1)*120-6-round((h+dy)*s)),im);i+=1
        for j in range(20):sheet.paste((255,0,0),(j*110+55,r*120,j*110+56,r*120+8))
    sheet.save(sys.argv[1])
