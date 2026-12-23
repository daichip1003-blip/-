"""Build the single-file game. usage: python3 build.py <dir holding the source fonts>"""
import base64,json,os,re,subprocess,sys,tempfile
R=os.path.dirname(os.path.abspath(__file__));A=R+'/assets/';S=R+'/src/';rd=lambda p:open(p,encoding='utf8').read()
b64=lambda p:base64.b64encode(open(p,'rb').read()).decode()
html=rd(S+'index.html');code='\n'.join(rd(S+f) for f in('gfx.js','vfx.js','rig.js','fight.js','shadow.js','heroes.js','nasu.js','run.js','meta.js','look.js','loop.js','sp.js','ui.js'))
if len(sys.argv)>1:
    D=sys.argv[1];jp=''.join(sorted(set(re.findall(r'[^\x00-\x7f]',html+code))))+''.join(map(chr,range(32,127)))+'ー、。！？…「」・／'
    for fam,p in(('NJ','fnt/ttf/NotoSansJP_900Black.ttf'),('NS','fnt/ttf/NotoSerifJP_900Black.ttf'),('DG','fonts/dela-gothic-one.ttf'),('RG','fonts/reggae-one.ttf')):
        subprocess.run([sys.executable,'-m','fontTools.subset',D+'/'+p,'--text='+jp,'--flavor=woff2','--layout-features=kern','--output-file='+A+fam+'.woff2'],check=True)
    open(A+'AN.woff2','wb').write(open(D+'/fnt/anton/package/files/anton-latin-400-normal.woff2','rb').read())
fonts=''.join(f"@font-face{{font-family:{f};src:url(data:font/woff2;base64,{b64(A+f+'.woff2')}) format('woff2');font-weight:1 1000}}\n" for f in('NJ','NS','DG','RG','AN'))
im={f[:-5]:'data:image/webp;base64,'+b64(A+f) for f in sorted(os.listdir(A)) if f.endswith('.webp')}
sp=json.loads(rd(A+'sprites.json'))
for c in'maie':
    j=json.loads(rd(A+c+'.json'));sp['_']['stride'][c]=j.pop('_s');sp.update(j)
data={'im':im,'sp':sp,'rig':json.loads(rd(A+'rig.json')),'aj':json.loads(rd(A+'audio.json')),'au':{k:b64(A+k+'.mp3') for k in('sfx','battle','gold','menu')}}
out=html.replace('/*FONTS*/',fonts).replace('/*DATA*/','const DATA='+json.dumps(data,separators=(',',':'),ensure_ascii=False)+';').replace('/*CODE*/',code)
open(R+'/index.html','w',encoding='utf8').write(out);print(len(out)//1024,'KB')
# the phone edition: same game, one switch
sp=out.replace('/*MB*/0','1',1).replace('initial-scale=1,user-scalable=no">','initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="theme-color" content="#07040f">',1).replace('<title>俺らの格ゲー（仮）</title>','<title>俺らの格ゲー（仮）スマホ版</title>',1)
assert sp!=out;open(R+'/sp.html','w',encoding='utf8').write(sp);print('sp',len(sp)//1024,'KB')
