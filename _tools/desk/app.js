/* 学习工作台。进度存在 <孩子>/desk_2a_v1；纸上错题的照片存在 IndexedDB「desk」。 */
const $=s=>document.querySelector(s),app=$("#app"),esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const XY=KID.id==="xinyuan",KEY=KID.id+"/desk_2a_v1",BASE=window.DESK_BASE||"../../",EXAM="2027-01-16",LB="2027-01-27";
const SN={yw:"语文",sx:"数学",en:"英语"},IC={yw:"coral",sx:"teal",en:"indigo"},STEP=[1,3,7];
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}S=Object.assign({p:{},ut:{},bank:{},day:{},clear:0},S||{});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){if(!save.w){save.w=1;toast("这里存不了进度，只能试玩")}}};
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const today=()=>window.DESK_DAY||iso(new Date()),plus=(d,n)=>{const x=new Date(d+"T12:00");x.setDate(x.getDate()+n);return iso(x)},gap=(a,b)=>Math.round((new Date(b+"T12:00")-new Date(a+"T12:00"))/864e5);
const md=d=>+d.slice(5,7)+" 月 "+ +d.slice(8)+" 日",wk=d=>"星期"+"日一二三四五六"[new Date(d+"T12:00").getDay()];
const nights=()=>{const h=new Date(),m=h.getHours()*60+h.getMinutes();document.documentElement.dataset.theme=window.DESK_THEME||(m>=1110||m<300?"night":"day")};nights();setInterval(nights,60000);
let toT;function toast(t){const e=$("#toast");e.innerHTML=`<span class="xy-toast">${esc(t)}</span>`;clearTimeout(toT);toT=setTimeout(()=>e.innerHTML="",2400)}
build();
const pt=id=>S.p[id]||(S.p[id]={st:0,lv:0}),st=id=>S.p[id]?.st||0,dayS=(d=today())=>S.day[d]||(S.day[d]={pdf:[],done:[],n:0,r:0});
const count=ok=>{const d=dayS();d.n++;if(ok)d.r++};

/* ---- 声音 ---- */
const A=new Audio();A.preload="auto";let stopT,cur="",tk=0;
function say(x){if(!x||!x[2])return;const src=BASE+"review/audio/d"+x[2]+".mp3",my=++tk;clearInterval(stopT);
  const go=()=>{if(my!==tk)return;A.currentTime=Math.max(0,x[3]-.05);A.play().catch(()=>{});stopT=setInterval(()=>{if(A.currentTime>x[3]+x[4]+.12){A.pause();clearInterval(stopT)}},30)};
  if(cur!==src){cur=src;A.src=src;A.play().then(()=>{A.pause();go()}).catch(()=>A.addEventListener("loadedmetadata",go,{once:true}))}else go()}
function read(t){try{const s=speechSynthesis;s.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="zh-CN";u.rate=.8;const v=s.getVoices().find(v=>/zh[-_]CN/i.test(v.lang));if(v)u.voice=v;s.speak(u)}catch(e){toast("这台设备不能朗读，看拼音写")}}
const hush=()=>{A.pause();try{speechSynthesis.cancel()}catch(e){}};

/* ---- 图 ---- */
const svg=(w,h,s,c="")=>`<svg class="pic ${c}" viewBox="0 0 ${w} ${h}" style="max-width:${w}px" aria-hidden="true">${s}</svg>`;
function pic(p){if(!p)return"";const T=(x,y,t,c="",a="middle")=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${esc(t)}</text>`;
  if(p.k==="groups"){const per=p.e>6?5:p.e>4?3:2,cw=per*20+16,rows=Math.ceil(p.e/per),ch=rows*20+16,n=p.n+(p.r?1:0),cols=Math.min(n,Math.max(3,Math.floor(620/(cw+12)))),R=Math.ceil(n/cols);let s="";
    for(let i=0;i<n;i++){const x=(i%cols)*(cw+12)+2,y=(i/cols|0)*(ch+12)+2,last=i>=p.n,m=last?p.r:p.e;s+=`<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="14" class="${last?"box dash":"box"}"/>`;for(let j=0;j<m;j++)s+=`<circle cx="${x+18+(j%per)*20}" cy="${y+18+(j/per|0)*20}" r="7.5" class="${last?"dot2":"dot"}"/>`}
    return svg(cols*(cw+12)-8,R*(ch+12)-8,s)}
  if(p.k==="bars"){const m=Math.max(p.a,p.b),w=v=>40+v/m*330,y=[6,58];let s="";[["la","a"],["lb","b"]].forEach(([l,v],i)=>{s+=T(76,y[i]+26,p[l],"lb","end")+`<rect x="88" y="${y[i]}" width="${w(p[v])}" height="38" rx="12" class="bar${i}"/>`+T(88+w(p[v])/2,y[i]+26,p.q===v?"？":p[v],"on")});
    if(p.a!==p.b){const lo=88+w(Math.min(p.a,p.b)),hi=88+w(m),yy=p.a<p.b?y[0]:y[1];s+=`<rect x="${lo+3}" y="${yy}" width="${Math.max(6,hi-lo-3)}" height="38" rx="10" class="box dash"/>`+(p.q==="d"?T((lo+hi)/2,yy+26,"？","lb"):"")}return svg(470,102,s)}
  if(p.k==="rope"){const w=520/p.n;let s="";for(let i=0;i<p.n;i++)s+=`<rect x="${i*w+3}" y="26" width="${w-6}" height="18" rx="9" class="dot"/>`+T(i*w+w/2,70,"第 "+(i+1)+" 段","sm");for(let i=1;i<p.n;i++)s+=`<path d="M${i*w} 10V58" class="cut"/>`;return svg(520,78,s)}
  if(p.k==="dir"){const D=["北","东","南","西"],f=p.f,L=[["前面",0],["右手",1],["后面",2],["左手",3]],XYs=[[100,26],[176,106],[100,186],[24,106]];return svg(200,204,`<circle cx="100" cy="100" r="52" class="box"/><path d="M100 58l15 26h-30z" class="dot"/><circle cx="100" cy="106" r="17" class="bar0"/>`+L.map(([t,k])=>T(...XYs[k],k===0?D[f]:"？","lb")+T(100+[0,1,0,-1][k]*0+ (k===1?34:k===3?-34:0),k===0?54:k===2?146:104,t,"sm")).join(""))}
  if(p.k==="map"){const H=p.i%2?84:176,cy=p.i%2?52:88,v=[[0,-1],[1,0],[0,1],[-1,0]][p.i],a=[122+v[0]*76,cy+v[1]*56],b=[122-v[0]*50,cy-v[1]*20];return svg(270,H,`<path d="M${a}L${b}" class="cut"/>${[[a,p.p[0],"bar0"],[b,p.p[1],"bar1"]].map(([c,t,k])=>`<rect x="${c[0]-40}" y="${c[1]-17}" width="80" height="34" rx="12" class="${k}"/>`+T(c[0],c[1]+6,t,"on")).join("")}<path d="M256 40V10m-7 9 7-9 7 9" class="cut solid"/>`+T(256,60,"北","sm"))}
  if(p.k==="abacus"){let s=`<rect x="4" y="4" width="252" height="164" rx="16" class="box"/><path d="M4 56H256" class="beam"/>`;["百","十","个"].forEach((t,i)=>{const x=54+i*76,v=p.v[i],up=v>=5,dn=v%5;s+=`<path d="M${x} 6V166" class="rod"/><ellipse cx="${x}" cy="${up?45:18}" rx="24" ry="10" class="${up?"dot2":"bead"}"/>`;for(let j=0;j<4;j++)s+=`<ellipse cx="${x}" cy="${j<dn?68+j*21:85+j*21}" rx="24" ry="10" class="${j<dn?"dot":"bead"}"/>`;s+=T(x,190,t+"位","sm")});return svg(260,196,s)}
  if(p.k==="shu"){const a=[p.a/10|0,p.a%10],b=[p.b/10|0,p.b%10];return svg(170,142,`${T(70,36,a[0],"num")}${T(120,36,a[1],"num")}${T(26,82,p.op,"num")}${T(70,82,b[0],"num")}${T(120,82,b[1],"num")}<path d="M12 98H156" class="beam"/>${T(70,132,"□","num q")}${T(120,132,"□","num q")}<rect x="98" y="6" width="44" height="86" rx="12" class="box dash"/>`)}
  return""}
const im=w=>D.img[w]?`<img src="${BASE}assets/w3d/${D.img[w]}.webp" alt="" loading="lazy">`:"";

/* ---- 掌握程度：0 没开始，1 初步会了，2 真正掌握（隔 1、3、7 天都做对） ---- */
function learned(id){const p=pt(id);p.last=today();p.weak=0;if(p.st<1){p.st=1;p.lv=0;p.due=plus(today(),1)}const d=dayS();if(!d.done.includes(id))d.done.push(id);save()}
function reviewed(id,ok){const p=pt(id);p.last=today();if(ok){p.lv++;if(p.lv>=3){p.st=2;p.due=null;p.star=today()}else p.due=plus(today(),STEP[p.lv])}else{p.lv=0;p.due=plus(today(),1);p.weak=1}save()}
const dueP=()=>Object.keys(S.p).filter(k=>PT[k]&&S.p[k].st===1&&S.p[k].due&&S.p[k].due<=today()).sort((a,b)=>S.p[a].due<S.p[b].due?-1:1);
const dueB=()=>Object.keys(S.bank).filter(k=>S.bank[k].last<today());
const bankOf=u=>Object.values(S.bank).filter(b=>b.u===u);
const uStat=u=>{const L=P[u];return{n:L.length,a:L.filter(p=>st(p.id)>0).length,s:L.filter(p=>st(p.id)===2).length}};
const CAUSE={yw:["写错笔画","写成别的字","不会写"],sx:["看错题","算错了","不会做"],en:["拼错了","意思忘了","没看清"]};
function wrong(q,p){const k=p.id+"|"+(q.id||q.t),b=S.bank[k]||{n:0};const c={...q};delete c.first;delete c.peek;S.bank[k]={...b,u:p.u,s:p.s,p:p.id,q:c,ok:0,n:b.n+1,last:today()};save();return k}
function retried(k,ok){const b=S.bank[k];if(!b)return;b.last=today();if(ok){if(++b.ok>=2){delete S.bank[k];S.clear++;if(b.ph)idb("readwrite",s=>s.delete(b.ph));toast("这道错题清零了！")}}else{b.ok=0;b.n++}save()}

/* ---- 今天做什么 ---- */
function route(){const t=today(),d=dayS(),r=[];
  const row=D.pdf.find(x=>x[0]===t),nq=dueP().length*3+dueB().length;
  if(t===EXAM)return{ph:"exam",r};
  if(row)["yw","sx","en"].forEach((s,i)=>r.push({k:"pdf",i,s,b:SN[s]+"："+row[2+i],sm:s==="en"&&D.paper[t]?`先做老师的《自我评价》第 ${D.paper[t]} 份，再做 PDF`:"复习 PDF 当天那一张",ok:d.pdf.includes(i)}));
  if(!row&&t>EXAM){if(!d.plan){d.plan=["yw","sx",...(t<LB?["en"]:[])].map(pick).filter(Boolean);save()}
    d.plan.forEach(x=>{if(x.p)r.push({k:"pt",id:x.p,s:PT[x.p].s,b:PT[x.p].n,sm:`${UN[PT[x.p].u].no}，约 8 分钟`,ok:d.done.includes(x.p)});else r.push({k:"test",id:x.u,s:UN[x.u].s,b:"快测："+UN[x.u].short,sm:`${SN[UN[x.u].s]}${UN[x.u].no}，约 6 分钟，会的就不重学`,ok:S.ut[x.u]===t||d.done.includes("t:"+x.u)})});
    if(t>=LB)r.push({k:"link",s:"en",b:"英语听力营",sm:"在英语日课里做，这里不重复安排",href:BASE+KID.id+"/"})}
  if(nq)r.push({k:"rev",s:"rev",b:"隔天再做",sm:`${dueP().length?`${dueP().length} 个小关到期`:""}${dueP().length&&dueB().length?"，":""}${dueB().length?`${dueB().length} 道错题`:""}，约 ${Math.min(10,Math.max(2,Math.ceil(nq*.6)))} 分钟`});
  else if(d.rev)r.push({k:"rev",s:"rev",b:"隔天再做",sm:"今天到期的都做过了",ok:1});
  if(new Date(t+"T12:00").getDay()===0&&Object.keys(S.bank).length>=3)r.push({k:"paper",s:"note",b:"错题清零卷",sm:"打印一张，在纸上重做",ok:d.paper});
  return{ph:row?"pdf":t>EXAM?"after":"free",r,row}}
/* 先补没过关的，再快测下一个单元，会的不重学 */
function pick(s){const us=D[s].map(u=>u.id),pts=us.flatMap(u=>P[u]);const w=pts.find(p=>S.p[p.id]?.weak)||us.filter(u=>S.ut[u]).flatMap(u=>P[u]).find(p=>!st(p.id));if(w)return{p:w.id};const u=us.find(u=>!S.ut[u]&&uStat(u).a<P[u].length);return u?{u}:null}

/* ---- 外框 ---- */
let tab="map",sel=null,filt="all";
const ico={yw:'<path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM9 9h6M9 13h6"/>',sx:'<path d="M12 5v14M5 12h14"/>',en:'<path d="M4 18 9 6l5 12M6 14h6M16 11h4M18 9v9"/>',rev:'<path d="M5 12a7 7 0 1 0 2-5M5 4v4h4"/>',note:'<path d="M7 9V4h10v5M7 17H5v-6h14v6h-2M8 14h8v6H8z"/>',cam:'<path d="M4 8h4l2-3h4l2 3h4v11H4z"/><circle cx="12" cy="13" r="3.4"/>'};
const icon=(k,c,s="")=>`<span class="xy-ic xy-ic--${c} ${s}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ico[k]}</svg></span>`;
const filtHTML=c=>`<div class="filt xy-tabs xy-glass ${c}">${[["all","全部"],["yw","语文"],["sx","数学"],["en","英语"]].map(f=>`<button class="xy-tab ${filt===f[0]?"is-on":""}" data-filt="${f[0]}">${f[1]}</button>`).join("")}</div>`;
function bar(){const n=Object.keys(S.bank).length;return`<div id="edge"></div><header class="xy-bar"><div class="xy-who xy-glass"><img src="${BASE}assets/avatar-${KID.id}.webp" alt=""><span>${KID.short}</span></div><nav class="xy-tabs xy-glass">${[["map","星图"],["bank","错题本"],["home","家长看"]].map(t=>`<button class="xy-tab ${tab===t[0]?"is-on":""}" data-tab="${t[0]}">${t[1]}${t[0]==="bank"&&n?`<i class="cnt">${n}</i>`:""}</button>`).join("")}</nav>${tab==="map"?`<span class="xy-spacer"></span>${filtHTML("filt--bar")}`:""}</header>`}
function set(h){hush();app.innerHTML=h;scrollTo(0,0)}
function render(){({map:vMap,bank:vBank,home:vHome})[tab]()}

/* ---- 星图 ---- */
const SEC={yw:-90,sx:30,en:150};
const small=()=>innerWidth<=600;
function pos(){const r={};if(small()&&filt!=="all"){D[filt].forEach((u,i)=>{const n=D[filt].length,a=(-90+i*360/n)*Math.PI/180,R=i%2?28:40;r[u.id]=[50+R*Math.cos(a),47+R*Math.sin(a)]});return r}for(const s of["yw","sx","en"]){const L=D[s];L.forEach((u,i)=>{const a=(SEC[s]+5+(i+.5)*110/L.length)*Math.PI/180,R=i%2?27.5:42.5;r[u.id]=[50+R*Math.cos(a),49+R*Math.sin(a)]})}return r}
let POS=pos();const NUM={y:"一二三四五六七八",e:"12345678"};
function ring(u){const L=P[u],n=L.length,g=n>1?7:0,c=360/n;return`<svg viewBox="0 0 64 64" class="ring">${L.map((p,i)=>{const a0=(i*c+g/2-90)*Math.PI/180,a1=((i+1)*c-g/2-90)*Math.PI/180,x=a=>32+29*Math.cos(a),y=a=>32+29*Math.sin(a);return n===1?`<circle cx="32" cy="32" r="29" class="s${st(p.id)}"/>`:`<path d="M${x(a0)} ${y(a0)}A29 29 0 0 1 ${x(a1)} ${y(a1)}" class="s${st(p.id)}"/>`}).join("")}</svg>`}
function planet(u){if(!POS[u])return"";const U=UN[u],[x,y]=POS[u],s=uStat(u),w=bankOf(u).length+P[u].filter(p=>dueP.c.includes(p.id)).length,mc={ma:"巧",mb:"向",mc:"元"}[u];
  return`<button class="pl pl--${U.s} ${s.a?"is-up":""} ${s.s===s.n?"is-star":""} ${sel===u?"is-sel":""} ${filt!=="all"&&filt!==U.s?"is-dim":""}" style="left:${x}%;top:${y}%" data-unit="${u}" aria-label="${SN[U.s]} ${U.no} ${U.short}，${s.n} 个小关，会了 ${s.a} 个">${ring(u)}<b>${mc||(U.s==="sx"?"一二三四五六"[+u[1]-1]:NUM[u[0]][+u[1]-1])}</b>${w?`<i class="due">${w}</i>`:""}<span>${esc(U.short)}</span></button>`}
function mapHTML(){dueP.c=dueP();POS=pos();if(sel&&!POS[sel])sel=null;const star=Object.values(S.p).filter(p=>p.st===2).length,lit=Object.values(S.p).filter(p=>p.st===1).length;
  return`<section class="map xy-glass" id="map"><svg class="orb" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="49" r="42.5"/><circle cx="50" cy="49" r="27.5"/><circle cx="50" cy="49" r="13.5" class="in"/>${[-90,30,150].map(a=>{const r=a*Math.PI/180;return`<path d="M${50+15*Math.cos(r)} ${49+15*Math.sin(r)}L${50+47*Math.cos(r)} ${49+47*Math.sin(r)}"/>`}).join("")}${sel?`<path class="to ${UN[sel].s}" d="M50 49L${POS[sel]}"/>`:""}</svg>
   <button class="sun" data-sun aria-label="回到今天"><img src="${BASE}assets/avatar-${KID.id}.webp" alt=""><em>★ ${star}</em></button>${Object.keys(UN).map(planet).join("")}
   ${["yw","sx","en"].map(s=>`<span class="sec sec--${s}">${SN[s]}</span>`).join("")}
   <div class="key"><span><i class="s0"></i>没开始</span><span><i class="s1"></i>初步会了 ${lit}</span><span><i class="s2"></i>真正掌握 ${star}</span></div></section>`}
function vMap(){set(bar()+`<main class="home ${filt==="all"?"":"is-one"}">${filtHTML("filt--in")}${mapHTML()}<aside class="side" id="side">${sel?unitCard(sel):dayCard()}</aside></main>`)}
function pickUnit(u){sel=u;vMap();if(u&&innerWidth<900)$("#side").scrollIntoView({behavior:"smooth",block:"start"})}
function dayCard(){const t=today(),R=route(),ok=R.r.filter(x=>x.ok).length,left=gap(t,EXAM),now=R.r.findIndex(x=>!x.ok),c=2*Math.PI*36;
  const line=R.ph==="exam"?"今天考试。检查文具，慢慢读题，你准备好了。":R.ph==="pdf"?`离期末考试还有 ${left} 天。先做纸上的复习，这里每天最多 10 分钟。`:R.ph==="after"?(R.r.length?"先快测，会的不重学，只补不会的。":"今天没有安排，点一颗星球玩一玩。"):"点一颗星球开始。";
  return`<div class="xy-greet xy-glass"><h1>${KID.short}，${md(t)} ${wk(t)}</h1><div class="xy-greet__row">${R.r.length?`<svg class="xy-ring ${ok===R.r.length?"is-full":""}" viewBox="0 0 86 86"><circle class="bg" cx="43" cy="43" r="36" fill="none" stroke-width="10"/><circle class="v" cx="43" cy="43" r="36" fill="none" stroke-width="10" stroke-linecap="round" stroke-dasharray="${c*ok/R.r.length} 999" transform="rotate(-90 43 43)" ${ok?"":'opacity="0"'}/><text x="43" y="50" text-anchor="middle" font-size="20" font-weight="700">${ok}/${R.r.length}</text></svg>`:""}<div class="xy-greet__text">${R.r.length&&ok===R.r.length?"今天的事全部做完了，真棒！":line}</div></div></div>
  ${R.r.length?`<div class="xy-tasks xy-glass">${R.r.map((x,i)=>`<button class="xy-task ${i===now?"is-now":""}" data-task="${i}" ${x.k==="pdf"?`aria-pressed="${!!x.ok}"`:""}>${icon(x.s,IC[x.s]||(x.s==="rev"?"rose":"sun"),"xy-ic--sm")}<span class="xy-task__text"><b>${esc(x.b)}</b><small>${esc(x.sm)}</small></span><span class="xy-act ${x.ok?"xy-act--ok":i===now?"xy-act--go":""}">${x.ok?"✓":x.k==="pdf"?"打勾":x.k==="link"?"去听":"开始"}</span></button>`).join("")}</div>`:""}
  <button class="xy-rowlink xy-glass" data-add>${icon("cam","sky","xy-ic--sm")}<span class="xy-rowlink__text"><b>记一道纸上的错题</b><small>拍下来，隔天提醒重做</small></span></button>`}
const LV=["没开始","初步会了","真正掌握"];
function unitCard(u){const U=UN[u],s=uStat(u),B=bankOf(u).sort((a,b)=>b.n-a.n),next=P[u].find(p=>S.p[p.id]?.weak)||P[u].find(p=>!st(p.id)),due=P[u].filter(p=>dueP().includes(p.id));
  return`<section class="unit xy-glass-hi"><button class="back" data-sun>‹ 今天</button><div class="unit__h"><span class="orb-s pl--${U.s}">${ring(u)}<b>${$(`[data-unit="${u}"] b`)?.textContent||U.no.replace(/第|单元|Unit /g,"")[0]}</b></span><div><h2>${esc(U.s==="yw"?U.no:U.n)}</h2><small>${SN[U.s]}，${U.s==="yw"?U.xie.filter(x=>!x[0].startsWith("语文园地")).map(x=>x[0]).join("、"):U.no}</small></div></div>
  <dl><dt>会了</dt><dd>${s.a} / ${s.n} 个小关${s.s?`，真正掌握 ${s.s} 个`:""}</dd>${B.length?`<dt>常错</dt><dd>${esc(B[0].q.t||"纸上的错题").slice(0,40)}<small>错过 ${B[0].n} 次</small></dd>`:`<dt>容易错</dt><dd>${esc(U.s==="yw"?U.xing[0][1]:U.traps[0])}</dd>`}${due.length?`<dt>到期</dt><dd>${due.map(p=>p.n).join("、")}</dd>`:""}</dl>
  <div class="unit__b">${next?`<button class="xy-btn xy-btn--action" data-pt="${next.id}">${st(next.id)||next===P[u][0]?"开始闯关":"接着闯关"}</button>`:due.length?`<button class="xy-btn xy-btn--action" data-rev>隔天再做</button>`:""}<button class="xy-btn xy-btn--ghost" data-test="${u}">快测一下</button></div>
  <ul class="pts">${P[u].map(p=>{const q=S.p[p.id],k=q?.st||0;return`<li><button data-pt="${p.id}"><i class="s${k}"></i><b>${esc(p.n)}</b><small>${k===1&&q.due?(q.due<=today()?"今天再做":q.due===plus(today(),1)?"明天再做":md(q.due)+"再做"):q?.weak?"还要补":LV[k]}</small></button></li>`}).join("")}</ul></section>`}

/* ---- 错题本 ---- */
const isPaper=b=>b.q.kind==="paper";
function vBank(){const K=Object.keys(S.bank),due=dueB();let old=0;try{old=Object.keys(JSON.parse(localStorage.getItem(KID.id+"/review_2a_v1")||"{}").bank||{}).length}catch(e){}
  set(bar()+`<main><div class="hd"><div><h1 class="pt">错题本</h1><p class="lead">${K.length?`还有 ${K.length} 道。隔天做对两次，就清零。`:"现在是空的。"}${S.clear?`已经清零 ${S.clear} 道。`:""}</p></div><div class="hd__b">${due.length?`<button class="xy-btn xy-btn--action" data-rev>重做 ${due.length} 道</button>`:""}<button class="xy-btn xy-btn--ghost" data-add>记一道纸上的错题</button>${K.length?'<button class="xy-btn xy-btn--ghost" data-print>打印错题卷</button>':""}</div></div>
  ${["yw","sx","en"].map(s=>{const L=K.filter(k=>S.bank[k].s===s);return L.length?`<section class="panel xy-glass-hi"><h2>${SN[s]}</h2><ul class="bank">${L.map(k=>{const b=S.bank[k];return`<li>${b.ph?`<img data-ph="${b.ph}" alt="拍下来的错题">`:""}<div><b class="${b.q.en?"xy-en":""}">${esc(b.q.t||"看照片")}</b><small>${UN[b.u].no}${b.p?"，"+esc(PT[b.p]?.n||""):""}${b.c?"，"+b.c:""}，错过 ${b.n} 次</small></div><span class="ok2"><i class="${b.ok>0?"on":""}"></i><i></i></span><button class="del" data-del="${esc(k)}" aria-label="删掉这道">✕</button></li>`}).join("")}</ul></section>`:""}).join("")}
  ${old?`<p class="note">期末复习网页里另外还有 ${old} 道错题，<a class="xy-link" href="${BASE}review/${KID.id}/">去那边练</a>。</p>`:""}${K.length?"":`<div class="empty xy-glass"><img src="${BASE}assets/kid-${KID.id}.webp" alt=""><p>做错的题会自动来这里。纸上的错题，拍张照片也能放进来。</p></div>`}</main>`);photos(app)}
/* 照片放 IndexedDB，不占进度的空间 */
let DB;const idb=(m,f)=>new Promise((ok,no)=>{const run=()=>{try{const t=DB.transaction("ph",m),r=f(t.objectStore("ph"));t.oncomplete=()=>ok(r&&r.result);t.onerror=()=>no(t.error)}catch(e){no(e)}};if(DB)return run();let o;try{o=indexedDB.open("desk",1)}catch(e){return no(e)}o.onupgradeneeded=()=>o.result.createObjectStore("ph");o.onsuccess=()=>{DB=o.result;run()};o.onerror=()=>no(o.error)});
const photos=el=>Promise.all([...el.querySelectorAll("[data-ph]")].map(i=>idb("readonly",s=>s.get(i.dataset.ph)).then(d=>{if(d){i.src=d;return i.decode().catch(()=>{})}i.remove()}).catch(()=>i.remove())));
const shrink=f=>new Promise((ok,no)=>{const i=new Image(),u=URL.createObjectURL(f);i.onload=()=>{const k=Math.min(1,1200/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=i.width*k;c.height=i.height*k;c.getContext("2d").drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL("image/jpeg",.72))};i.onerror=no;i.src=u});
function dialog(h,c=""){const e=document.createElement("div");e.className="xy-scrim scrim";e.innerHTML=`<div class="xy-dialog ${c}" role="dialog" aria-modal="true">${h}</div>`;document.body.append(e);e.onclick=x=>{if(x.target===e||x.target.closest("[data-x]"))e.remove()};return e}
function vAdd(){let s=sel?UN[sel].s:"sx",ph=null,c="";const e=dialog("","add");const box=e.firstElementChild;
  const draw=()=>{const v=k=>box.querySelector(k)?.value||"",t=v("#a-t"),a=v("#a-a"),u=v("#a-u");box.innerHTML=`<h2>记一道纸上的错题</h2><div class="seg">${["yw","sx","en"].map(k=>`<button class="${k===s?"is-on":""}" data-s="${k}">${SN[k]}</button>`).join("")}</div>
   <label class="shot ${ph?"has":""}">${ph?`<img src="${ph}" alt="拍下来的题">`:`${icon("cam","sky","xy-ic--sm")}<span>拍照或选一张照片</span>`}<input id="a-p" type="file" accept="image/*"></label>
   <label class="f">单元<select id="a-u">${D[s].map(x=>`<option value="${x.id}" ${x.id===(u||sel)?"selected":""}>${x.no} ${esc(UN[x.id].short)}</option>`).join("")}</select></label>
   <label class="f">题目（有照片可以不写）<input id="a-t" value="${esc(t)}" autocomplete="off"></label><label class="f">正确答案（可以不写）<input id="a-a" value="${esc(a)}" autocomplete="off"></label>
   <div class="seg">${CAUSE[s].map(k=>`<button class="${k===c?"is-on":""}" data-c="${k}">${k}</button>`).join("")}</div>
   <div class="xy-dialog__btns"><button class="xy-btn xy-btn--ghost" data-x>不记了</button><button class="xy-btn xy-btn--action" data-ok>放进错题本</button></div>`;
   box.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{s=b.dataset.s;c="";draw()});box.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{c=b.dataset.c;draw()});
   box.querySelector("#a-p").onchange=async x=>{const f=x.target.files[0];if(!f)return;try{ph=await shrink(f);draw()}catch(_){toast("这张照片打不开，换一张")}};
   box.querySelector("[data-ok]").onclick=async()=>{const t=box.querySelector("#a-t").value.trim(),a=box.querySelector("#a-a").value.trim(),u=box.querySelector("#a-u").value;if(!t&&!ph)return toast("先拍照，或写下题目");
    const id=KID.id+"-"+Date.now();if(ph)try{await idb("readwrite",o=>o.put(ph,id))}catch(_){ph=null;if(!t)return toast("照片存不下，请写下题目");toast("照片没存上，只记了题目")}
    S.bank["paper|"+id]={u,s,q:{kind:"paper",t,a,en:s==="en"?1:0},c,ok:0,n:1,last:today(),ph:ph?id:null};save();e.remove();render();toast("记下了，明天提醒重做")}};draw()}
/* 打印：原题加一道同类题，答案另起一页 */
async function vPrint(){const K=Object.keys(S.bank).slice(0,14),an=[];const line=(b,q,i,v)=>{an.push([i+(v?"（同类）":""),q.a||"请家长核对"]);return`<div class="t"><b class="${q.en?"xy-en":""}">${esc(q.py?`${q.t}　（${q.py}）`:q.kind==="order"?"写成英文："+q.t:q.kind==="spell"?"写英文："+q.t:q.t||"")}</b>${q.o?`<p class="${q.en?"xy-en":""}">${q.o.map(esc).join("　　")}</p>`:""}</div><div class="sp ${b.s}"></div>`};
  $("#paper").innerHTML=`<h1>${KID.short}的错题清零卷</h1><p class="m">${md(today())}　　用时：＿＿＿分钟　　做对：＿＿＿道</p><ol>${K.map((k,i)=>{const b=S.bank[k],v=b.s==="sx"&&b.p&&GEN[b.p]?PT[b.p].solo(1)[0]:null;return`<li><small>${SN[b.s]} ${UN[b.u].no}</small>${b.ph?`<img data-ph="${b.ph}">`:""}${line(b,b.q,i+1)}${v?`<small>换个数字再做一次</small>${line(b,v,i+1,1)}`:""}</li>`}).join("")}</ol><section><h2>答案（给家长）</h2>${an.map(a=>`<p>${a[0]}. ${esc(a[1])}</p>`).join("")}</section>`;
  await photos($("#paper"));dayS().paper=1;save();print()}

/* ---- 家长看 ---- */
function vHome(){const t=today(),W=[...Array(7)].map((_,i)=>plus(t,i-6)),dd=W.map(d=>S.day[d]||{n:0,r:0,done:[],pdf:[]}),act=dd.filter(d=>d.n||d.pdf.length||d.done.length).length,n=dd.reduce((a,d)=>a+d.n,0),r=dd.reduce((a,d)=>a+d.r,0),mx=Math.max(10,...dd.map(d=>d.n));
  const B=Object.values(S.bank),byP={};B.forEach(b=>{const k=b.p||b.u;byP[k]=(byP[k]||0)+b.n});const top=Object.entries(byP).sort((a,b)=>b[1]-a[1])[0],tp=top&&(PT[top[0]]||P[top[0]]?.[0]),cs={};B.forEach(b=>b.c&&(cs[b.c]=(cs[b.c]||0)+1));const tc=Object.entries(cs).sort((a,b)=>b[1]-a[1])[0];
  set(bar()+`<main><h1 class="pt">这一周</h1><p class="lead">${md(W[0])}到${md(t)}</p><div class="xy-stats">${[[act,"学习的天数"],[n?Math.round(r/n*100)+"%":"—",`做对的比例，共 ${n} 题`],[Object.values(S.p).filter(p=>p.st===2).length,"真正掌握的小关"],[B.length,"还没清零的错题"]].map(x=>`<div class="xy-stat xy-glass"><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div>
  <div class="two"><section class="panel xy-glass-hi"><h2>周末问孩子两句话</h2>${tp?`<ol class="ask"><li>这周“${esc(top[0] in PT?tp.n:UN[top[0]].short)}”错得最多，你觉得是为什么？${tc?`<small>记下来的原因里，“${tc[0]}”最多。</small>`:""}</li><li>你当小老师讲一遍：${esc(tp.say)}</li></ol>`:`<p class="note">做过几天以后，这里会写出最该问的两句话。</p>`}</section>
  <section class="panel xy-glass-hi"><h2>每天做了几题</h2><div class="wk">${dd.map((d,i)=>`<div><span>${d.n||""}</span><i style="height:${d.n/mx*100}%"></i><small>${wk(W[i]).slice(2)}</small></div>`).join("")}</div></section></div>
  <section class="panel xy-glass-hi"><h2>三科进度</h2>${["yw","sx","en"].map(s=>{const L=D[s].flatMap(u=>P[u.id]),a=L.filter(p=>st(p.id)===1).length,b=L.filter(p=>st(p.id)===2).length;return`<div class="pg"><b>${SN[s]}</b><div class="pg__b"><i class="s2" style="width:${b/L.length*100}%"></i><i class="s1" style="width:${a/L.length*100}%"></i></div><span>${a+b} / ${L.length}</span></div>`}).join("")}<p class="note">绿色是真正掌握：第一次做对以后，隔 1 天、3 天、7 天再做，都对了才算。黄色是初步会了。</p></section>
  <section class="panel xy-glass-hi"><h2>说明和备份</h2><ul class="trap"><li>听写、跟读和“讲一讲”，由孩子自己点对错，请您偶尔抽查。</li><li>${XY?"心远每个数学小关后面多一道提优题。":"悠然的数学先看图、先想一步，再列式。提优题在做完以后自己选做。"}</li><li>${today()<=EXAM?"考试前以复习 PDF 为主，这里只排到期的题，每天最多 10 分钟。":"每天语文、数学各一关，"+(today()<LB?"英语一关。":"英语在听力营里做。")}</li><li>进度只存在这台设备的这个浏览器里。备份码不包括照片。</li></ul><div class="xy-dialog__btns" style="justify-content:flex-start"><button class="xy-btn xy-btn--ghost" data-cp>复制备份码</button><button class="xy-btn xy-btn--ghost" data-rs>粘贴恢复</button><a class="xy-btn xy-btn--ghost" href="${BASE}${KID.id}/">英语日课</a><a class="xy-btn xy-btn--ghost" href="${BASE}review/${KID.id}/">期末复习网页</a></div></section></main>`)}
const copy=()=>navigator.clipboard.writeText("DK1"+btoa(unescape(encodeURIComponent(JSON.stringify(S))))).then(()=>toast("备份码已复制"),()=>toast("没复制上，再点一次"));
async function restore(){let o;try{const t=(await navigator.clipboard.readText()).trim();if(!t.startsWith("DK1"))throw 0;o=JSON.parse(decodeURIComponent(escape(atob(t.slice(3)))));if(!o.p||!o.bank)throw 0}catch(e){return toast("剪贴板里没有备份码")}
  const e=dialog(`<h2>用备份换掉现在的进度？</h2><p>备份里会了 ${Object.values(o.p).filter(p=>p.st).length} 个小关，现在是 ${Object.values(S.p).filter(p=>p.st).length} 个。换了以后，现在的进度就没有了。</p><div class="xy-dialog__btns"><button class="xy-btn xy-btn--ghost" data-x>不换</button><button class="xy-btn xy-btn--action" data-y>换成备份</button></div>`);e.querySelector("[data-y]").onclick=()=>{S=Object.assign({p:{},ut:{},bank:{},day:{},clear:0},o);save();e.remove();render();toast("进度已恢复")}}

/* ---- 做题 ---- */
const X='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
let quit=null;
function run(title,steps,done){let si=0;const res=[];quit=()=>{quit=null;render()};
  const frame=h=>set(`<div id="edge"></div><header class="xy-bar"><button class="xy-round" data-quit aria-label="退出">${X}</button><div class="xy-focus-title xy-glass">${esc(title)}</div>${steps.length>1?`<div class="xy-steps">${steps.map((x,i)=>`<span class="xy-step ${i===si?"is-on":i<si?"is-done":""}">${x.n}</span>`).join("")}</div>`:""}</header><main class="do">${h}</main>`);
  const next=()=>{if(++si>=steps.length){quit=null;done(res)}else step()};
  const step=()=>{const s=steps[si];if(s.page){frame(s.page()+`<div class="go"><button class="xy-btn xy-btn--action xy-btn--lg" data-next>${s.btn||"下一步"}</button>${s.alt?`<button class="xy-btn xy-btn--ghost xy-btn--lg" data-alt>${s.alt}</button>`:""}</div>`);app.querySelector("[data-next]").onclick=next;const a=app.querySelector("[data-alt]");if(a)a.onclick=()=>{si=0;step()};return}
    const Q=s.cards();let i=0;const card=()=>{if(i>=Q.length)return next();const{q,p,k,ph}=Q[i];frame(`<div class="xy-prog xy-prog--school"><i style="width:${i/Q.length*100}%"></i></div><div class="xy-prompt" id="q"></div>`);
      ask1($("#q"),q,{n:i+1,m:Q.length,tag:s.tag||(p?p.n:""),guide:s.guide,ph},ok=>{count(ok);let key=k;if(!s.guide){if(k)retried(k,ok);else if(!ok&&p)key=wrong(q,p)}else if(!ok&&p&&q.kind!=="dict")key=null;res.push({ok,p:p?.id,k,step:si});return key},()=>{i++;card()})};card()};step()}
/* 一道题。judge(ok) 记成绩并返回错题编号，nx 下一题 */
function ask1(el,q,c,judge,nx){let v="",over=false;const en=q.en?"xy-en":"";
  const head=`<div class="xy-prompt__q">第 ${c.n} / ${c.m} 题${c.tag?"，"+esc(c.tag):""}</div>`;
  const after=(ok,h="")=>{if(over)return;over=true;const key=judge(ok);const e=document.createElement("div");e.className="res "+(ok?"is-ok":"is-no");
    e.innerHTML=`<b>${ok?one(["对了！","真棒！","做对了！","好样的！"]):"再看一看"}</b><p>${ok?"":q.a&&q.kind!=="paper"?`正确答案是 <span class="${en}">${esc(q.a)}</span>。`:""}${esc(q.kind==="dict"||q.en&&q.kind!=="clue"?"":q.w||"")}</p>${!ok&&!c.guide&&q.pic?pic(q.pic):""}${h}${!ok&&key&&S.bank[key]?`<div class="seg why"><span>为什么错？</span>${CAUSE[S.bank[key].s].map(x=>`<button data-w="${x}">${x}</button>`).join("")}</div>`:""}<button class="xy-btn xy-btn--action xy-btn--lg" data-nx>下一题</button>`;
    el.querySelector("#ctl").replaceChildren(e);e.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{S.bank[key].c=b.dataset.w;save();e.querySelectorAll("[data-w]").forEach(x=>x.classList.toggle("is-on",x===b))});e.querySelector("[data-nx]").onclick=nx;if(q.au)say(q.au)};
  const opts=(o,a,cb,cls="")=>`<div class="opts ${cls}" style="--n:${o.length}">${o.map(x=>`<button class="xy-opt ${/^[\x20-\x7e]+$/.test(x)&&/[a-z]/i.test(x)?"xy-en":""}" data-v="${esc(x)}">${esc(x)}</button>`).join("")}</div>`;
  const bind=(root,a,cb)=>root.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{const ok=b.dataset.v===String(a);b.classList.add(ok?"is-ok":"is-bad");if(!ok)root.querySelectorAll("[data-v]").forEach(x=>x.dataset.v===String(a)&&x.classList.add("is-ok"));root.querySelectorAll("[data-v]").forEach(x=>x.disabled=true);setTimeout(()=>cb(ok),ok?380:900)});
  const shown=q.blank??q.t;
  if(q.kind==="clue"){const tok=s=>s.split(" ").filter(Boolean).map(w=>`<button class="tk" data-tk="${esc(w.replace(/[.,?!]/g,""))}">${esc(w)}</button>`).join(" ");
    el.innerHTML=head+`<div class="stem xy-en">${tok(q.pre)} <span class="gap">____</span> ${tok(q.post)}</div>${c.guide?`<p class="hint" id="h">${esc(q.clue)}</p>`:""}<div id="ctl"></div>`;const ctl=el.querySelector("#ctl");
    const hit=()=>{const W=q.key.split(" ");el.querySelectorAll("[data-tk]").forEach(t=>W.includes(t.dataset.tk)&&t.classList.add("is-hit"))};
    const choose=()=>{ctl.innerHTML=opts(q.o,q.a);bind(ctl,q.a,ok=>{hit();el.querySelector(".gap").textContent=q.a;after(ok)})};
    if(!c.guide)return choose();const K=q.key.split(" ");el.querySelectorAll("[data-tk]").forEach(t=>t.onclick=()=>{if(over||ctl.innerHTML)return;if(K.includes(t.dataset.tk)){hit();el.querySelector("#h").textContent="找到了。现在选一选。";choose()}else{t.classList.add("is-miss");setTimeout(()=>t.classList.remove("is-miss"),500)}});return}
  if(q.kind==="dict"){const hide=()=>{el.innerHTML=head+`<div class="stem sent2">${esc(q.t)}</div><div class="py">${esc(q.py)}</div><p class="hint">听整句话，把词写在本子上。</p><div id="ctl"><div class="xy-prompt__btns"><button class="xy-btn xy-btn--ghost xy-btn--lg" data-hear>听一听</button><button class="xy-btn xy-btn--action xy-btn--lg" data-see>看答案</button></div></div>`;read(q.speak);el.querySelector("[data-hear]").onclick=()=>read(q.speak);
      el.querySelector("[data-see]").onclick=()=>{el.querySelector(".stem").innerHTML=esc(q.speak).replace(q.a,`<mark>${q.a}</mark>`);el.querySelector(".hint").innerHTML=`<span class="tian">${[...q.a].map(z=>`<i>${z}</i>`).join("")}</span>`;el.querySelector("#ctl").innerHTML=`<div class="xy-prompt__btns"><button class="xy-btn xy-btn--ghost xy-btn--lg" data-n>写错了</button><button class="xy-btn xy-btn--action xy-btn--lg" data-y>写对了</button></div>`;
        el.querySelector("[data-y]").onclick=()=>{if(over)return;over=true;judge(true);nx()};el.querySelector("[data-n]").onclick=()=>after(false,`<p>改对它，再写两遍。</p>`)}};
    if(!q.peek)return hide();el.innerHTML=head+`<div class="stem sent2">${esc(q.speak).replace(q.a,`<mark>${q.a}</mark>`)}</div><div class="py">${esc(q.py)}</div><p class="hint">看清楚每个字，读一遍，再藏起来写。</p><div id="ctl"><div class="xy-prompt__btns"><button class="xy-btn xy-btn--ghost xy-btn--lg" data-hear>听一听</button><button class="xy-btn xy-btn--action xy-btn--lg" data-hd>藏起来，我来写</button></div></div>`;el.querySelector("[data-hear]").onclick=()=>read(q.speak);el.querySelector("[data-hd]").onclick=hide;return}
  if(q.kind==="paper"){el.innerHTML=head+(c.ph?`<img class="ph" data-ph="${c.ph}" alt="拍下来的错题">`:"")+`<div class="stem ${en}">${esc(q.t)}</div><p class="hint">在纸上重做一遍，再请爸爸妈妈看。</p><div id="ctl"><div class="xy-prompt__btns">${q.a?'<button class="xy-btn xy-btn--ghost xy-btn--lg" data-see>看答案</button>':""}<button class="xy-btn xy-btn--ghost xy-btn--lg" data-n>还不对</button><button class="xy-btn xy-btn--action xy-btn--lg" data-y>做对了</button></div></div>`;photos(el);el.querySelector("[data-see]")?.addEventListener("click",()=>el.querySelector(".hint").textContent="答案："+q.a);el.querySelector("[data-y]").onclick=()=>after(true);el.querySelector("[data-n]").onclick=()=>after(false);return}
  if(q.kind==="spell"||q.kind==="order"){const words=q.kind==="order",parts=words?q.a.split(" "):[...q.a],fix=x=>!words&&!/[a-zA-Z]/.test(x);const go=()=>{const pool=shuf(parts.map((x,i)=>({x,i})).filter(o=>!fix(o.x)));if(pool.length>1&&pool.every((o,i)=>o.x===parts.filter(x=>!fix(x))[i]))pool.reverse();const got=[];
      el.innerHTML=head+`<div class="stem">${q.img?`<img class="wi" src="${BASE}assets/w3d/${q.img}.webp" alt="">`:""}${esc(q.t)}</div><div class="slots xy-en ${words?"wd":""}" id="sl"></div><div id="ctl"><div class="tiles xy-en ${words?"wd":""}">${pool.map((o,i)=>`<button data-i="${i}">${esc(o.x)}</button>`).join("")}</div><div class="xy-prompt__btns">${words||c.guide?'<button class="xy-btn xy-btn--ghost" data-hear>听一听</button>':""}<button class="xy-btn xy-btn--ghost" data-bk>退一个</button></div></div>`;
      const draw=()=>{let k=0;el.querySelector("#sl").innerHTML=parts.map(x=>fix(x)?`<u>${x===" "?"&nbsp;":esc(x)}</u>`:`<i>${got[k]!=null?esc(pool[got[k]].x):""}</i>${(k++,"")}`).join("");el.querySelectorAll("[data-i]").forEach(b=>b.classList.toggle("used",got.includes(+b.dataset.i)))};draw();
      el.querySelector("[data-hear]")?.addEventListener("click",()=>say(q.au));el.querySelector("[data-bk]").onclick=()=>{got.pop();draw()};
      el.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(over||got.includes(i))return;got.push(i);draw();if(got.length===pool.length){let k=0;const s=parts.map(x=>fix(x)?x:pool[got[k++]].x).join(words?" ":"");const ok=s===q.a;el.querySelector("#sl").classList.add(ok?"ok":"no");setTimeout(()=>after(ok),ok?450:900)}})};
    if(!q.peek)return go();el.innerHTML=head+`<div class="stem xy-en">${esc(q.a)}</div><p class="hint">${esc(q.t)}</p><div id="ctl"><div class="xy-prompt__btns"><button class="xy-btn xy-btn--ghost xy-btn--lg" data-hear>听一听</button><button class="xy-btn xy-btn--action xy-btn--lg" data-hd>我来拼</button></div></div>`;say(q.au);el.querySelector("[data-hear]").onclick=()=>say(q.au);el.querySelector("[data-hd]").onclick=go;return}
  /* 选择和填数 */
  const main=()=>{el.innerHTML=head+`<div class="stem ${q.enword?"xy-en big":""} ${/^[\d\s+−×÷=?()　○]+$/.test(q.t)?"big":""}">${esc(q.enword||q.t)}</div>${q.enword?`<p class="hint">${esc(q.t)}</p>`:""}${c.guide?(q.pic?pic(q.pic):q.hint?`<p class="hint">${esc(q.hint)}</p>`:""):""}${q.o?"":'<div class="inp" id="inp" aria-live="polite"></div>'}<div id="ctl"></div>`;const ctl=el.querySelector("#ctl");if(q.au){say(q.au);const b=el.querySelector(".stem");b.classList.add("tap");b.onclick=()=>say(q.au)}
    if(q.o){ctl.innerHTML=opts(q.o,q.a);bind(ctl,q.a,ok=>after(ok,q.enword&&D.img[q.id]?`<div>${im(q.id)}</div>`:""));return}
    ctl.innerHTML=`<div class="pad">${[1,2,3,4,5,"删",6,7,8,9,0,"好"].map(k=>`<button class="${k==="好"?"ok":""}" data-k="${k}">${k}</button>`).join("")}</div>`;ctl.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(k==="删")v=v.slice(0,-1);else if(k==="好"){if(v)after(String(+v)===q.a);return}else if(v.length<4)v+=k;el.querySelector("#inp").textContent=v})};
  if(!(c.guide&&q.first))return main();
  /* 有提示：先想一步 */
  el.innerHTML=head+`<div class="stem">${esc(q.t)}</div>${XY?"":pic(q.pic)}<div class="think"><b>${esc(q.first.q)}</b><div id="ctl"></div></div>`;const ctl=el.querySelector("#ctl"),try1=()=>{ctl.innerHTML=opts(q.first.o,q.first.a,null,"txt");ctl.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{if(b.dataset.v===q.first.a){b.classList.add("is-ok");setTimeout(main,420)}else{b.classList.add("is-bad");b.disabled=true}})};try1()}

/* ---- 四步过关 ---- */
function lookPage(p){AUD=[];const r=k=>`<div class="kv">${k.map(x=>`<b>${esc(x[0])}</b><span>${esc(x[1])}</span>`).join("")}</div>`;
  return`<section class="panel xy-glass-hi look"><h2>${esc(p.n)}</h2><p class="one">${esc(p.one)}</p>${p.pic?pic(p.pic):""}${p.life?`<p class="life ${p.enlife?"xy-en":""}">${esc(p.life)}</p>`:""}${p.kv?r(p.kv):""}
  ${p.words?`<div class="cards">${p.words.map(w=>`<button data-rd="${esc(w[2])}"><small>${w[1]}</small><b>${w[0]}</b></button>`).join("")}</div><p class="note">点一下，听一句话。</p>`:""}
  ${p.poems?.map(s=>`<div class="poem"><b>${s[0]}</b><small>${s[1]}</small>${s[2].split("|").map(l=>`<div>${l}</div>`).join("")}</div>`).join("")||""}${p.ju?.length?`<ul class="trap ju">${p.ju.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}
  ${p.ew?`<div class="cards ew">${p.ew.map(x=>`<button ${au(x)}>${im(x[0])}<b class="xy-en">${esc(x[0])}</b><small>${esc(x[1])}</small></button>`).join("")}</div>`:""}${p.es?`<div class="es">${p.es.map(x=>`<button ${au(x)}><span class="xy-en">${esc(x[0])}</span><small>${esc(x[1])}</small></button>`).join("")}</div>`:""}
  ${p.words||p.ew||p.es?"":`<button class="xy-btn xy-btn--ghost" data-rd="${esc(p.one+(p.enlife?"":" "+(p.life||"")))}">读给我听</button>`}</section>`}
let AUD=[];const au=x=>{AUD.push(x);return`data-au="${AUD.length-1}"`};
const badOf=p=>Object.values(S.bank).filter(b=>b.p===p.id).map(b=>b.q.id).filter(Boolean);
const extra=u=>{const b=UN[u].plus;if(!b?.length)return[];const x=one(b);return[x.o?C(x.q,x.a,x.o,x.w):N(x.q,x.a,x.w)]};
function startPt(id){const p=PT[id];run(p.n,[{n:"看懂",page:()=>lookPage(p),btn:"看懂了"},{n:"带提示练",guide:1,cards:()=>p.guide().map(q=>({q,p}))},
  {n:"讲一讲",page:()=>`<section class="panel xy-glass-hi say"><img src="${BASE}assets/kid-${KID.id}.webp" alt=""><div><h2>现在你是小老师</h2><p class="one">${esc(p.say)}</p><p class="note">讲给爸爸妈妈听。讲得清楚，就是真的懂了。</p></div></section>`,btn:"我讲清楚了",alt:"再看一遍"},
  {n:"自己做",cards:()=>[...p.solo(4,badOf(p)).map(q=>({q,p})),...(XY&&p.s==="sx"?extra(p.u).map(q=>({q:{...q,plus:1},p:{...p,n:"提优题"}})):[])]}],
  res=>{const L=res.filter(r=>r.step===3),core=XY&&p.s==="sx"&&UN[p.u].plus?.length?L.slice(0,-1):L,bad=core.filter(r=>!r.ok).length,ok=bad<=(core.length>5?2:1),was=st(p.id);if(ok)learned(p.id);else{pt(p.id).weak=1;pt(p.id).last=today();save()}
    finish(ok,ok?(was?"又练了一遍":"初步会了！"):"差一点点",ok?(was===2?"这一关早就真正掌握了。":was?"到期的那天再来做几道，日子没有变。":"明天再做几道新的题。隔 1 天、3 天、7 天都做对，星星就亮了。"):`自己做的 ${core.length} 题里错了 ${bad} 题。歇一会儿，再看一遍“看懂”。`,p.u,!XY&&p.s==="sx"&&ok&&UN[p.u].plus?.length?["挑战一道提优题",()=>run("提优题",[{n:"提优题",cards:()=>extra(p.u).map(q=>({q:{...q,plus:1},p:{...p,n:"提优题"}}))}],r=>finish(r[0].ok,r[0].ok?"提优题也做对了！":"敢挑战就很棒",r[0].ok?"":"这道题放进错题本了，明天再想想。",p.u))]:null,p.id)})}
function finish(ok,h,t,u,more,id){sel=u||sel;tab="map";render();const p=id&&S.p[id];const e=dialog(`<img class="xy-kidav" src="${BASE}assets/avatar-${KID.id}.webp" alt=""><h2>${esc(h)}</h2>${p&&ok&&p.st===1?`<div class="path">${["今天",...STEP.map(n=>n+" 天后")].map((x,i)=>`<span class="${i<=p.lv?"on":""}"><i></i>${x}</span>`).join("")}</div>`:""}${t?`<p>${esc(t)}</p>`:""}<div class="xy-dialog__btns">${more?`<button class="xy-btn xy-btn--ghost" data-m>${more[0]}</button>`:""}<button class="xy-btn xy-btn--action" data-x>好的</button></div>`,"xy-dialog--cel");if(more)e.querySelector("[data-m]").onclick=()=>{e.remove();more[1]()}}
function startTest(u){run("快测："+UN[u].short,[{n:"快测",cards:()=>P[u].flatMap(p=>p.solo(p.words?1:2,[]).slice(0,2).map(q=>({q,p})))}],res=>{const by={};res.forEach(r=>(by[r.p]=by[r.p]||[]).push(r.ok));const good=[],bad=[];for(const k in by){if(by[k].every(Boolean)){good.push(k);learned(k)}else{bad.push(k);const p=pt(k);p.weak=1;p.last=today()}}S.ut[u]=today();const d=dayS();d.done.push("t:"+u);save();
  finish(!bad.length,bad.length?`会了 ${good.length} 关，要补 ${bad.length} 关`:"全部都会！",bad.length?`只要补：${bad.map(k=>PT[k].n).join("、")}。`:"明天再抽几道，看看还记不记得。",u,bad.length?["现在补第一关",()=>startPt(bad[0])]:null)})}
function startRev(){const ps=dueP().slice(0,4),bs=dueB().slice(0,Math.max(3,14-ps.length*3));if(!ps.length&&!bs.length)return toast("今天没有到期的题");
  const mk=k=>{const b=S.bank[k],p=PT[b.p];if(b.ok===1&&b.s==="sx"&&p&&GEN[p.id]&&!b.q.plus)return{q:p.solo(1)[0],p:{...p,n:"换了数字，再做一次"},k};return{q:{...b.q,o:b.q.o&&shuf(b.q.o)},p:p||{id:null,s:b.s,u:b.u,n:"纸上的错题"},k,ph:b.ph}};
  run("隔天再做",[...(ps.length?[{n:"到期的小关",cards:()=>ps.flatMap(id=>PT[id].solo(PT[id].words?2:3,badOf(PT[id])).slice(0,3).map(q=>({q,p:PT[id]})))}]:[]),...(bs.length?[{n:"错题",cards:()=>bs.map(mk)}]:[])],res=>{let up=0,star=0;ps.forEach(id=>{const L=res.filter(r=>r.p===id&&!r.k);const ok=L.filter(r=>!r.ok).length===0||(L.length>2&&L.filter(r=>!r.ok).length<=1&&PT[id].words);reviewed(id,ok);if(ok){up++;if(st(id)===2)star++}});dayS().rev=1;save();const w=res.filter(r=>!r.ok).length;
    finish(!w,star?`点亮了 ${star} 颗星！`:w?"做完了":"全都记得！",`做了 ${res.length} 题，对了 ${res.length-w} 题。${w?"错的明天再来。":""}`)})}

document.addEventListener("click",e=>{const g=s=>e.target.closest(s);let x;
  if(x=g("[data-au]"))return say(AUD[x.dataset.au]);if(x=g("[data-rd]"))return read(x.dataset.rd);if(g("[data-quit]"))return quit&&quit();
  if(x=g("[data-tab]")){tab=x.dataset.tab;sel=null;return render()}if(x=g("[data-filt]")){filt=x.dataset.filt;return vMap()}
  if(g("[data-sun]")){sel=null;return vMap()}if(x=g("[data-unit]"))return pickUnit(sel===x.dataset.unit?null:x.dataset.unit);
  if(x=g("[data-pt]"))return startPt(x.dataset.pt);if(x=g("[data-test]"))return startTest(x.dataset.test);if(g("[data-rev]"))return startRev();if(g("[data-add]"))return vAdd();if(g("[data-print]"))return vPrint();if(g("[data-cp]"))return copy();if(g("[data-rs]"))return restore();
  if(x=g("[data-del]")){const k=x.dataset.del,b=S.bank[k];const d=dialog(`<h2>删掉这道错题？</h2><p>${esc(b.q.t||"拍下来的错题")}</p><div class="xy-dialog__btns"><button class="xy-btn xy-btn--ghost" data-x>留着</button><button class="xy-btn xy-btn--action" data-y>删掉</button></div>`);d.querySelector("[data-y]").onclick=()=>{if(b.ph)idb("readwrite",s=>s.delete(b.ph)).catch(()=>{});delete S.bank[k];save();d.remove();vBank()};return}
  if(x=g("[data-task]")){const t=route().r[+x.dataset.task];if(t.k==="pdf"){const d=dayS(),i=d.pdf.indexOf(t.i);i<0?d.pdf.push(t.i):d.pdf.splice(i,1);save();return vMap()}if(t.k==="pt")return startPt(t.id);if(t.k==="test")return startTest(t.id);if(t.k==="rev")return startRev();if(t.k==="paper")return vPrint();if(t.k==="link")location.href=t.href}});
render();
let wS=small();addEventListener("resize",()=>{if(wS!==small()){wS=small();if(tab==="map"&&!quit&&!$(".xy-dialog"))vMap()}});
