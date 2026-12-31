#!/usr/bin/env python3
"""生成 desk/（学习工作台）。用法：python3 _tools/desk/build.py。内容复用 _tools/review/data.json。"""
import json,sys,re,pathlib,hashlib
H=pathlib.Path(__file__).resolve().parent; ROOT=H.parent.parent; R=H.parent/"review"; sys.path.insert(0,str(H))
import content_cn as cn, ju
from plan_pdf import PLAN,PAPER
d=json.load(open(R/"data.json"))
yw=[]
for i,u in enumerate(d["yw"],1):
    words=[]
    for w,p in cn.WORDS[i]:
        s=ju.JU[i][w]; assert s.count(w)==1,(w,s); words.append([w,p,s])
    assert len(ju.JU[i])==len(words)
    duo=u["duo"]+[[z,w,p,next(x[3] if x[2]==p else x[2] for x in u["duo"] if x[0]==z)] for z,p,w in cn.DUOX.get(i,[])]
    for x in cn.XZ[i]: assert x[2] in x[0] and x[0] in cn.XZW,x
    poems=[list(cn.SHI[k]) for k in cn.UPOEM.get(i,[])]+u["shi"]
    yw.append(dict(id=u["id"],no=u["no"],xie=u["xie"],words=words,duo=duo,xing=u["xing"],xz=cn.XZ[i],jiang=u["jiang"],poems=poems,ju=cn.JU.get(i,[])))
sx=[{k:u[k] for k in("id","no","name","traps","base","plus")} for u in d["sx"]]
en=[{k:u[k] for k in("id","no","name","frame","traps","words","sents")} for u in d["en"]]
lb=(R.parent/"src/lb.html").read_text(); m=json.loads(re.search(r"const EMOMAP = (\{.*?\});",lb,re.S).group(1))
pts=(H/"points.js").read_text(); emo=dict(re.findall(r'(\w+):"([^"]+)"',re.search(r"const EMO=\{(.*?)\};",pts,re.S).group(1)))
get=lambda e:m.get(e) or m.get(e.replace("\ufe0f","")) or m.get(e+"\ufe0f")
img={}
for w,e in emo.items():
    if get(e) and (ROOT/f"assets/w3d/{get(e)}.webp").exists(): img[w]=get(e)
    else: print("没有图：",w,e)
D=dict(yw=yw,sx=sx,en=en,xzw=cn.XZW,allju=[s for v in cn.JU.values() for s in v],img=img,pdf=PLAN,paper=PAPER)
pts=re.sub(r"const EMO=\{.*?\};\n","",pts,flags=re.S)
t=json.load(open(R/"tokens.json")); day,night=[],[]
def walk(o):
    if isinstance(o,dict):
        if "name" in o and "value" in o:
            v=o["value"]
            if isinstance(v,dict): day.append(f"--{o['name']}:{v['day']}"); night.append(f"--{o['name']}:{v.get('night',v['day'])}")
            else: day.append(f"--{o['name']}:{v}")
        else: [walk(x) for x in o.values()]
    elif isinstance(o,list): [walk(x) for x in o]
walk(t); f=t["type"]["families"]
css=":root{"+";".join(day)+f";--font-ui:{f['ui']};--font-en:{f['en']}}}\n[data-theme=night]{{"+";".join(night)+"}\n"+(R/"xy.css").read_text()+(H/"app.css").read_text()
js="const D="+json.dumps(D,ensure_ascii=False,separators=(",",":")).replace("</","<\\/")+";\n"+(H/"gen_math.js").read_text()+pts+(H/"app.js").read_text()
out=ROOT/"desk"; out.mkdir(exist_ok=True); ver=hashlib.sha1((css+js).encode()).hexdigest()[:10]
for p in out.glob("desk.*"): p.unlink()
(out/f"desk.{ver}.css").write_text(css.replace("../../assets/","../assets/")); (out/f"desk.{ver}.js").write_text(js)
for kid,short in (("xinyuan","心远"),("youran","悠然")):
    (out/kid).mkdir(exist_ok=True)
    (out/kid/"index.html").write_text(f'''<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="{short}学习"><meta name="robots" content="noindex">
<link rel="apple-touch-icon" href="../../assets/icon-{kid}.png"><title>{short}的学习工作台</title><link rel="stylesheet" href="../desk.{ver}.css"></head>
<body ontouchstart=""><div id="scene" class="xy-scene"></div><div id="app"></div><div id="paper"></div><div id="toast" role="status"></div>
<script>const KID={{id:"{kid}",short:"{short}"}};</script><script src="../desk.{ver}.js"></script></body></html>''')
print("ok",ver,sum(len(u["words"]) for u in yw),"个词",len(img),"张图")
