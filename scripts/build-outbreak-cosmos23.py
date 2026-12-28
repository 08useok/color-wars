# 위키 원문(reference-sheets/zombie-cosmos2/wiki)에서 우주편 좀비 침공 한 장을 읽는다.  python build-outbreak-cosmos23.py 2
import json,re,sys,glob
ch=int(sys.argv[1]);D='reference-sheets/zombie-cosmos2/wiki/';names=json.load(open(D+'names.json',encoding='utf8'))
KEY={'Dagshund':'dagshund','Zoge':'zoge','Wild Doge':'wilddoge','The Thrillerz':'zthrillerz','Hyppoh':'hyppoh','Star Peng':'starpeng','Helmut Krabbe':'krabbe','Zroco':'zroco','Baa Baa':'baa','Shibalien Elite':'shibalienelite','One Horn':'rhino','LeMurr':'lemurr','Pigge':'pigge','J.J. Jackrabbit':'giantbunny','Zir Zeal':'zirzeal','Znache':'nyororon','Snache':'snache','Those Guys':'guys','Squire Rel':'squirrel','UltraBaaBaa':'ultrabaabaa','Lophiiformes Angaburu':'angaburu','Zang Roo':'zangroo','I.M. Phace':'phace','Sir Seal':'seal','Corporal Weyland':'captainmogu','Shibalien':'shibalien','Zory':'zory','General GreGory':'gregory','Zomboe':'zomboe','Zackie Peng':'zackiepeng','Maawth':'maawth',"Ragin' Gory":'ragingory','Zapy':'zapy',"Li'l Zyclone":'lilzyclone','Formicidaean Ariant':'ariant','Zuche':'zuche','Doge Dark':'darkdog','Kid Tappa':'kidtappa',"Le'Solar":'mamaleboin','Ribbo':'ribbo','Cyberhorn':'cyberx','Metal Hippoe':'metalhippo','Great Angel Chibinel':'chibinel','Zollow':'zbrollow','Shadow Boxer K':'shadowboxer','Celeboodle':'celeboodle','Shy Boy':'shyboy','Scissoroo':'scissorman','Zigge':'zigge','Mistress Celeboodle':'madampoodle','Imperator Sael':'sael','Suidae Piggicus':'piggicus','Mooth':'mooth','Cadaver Bear':'cadaverbear','Kroxo':'kroxo','Ginger Snache':'redsnache','Dread Bore':'zbore','Project A':'painter','Elizabeth the LVIth':'liz56','Coffin Zoge':'coffinzoge','Lord Gravey':'gravey','Kang Roo':'kangaroo','Gabriel':'gabriel','Heavenly Hippoe':'heavenlyhippoe','Gory':'gory','Gory Dark':'gorydark','Gory Black':'gorydark','Angelic Gory':'gonzales','St. Pigge the 2nd':'stpigge','Metal Doge':'metaldoge','Metal One Horn':'metalcyborg','Zamelle':'zcamelle','Cat God':'kamisamaserious','The Cat God':'kamisama',
'Mesocosmocyclone':'ministercyclone','Relic Doge':'ancientdog','Mega Baa Baa':'megabaabaa','Sir Rel':'inglis','B.B.Bunny':'rabbit','Capy':'capy','Ursamajor':'ursamajor','Trolly Blogger':'strayguy','Deathshund':'zdagshund','Croco':'croco','Gardeneel Bros.':'gardeneels','Spacefish Jones':'spaceborg','Axoloty':'looper','Nimoy Bore':'nimoy','Aku Gory':'hellgorilla','Bore':'bore','Commander Ostromeda':'commanderostromeda','Filibuster Obstructa':'filibuster','Galactic Overseer Nyandam':'galaxynyandam','Cli-One':'clione','Final Boss Giga-God':'finalgod'}
num=lambda s:int(s.replace(',',''))
PL={'Zories':'Zory','Gories':'Gory',"Ragin' Gories":"Ragin' Gory",'General GreGories':'General GreGory','Zapies':'Zapy','Thrillerz':'The Thrillerz','Suidae Piggici':'Suidae Piggicus','Angelic Gories':'Angelic Gory','St. Pigge the 2nds':'St. Pigge the 2nd','Aku Gories':'Aku Gory','B.B.Bunnies':'B.B.Bunny'}
def enemy(s):
    s=s.strip()
    for c in (s,PL.get(s),s[:-1] if s.endswith('s') else None,s[:-2] if s.endswith('es') else None):
        if c in KEY: return c
    raise SystemExit('모르는 적 '+s)
def field(x,k):
    m=re.search(r'\|'+k+r'\s*=\s*([\s\S]*?)(?=\n\|[a-zA-Z ]+\d? *=|\n\}\}\n)',x);return m[1].strip() if m else ''
def mags(s):
    d={}
    for a,b in re.findall(r'(?:\{\{Magnification)?\|\s*([^|{}\n]+)\|([^|{}\n]+)',s): d.setdefault(a.strip(),[]).extend(num(v) for v in re.findall(r'([\d,]+)%',b))
    return d
def width(w):
    plain=None
    for n,c in re.findall(r'([\d,]{4,})\s*(?:\(Chapters? ([^)]*)\))?',w):
        if c and str(ch) in c: return num(n)
        if not c: plain=num(n)
    return plain
F=lambda s:[num(v) for v in re.findall(r'([\d,]+)f',s)]
def rows(n,sec,en,bo):
    out=[];hp=100
    for ln in sec.split('\n'):
        t=re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',ln);t=re.sub("'{2,3}",'',t);t=re.sub(r'<[^>]*>','¦',t).strip()
        if not t or t.startswith('{{'): continue
        m=re.match(r'\*+ *When the base reaches ([\d.]+)% HP',t)
        if m: hp=float(m[1]);hp=int(hp) if hp==int(hp) else hp;continue
        if not t.startswith('**'): hp=100
        m=re.match(r'\*+ *(Infinite|\d+) (.+?) spawns?\b(.*)$',t)
        if not m: warn.append((n,'못 읽은 줄',t));continue
        rest=m[3];e=enemy(m[2]);boss='as the boss' in rest;first,_,delay=rest.partition('delay')
        g=(bo.get(e) if boss else None) or en.get(e) or bo.get(e)
        if not g: warn.append((n,'배율 없음',e));continue
        if len(g)>1: warn.append((n,e,g))
        f=F(first);d=F(delay);r=dict(type=KEY[e],mag=g[0],hp=hp,first=f[0] if f else 0)
        if m[1]!='Infinite': r['count']=int(m[1])
        if d: r['delay']=[d[0],d[-1]]
        elif r.get('count')!=1: warn.append((n,'간격 없음',t))
        if boss: r['boss']=True
        out.append(r)
    return out
out=[];warn=[];s=str(ch)
for n,nm in enumerate(names,1):
    x=open(f'{D}{n:02d}.txt',encoding='utf8').read();k='' if ch==1 else s
    get=lambda a:field(x,a+k) or field(x,a)
    b=re.split(r'\n==\s*(?!=)(?:Strategy|Gallery|Trivia|Reference)',x.split('==Battleground==')[1])[0]
    p=re.split(r'\n=+[^=\n]*?Chapters? ([\d, &and]+)[^=\n]*=+',b)
    sec=[p[i+1] for i in range(1,len(p),2) if s in p[i]] or ([p[0]] if ch==1 else [])
    if not sec: warn.append((n,nm,'장 없음'));continue
    r=re.search(r'Cats: (\d+)',get('restriction'))
    if not field(x,'max enemies'+k): warn.append((n,'적 상한 칸 없음(1장 값 사용)'))
    out.append(dict(order=n,en=nm.split(' (')[0],hp=num(re.search(r'[\d,]+',get('enemy castle hp'))[0]),max=int(re.search(r'\d+',get('max enemies'))[0]),limit=int(r[1]) if r else 0,width=width(field(x,'width')),rows=rows(n,sec[0],mags(field(x,'enemies'+k)),mags(field(x,'boss'+k)))))
json.dump(out,open(f'reference-sheets/zombie-cosmos2/parsed-{ch}.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
print(ch,'장',len(out),'맵',sum(len(o['rows']) for o in out),'줄 | 확인할 것',warn)
