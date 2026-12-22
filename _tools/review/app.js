const $=s=>document.querySelector(s), app=$("#app"), esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const XY=KID.id==="xinyuan", KEY=KID.id+"/review_2a_v1", U={};
[...D.yw,...D.sx,...D.en].forEach(u=>U[u.id]=u);
const subj=id=>({y:"yw",m:"sx",e:"en"})[id[0]], SN={yw:"语文",sx:"数学",en:"英语"}, IC={yw:"coral",sx:"teal",en:"indigo"};
let S; try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){} S=Object.assign({done:{},pos:{},bank:{},seen:{}},S||{});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast("进度没存上，请检查浏览器设置")}};
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const today=()=>iso(new Date()), clampDay=()=>{const t=today(),p=D.plan;return t<p[0].d?0:t>p[p.length-1].d?p.length-1:p.findIndex(x=>x.d===t)};
const md=d=>+d.slice(5,7)+" 月 "+ +d.slice(8)+" 日", wk=d=>"周"+"日一二三四五六"[new Date(d+"T12:00").getDay()];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const nights=()=>{const h=new Date();document.documentElement.dataset.theme=(h.getHours()*60+h.getMinutes()>=1110||h.getHours()<5)?"night":"day"};
nights();setInterval(nights,60000);
let toT;function toast(t){const e=$("#toast");e.innerHTML=`<span class="xy-toast">${esc(t)}</span>`;clearTimeout(toT);toT=setTimeout(()=>e.innerHTML="",2200)}
const ico={yw:'<path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM9 9h6M9 13h6"/>',sx:'<path d="M12 5v14M5 12h14"/>',en:'<path d="M4 18 9 6l5 12M6 14h6M16 11h4M18 9v9"/>',wrong:'<path d="M5 12a7 7 0 1 0 2-5M5 4v4h4"/>',note:'<path d="M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3"/>'};
const icon=(k,c,s="")=>`<span class="xy-ic xy-ic--${c} ${s}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ico[k]}</svg></span>`;

/* 声音：单词和句子的录音 */
const A=new Audio();A.preload="auto";let stopT,cur="",tk=0;
function say(x){if(!x[2])return;const src="../audio/d"+x[2]+".mp3",my=++tk;clearInterval(stopT);
  const go=()=>{if(my!==tk)return;A.currentTime=Math.max(0,x[3]-.05);A.play().catch(()=>toast("点一下单词再听"));stopT=setInterval(()=>{if(A.currentTime>x[3]+x[4]+.12){A.pause();clearInterval(stopT)}},30)};
  if(cur!==src){cur=src;A.src=src;A.play().then(()=>{A.pause();go()}).catch(()=>A.addEventListener("loadedmetadata",go,{once:true}))}else go()}

/* 错题本：答错进来，连着答对两次才出去 */
function mark(key,ok){if(!ok){S.bank[key]={ok:0,n:(S.bank[key]?.n||0)+1}}else if(S.bank[key]){if(++S.bank[key].ok>=2)delete S.bank[key]}save()}
const bankKeys=s=>Object.keys(S.bank).filter(k=>k.split("|")[0]===s);

/* 一张卡：{key, kind:"dict"|"quiz", ...} */
const zhCard=(u,w)=>({key:"yw|w|"+w[0],kind:"dict",q:"看拼音，写词语",show:w[1],cls:"py",ans:w[0]});
const duoCard=(u,d)=>({key:"yw|d|"+d[1]+"|"+d[0],kind:"quiz",q:`“${d[0]}”在这里读什么？`,show:d[1],a:d[2],o:shuf([d[2],d[3]]),w:`“${d[1]}”的“${d[0]}”读 ${d[2]}。`});
const enCard=(x,t)=>({key:"en|"+t+"|"+x[0]+"|"+x[1],kind:"dict",q:t==="s"?"看中文，写英文句子":"看中文，写英文",show:x[1],ans:x[0],en:1,au:x});
const mCard=(u,g,i)=>{const q=U[u][g][i];return{key:`sx|${u}|${g}|${i}`,kind:"quiz",q:g==="plus"?"提优题":"基础题",show:q.q,long:1,a:q.a,o:q.o&&shuf(q.o),w:q.w}};
function fromKey(k){const p=k.split("|");
  if(p[0]==="sx")return U[p[1]]?.[p[2]]?.[p[3]]&&mCard(p[1],p[2],+p[3]);
  if(p[0]==="yw"){for(const u of D.yw){if(p[1]==="w"){const w=u.ting.find(w=>w[0]===p[2]);if(w)return zhCard(u,w)}else{const d=u.duo.find(d=>d[1]===p[2]&&d[0]===p[3]);if(d)return duoCard(u,d)}}return}
  const f={w:"words",p:"phrases",s:"sents"}[p[1]];for(const u of D.en){const x=u[f].find(x=>x[0]===p[2]&&x[1]===p[3]);if(x)return enCard(x,p[1])}}
function pick(cards,n){const bad=[],ok=[];shuf(cards).forEach(c=>(S.bank[c.key]?bad:ok).push(c));return shuf([...bad,...ok].slice(0,n))}
const rnd=(a,b)=>a+(Math.random()*(b-a+1)|0);
function oral(kind,n){const out=[],seen=new Set;let guard=0;
  while(out.length<n&&guard++<999){let q,a,w="";const k=kind==="mix"?["mul9","div9","add2","rem","num3"][rnd(0,4)]:kind;
    if(k==="mul6"){const x=rnd(2,6),y=rnd(2,6);q=`${x} × ${y}`;a=x*y}
    else if(k==="div6"){const x=rnd(2,6),y=rnd(2,6);q=`${x*y} ÷ ${x}`;a=y}
    else if(k==="div9"||(k==="mul9"&&Math.random()<.5)){const x=rnd(3,9),y=rnd(7,9);q=`${x*y} ÷ ${y}`;a=x}
    else if(k==="mul9"){const x=rnd(3,9),y=rnd(7,9);q=Math.random()<.5?`${x} × ${y}`:`${y} × ${x}`;a=x*y}
    else if(k==="add2"){if(Math.random()<.5){const x=rnd(12,79),y=rnd(11,99-x>11?99-x:11);q=`${x} + ${y}`;a=x+y}else{const x=rnd(31,98),y=rnd(11,x-3);q=`${x} − ${y}`;a=x-y}}
    else if(k==="num3"){const t=rnd(0,2);if(t===0){const x=rnd(1,8)*100,y=rnd(1,9)*10;q=`${x} + ${y}`;a=x+y}else if(t===1){const x=rnd(3,9)*10,y=rnd(11-x/10,9)*10;q=`${x} + ${y}`;a=x+y}else{const x=rnd(3,9)*100,y=rnd(1,x/100-1)*100;q=`${x} − ${y}`;a=x-y}}
    else if(k==="money"){const t=rnd(0,1);if(t){const x=rnd(1,9),y=rnd(1,9);q=`${x} 元 ${y} 角 = (　) 角`;a=x*10+y}else{const x=rnd(11,45);q=`付 50 元，买 ${x} 元的东西，找回几元`;a=50-x}}
    else{const d=rnd(3,9),s=rnd(2,9),r=rnd(1,d-1);if(Math.random()<.5){q=`${d*s+r} ÷ ${d} = ${s}……(　)`;a=r}else{q=`${d*s+r} ÷ ${d} = (　)……${r}`;a=s}w=`${s} × ${d} + ${r} = ${d*s+r}`}
    if(seen.has(q))continue;seen.add(q);out.push({key:null,kind:"quiz",q:"口算，先算对，不用赶",show:q.includes("(")||q.includes("找回")?q:q+" = ?",a:String(a),w})}
  return out}

/* 一件任务拆成几步 */
const half=(a,p)=>!p?a:p==="a"?a.slice(0,Math.ceil(a.length/2)):a.slice(Math.ceil(a.length/2));
function steps(t){const us=t.u.map(i=>U[i]),k=t.k,all=(f)=>us.flatMap(f);
  const base=u=>u.base.map((_,i)=>mCard(u.id,"base",i)), plus=u=>u.plus.map((_,i)=>mCard(u.id,"plus",i));
  switch(k){
  case"yread":return us.map(u=>({n:u.no,page:()=>ywPage(u)}));
  case"listen":return us.map(u=>({n:u.no,page:()=>enPage(u,1)}));
  case"oral":return[{n:"口算",cards:()=>oral(t.u[0],10)}];
  case"yunit":return[{n:"看重点",page:()=>ywPage(us[0])},{n:"写词语",cards:()=>half(us[0].ting,t.p).map(w=>zhCard(us[0],w))},...(t.p==="a"?[]:[{n:"多音字",cards:()=>us[0].duo.map(d=>duoCard(us[0],d))}])];
  case"ytest":return[{n:"写词语",cards:()=>pick(all(u=>u.ting.map(w=>zhCard(u,w))),20)},{n:"多音字",cards:()=>pick(all(u=>u.duo.map(d=>duoCard(u,d))),8)}];
  case"munit":{const u=us[0],b=t.p==="b",r=[{n:"看重点",page:()=>sxPage(u)}];if(u.kind)r.push({n:"口算",cards:()=>oral(u.kind,XY?20:10)});
    if(!b||!XY)r.push({n:b?"基础再练":"基础题",cards:()=>base(u)});if((b||!u.kind||u.id==="mc")&&XY)r.push({n:"提优题",cards:()=>plus(u)});return r}
  case"mix":return[{n:"口算",cards:()=>oral("mix",XY?20:10)},{n:"混合练习",cards:()=>pick(all(base),10)},...(XY?[{n:"提优题",cards:()=>pick(all(plus),5)}]:[])];
  case"ew":return[{n:"看重点",page:()=>enPage(us[0])},{n:"默单词",cards:()=>us[0].words.map(x=>enCard(x,"w"))}];
  case"es":return[{n:"默词组",cards:()=>us[0].phrases.map(x=>enCard(x,"p"))},{n:"默句子",cards:()=>us[0].sents.map(x=>enCard(x,"s"))}];
  case"etest":return[{n:"默单词",cards:()=>pick(all(u=>u.words.map(x=>enCard(x,"w"))),15)},{n:"默句子",cards:()=>pick(all(u=>u.sents.map(x=>enCard(x,"s"))),6)}];
  case"poem":return[...us.flatMap(u=>u.shi).map(s=>({n:s[0],page:()=>poemHTML(s)})),{n:"课本背诵",page:()=>`<section class="panel xy-glass-hi"><h2>翻开语文书背一背</h2><ol class="trap"><li>课后写着“背诵课文”的，一篇一篇背给爸爸妈妈听。</li><li>每个语文园地里的“日积月累”，背一遍，再写一遍会错的字。</li><li>不熟的那一篇折个角，明天再背。</li></ol></section>`}];
  case"write":return[{n:"写话",page:writePage}];
  case"wrong":return[{n:"错题",cards:()=>bankKeys(t.u[0]).map(fromKey).filter(Boolean).slice(0,25)}]}}
function label(t){const us=t.u.map(i=>U[i]),r=us.length>1?us[0].no.startsWith("Unit")?`${us[0].no} 到 ${us[us.length-1].no}`:`${us[0].no}到${us[us.length-1].no}`:us[0]?.no;const s=t.k==="oral"?"sx":t.k==="write"?"yw":t.k==="wrong"?t.u[0]:subj(t.u[0]);
  const n={yread:["读一读",r],listen:["听一听、跟着读",r],oral:["口算 10 题","不计时"],yunit:["语文 "+r,t.p?(t.p==="a"?"前半单元":"后半单元"):"字词和多音字"],ytest:["语文小测",r],munit:["数学 "+(us[0]?.no||""),us[0]?.name],mix:["数学混合练习",r],ew:["英语 "+r,"重点和单词"],es:["英语 "+r,"词组和句子"],etest:["英语默写",r],poem:["背一背","古诗和课本背诵"],write:["写话","写在本子上"],wrong:[SN[s]+"错题","只练错过的"]}[t.k];
  return{s,b:n[0],sm:`${t.m} 分钟，${n[1]}`}}

/* 内容页 */
const kv=a=>`<div class="kv">${a.map(k=>`<b>${esc(k[0])}</b><span>${esc(k[1])}</span>`).join("")}</div>`;
const trap=a=>`<h3>容易错</h3><ul class="trap">${a.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
const poemHTML=s=>`<section class="panel xy-glass-hi"><div class="poem"><b>${s[0]}</b><small>${s[1]}</small>${s[2].split("|").map(l=>`<div>${l}</div>`).join("")}</div><p class="note">先读三遍，再合上眼睛背。背熟了，在本子上默写一遍。</p></section>`;
function sxPage(u){return`<section class="panel xy-glass-hi"><h2>${u.no} ${u.name}</h2>${kv(u.keys)}${trap(u.traps)}</section>`}
function ywPage(u){return`<section class="panel xy-glass-hi"><h2>${u.no} ${u.name}</h2>${u.xie.map(x=>`<h3>${x[0]}</h3><div class="zi">${[...x[1]].map(z=>`<i>${z}</i>`).join("")}</div>`).join("")}</section>
 <section class="panel xy-glass-hi"><h2>容易混的字</h2>${kv(u.xing)}<h3>多音字</h3><div class="kv">${u.duo.map(d=>`<b>${d[0]} ${d[2]}</b><span>${d[1]}</span>`).join("")}</div></section>${u.shi.map(poemHTML).join("")}
 <section class="panel xy-glass-hi"><h2>讲给爸爸妈妈听</h2><ul class="trap">${u.jiang.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><p class="note">不会讲就翻开课文再读一遍，说清楚就算过关。</p></section>`}
let AUD=[];const au=x=>{AUD.push(x);return`data-au="${AUD.length-1}"`};
function enPage(u,listen){AUD=[];return`<section class="panel xy-glass-hi"><h2>${u.no} ${u.name}</h2><div class="xy-pattern"><div class="xy-pattern__skel xy-en">${esc(u.frame)}</div></div>${listen?"":`<h3>重点</h3>${kv(u.keys)}${trap(u.traps)}`}</section>
 <section class="panel xy-glass-hi"><h2>单词，点一下就读</h2><div class="xy-words">${u.words.map(x=>`<button class="xy-word" ${au(x)}><span class="xy-en">${esc(x[0])}</span><small>${esc(x[1])}</small></button>`).join("")}</div></section>
 <section class="panel xy-glass-hi"><h2>词组</h2>${u.phrases.map(sentHTML).join("")}</section><section class="panel xy-glass-hi"><h2>句子</h2>${u.sents.map(sentHTML).join("")}${u.frames?`<h3>会造句</h3>${u.frames.map(f=>`<div class="sent"><span class="xy-en">${esc(f[0])}</span><small>${esc(f[1])}</small></div>`).join("")}`:""}</section>`}
const sentHTML=x=>`<button class="sent" ${au(x)}><span class="xy-en">${esc(x[0])}</span><small>${esc(x[1])}</small></button>`;
function writePage(){return`<section class="panel xy-glass-hi"><h2>选一个，写在本子上</h2>${kv([["我喜欢的玩具","先说是什么，再说它的样子，最后说怎么玩、为什么喜欢。"],["看图写故事","先看图上有谁、在哪里、在做什么，再想一想后来怎么样。按顺序写三到五句。"],["留言条","第一行写给谁，中间说清楚什么事，右下角写自己的名字和时间。"]])}<h3>写完检查</h3><ul class="trap"><li>开头空两格，每句话有标点。</li><li>读出声，不通顺的地方改一改。</li><li>不会写的字先写拼音，写完再查字典。</li></ul></section>`}

/* 外框 */
let tab="today",view=null,day=clampDay();
function bar(back){return`<div id="edge"></div><div class="xy-bar"><div class="xy-who xy-glass"><img src="../../assets/avatar-${KID.id}.webp" alt="">${KID.name}</div>
 <nav class="xy-tabs xy-glass">${[["today","今日"],["lib","学习库"],["prog","进度"]].map(t=>`<button class="xy-tab ${tab===t[0]?"is-on":""}" ${tab===t[0]?'style="background:var(--surface-raised);box-shadow:var(--shadow-thumb)"':""} data-tab="${t[0]}">${t[1]}</button>`).join("")}</nav>
 <span class="xy-spacer"></span>${back?`<div class="xy-tabs xy-glass"><button class="xy-tab xy-tab--back" data-go="${back[0]}">‹ ${back[1]}</button></div>`:""}<button class="xy-round" data-help aria-label="说明与备份"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M18.4 5.6l-2.2 2.2M7.8 16.2l-2.2 2.2"/></svg></button></div>`}
function set(h){A.pause();app.innerHTML=h;scrollTo(0,0)}
const dn=i=>S.done[D.plan[i].d]||[];
function vToday(){const p=D.plan[day],d=dn(day),n=p.t.filter((_,i)=>d.includes(i)).length,isT=p.d===today(),left=Math.round((new Date("2027-01-18T12:00")-new Date(p.d+"T12:00"))/864e5),now=p.t.findIndex((_,i)=>!d.includes(i)),c=2*Math.PI*36,off=today()<D.plan[0].d||today()>D.plan[D.plan.length-1].d;
 set(bar()+`<main><div class="col"><div class="xy-greet xy-glass"><h1>${isT?KID.short+"，今天做这几件":md(p.d)+"的任务"}</h1><div class="xy-greet__row"><svg class="xy-ring ${n===p.t.length?"is-full":""}" viewBox="0 0 86 86"><circle class="bg" cx="43" cy="43" r="36" fill="none" stroke-width="10"/><circle class="v" cx="43" cy="43" r="36" fill="none" stroke-width="10" stroke-linecap="round" stroke-dasharray="${n?c*n/p.t.length:0} 999" transform="rotate(-90 43 43)" ${n?"":'opacity="0"'}/><text x="43" y="50" text-anchor="middle" font-size="20" font-weight="700">${n}/${p.t.length}</text></svg><div class="xy-greet__text"><b>${md(p.d)}，${wk(p.d)}，${p.ph}</b><br>${n===p.t.length?"今天的事全部做完了，真棒！":p.ph==="恢复期"?"身体最重要，累了就停下来休息。":`离期末考试还有 ${left} 天。`}${!isT&&!off?'<br><a class="xy-link" href="#" data-now>回到今天</a>':""}</div></div></div>
 <div class="xy-tasks xy-glass">${p.t.map((t,i)=>{const l=label(t),ok=d.includes(i),pos=S.pos[p.d+"/"+i];return`<button class="xy-task ${i===now?"is-now":""}" data-task="${i}">${icon(l.s,"teal")}<span class="xy-task__text"><b>${l.b}</b><small>${l.sm}</small></span><span class="xy-act ${ok?"xy-act--ok":i===now?"xy-act--go":""}">${ok?"✓ 已完成":pos?"继续":"开始"}</span></button>`}).join("")}</div></div></main><div class="xy-kid" id="kid"><img src="../../assets/kid-${KID.id}.webp" alt=""></div>`)}
function vLib(){const bn=Object.keys(S.bank).length;set(bar()+`<main><h1 class="pt">学习库</h1><p class="lead">随时可以翻、可以练，不算今天的任务。</p><div class="xy-tiles">${["yw","sx","en"].map(s=>`<button class="xy-tile xy-glass" data-lib="${s}">${icon(s,IC[s],"xy-ic--lg")}<b>${SN[s]}</b><small>${s==="yw"?"8 个单元：写字表、多音字、古诗":s==="sx"?"6 个单元和 3 个实践活动":"Unit 1 到 Unit 8：单词、词组、句子、重点"}</small></button>`).join("")}<button class="xy-tile xy-glass" data-lib="wrong">${icon("wrong","rose","xy-ic--lg")}<b>错题本</b><small>${bn?`还有 ${bn} 个要再练，连着答对两次就拿走。`:"现在是空的。"}</small></button><button class="xy-tile xy-glass" data-lib="write">${icon("note","sun","xy-ic--lg")}<b>写话</b><small>三种写话，照着步骤写</small></button></div></main>`)}
function vSubj(s){const L=D[s];set(bar(["lib","学习库"])+`<main><h1 class="pt">${SN[s]}</h1><p class="lead">${s==="sx"?"苏教版二年级上册":s==="yw"?"统编版二年级上册":"2A，单词和句子来自学校闯关单，全部要会"}</p><div class="xy-tiles">${L.map(u=>`<button class="xy-tile xy-glass" style="min-height:130px" data-unit="${u.id}"><b>${u.no}</b><small>${s==="yw"?u.xie.map(x=>x[0]).join("、"):u.name}</small></button>`).join("")}</div></main>`)}
function vUnit(id){const u=U[id],s=subj(id);let a=[];
 if(s==="yw")a=[["写词语",()=>u.ting.map(w=>zhCard(u,w))],["多音字",()=>u.duo.map(d=>duoCard(u,d))]];
 if(s==="sx")a=[...(u.kind?[["口算",()=>oral(u.kind,10)]]:[]),["基础题",()=>u.base.map((_,i)=>mCard(id,"base",i))],["提优题",()=>u.plus.map((_,i)=>mCard(id,"plus",i))]];
 if(s==="en")a=[["默单词",()=>u.words.map(x=>enCard(x,"w"))],["默词组",()=>u.phrases.map(x=>enCard(x,"p"))],["默句子",()=>u.sents.map(x=>enCard(x,"s"))]];
 set(bar(["s:"+s,SN[s]])+`<main><div style="display:flex;gap:12px;margin-bottom:16px;flex-wrap:wrap">${a.map((x,i)=>`<button class="xy-btn ${i?"xy-btn--ghost":""}" data-drill="${i}">${x[0]}</button>`).join("")}</div>${s==="yw"?ywPage(u):s==="sx"?sxPage(u):enPage(u)}</main>`);
 view={drill:i=>focus(u.no+" "+a[i][0],[{n:a[i][0],cards:a[i][1]}],null,()=>vUnit(id))}}
function vProg(){let dd=0,tt=0;D.plan.forEach((p,i)=>{tt+=dn(i).length;if(dn(i).length>=p.t.length)dd++});const first=(new Date(D.plan[0].d+"T12:00").getDay()+6)%7,left=Math.max(0,Math.ceil((new Date("2027-01-18T00:00")-new Date())/864e5));
 set(bar()+`<main><h1 class="pt">进度</h1><p class="lead">点某一天，可以看任务，也可以补练。</p><div class="xy-stats" style="margin-bottom:16px">${[[left,"离考试还有几天"],[dd,"全部做完的天数"],[tt,"做完的任务"],[Object.keys(S.bank).length,"错题本里的题"]].map(x=>`<div class="xy-stat xy-glass"><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div>
 <section class="xy-panel xy-glass-hi"><div class="xy-cal">${"一二三四五六日".split("").map(x=>`<div style="text-align:center;font-size:15px;color:var(--label-2)">周${x}</div>`).join("")}${"<i></i>".repeat(first)}${D.plan.map((p,i)=>`<button class="xy-cell ${p.d===today()?"is-today":""} ${dn(i).length>=p.t.length?"is-done":""}" data-day="${i}"><b>${+p.d.slice(5,7)}/${+p.d.slice(8)}</b><span>${p.ph}</span><span class="dots">${p.t.map((_,j)=>`<i class="${dn(i).includes(j)?"on":""}"></i>`).join("")}</span></button>`).join("")}<div class="xy-cell is-exam"><b>1/18</b><span>预计开考</span></div></div></section></main>`)}
function dialog(h,cel){const e=document.createElement("div");e.className="xy-scrim scrim";e.innerHTML=`<div class="xy-dialog ${cel?"xy-dialog--cel":""}" role="dialog">${h}</div>`;document.body.append(e);e.onclick=x=>{if(x.target===e||x.target.closest("[data-x]"))e.remove()};return e}
function vHelp(){const e=dialog(`<h2>说明与备份</h2><p>写词语和英文默写：孩子先写在本子上，点“看答案”，再自己选写对了没有。请家长抽查一下。错的会进错题本，连着答对两次才拿走。</p><p>语文的词语由课本写字表的字组成，不是书后词语表的原表。背诵和日积月累请以课本为准。数学题是自编的。</p><p>进度只存在这台 iPad 的这个浏览器里。换设备时，复制备份码，在新设备上粘贴恢复。</p><div class="xy-dialog__btns"><button class="xy-btn xy-btn--ghost" data-cp>复制备份码</button><button class="xy-btn xy-btn--ghost" data-rs>粘贴恢复</button><button class="xy-btn" data-x>好的</button></div>`);
 e.querySelector("[data-cp]").onclick=()=>navigator.clipboard.writeText("FX1"+btoa(unescape(encodeURIComponent(JSON.stringify(S))))).then(()=>toast("备份码已复制"),()=>toast("没复制上，再点一次"));
 e.querySelector("[data-rs]").onclick=async()=>{try{const t=(await navigator.clipboard.readText()).trim();if(!t.startsWith("FX1"))throw 0;const o=JSON.parse(decodeURIComponent(escape(atob(t.slice(3)))));if(!o.done||!o.bank)throw 0;S=Object.assign({pos:{},seen:{}},o);save();e.remove();render();toast("进度已恢复")}catch(x){toast("剪贴板里没有备份码")}}}
function render(){({today:vToday,lib:vLib,prog:vProg})[tab]()}

/* 专注模式 */
function focus(title,st,pk,exit){let si=pk?Math.min(S.pos[pk]?.s||0,st.length-1):0,right=0,total=0;
 const quit=()=>{A.pause();exit()};
 const top=()=>`<div id="edge"></div><div class="xy-bar"><button class="xy-round" data-quit aria-label="退出"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button><div class="xy-focus-title xy-glass">${esc(title)}</div>${st.length>1?`<div class="xy-steps" style="margin:0">${st.map((x,i)=>`<span class="xy-step ${i===si?"is-on":i<si?"is-done":""}" style="display:inline-flex;align-items:center">${x.n}</span>`).join("")}</div>`:""}</div>`;
 const next=()=>{si++;if(pk){S.pos[pk]={s:si};save()}if(si>=st.length){finish()}else step()};
 const finish=()=>{if(pk){const[d,i]=pk.split("/");S.done[d]=[...new Set([...(S.done[d]||[]),+i])];delete S.pos[pk];save()}quit();
  const e=dialog(`<img class="xy-kidav" src="../../assets/avatar-${KID.id}.webp" alt=""><h2>做完了，真棒！</h2><p>${total?`做了 ${total} 题，对了 ${right} 题。${right<total?"错的放进错题本了，下次再练。":"全对！"}`:"今天的内容读完了。"}</p><div class="xy-dialog__btns"><button class="xy-btn" data-x>好的</button></div>`,1)};
 const step=()=>{const s=st[si];if(s.page){set(top()+`<main>${s.page()}<div style="text-align:center"><button class="xy-btn xy-btn--action xy-btn--lg" data-next>${si===st.length-1?"读完了":"下一步 →"}</button></div></main>`);app.querySelector("[data-next]").onclick=next;return}
  const cs=s.cards();if(!cs.length){set(top()+`<main><div class="xy-prompt"><div class="xy-prompt__cn q">这里没有错题，太好了。</div><button class="xy-btn xy-btn--action xy-btn--lg" data-next>下一步 →</button></div></main>`);app.querySelector("[data-next]").onclick=next;return}
  let i=0;const card=()=>{if(i>=cs.length)return next();const c=cs[i];let v="",done=false;
   set(top()+`<main><div class="xy-prog xy-prog--school" style="max-width:900px;margin:0 auto 16px"><i style="width:${i/cs.length*100}%"></i></div><div class="xy-prompt"><div class="xy-prompt__q">第 ${i+1} / ${cs.length} 题，${esc(c.q)}</div><div class="xy-prompt__cn ${c.long?"q":""} ${c.cls||""}">${esc(c.show)}</div><div class="xy-prompt__ans" id="ans">${c.kind==="quiz"&&!c.o?'<span class="inp" id="inp"></span>':""}</div><div id="ctl"></div></div></main>`);
   const ans=app.querySelector("#ans"),ctl=app.querySelector("#ctl");
   const after=ok=>{done=true;total++;if(ok)right++;if(c.key)mark(c.key,ok)};
   const nb=(h)=>{ctl.innerHTML=h+`<div class="xy-prompt__btns"><button class="xy-btn xy-btn--action xy-btn--lg" id="nx">下一题</button></div>`;ctl.querySelector("#nx").onclick=()=>{i++;card()}};
   if(c.kind==="dict"){ctl.innerHTML=`<div class="xy-prompt__btns">${c.au&&c.au[2]?'<button class="xy-btn xy-btn--ghost xy-btn--lg" id="hr">听一听</button>':""}<button class="xy-btn xy-btn--action xy-btn--lg" id="sh">看答案</button></div>`;
    ctl.querySelector("#hr")?.addEventListener("click",()=>say(c.au));
    ctl.querySelector("#sh").onclick=()=>{ans.innerHTML=`<span class="${c.en?"xy-en":""}">${esc(c.ans)}</span>`;if(c.au)say(c.au);ctl.innerHTML=`<div class="xy-prompt__btns"><button class="xy-btn xy-btn--ghost xy-btn--lg" id="no">写错了</button><button class="xy-btn xy-btn--action xy-btn--lg" id="ok">写对了</button></div>`;
     const f=o=>()=>{if(done)return;after(o);i++;if(!o)toast("改对它，再写两遍");card()};ctl.querySelector("#no").onclick=f(false);ctl.querySelector("#ok").onclick=f(true)}}
   else{const judge=x=>{if(done)return;const ok=x===c.a;after(ok);
     if(c.o)ctl.querySelectorAll(".xy-opt").forEach(b=>{if(b.dataset.v===c.a)b.classList.add("is-ok");else if(b.dataset.v===x)b.classList.add("is-bad")});
     const w=`<div class="xy-prompt__ans why"><b style="color:var(--${ok?"green":"red"})">${ok?"✓ 答对了":"✗ 正确答案是 "+esc(c.a)}</b><br>${esc(c.w||"")}</div>`;
     if(c.o){const d=document.createElement("div");ctl.append(d);d.innerHTML=w+`<div class="xy-prompt__btns"><button class="xy-btn xy-btn--action xy-btn--lg">下一题</button></div>`;d.querySelector("button").onclick=()=>{i++;card()}}else nb(w)};
    if(c.o){ctl.innerHTML=`<div class="xy-opts" style="grid-template-columns:repeat(${c.o.length},1fr)">${c.o.map(o=>`<button class="xy-opt" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;ctl.querySelectorAll(".xy-opt").forEach(b=>b.onclick=()=>judge(b.dataset.v))}
    else{ctl.innerHTML=`<div class="pad">${[1,2,3,4,5,"删",6,7,8,9,0,"好"].map(k=>`<button class="${k==="好"?"ok":""}" data-k="${k}">${k}</button>`).join("")}</div>`;ctl.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(k==="删")v=v.slice(0,-1);else if(k==="好"){if(v)judge(String(+v));return}else if(v.length<4)v+=k;app.querySelector("#inp").textContent=v})}}};card()};
 app.onquit=quit;step()}

document.addEventListener("click",e=>{const g=s=>e.target.closest(s);let x;
 if(x=g("[data-au]"))return say(AUD[x.dataset.au]);
 if(g("[data-quit]"))return app.onquit();
 if(x=g("[data-tab]")){tab=x.dataset.tab;if(tab==="today")day=clampDay();return render()}
 if(g("[data-help]"))return vHelp();
 if(x=g("[data-go]")){const v=x.dataset.go;return v==="lib"?vLib():vSubj(v.slice(2))}
 if(g("[data-now]")){e.preventDefault();day=clampDay();return vToday()}
 if(x=g("[data-task]")){const i=+x.dataset.task,t=D.plan[day].t[i],l=label(t);return focus(l.b,steps(t),D.plan[day].d+"/"+i,()=>{tab="today";vToday()})}
 if(x=g("[data-lib]")){const s=x.dataset.lib;if(s==="wrong")return focus("错题本",["yw","sx","en"].filter(k=>bankKeys(k).length).map(k=>({n:SN[k],cards:()=>bankKeys(k).map(fromKey).filter(Boolean).slice(0,25)})).concat(Object.keys(S.bank).length?[]:[{n:"错题",cards:()=>[]}]),null,vLib);if(s==="write")return focus("写话",[{n:"写话",page:writePage}],null,vLib);return vSubj(s)}
 if(x=g("[data-unit]"))return vUnit(x.dataset.unit);
 if(x=g("[data-drill]"))return view.drill(+x.dataset.drill);
 if(x=g("[data-day]")){day=+x.dataset.day;tab="today";return vToday()}});
render();
