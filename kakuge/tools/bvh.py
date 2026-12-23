import sys,numpy as np
def load(p):
    L=open(p).read().split('\n');names=[];par=[];off=[];ch=[];st=[];i=0;cur=-1
    while not L[i].strip().startswith('MOTION'):
        t=L[i].split()
        if t:
            if t[0] in('ROOT','JOINT','End'):names.append(t[1] if t[0]!='End' else names[cur]+'_E');par.append(cur);off.append(None);ch.append([]);st.append(cur);cur=len(names)-1
            elif t[0]=='OFFSET':off[cur]=list(map(float,t[1:4]))
            elif t[0]=='CHANNELS':ch[cur]=t[2:]
            elif t[0]=='}':cur=st.pop()
        i+=1
    n=int(L[i+1].split()[1]);dt=float(L[i+2].split()[-1]);M=np.array([list(map(float,l.split())) for l in L[i+3:i+3+n] if l.strip()])
    P=np.zeros((len(M),len(names),3));R=[None]*len(names);c=0
    def rot(a,x):
        a=np.radians(a);C,S=np.cos(a),np.sin(a);O=np.zeros_like(C);I=np.ones_like(C)
        m={'X':[[I,O,O],[O,C,-S],[O,S,C]],'Y':[[C,O,S],[O,I,O],[-S,O,C]],'Z':[[C,-S,O],[S,C,O],[O,O,I]]}[x];return np.moveaxis(np.array(m),2,0)
    for j in range(len(names)):
        r=np.tile(np.eye(3),(len(M),1,1));o=np.tile(np.array(off[j]),(len(M),1))
        for q in ch[j]:
            if 'position' in q:o[:,'XYZ'.index(q[0])]+=M[:,c]
            else:r=r@rot(M[:,c],q[0])
            c+=1
        if par[j]<0:P[:,j]=o;R[j]=r
        else:P[:,j]=P[:,par[j]]+np.einsum('nij,nj->ni',R[par[j]],o);R[j]=R[par[j]]@r
    return names,P,dt
if __name__=='__main__':
    for f in sys.argv[1:]:
        n,P,dt=load(f);ix=n.index;h=P[:,ix('Hips')];w={s:P[:,ix(s+'Hand')] for s in('Left','Right')};sh={s:P[:,ix(s+'Arm')] for s in w}
        print(f,len(P),dt,'root travel',np.ptp(h,0).round(1))
        if 'box' or 1:
            for s in w:
                e=np.linalg.norm(w[s]-sh[s],axis=1);e/=e.max();pk=[t for t in range(30,len(e)-30) if e[t]>.93 and e[t]==e[t-30:t+31].max()];print(' ',s,'ext pct',np.percentile(e,[5,50,95]).round(2),'peaks',len(pk),pk[:14])
    print(n)
