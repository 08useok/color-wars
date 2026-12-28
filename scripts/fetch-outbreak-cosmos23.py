# 원작 위키의 우주편 좀비 침공 문서(1~3장 공용)를 순서대로 받아 둔다. 다음 맵은 문서의 next stage 링크를 따라간다.
import urllib.parse,urllib.request,re,json,time,sys,os
out='reference-sheets/zombie-cosmos2/wiki';nm='Earth (Cats of the Cosmos)/Outbreak';names=[]
while nm and len(names)<50:
    u='https://battlecats.miraheze.org/w/index.php?title='+urllib.parse.quote(nm)+'&action=raw'
    x=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'enemy-anim baker'}),timeout=30).read().decode('utf8')
    names.append(nm);open(f'{out}/{len(names):02d}.txt','w',encoding='utf8').write(x)
    m=re.search(r'\|next stage\s*=\s*\[\[([^\]|]+)',x);nm=m[1].strip().replace('_',' ') if m else None;time.sleep(.15)
json.dump(names,open(out+'/names.json','w',encoding='utf8'),ensure_ascii=False,indent=0);print(len(names),names[-1])
