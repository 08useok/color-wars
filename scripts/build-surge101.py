# 열파·데스 열파·열파 카운터 그림: 원작 부품 시트(assets/surge101/*.png)를 프레임으로 짜서 webp로 만든다.
# 움직임 데이터는 위키에 없어 부품 배치와 순서는 직접 정했다.
from pathlib import Path
from PIL import Image,ImageOps
D=Path(__file__).resolve().parents[1]/'assets/surge101'
o=lambda n:Image.open(D/(n+'.png')).convert('RGBA')
def alpha(im,k):im=im.copy();im.putalpha(im.getchannel('A').point(lambda v:int(v*k)));return im
def put(c,im,cx,bottom):c.alpha_composite(im,(round(cx-im.width/2),round(bottom-im.height)))
CW,CH=96,200;F=8
def surge(src,out,P):
    s=o(src);A,B,spark,burst,flat,ring=[s.crop(b) for b in P];sheet=Image.new('RGBA',(CW*F,CH))
    def pillar(im,w,h):return im.resize((max(1,round(im.width*w)),max(1,round(im.height*h))),0)
    for i in range(F):
        c=Image.new('RGBA',(CW,CH));m=CW/2;b=CH-4
        put(c,ring if i in(1,2,3,4,5) else flat,m,CH)
        if i==0:put(c,burst.resize((round(burst.width*.8),burst.height)),m,b)
        elif i==1:put(c,pillar(A,.9,.55),m,b);put(c,burst,m,b+2)
        elif i<6:
            im=(A,B)[i%2];im=ImageOps.mirror(im) if i>3 else im;sp=ImageOps.mirror(spark) if i%2 else spark
            put(c,im,m,b);put(c,sp,m,b-(8,20,2,14)[i-2])
            if i in(2,4):put(c,burst,m,b+2)
        elif i==6:put(c,alpha(pillar(B,.55,.95),.85),m,b);put(c,alpha(spark,.8),m,b-26)
        else:put(c,alpha(pillar(A,.2,.9),.6),m,b);put(c,alpha(spark,.45),m,b-32)
        sheet.alpha_composite(c,(i*CW,0))
    sheet.save(D/out,lossless=True,method=6)
surge('Skill009','surge-ally.webp',[(1,2,60,186),(65,0,119,180),(119,0,201,162),(125,179,186,198),(120,164,180,176),(65,182,125,194)])
surge('Skill010','surge-enemy.webp',[(1,2,60,186),(65,0,119,180),(119,0,194,155),(119,155,183,173),(121,173,183,185),(65,182,125,194)])
# 악마 영혼: 눈을 감고 떠올라 눈을 뜬다
s=o('Battle_demonsoul_00');W,H=96,112;sheet=Image.new('RGBA',(W*4,H))
head,openE,half,shut,t1,t2,glow,horn=[s.crop(b) for b in [(2,1,54,59),(55,2,97,49),(98,2,140,49),(55,54,97,97),(141,1,172,48),(141,48,172,96),(6,60,50,110),(97,86,118,126)]]
glow=glow.resize((92,104))
for i in range(4):
    c=Image.new('RGBA',(W,H));put(c,alpha(glow,(.35,.6,.9,1)[i]),48,H-2);put(c,(t1,t2)[i%2].resize((34,48)),50,H-6)
    c.alpha_composite(horn,(12,2));c.alpha_composite(ImageOps.mirror(horn),(W-12-horn.width,2));put(c,head,48,78);e=(shut,half,openE,openE)[i];put(c,e,48,74)
    sheet.alpha_composite(c,(i*W,0))
sheet.save(D/'demon-soul.webp',lossless=True,method=6)
# 열파 카운터 표시: 고양이 귀 영혼
s=o('Skill018');W,H=96,108;sheet=Image.new('RGBA',(W*3,H));glow,body,ring,pupil=[s.crop(b) for b in [(1,1,94,107),(96,0,154,82),(154,1,193,48),(154,49,180,75)]]
for i in range(3):
    c=Image.new('RGBA',(W,H));put(c,alpha(glow,(.5,1,.8)[i]),48,H-1);put(c,body,48,H-14);put(c,ring,48,H-34)
    if i:put(c,pupil.resize((16,16)),48,H-49)
    sheet.alpha_composite(c,(i*W,0))
sheet.save(D/'counter-mark.webp',lossless=True,method=6)
import sys
if len(sys.argv)>1:
    v=Image.new('RGBA',(800,630),(110,150,110,255));y=0
    for n in ('surge-ally','surge-enemy','demon-soul','counter-mark'):
        im=o0=Image.open(D/(n+'.webp')).convert('RGBA');x=0 if n!='counter-mark' else 400
        if n=='counter-mark':y-=o0.height+4
        v.alpha_composite(im,(x,y));y+=im.height+4 if n!='demon-soul' else 116
    v.convert('RGB').save(sys.argv[1])
