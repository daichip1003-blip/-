"""Build the game. usage: python3 build.py [dir holding the source fonts] [--single]
index.html (PC) and sp.html (phone) share the packs in data/: base = pictures every screen needs, snd = sound, c_<id> = one fighter, g_<n> = one stage.
A fighter's pack is fetched only when that fighter is needed. --single also writes one.html / one_sp.html with everything inside."""
import base64,json,os,re,subprocess,sys
R=os.path.dirname(os.path.abspath(__file__));A=R+'/assets/';S=R+'/src/';rd=lambda p:open(p,encoding='utf8').read()
b64=lambda p:base64.b64encode(open(p,'rb').read()).decode();single='--single' in sys.argv;args=[a for a in sys.argv[1:] if a[0]!='-']
IDS='kmaieorpynHBUDJQLVXWZF';HOLD='-' # HOLD: a fighter whose files are to be left out (take it out of IDS and of HERO in meta.js as well)
html=rd(S+'index.html').replace('/*CSS*/',rd(S+'ui.css')+rd(S+'ui2.css')).replace('/*RELAY*/',rd(S+'relay.js'));code='\n'.join(rd(S+f) for f in('diag.js','gfx.js','vfx.js','flame.js','rig.js','motion.js','fight.js','shadow.js','heroes.js','heroes2.js','moves.js','supers.js','pals.js','pals2.js','pals3.js','pals4.js','pals5.js','nasu.js','poses.js','foes.js','sculpt.js','show.js','run.js','meta.js','look.js','skin.js','loop.js','rank.js','day.js','acc.js','peers.js','net.js','sp.js','ghost.js','oni.js','foepic.js','figure.js','ui.js','craft.js','plume.js','clash.js','secret.js','event.js','shin.js','chat.js','quick.js','wheel.js','brawl.js','floor.js','qr.js','bnet.js','kofx.js','roles.js','pieces.js','watch.js','mirror.js','speaker.js','dice.js','crest.js','tween.js','play.js','grow.js','friend.js','gift.js','news.js'))
if args:
    D=args[0];jp=''.join(sorted(set(re.findall(r'[^\x00-\x7f]',html+code))))+''.join(map(chr,range(32,127)))+'ー、。！？…「」・／'+''.join(map(chr,[*range(0x3041,0x3097),*range(0x30a1,0x30fb)]))+'　☆★♪〜＆＋＝'
    for fam,p in(('NJ','fnt/ttf/MPLUS1_900Black.ttf'),('NS','fnt/ttf/NotoSerifJP_900Black.ttf'),('RG','fonts/reggae-one.ttf')):
        subprocess.run([sys.executable,'-m','fontTools.subset',D+'/'+p,'--text='+jp,'--flavor=woff2','--layout-features=kern','--output-file='+A+fam+'.woff2'],check=True)
    open(A+'AN.woff2','wb').write(open(D+'/fnt/anton/package/files/anton-latin-400-normal.woff2','rb').read())
for f in os.listdir(A+'ui'):html=html.replace('/*'+f[:-5]+'*/','data:image/webp;base64,'+b64(A+'ui/'+f))   # frames of the bars, inside the CSS
fonts=''.join(f"@font-face{{font-family:{f};src:url(data:font/woff2;base64,{b64(A+f+'.woff2')}) format('woff2');font-weight:1 1000}}\n" for f in('NJ','NS','RG','AN'))
# everybody stands about as tall as the others; only the two big ones are bigger
SZ={'m':1.055,'o':1.045,'a':1.06,'H':.965,'B':.945,'U':.98,'p':1.015}
def RG(s):
    r=json.loads(s);g=json.loads(rd(A+'foerig.json'));r['j'].update(g['j']);r['e'].update(g['e']);f=lambda v,k:[f(q,k)for q in v]if isinstance(v,list)else v if v<=-900 or v>=900 else round(v*k)
    r['e']={}   # the outlines come from mask.py now
    for t in('j','e'):
        for q in r[t]:
            if q[0]in SZ:r[t][q]=f(r[t][q],SZ[q[0]])
    return json.dumps(r,separators=(',',':'))
sp=json.loads(rd(A+'sprites.json'));sp['_']['stride']={}
for c in IDS:
    j=json.loads(rd(A+c+'.json'));k=SZ.get(c,1);sp['_']['stride'][c]=round(j.pop('_s')*k,1)
    for q in j.values():
        for z in('w','h','ax'):q[z]=round(q[z]*k,1)
    sp.update(j)
MSK=None
FID='zdtslwhqfMYSubcxjvgCTNG'
fj=json.loads(rd(A+'foe.json'));sp['_']['stride'].update(fj.pop('_s'));sp.update(fj)   # the shadows with pictures
FX4={n:c for c,l in re.findall(r"(\w):\[([^\]]*)\]",re.search(r'const FXC=\{(.*?)\};',open('src/sculpt.js').read()).group(1)) for n in re.findall(r"'(\w+)'",l)}   # their own effects travel with the fighter
own=lambda k:'W' if re.match(r'^W(U|h\d\d)$',k) else FX4[k[2:]] if k[:2]=='v_' and k[2:] in FX4 else k[0] if re.match(r'^['+IDS+FID+r'][wABC]?\d\d(_n)?$',k) else None
from mask import masks
MSK,CEL=masks(A,sp)
mk=lambda c:'MK_('+J({k:v for k,v in MSK.items() if k[0]==c})+','+J({k:v for k,v in CEL.items() if k[0]==c})+');'
for q in sp.values():q.pop('c',0)   # nothing bends any more
PO={c:{} for c in IDS if c not in 'kn'};P={c:{} for c in IDS+FID};base={};late={};foe={};oni={};plm={}   # late = the big menu pictures, fetched after the title is up
LFX=set(re.findall(r"'(\w+)'",re.search(r'LFX=\[([^\]]*)\]',open('src/sculpt.js').read()).group(1)))   # what ひでいち borrows goes along with him too
for f in sorted(os.listdir(A)):
    if f.endswith('.webp') and not re.match(r'stage\d|b[rcvsnhx]_',f) and own(f[:-5])!=HOLD and not re.match(r'(A_|T_|b|u_e)'+HOLD+r'\.|'+HOLD+r'w?\d',f):k=f[:-5];(PO[k[2]] if re.match(r'[AT]_.$',k) and k[2] in PO else P[own(k)] if own(k) else plm if k[:2]=='w_' else oni if k[:3]=='u_o' else late if re.match(r'u_(e|b|r|l[012]|l3o)',k) else foe if k[:2]=='e_' else base)[k]=b64(A+f)
for n in sorted(LFX):P['y']['v_'+n]=b64(A+'v_'+n+'.webp')
J=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False)
os.makedirs(R+'/data',exist_ok=True);packs={'base':'var DATA={im:{},au:{},ms:{},sd:{}};function MK_(o,c){Object.assign(DATA.ms,o);Object.assign(DATA.sd,c)}\nfunction PACK(o){for(var k in o)DATA.im[k]="data:image/webp;base64,"+o[k]}\nDATA.sp='+J(sp)+';\nDATA.rig='+RG(rd(A+'rig.json'))+';\nDATA.aj='+rd(A+'audio.json')+';\nPACK('+J(base)+');','snd':'DATA.au='+J({k:b64(A+k+'.mp3') for k in('sfx','battle','gold','menu')})+';'}
packs['peer']=rd(A+'peerjs.min.js')   # MIT, only loaded on the plain web page
packs['u']='PACK('+J(late)+');';packs['w']='PACK('+J(plm)+');';packs['e']='PACK('+J(foe)+');';packs['o']='PACK('+J(oni)+');DATA.ao='+J({k:b64(A+k+'.mp3') for k in('oni','onib')})+';';packs['y']='DATA.ay='+J({'nasu':b64(A+'nasu.mp3')})+';'   # e = the shadows
for c in IDS:packs['c_'+c]='PACK('+J(P[c])+');'+mk(c)
for c in PO:packs['a_'+c]='PACK('+J(PO[c])+');'   # the portraits of one fighter
for c in FID:packs['f_'+c+'_'*c.isupper()]='PACK('+J(P[c])+');'+mk(c)
for f in sorted(os.listdir(A)):
    m=re.match(r'stage(\d)\.webp$',f)
    if m:packs['g_'+m[1]]='PACK('+J({'stage'+m[1]+x:b64(A+'stage'+m[1]+x+'.webp') for x in('','f','s')})+');'
for q in 'rcvsnh':packs['g_b'+q]='PACK('+J({f[:-5]:b64(A+f) for f in sorted(os.listdir(A)) if f.startswith('b'+q+'_')})+');'   # the pieces of the brawl's places: the sky, the city, the fire
packs['g_bx']='PACK('+J({f[:-5]:b64(A+f) for f in sorted(os.listdir(A)) if f.startswith('bx_') and f!='bx_res.webp'})+');';packs['g_bxr']='PACK('+J({'bx_res':b64(A+'bx_res.webp')})+');'   # the painted pieces of the brawl, and the hall with the four steps
for k,v in packs.items():open(f'{R}/data/{k}.js','w',encoding='utf8').write(v)
print({k:len(v)//1024 for k,v in packs.items()},'KB, all',sum(map(len,packs.values()))//1024)
page=html.replace('/*FONTS*/',fonts)
# the page looks at the device itself (MB in gfx.js), so both files are the same game under two names
# the PC page also reaches the rooms of the phone page's link, so friends may open either one
LINK='https://claude.ai/artifact/EdxUaQC5u2qYSMBpNuvhfJ'
phone=lambda h:h.replace('<title>俺格</title>','<title>俺格 スマホ版</title>',1)
pc=lambda h:h.replace("const VIA='';","const VIA='"+LINK+"';",1)
import hashlib,time
BV=hashlib.sha256((page+code+''.join(packs[k] for k in sorted(packs))).encode()).hexdigest()[:8];t=time.gmtime(time.time()+9*3600);BD=f'{t.tm_mon}/{t.tm_mday} {t.tm_hour}:{t.tm_min:02}'
open(R+'/ver.txt','w').write(BV)
def emit(name,packed):
    h=page.replace('<!--DATA-->',packed);h=h.replace('/*CODE*/',code.replace('/*BV*/',BV).replace('/*BD*/',BD))
    for f,o in((name+'.html' if name!='index' else 'index.html',pc(h)),({'index':'sp.html','one':'one_sp.html'}[name],phone(h))):open(R+'/'+f,'w',encoding='utf8').write(o);print(f,len(o)//1024,'KB')
emit('index',"<script>document.write('<script src=\"data/base.js'+(/github\\.io$/.test(location.hostname)?'?v="+BV+"':'')+'\"><\\/script>')</script>")
if single:emit('one',''.join('<script>'+packs[k]+'</script>' for k in packs)+'<script>var ONE=1</script>')
