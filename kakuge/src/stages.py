"""Stage paintings from the uploads. usage: python3 -I src/stages.py <upload dir>"""
import os,sys
from PIL import Image,ImageFilter
U=sys.argv[1];O=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/assets/'
for n,f in enumerate(['0e7806e8','dcb1d3c4','3db9d9cc','20cc7116','2c633b79','38fcdc9d','ace941e4'],1):
    i=Image.open(f'{U}/{f}-image.jpg').convert('RGB')
    if n==4: # the shop curtain carries letters that mean nothing: keep the cloth, lose the letters
        k=i.width/2000;b=tuple(int(v*k) for v in(1394,452,1470,520));c=i.crop(b);m=Image.new('L',c.size,0);m.paste(255,(8,8,c.width-8,c.height-8));i.paste(c.filter(ImageFilter.MedianFilter(41)).filter(ImageFilter.GaussianBlur(5)),b,m.filter(ImageFilter.GaussianBlur(5)))
    i=i.crop((0,0,i.width,round(i.width*9/16))).resize((2400,1350),Image.LANCZOS);p=f'{O}stage{n}.webp';i.save(p,quality=80,method=6);print(n,os.path.getsize(p)//1024,'KB')
