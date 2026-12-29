"""big pictures for the menus: A_<id> standing, T_<id> in action (native size of the drawings)
usage: python3 arts.py <art dir>"""
import sys,os,numpy as np
from PIL import Image
from scipy import ndimage as nd
from multiprocessing import Pool
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
sys.argv=[sys.argv[0],sys.argv[1]]
from assets import C,D,OUT
T={'k':'30','n':'12','m':'23','a':'12','i':'30','e':'13','o':'11','r':'30','p':'30','y':'11'}
def one(q):
    n,k,p=q;im=Image.open(f'{D}cut5/{C[n][0]}{p}.png').convert('RGBA');im=im.crop(im.getbbox());a=np.asarray(im).copy();al=a[...,3]/255.
    i=nd.distance_transform_edt(al<.5,return_distances=False,return_indices=True);a[...,:3]=np.where((al>.95)[...,None],a[...,:3],a[...,:3][i[0],i[1]])
    f=f'{OUT}{k}_{n}.webp';Image.fromarray(a).save(f,quality=90,method=6);return k+n,im.size,os.path.getsize(f)//1024
if __name__=='__main__':
    with Pool(4) as p:print(p.map(one,[(n,k,'00' if k=='A' else T[n]) for n in C for k in'AT']))
