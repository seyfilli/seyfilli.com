# Build web media from _raw into public/media. Images -> webp (1600 + 800), crops applied where noted.
import sys, os, subprocess
from PIL import Image
R, P = '_raw', 'public/media'
def img(src, dst, crop=None, w=1600):
    im = Image.open(os.path.join(R, src)).convert('RGB')
    if crop:  # crop=(l,t,r,b) as fractions to remove
        W, H = im.size; l, t, r, b = crop
        im = im.crop((int(W*l), int(H*t), int(W*(1-r)), int(H*(1-b))))
    os.makedirs(os.path.dirname(os.path.join(P, dst)), exist_ok=True)
    for ww, suf in ((w, ''), (800, '-s')):
        x = im.copy(); 
        if x.width > ww: x = x.resize((ww, round(x.height*ww/x.width)), Image.LANCZOS)
        x.save(os.path.join(P, dst + suf + '.webp'), 'WEBP', quality=80, method=6)
    print(dst, im.size)
STEAM = (0, 0, 0, 0.075)
jobs = [
 ('pitstop/menu.png','kaopit/menu',None), ('pitstop/menu-clean.png','kaopit/menu-clean',(0,0,0,0)),
 ('pitstop/pit-1.png','kaopit/pit-1',STEAM), ('pitstop/pit-2.png','kaopit/pit-2',STEAM),
 ('pitstop/director-1.png','kaopit/director',STEAM), ('pitstop/press_ask.png','kaopit/press',STEAM),
 ('pitstop/g5_bench_tighten.png','kaopit/bench',STEAM), ('pitstop/g6_thief.png','kaopit/thief',STEAM),
 ('erp/after-mekan.png','perde-erp/olculer',None), ('erp/sip-ozet-1.png','perde-erp/ozet',None),
 ('linkedin/erp-1.jpg','perde-erp/dashboard',None),
 ('linkedin/ikbal-1.jpg','ikbal-perde/ai-oda',None), ('ikbal/home/full.png','ikbal-perde/full',None),
 ('linkedin/kick-1.jpg','kick/kapak',None),
 ('linkedin/kiosk-1.jpg','pratik/kiosk',None), ('linkedin/gitex-1.jpg','pratik/gitex',None), ('linkedin/ivr-1.jpg','pratik/ivr-459',None),
 ('linkedin/gdg-kahvalti-1.jpg','yolculuk/gdg-ekip',None), ('linkedin/gdg-lead-1.jpg','yolculuk/gdg-sertifika',None),
 ('linkedin/devcloud-1.jpg','yolculuk/devcloud',None), ('linkedin/gitex2-1.jpg','yolculuk/gitex-rozet',None), ('linkedin/greenity-1.jpg','yolculuk/greenity',None),
]
for s, d, c in jobs: img(s, d, c)
