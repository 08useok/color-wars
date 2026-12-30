# 위키 애니메이션 자료(NNN_e.json) → 굽기 도구가 읽는 NNN-a(글 묶음)·NNN-c.png. 기존 063-a로 변환이 맞는지 먼저 확인한다.
import json,shutil,sys
def conv(p):
    d=json.load(open(p,encoding='utf-8-sig'))
    txt=lambda rows:'\n'.join(','.join(str(v) for v in r) for r in rows).lstrip('\ufeff')
    out=[txt(d['imgcut']),txt(d['mamodel'])]+[txt(m['data']) for m in d['maanim']]
    return out
norm=lambda a:[s.strip().replace('\ufeff','').replace('\r','').split('\n') for s in a]
R='reference-sheets/content106/raw/063'
a,b=norm(conv(R+'_e.json')),norm(json.load(open(R+'-a',encoding='utf8')))
print('묶음',len(a),len(b),'같음',[x==y for x,y in zip(a,b)])
if a!=b:
    for x,y in zip(a,b):
        for i,(p,q) in enumerate(zip(x,y)):
            if p!=q:print(i,repr(p)[:90],repr(q)[:90]);break
    sys.exit('변환이 기존 자료와 다름')
# 인자가 없으면 침공 적 2종, 있으면 <폴더> <번호...>
D=(sys.argv[1] if len(sys.argv)>1 else 'reference-sheets/zombie-cosmos3')+'/raw/'
for n in sys.argv[2:] or('654','723'):
    json.dump(conv(D+n+'_e.json'),open(D+n+'-a','w',encoding='utf8'),ensure_ascii=False);shutil.copy(D+n+'_e.png',D+n+'-c.png');print(n,'변환')
