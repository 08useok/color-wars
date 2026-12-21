# 10.1 울슈레 3진 3명(브론즈·터콰이즈·버터): 원본 PNG를 webp로 줄이고, 프레임마다 머리와 발 위치를 재서 third-forms-101-atlases.js를 만든다.
# 원본 칸은 무기까지 합친 폭으로 가운데를 맞췄기 때문에 그대로 쓰면 공격할 때 몸이 흔들린다. 머리는 얼굴색 원을 맞춰 찾는다.
import json
from pathlib import Path
import cv2
import numpy as np
from PIL import Image
ROOT=Path(__file__).resolve().parents[1];D=ROOT/'assets/third-forms100'
SPEC={'bronze':(.5,46,(200,118,50)),'turquoise':(.44,64,(64,224,208)),'butter':(.5,46,(250,218,110))}# 화면 배율, 얼굴 반지름, 얼굴색
def head(a,rad,col):
    m=((a[:,:,3]>200)&(np.abs(a[:,:,:3].astype(int)-col).max(2)<48)).astype(np.float32);m[int(a.shape[0]*.72):]=0
    k=np.zeros((2*rad+17,)*2,np.float32);cv2.circle(k,(rad+8,)*2,rad+8,-.6,-1);cv2.circle(k,(rad+8,)*2,rad,1,-1)
    r=cv2.filter2D(m,-1,k,borderType=cv2.BORDER_CONSTANT);return np.unravel_index(r.argmax(),r.shape)[1]
out={}
for n,(scale,rad,col) in SPEC.items():
    m=json.loads((D/f'{n}.json').read_text());S=Image.open(D/f'{n}-3.png').convert('RGBA');S.save(D/f'{n}-3.webp',quality=92,alpha_quality=100,method=6)
    cw,ch=m['cellSize'];P=m['outerPadding'];sx,sy=m['cellStride']
    A={'sheet':f'assets/third-forms100/{n}-3.webp?v=1','sheetSize':m['sheetSize'],'scale':scale,'left':32,'lift':0,'bodyWidth':64,'groundAnchor':True,'flip':False,'continuousAttack':True,'strike':4};log={}
    for k,v in m['motions'].items():
        A[k]=[];log[k]=[]
        for c,r in v['cells']:
            x0,y0=P+c*sx,P+r*sy;a=np.array(S.crop((x0,y0,x0+cw,y0+ch)));al=a[:,:,3]>150;hx=head(a,rad,col)
            f=al.copy()
            if n=='bronze':# 망치 머리(검정·구리 띠)를 빼고 갈색 장화만 본다
                R,G,B=[a[:,:,i].astype(int) for i in range(3)];f&=(R>70)&(R<150)&(R>G+25)&(G>B+8)
            bot=int(np.where(al.sum(1)>2)[0][-1]);f[:bot-(34 if n=='bronze' else 10)]=False;xs=np.where(f.sum(0)>1)[0];xs=xs[(xs>hx-105)&(xs<hx+105)];mid=(xs.min()+xs.max())/2
            x=hx if k!='attack' else (hx+mid)/2
            A[k].append([x0,y0,cw,ch,round(float(x)),bot+1-ch]);log[k].append((int(hx),int(mid),bot))
    # 걷기에서 뛰어오르는 그림은 발 높이를 그대로 둔다(가장 낮은 발을 기준으로 맞춘다)
    for k in ('walk','idle'):
        low=max(f[5] for f in A[k]);
        for f in A[k]:f[5]=low
    A['walkStep']=4/30;A['idleStep']=8/30;out[n]=A
    print(n,(D/f'{n}-3.webp').stat().st_size,log)
(ROOT/'third-forms-101-atlases.js').write_text('// scripts/build-third-forms101.py가 만든 파일\nconst THIRD101_ATLASES='+json.dumps(out,separators=(',',':'))+';\n',encoding='utf-8')
# 몸 위치를 맞춘 미리보기
sheet=Image.new('RGBA',(20*150,3*170),(120,200,120,255))
for r,(n,A) in enumerate(out.items()):
    S=Image.open(D/f'{n}-3.webp').convert('RGBA');i=0
    for k in ('walk','idle','attack','hurt'):
        for x,y,w,h,ax,dy in A[k]:
            s=A['scale'];im=S.crop((x,y,x+w,y+h)).resize((round(w*s),round(h*s)));sheet.alpha_composite(im,(max(0,i*150+75-round(ax*s)),max(0,(r+1)*170-15-round((h+dy)*s))));i+=1
    for j in range(20):sheet.paste((255,0,0,255),(j*150+75,r*170,j*150+76,r*170+155))
import sys
if len(sys.argv)>1:sheet.convert('RGB').save(sys.argv[1])
