#!/usr/bin/env python3
"""生成打印版 HTML：python3 print.py 输出目录。再用 Chrome 转 PDF（见 README）。"""
import json,random,sys,pathlib,html
H=pathlib.Path(__file__).resolve().parent; D=json.load(open(H/"data.json")); O=pathlib.Path(sys.argv[1]); O.mkdir(parents=True,exist_ok=True)
e=html.escape
FONT=(H.parent.parent/"assets"/"andika.e4fe2ae5f9.woff2").as_uri()
CSS=f"@font-face{{font-family:Andika;src:url({FONT})}}"+'''
@page{size:A4;margin:14mm 14mm 15mm}
*{box-sizing:border-box}body{margin:0;font-family:"Noto Sans SC",sans-serif;font-size:11pt;line-height:1.5;color:#1D1D1F}
.en{font-family:Andika,sans-serif;font-variant-ligatures:none}
section{break-after:page}section:last-child{break-after:auto}
h1{font-size:19pt;margin:0 0 2mm;line-height:1.3}h2{font-size:12.5pt;margin:3.4mm 0 1.2mm;break-after:avoid}
.sub{color:#555;font-size:10pt;margin:0 0 3mm}.nm{float:right;font-size:10pt;color:#555;font-weight:400;margin-top:2mm}
table{width:100%;border-collapse:collapse}td,th{border-bottom:.3mm solid #CDD0D8;padding:1.3mm 2mm;text-align:left;vertical-align:top}th{font-size:10pt;color:#555;font-weight:400}
.g2{display:grid;grid-template-columns:1fr 1fr;column-gap:9mm}.g3{display:grid;grid-template-columns:repeat(3,1fr);column-gap:7mm}
.w{display:flex;justify-content:space-between;align-items:baseline;gap:3mm;border-bottom:.3mm solid #DDE0E6;padding:.7mm 0}.w .en{font-size:13pt;line-height:1.35}.w small{font-size:9.5pt;color:#555;text-align:right}
.s{break-inside:avoid;padding:.4mm 0;border-bottom:.3mm solid #DDE0E6}.s .en{font-size:12.5pt;display:block;line-height:1.35}.s small{display:block;line-height:1.35;color:#555;font-size:9.5pt}
ul{margin:0;padding-left:5mm}.kv{display:grid;grid-template-columns:37mm 1fr;gap:.6mm 3mm}.kv b{font-weight:700}
.l4{height:10.5mm;margin-top:.6mm;background:linear-gradient(#8A93A6,#8A93A6) 0 0/100% .25mm no-repeat,linear-gradient(#C3CAD8,#C3CAD8) 0 33.3%/100% .25mm no-repeat,linear-gradient(#C3CAD8,#C3CAD8) 0 66.6%/100% .25mm no-repeat,linear-gradient(#8A93A6,#8A93A6) 0 100%/100% .25mm no-repeat}
.d{break-inside:avoid;margin-bottom:1.6mm;line-height:1.35}.d span{font-size:10.5pt}
.zi{display:flex;flex-wrap:wrap;gap:1.4mm;margin:.6mm 0 1mm}.zi i{font-style:normal;font-size:16pt;width:9.5mm;height:9.5mm;display:grid;place-items:center;border:.3mm solid #C3CAD8}
.tz{display:flex;flex-wrap:wrap;gap:5mm 6mm}.tw{text-align:center;break-inside:avoid}.tw small{display:block;font-size:10.5pt;line-height:1.4}.tw div{display:flex;justify-content:center}
.tw i{width:13mm;height:13mm;border:.35mm solid #5E6676;margin-left:-.35mm;background:linear-gradient(90deg,transparent 49%,#CDD3DE 49%,#CDD3DE 51%,transparent 51%),linear-gradient(transparent 49%,#CDD3DE 49%,#CDD3DE 51%,transparent 51%)}
.q{break-inside:avoid;margin-bottom:3mm}.q .sp{height:13mm}.q .sp.s1{height:4mm}.pl .sp{height:44mm!important}.opt{margin-left:6mm;color:#1D1D1F}
.ks{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm 4mm}.poem{text-align:center;font-size:13pt;line-height:1.8}
.ans p{margin:0 0 1mm;font-size:10pt;line-height:1.55}
'''
def doc(name,title,body): (O/f"{name}.html").write_text(f'<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8"><title>{title}</title><style>{CSS}</style></head><body>{body}</body></html>')
NM='<span class="nm">姓名＿＿＿＿＿　日期＿＿＿＿＿</span>'
kv=lambda a:'<div class="kv">'+"".join(f"<b>{e(x[0])}</b><span>{e(x[1])}</span>" for x in a)+"</div>"
ul=lambda a:"<ul>"+"".join(f"<li>{e(x)}</li>" for x in a)+"</ul>"
# 英语
b=""
for u in D["en"]:
    b+=f'<section><h1>{u["no"]} {u["name"]}</h1><p class="sub en" style="font-size:14pt;color:#1D1D1F">{e(u["frame"])}</p><h2>重点</h2>{kv(u["keys"])}<h2>容易错</h2>{ul(u["traps"])}<h2>单词</h2><div class="g3">'+"".join(f'<div class="w"><span class="en">{e(x[0])}</span><small>{e(x[1])}</small></div>' for x in u["words"])
    b+='</div><h2>词组</h2><div class="g2">'+"".join(f'<div class="w"><span class="en">{e(x[0])}</span><small>{e(x[1])}</small></div>' for x in u["phrases"])+'</div><h2>句子</h2><div class="g2">'+"".join(f'<div class="s"><span class="en">{e(x[0])}</span><small>{e(x[1])}</small></div>' for x in u["sents"])+"</div>"
    if u.get("frames"): b+='<h2>会造句</h2><div class="g2">'+"".join(f'<div class="s"><span class="en">{e(x[0])}</span><small>{e(x[1])}</small></div>' for x in u["frames"])+"</div>"
    line=lambda x:f'<div class="d"><span>{e(x[1])}</span><div class="l4"></div></div>'
    b+=f'</section><section><h1>{NM}{u["no"]} 默写</h1><p class="sub">看中文写英文。写完翻到前一页核对，错的订正三遍。</p><h2>单词</h2><div class="g3">{"".join(map(line,u["words"]))}</div><h2>词组</h2><div class="g2">{"".join(map(line,u["phrases"]))}</div><h2>句子</h2>{"".join(map(line,u["sents"]))}</section>'
doc("en","二上英语期末复习",b)
# 语文
b=""
for u in D["yw"]:
    b+=f'<section><h1>{u["no"]} {u["name"]}</h1><h2>会写的字</h2>'+"".join(f'<div style="display:flex;gap:4mm;align-items:center"><span style="width:36mm;flex:none">{x[0]}</span><div class="zi">{"".join(f"<i>{z}</i>" for z in x[1])}</div></div>' for x in u["xie"])
    b+=f'<h2>听写词语（家长念，也是答案）</h2><p style="margin:0">{" ".join(f'<span style="display:inline-block;margin-right:3.5mm">{w[0]}</span>' for w in u["ting"])}</p><h2>容易混的字</h2>{kv(u["xing"])}<h2>多音字</h2><div class="g2">'+"".join(f'<div class="w"><span>{d[1]}</span><span>{d[0]} {d[2]}</span></div>' for d in u["duo"])+"</div>"
    if u["shi"]: b+='<h2>古诗，会背会默</h2><div class="g2">'+"".join(f'<div class="poem"><b>{s[0]}</b><div style="font-size:9.5pt;color:#555">{s[1]}</div>'+"".join(f"<div>{l}</div>" for l in s[2].split("|"))+"</div>" for s in u["shi"])+"</div>"
    b+=f'<h2>讲给爸爸妈妈听</h2>{ul(u["jiang"])}<h2>翻开课本再做两件事</h2>{ul(["课后要求背诵的，背一遍。","语文园地里的“日积月累”，背一遍，错字写三遍。"])}</section>'
    r=random.Random(u["id"]); du=u["duo"][:]; r.shuffle(du)
    b+=f'<section><h1>{NM}{u["no"]} 练习</h1><h2>看拼音，写词语</h2><div class="tz">'+"".join(f'<div class="tw"><small>{w[1]}</small><div>{"<i></i>"*len(w[0])}</div></div>' for w in u["ting"])+'</div><h2>给加点的读音打钩</h2><div class="g2">'
    for d in du:
        o=[d[2],d[3]]; r.shuffle(o); b+=f'<div class="w"><span>{e(d[1])}</span><span>{d[0]}（{o[0]}　{o[1]}）</span></div>'
    b=b.replace("给加点的读音打钩","括号里选对的读音，打钩"); b+="</div></section>"
doc("yw","二上语文期末复习",b)
# 数学
def oral(kind,r,n=20):
    out=[];seen=set()
    while len(out)<n:
        k=kind if kind!="mul9" else r.choice(["m9","d9"])
        if k=="mul6": x,y=r.randint(2,6),r.randint(2,6);q,a=f"{x} × {y} =",x*y
        elif k=="div6": x,y=r.randint(2,6),r.randint(2,6);q,a=f"{x*y} ÷ {x} =",y
        elif k=="m9": x,y=r.randint(3,9),r.randint(7,9);q,a=f"{x} × {y} =",x*y
        elif k=="d9": x,y=r.randint(3,9),r.randint(7,9);q,a=f"{x*y} ÷ {y} =",x
        elif k=="add2":
            if r.random()<.5: x=r.randint(12,79);y=r.randint(11,max(11,99-x));q,a=f"{x} + {y} =",x+y
            else: x=r.randint(31,98);y=r.randint(11,x-3);q,a=f"{x} − {y} =",x-y
        elif k=="num3":
            t=r.randint(0,2)
            if t==0: x,y=r.randint(1,8)*100,r.randint(1,9)*10;q,a=f"{x} + {y} =",x+y
            elif t==1: x=r.randint(3,9);y=r.randint(11-x,9);q,a=f"{x*10} + {y*10} =",(x+y)*10
            else: x=r.randint(3,9);y=r.randint(1,x-1);q,a=f"{x*100} − {y*100} =",(x-y)*100
        elif k=="money": x,y=r.randint(1,9),r.randint(1,9);q,a=f"{x} 元 {y} 角 =＿＿角",x*10+y
        else: d=r.randint(3,9);s=r.randint(2,9);m=r.randint(1,d-1);q,a=f"{d*s+m} ÷ {d} =",f"{s}……{m}"
        if q not in seen: seen.add(q);out.append((q,a))
        elif len(seen)>=20 and kind in("mul6","div6"): break
    return out
b="";ans=""
for u in D["sx"]:
    r=random.Random(u["id"])
    b+=f'<section><h1>{NM}{u["no"]} {u["name"]}</h1><h2>重点</h2>{kv(u["keys"])}<h2>容易错</h2>{ul(u["traps"])}'
    ans+=f'<div style="break-inside:avoid-page"><h2>{u["no"]} {u["name"]}</h2>'
    if u["kind"]:
        o=oral(u["kind"],r); b+='<h2>口算</h2><div class="ks">'+"".join(f"<span>{q}</span>" for q,_ in o)+"</div>"; ans+="<p>口算："+"　".join(f"{q.replace(' =＿＿角','').replace(' =','')} = {a}{'角' if u['kind']=='money' else ''}" for q,a in o)+"</p>"
    for g,t in(("base","基础题，两个人都做"),("plus","提优题，心远做，悠然有余力再选做")):
        big=g=="plus" and u["no"]!="综合实践"
        b+=f'<h2{" style=break-before:page" if big else ""}>{u["no"]+" " if big else ""}{t}</h2><div class="{"g2" if g=="base" else "pl" if big else ""}">'; ans+=f"<p>{t[:3]}：</p>"
        for i,q in enumerate(u[g],1):
            long=len(q["q"])>17 and not q["o"]
            opts=f'<div class="opt">{"　　".join("○ "+e(x) for x in q["o"])}</div>' if q["o"] else ""
            b+=f'<div class="q">{i}. {e(q["q"])}{opts}<div class="sp {"" if long else "s1"}"></div></div>'; ans+=f"<p>{i}. <b>{e(q['a'])}</b>　{e(q['w'])}</p>"
        b+="</div>"
    b+="</section>"; ans+="</div>"
doc("sx","二上数学期末复习",b+f'<section class="ans"><h1>答案（家长用）</h1>{ans}</section>')
# 日程
U={u["id"]:u for s in("yw","sx","en") for u in D[s]}
def lab(t):
    us=[U[i] for i in t["u"] if i in U]; f=lambda:us[0]["no"] if len(us)==1 else (us[0]["no"]+("到" if us[0]["id"][0]!="e" else "–")+us[-1]["no"].replace("Unit ",""))
    p={"a":"（前半）","b":"（后半）",None:""}[t["p"]]
    k=t["k"]
    return {"yread":lambda:"读 "+f(),"listen":lambda:"听读 "+f(),"oral":lambda:"口算 10 题","yunit":lambda:f()+p,"ytest":lambda:"小测 "+f(),"munit":lambda:(us[0]["name"] if us[0]["no"]=="综合实践" else us[0]["no"]+" "+us[0]["name"])+("（再练）" if t["p"]=="b" else ""),"mix":lambda:"混合练习 "+f(),"ew":lambda:f()+" 重点、单词","es":lambda:f()+" 词组、句子","etest":lambda:"默写 "+f(),"poem":lambda:"背古诗和课本背诵","write":lambda:"写话一篇","wrong":lambda:"练错题"}[k]()
rows="";ph=""
for p in D["plan"]:
    if p["ph"]!=ph:
        ph=p["ph"]; rows+=f'<tr><td colspan="5" style="padding-top:3mm"><b>{ph}</b>　<span style="font-size:10pt;color:#555">{dict(恢复期="只读、只听、只口算，不默写，累了就停",单元过关="每天约 45 分钟，一科 15 分钟左右",综合复习="几个单元混着练，每天约 50 分钟",收尾="只看错题，早点睡")[ph]}</span></td></tr>'
    import datetime; d=datetime.date.fromisoformat(p["d"])
    rows+=f'<tr><td style="white-space:nowrap">□ {d.month}/{d.day} 周{"一二三四五六日"[d.weekday()]}</td>'+"".join(f"<td>{e(lab(t))}</td>" for t in p["t"])+"</tr>"
doc("plan","期末复习日程",f'<style>td{{padding:.85mm 1.5mm;font-size:9.8pt;line-height:1.4}}</style><section><h1>期末复习日程</h1><p class="sub">2026 年 12 月 22 日到 2027 年 1 月 17 日。1 月 18 日预计开考。做完一天，在方框里打钩。</p><table><tr><th>日期</th><th>语文</th><th>数学</th><th>英语</th></tr>{rows}</table></section><section><h1>给家长的说明</h1><h2>两个孩子怎么分</h2>'+kv([("英语、语文","两个人同一份，全部要会。"),("数学 心远","口算 20 题、基础题、提优题都做。提优题要能讲出为什么这样做。"),("数学 悠然","口算 10 题、基础题。第二次先把基础题再做一遍，先求全对，不计时，提优题选做。")])+'<h2>恢复期怎么调</h2>'+ul(["还发烧或没精神，当天停掉，不补。","精神好了再开始“单元过关”。晚了几天，就把综合复习那几天拿来补，不要一天做两天的量。","学校还没教到的单元，等老师讲完再做。"])+'<h2>每天怎么做</h2>'+ul(["先看重点，再合上做题，最后订正。","错的题第二天先做一遍，连着对两次才算会。","睡前不再加练，早睡比多做一页有用。"])+'<h2>内容从哪里来</h2>'+ul(["英语：学校闯关单的单词、词组和句子，全部收进来了。原资料有几天跨两个单元，是按内容归的单元，和闯关单对一下。","语文：统编版 2024 修订的课文目录和写字表 250 字，来自公开资料，不是课本原书。各单元字数和另一份资料对得上，但有三处两份资料写法不同，请翻课本写字表看一眼：第一单元《植物妈妈有办法》有没有“果”，第二单元《田家四季歌》是“年”还是“虽”，第三单元《去外婆家》有没有“玩”。听写词语是用这些字组成的，不是课本书后词语表。背诵篇目和日积月累没有找到可靠全文，请翻课本。","数学：苏教版 2024 修订的单元目录，用两个公开来源核对过。题目是自编的，答案算过。"])+"</section>")
