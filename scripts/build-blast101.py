# 폭파·소파동 그림: 원작 시트(assets/blast101/Skill0NN.png)를 webp로 바꾼다. 폭파는 8장(위아래 번갈아)을 한 줄로 늘어놓는다.
from pathlib import Path
from PIL import Image
D=Path(__file__).resolve().parents[1]/'assets/blast101';o=lambda n:Image.open(D/(n+'.png')).convert('RGBA')
s=o('Skill021');W,H=96,97;c=Image.new('RGBA',(W*8,H));cx=[47,50,145,144,239,239,335,335]
for i,x in enumerate(cx):c.alpha_composite(s.crop((x-48,(i%2)*97,min(383,x+48),(i%2)*97+97)),(i*W,0))
c.save(D/'blast-ally.webp',lossless=True,method=6)
o('Skill012').save(D/'mini-wave-ally.webp',lossless=True,method=6);o('Skill013').save(D/'mini-wave-enemy.webp',lossless=True,method=6)
