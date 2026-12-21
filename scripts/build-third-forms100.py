# 10.0 3진 3명(데님·모브·네이비): 원본 PNG를 webp로 줄이고, 프레임마다 몸 위치를 재서 third-forms-100-atlases.js를 만든다.
# 원본 칸은 무기까지 합친 폭으로 가운데를 맞췄기 때문에 그대로 쓰면 공격할 때 몸이 흔들린다.
import json
from pathlib import Path
import numpy as np
from PIL import Image
ROOT=Path(__file__).resolve().parents[1];D=ROOT/'assets/third-forms100'
SPEC={'denim':(.42,250),'mauve':(.45,226),'navy':(.52,256)}# 화면 배율, 발이 닿는 줄
def masks(n,a):
    r,g,b,al=[a[:,:,i].astype(int) for i in range(4)];o=al>200
    face={'denim':o&(b>130)&(r<60)&(g>50),'navy':o&(b>110)&(r<45)&(g<60),'mauve':o&(r>190)&(g>130)&(g<190)&(b>220)}[n]
    return face,o&(r>70)&(r>g+20)&(g>b+8)&(r<170)
out={}
for n,(scale,base) in SPEC.items():
    m=json.loads((D/f'{n}.json').read_text());S=Image.open(D/f'{n}-3.png').convert('RGBA');S.save(D/f'{n}-3.webp',quality=92,alpha_quality=100,method=6)
    cw,ch=m['cellSize'];P=m['outerPadding'];sx,sy=m['cellStride'];A={'sheet':f'assets/third-forms100/{n}-3.webp?v=1','sheetSize':m['sheetSize'],'scale':scale,'left':32,'lift':0,'bodyWidth':64,'groundAnchor':True,'flip':False,'continuousAttack':True,'strike':4}
    for k,v in m['motions'].items():
        A[k]=[]
        for i,(c,r) in enumerate(v['cells']):
            x0,y0=P+c*sx,P+r*sy;a=np.array(S.crop((x0,y0,x0+cw,y0+ch)));al=a[:,:,3]>150;ys=np.where(al.sum(1)>2)[0];top,bot=ys[0],ys[-1]
            face,shoe=masks(n,a);face[int(top+(bot-top)*.62):]=False;fx=float(np.median(np.where(face)[1]))
            feet=al.copy() if n=='mauve' else shoe;feet[:bot-(14 if n=='mauve' else 45)]=False
            xs=np.where(feet.sum(0)>2)[0];xs=xs[xs>fx-75];mid=(xs.min()+xs.max())/2
            # 걷기·대기·피격은 얼굴, 공격은 얼굴과 두 발의 평균. 네이비는 망치 때문에 몸이 기울어 발을 쓴다.
            if n=='navy':x=fx if k=='walk' else mid
            else:x=fx if k!='attack' else (fx+mid-(8 if n=='denim' else 6))/2
            foot=250 if n=='navy' and k=='attack' and i in(4,5) else base
            A[k].append([x0,y0,cw,ch,round(x),foot-ch])
    A['walkStep']=4/30;A['idleStep']=8/30;out[n]=A
    print(n,(D/f'{n}-3.webp').stat().st_size,{k:[f[4] for f in A[k]] for k in ('walk','idle','attack','hurt')})
(ROOT/'third-forms-100-atlases.js').write_text('// scripts/build-third-forms100.py가 만든 파일\nconst THIRD100_ATLASES='+json.dumps(out,separators=(',',':'))+';\n',encoding='utf-8')
