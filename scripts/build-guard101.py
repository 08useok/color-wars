# 워프 문·베리어·악마 실드·파동 스토퍼 그림: 원작 부품 시트(assets/guard101/Skill002·014.png, assets/status101/Skill000.png)로 만든다.
# 베리어·실드 시트는 96×96 칸 5개: 0=맞음, 1~4=깨짐. '-pierce'는 브레이커로 부술 때(번쩍인 뒤 더 멀리 흩어진다). 흩어지는 방향은 직접 정했다.
from pathlib import Path
from PIL import Image
import numpy as np
from scipy import ndimage as nd
R=Path(__file__).resolve().parents[1]/'assets';D=R/'guard101';C=96;N=5
o=lambda p:Image.open(p).convert('RGBA')
def fade(im,k):im=im.copy();im.putalpha(im.getchannel('A').point(lambda v:int(v*k)));return im
def white(im,k):
    a=np.array(im).astype(float);a[:,:,:3]=a[:,:,:3]*(1-k)+255*k;return Image.fromarray(a.astype('uint8'))
def paste(c,im,cx,cy):
    t=Image.new('RGBA',(C*3,C*3));t.alpha_composite(im,(round(C+cx-im.width/2),round(C+cy-im.height/2)));c.alpha_composite(t.crop((C,C,C*2,C*2)))
def sheet(name,hit,pieces,spread,flash):
    s=Image.new('RGBA',(C*N,C));f=[]
    c=Image.new('RGBA',(C,C));paste(c,hit,C/2,C/2);f.append(c)
    for i in range(1,N):
        c=Image.new('RGBA',(C,C));k=(i-1)/(N-2)
        for im,x,y in pieces:
            im=im.rotate((-1 if x<0 else 1)*k*spread*22,expand=True,resample=2)if i>1 else im
            paste(c,fade(white(im,flash if i==1 else 0),1-k*.75),C/2+x*(1+k*spread),C/2+y*(1+k*spread)+k*k*14)
        f.append(c)
    for i,c in enumerate(f):s.alpha_composite(c,(i*C,0))
    s.save(D/(name+'.webp'),lossless=True,method=6);return s
s=o(D/'Skill002.png')
for n,b in(('warp-blue',(4,2,134,22)),('warp-orange',(4,26,134,46))):s.crop(b).save(D/(n+'.webp'),lossless=True,method=6)
q=.9;scale=lambda im,k:im.resize((round(im.width*k),round(im.height*k)),1)
P=[(scale(s.crop(b),q),x*q,y*q)for b,x,y in(((178,2,218,53),-19,-25),((219,1,254,52),19,-25),((178,57,218,106),-19,25),((220,55,254,104),19,25))]
hit=s.crop((2,50,46,114)).resize((66,92),1)
A=[sheet('barrier',hit,P,.45,0),sheet('barrier-pierce',hit,P,.9,.75)]
t=o(D/'Skill014.png');crack=t.crop((58,1,113,96));a=np.array(crack);l,n=nd.label(a[:,:,3]>150);big=[i for i in range(1,n+1)if(l==i).sum()>25]
idx=nd.distance_transform_edt(~np.isin(l,big),return_distances=False,return_indices=True);near=l[tuple(idx)];Q=[]
for i in big:
    m=a.copy();m[near!=i]=0;box=Image.fromarray(m).getbbox();Q.append((Image.fromarray(m).crop(box),(box[0]+box[2])/2-crack.width/2,(box[1]+box[3])/2-crack.height/2))
hit=t.crop((1,1,57,96))
A+=[sheet('shield',hit,Q,.6,0),sheet('shield-pierce',hit,Q,1.2,.8)]
z=o(R/'status101/Skill000.png');h=fade(z.crop((1,185,78,251)),.45);h.alpha_composite(z.crop((1,115,78,181)));h.save(D/'wave-stop.webp',lossless=True,method=6)
if __import__('sys').argv[1:]:
    v=Image.new('RGBA',(C*N*2,C*5*2),(110,150,110,255))
    for i,m in enumerate(A):v.alpha_composite(m.resize((m.width*2,C*2),0),(0,i*C*2))
    v.alpha_composite(h.resize((154,132),0),(0,C*8));v.save(__import__('sys').argv[1])
