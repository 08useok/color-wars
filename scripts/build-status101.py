# 상태 아이콘: 원작 부품 시트(assets/status101/Skill000·003·011.png)를 짜 맞춰 webp 한 장씩으로 만든다.
# 정지=시계, 느리게=달리는 사람+파란 화살표, 공격력 다운=칼+파란 화살표, 저주=소용돌이 도깨비불(아군 초록, 적 노랑). 저주는 두 장이 번갈아 흔들린다.
from pathlib import Path
from PIL import Image
D=Path(__file__).resolve().parents[1]/'assets/status101';o=lambda n:Image.open(D/(n+'.png')).convert('RGBA')
s=o('Skill000');P={'clock':(2,1,44,49),'hand1':(47,0,53,12),'hand2':(52,0,59,14),'run':(60,1,98,40),'sword':(2,53,30,111),'down':(82,64,126,122)}
p=lambda k:s.crop(P[k])
def save(c,n):c.save(D/(n+'.webp'),lossless=True,method=6)
def new():return Image.new('RGBA',(64,64))
c=new();k=p('clock').resize((55,63),1);c.alpha_composite(k,(4,0))
for h,a in(('hand1',-55),('hand2',0)):
    t=Image.new('RGBA',(64,64));m=p(h);t.alpha_composite(m,(32-m.width//2,38-m.height));c.alpha_composite(t.rotate(a,center=(32,37),resample=3))
save(c,'freeze')
c=new();m=s.crop((130,64,192,109));c.alpha_composite(m,(1,9));save(c,'survive')# 살아남는다=근육맨
c=new();m=p('sword');m=m.resize((round(m.width*60/58),60),1);c.alpha_composite(m,(6,2));c.alpha_composite(s.crop((35,54,79,112)).resize((33,44),1),(31,2));save(c,'strengthen')# 공격력 업=칼+주황 화살표
for n,a in(('slow','run'),('weaken','sword')):
    c=new();m=p(a);r=min(44/m.width,60/m.height);m=m.resize((round(m.width*r),round(m.height*r)),1);c.alpha_composite(m,(0 if a=='run' else 6,2))
    d=p('down').resize((33,44),1);c.alpha_composite(d,(31,20));save(c,n)
for src,n in(('Skill003','curse-ally'),('Skill011','curse-enemy')):
    t=o(src);sheet=Image.new('RGBA',(128,64));ball,swirl=t.crop((1,53,38,90)),t.crop((1,92,22,115))
    for i,b in enumerate(((1,1,28,26),(1,27,19,51))):
        f=t.crop(b);c=new();c.alpha_composite(f,(19 if i==0 else 24,2));c.alpha_composite(ball,(13,24));c.alpha_composite(swirl,(21,31));sheet.alpha_composite(c,(i*64,0))
    save(sheet,n)
v=Image.new('RGBA',(128*5,128),(110,150,110,255))
if __import__('sys').argv[1:]:
    for i,n in enumerate(('freeze','slow','weaken','curse-ally','curse-enemy')):
        m=Image.open(D/(n+'.webp')).convert('RGBA');v.alpha_composite(m.resize((m.width*2,m.height*2),0).crop((0,0,128,128)) ,(i*128,0));v.alpha_composite(m.crop((0,0,64,64)).resize((20,20),1),(i*128,108))
    v.save(__import__('sys').argv[1])
