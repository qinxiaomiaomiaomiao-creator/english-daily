#!/usr/bin/env python3
"""生成 review/（期末复习页）。用法：python3 _tools/review/build.py <en_src.json>（只在英语内容变化时要传；平时用 en.json）。"""
import json,sys,os,re,pathlib
H=pathlib.Path(__file__).resolve().parent; ROOT=H.parent.parent; sys.path.insert(0,str(H))
import content_math, content_yw, content_en, plan
content_math.check()
def pin(w):
    if w in content_yw.PY: return content_yw.PY[w]
    from pypinyin import pinyin
    return " ".join(p[0] for p in pinyin(w))
if len(sys.argv)>1: json.dump(content_en.build(sys.argv[1]),open(H/"en.json","w"),ensure_ascii=False,indent=0)
en=json.load(open(H/"en.json"))
yw=[{**u,"ting":[[w,pin(w)] for w in u["ting"].split()]} for u in content_yw.YW]
sx=[{**u,"base":[{k:q[k] for k in "qaow"} for q in u["base"]],"plus":[{k:q[k] for k in "qaow"} for q in u["plus"]]} for u in content_math.MATH]
D=dict(yw=yw,sx=sx,en=en,plan=plan.plan()); json.dump(D,open(H/"data.json","w"),ensure_ascii=False)
t=json.load(open(H/"tokens.json")); day,night=[],[]
def walk(o):
    if isinstance(o,dict):
        if "name" in o and "value" in o:
            v=o["value"]
            if isinstance(v,dict): day.append(f"--{o['name']}:{v['day']}"); night.append(f"--{o['name']}:{v.get('night',v['day'])}")
            else: day.append(f"--{o['name']}:{v}")
        else: [walk(x) for x in o.values()]
    elif isinstance(o,list): [walk(x) for x in o]
walk(t); f=t["type"]["families"]
css=":root{"+";".join(day)+f";--font-ui:{f['ui']};--font-en:{f['en']}}}\n[data-theme=night]{{"+";".join(night)+"}\n"+(H/"xy.css").read_text()+(H/"app.css").read_text()
js="const D="+json.dumps(D,ensure_ascii=False).replace("</","<\\/")+";\n"+(H/"app.js").read_text()
out=ROOT/"review"; out.mkdir(exist_ok=True)
import hashlib; ver=hashlib.sha1((css+js).encode()).hexdigest()[:10]
for p in out.glob("review.*"): p.unlink()
(out/f"review.{ver}.css").write_text(css.replace("../../assets/","../assets/")); (out/f"review.{ver}.js").write_text(js)
for kid,name,short in (("xinyuan","秦心远","心远"),("youran","秦悠然","悠然")):
    (out/kid).mkdir(exist_ok=True)
    (out/kid/"index.html").write_text(f'''<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="{short}复习"><meta name="robots" content="noindex">
<link rel="apple-touch-icon" href="../../assets/icon-{kid}.png"><title>{short}的期末复习</title><link rel="stylesheet" href="../review.{ver}.css"></head>
<body ontouchstart=""><div id="scene" class="xy-scene"></div><div id="app"></div><div id="toast" role="status"></div><div id="rot">请把 iPad 横过来使用</div>
<script>const KID={{id:"{kid}",name:"{name}",short:"{short}"}};</script><script src="../review.{ver}.js"></script></body></html>''')
print("ok",ver)
