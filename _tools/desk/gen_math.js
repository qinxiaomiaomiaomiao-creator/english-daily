/* 数学出题：每个知识点一个生成器，每次数字和情境都不同。
   题 = {t 题目, a 答案(字符串), o 选项?, w 讲解, x 验算式, pic 图?, first 先想一步?}。test.js 会把每个生成器跑几千遍验算。 */
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), one=a=>a[rnd(0,a.length-1)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const CN="零一二三四五六七八九", num2=p=>p<10?CN[p]:p===10?"十":p<20?"十"+CN[p-10]:CN[p/10|0]+"十"+(p%10?CN[p%10]:"");
const kj=(a,b)=>{const[s,l]=a<b?[a,b]:[b,a],p=s*l;return CN[s]+CN[l]+(p<10?"得"+CN[p]:p===10?"一十":num2(p))};
const read3=n=>{const h=n/100|0,t=(n/10|0)%10,o=n%10;let s=CN[h]+"百";if(t)s+=CN[t]+"十"+(o?CN[o]:"");else if(o)s+="零"+CN[o];return s};
const N=(t,a,w,x,e)=>Object.assign({t,a:String(a),w,x},e), C=(t,a,o,w,x,e)=>Object.assign({t,a:String(a),o:shuf([...new Set(o.map(String))]),w,x},e);
const ask=(q,a,...o)=>({q,a,o:shuf([a,...o])});
const G=(n,k,r=0)=>({k:"groups",n,e:k,r}), BAR=(a,b,la,lb,qa)=>({k:"bars",a,b,la,lb,q:qa});
/* 情境：[东西, 量词, 装它的, 装它的量词] */
const THINGS=[["铅笔","支","盒","盒"],["饼干","块","袋","袋"],["苹果","个","盘","盘"],["彩旗","面","组","组"],["贴纸","张","包","包"],["花","朵","束","束"]];
const KIDS=["小明","小红","小丽","小军","乐乐","彤彤"];
const two=()=>{const a=one(KIDS);let b;do b=one(KIDS);while(b===a);return[a,b]};
const MULQ="几个几，用乘法", ADDQ="合起来，用加法", DIVQ="平均分，用除法", SUBQ="去掉一些，用减法";

/* 乘除解决问题，lo..hi 是口诀范围，need 是其中一个数至少多大 */
const pairOf=(lo,hi,need)=>{let a,b;do{a=rnd(lo,hi);b=rnd(lo,hi)}while(Math.max(a,b)<need);return[a,b]};
function mulQ(a,b){const[th,u,p,pu]=one(THINGS);return N(`一${pu}${th}有 ${b} ${u}，${a} ${pu}一共有多少${u}？`,a*b,`${a} 个 ${b}，${a} × ${b} = ${a*b}（${u}）。`,`${a}*${b}`,{pic:G(a,b),first:ask("先想：这题是哪一种？",MULQ,ADDQ,DIVQ)})}
function addQ(a,b){const[th,u,p,pu]=one(THINGS);return N(`一${pu}${th}有 ${a} ${u}，另一${pu}有 ${b} ${u}，两${pu}一共有多少${u}？`,a+b,`两${pu}不一样多，合起来：${a} + ${b} = ${a+b}（${u}）。`,`${a}+${b}`,{pic:BAR(a,b,"第一"+pu,"第二"+pu),first:ask("先想：这题是哪一种？",ADDQ,MULQ,DIVQ)})}
function divEach(a,b){const[th,u]=one(THINGS);return N(`把 ${a*b} ${u}${th}平均分给 ${a} 个小朋友，每人几${u}？`,b,`平均分成 ${a} 份，求 1 份：${a*b} ÷ ${a} = ${b}（${u}）。`,`${a*b}/${a}`,{pic:G(a,b)})}
function divHow(a,b){const[th,u,p,pu]=one(THINGS);return N(`${a*b} ${u}${th}，每 ${b} ${u}装一${pu}，能装几${pu}？`,a,`看 ${a*b} 里有几个 ${b}：${a*b} ÷ ${b} = ${a}（${pu}）。`,`${a*b}/${b}`,{pic:G(a,b)})}
const E1="每一份有几个", E2="能分成几份";

const GEN={
m1a(){const k=rnd(0,3),a=rnd(3,6);let b;do b=rnd(2,6);while(b===a);const f1=ask("先看清楚：是哪一种？","几个几，用乘法","几和几，用加法");
  if(k===0)return N(`${Array(a).fill(b).join(" + ")} = ${b} × (　)`,a,`数一数，一共有 ${a} 个 ${b} 相加。`,`${Array(a).fill(b).join("+")}==${b}*${a}&&${a}`,{pic:G(a,b),first:ask("加数都一样吗？","都一样，能写成乘法","不一样，不能写成乘法")});
  if(k===1)return N(`${a} 个 ${b} 相加，和是多少？`,a*b,`${a} × ${b} = ${a*b}，口诀“${kj(a,b)}”。`,`${a}*${b}`,{pic:G(a,b),first:f1});
  if(k===2)return N(`${a} 和 ${b} 相加，和是多少？`,a+b,`是“和”，不是“个”，用加法：${a} + ${b} = ${a+b}。`,`${a}+${b}`,{first:ask("先看清楚：是哪一种？","几和几，用加法","几个几，用乘法")});
  const bad=`${b} + ${b} + ${b+1}`;return C("哪一道不能直接写成乘法？",bad,[bad,`${a} + ${a} + ${a}`,`${b} + ${b}`],"加数不全一样，就不能直接写成乘法。",JSON.stringify(bad),{first:ask("能写成乘法，加数要怎么样？","全都一样","有大有小")})},
m1b(){return koujue(1,6,2)},
m1c(){const a=rnd(2,5),b=rnd(2,6),k=rnd(0,2);
  if(k===0)return N(`${a} × ${b} + ${b} = ?`,(a+1)*b,`${a} 个 ${b} 再加 1 个 ${b}，是 ${a+1} 个 ${b}：${a+1} × ${b} = ${(a+1)*b}。`,`${a}*${b}+${b}`,{pic:G(a+1,b),first:ask(`${a} 个 ${b}，再加 1 个 ${b}，是几个 ${b}？`,`${a+1} 个 ${b}`,`${a} 个 ${b}`)});
  if(k===1){const c=a+1;return N(`${c} × ${b} − ${b} = ?`,(c-1)*b,`${c} 个 ${b} 去掉 1 个 ${b}，是 ${c-1} 个 ${b}：${c-1} × ${b} = ${(c-1)*b}。`,`${c}*${b}-${b}`,{pic:G(c-1,b),first:ask(`${c} 个 ${b}，去掉 1 个 ${b}，是几个 ${b}？`,`${c-1} 个 ${b}`,`${c} 个 ${b}`)})}
  const r=rnd(1,5);return N(`${a} × ${b} + ${r} = ?`,a*b+r,`先算乘法 ${a} × ${b} = ${a*b}，再加 ${r}。`,`${a}*${b}+${r}`,{pic:G(a,b,r),first:ask("有乘有加，先算哪个？","先算乘法","先算加法")})},
m1d(){const k=rnd(0,3);if(k===0){let a=rnd(2,6),b;do b=rnd(2,6);while(b===a);return addQ(a,b)}if(k<3)return mulQ(...pairOf(2,6,3));
  const a=rnd(3,6),b=rnd(3,6),c=rnd(1,b-1);return N(`同学们排队，每行站 ${b} 人，站了 ${a} 行，最后一行少 ${c} 人。一共有多少人？`,a*b-c,`先当作站满：${a} × ${b} = ${a*b}，再减去少的 ${c} 人。`,`${a}*${b}-${c}`,{pic:G(a-1,b,b-c),first:ask("最后一行少人，怎么算？","先当作站满，再减去少的","直接用行数乘每行人数")})},

m2a(){const[a,b]=pairOf(2,6,3);return rnd(0,1)?Object.assign(divEach(a,b),{first:ask("这题问的是什么？",E1,E2)}):Object.assign(divHow(a,b),{first:ask("这题问的是什么？",E2,E1)})},
m2b(){return divQ(2,6,2)},
m2c(){const[a,b]=pairOf(2,6,3),k=rnd(0,3),q=k<2?mulQ(a,b):k===2?divEach(a,b):divHow(a,b);q.first=k<2?ask("总数知道吗？","不知道，要求总数，用乘法","知道，要平均分，用除法"):ask("总数知道吗？","知道，要平均分，用除法","不知道，要求总数，用乘法");return q},
m2d(){const c=rnd(1,5),s=c+1,b=rnd(2,6),k=rnd(0,2);
  if(k===0)return N(`一根绳子长 ${s*b} 米，剪了 ${c} 次，剪成同样长的小段，每段几米？`,b,`剪 ${c} 次得 ${s} 段，${s*b} ÷ ${s} = ${b}（米）。`,`${s*b}/(${c}+1)`,{pic:{k:"rope",n:s},first:ask(`剪 ${c} 次，得到几段？`,`${s} 段`,`${c} 段`)});
  if(k===1)return N(`一根木头锯成 ${s} 段，要锯几次？`,c,`段数比次数多 1：${s} − 1 = ${c}（次）。`,`${s}-1`,{pic:{k:"rope",n:s},first:ask("次数和段数，哪个多？","段数多 1","次数多 1","一样多")});
  const m=rnd(2,4);return N(`把一根木头锯成 ${s} 段，每锯一次要 ${m} 分钟，一共要几分钟？`,c*m,`锯成 ${s} 段只要锯 ${c} 次，${c} × ${m} = ${c*m}（分钟）。`,`(${s}-1)*${m}`,{pic:{k:"rope",n:s},first:ask(`锯成 ${s} 段，要锯几次？`,`${c} 次`,`${s} 次`)})},

m3a(){return rnd(0,1)?koujue(2,9,7):divQ(2,9,7)},
m3b(){const a=rnd(4,9),b=rnd(4,8),r=rnd(1,a-1),n=a*b+r;return rnd(0,2)?N(`(　) 里最大能填几：(　) × ${a} < ${n}`,b,`${b} × ${a} = ${a*b}，比 ${n} 小；${b+1} × ${a} = ${a*(b+1)}，太大了。`,`Math.ceil(${n}/${a})-1`,{first:ask(`想 ${a} 的口诀，哪一句最靠近 ${n}，又比它小？`,kj(b,a),kj(b+1,a))})
  :N(`(　) 里最大能填几：${n} > ${a} × (　)`,b,`${a} × ${b} = ${a*b}，比 ${n} 小；再多 1 个 ${a} 就太大了。`,`Math.ceil(${n}/${a})-1`,{first:ask(`想 ${a} 的口诀，哪一句最靠近 ${n}，又比它小？`,kj(b,a),kj(b+1,a))})},
m3c(){const k=rnd(0,2);
  if(k===0){const a=rnd(3,8);return N(`${a} 个 9 比 ${a*10} 少几？`,a,`${a} 个 9 就是 ${a} 个 10 少 ${a} 个 1，${a*10} − ${a} = ${a*9}。`,`${a*10}-${a}*9`,{first:ask("9 和 10 差几？","1 个 9 比 10 少 1","1 个 9 比 10 少 9")})}
  const b=rnd(6,9),a=rnd(3,8);if(k===1)return N(`${a} × ${b} + ${b} = (　) × ${b}`,a+1,`${a} 个 ${b} 再加 1 个 ${b}，是 ${a+1} 个 ${b}。`,`(${a}*${b}+${b})/${b}`,{pic:G(a+1,b),first:ask(`后面加的 ${b}，是几个 ${b}？`,`1 个 ${b}`,`${b} 个 ${b}`)});
  return N(`${a+1} × ${b} 比 ${a} × ${b} 多几？`,b,`多 1 个 ${b}。`,`${a+1}*${b}-${a}*${b}`,{first:ask(`${a+1} 个 ${b} 比 ${a} 个 ${b}，多几个 ${b}？`,"多 1 个","多 2 个")})},
m3d(){const k=rnd(0,2),a=rnd(3,8),b=rnd(6,9);
  if(k===0){const p=rnd(4,9),m=rnd(2,4);let n;do n=rnd(5,9);while(n===m);return N(`买 ${m} 支同样的钢笔要 ${m*p} 元，买 ${n} 支要多少元？`,n*p,`先求一支：${m*p} ÷ ${m} = ${p}（元），再求 ${n} 支：${n} × ${p} = ${n*p}（元）。`,`${m*p}/${m}*${n}`,{first:ask("第一步先求什么？","一支钢笔多少元","一共买了几支")})}
  if(k===1){const c=rnd(5,a*b-5);return N(`商店有 ${a} 盒彩笔，每盒 ${b} 支，卖出 ${c} 支，还剩多少支？`,a*b-c,`先求一共：${a} × ${b} = ${a*b}，再减去卖出的：${a*b} − ${c} = ${a*b-c}（支）。`,`${a}*${b}-${c}`,{first:ask("第一步先求什么？","一共有多少支","卖出多少盒")})}
  const c=rnd(2,9);return N(`妈妈买了 ${a*b+c} 个橘子，吃掉 ${c} 个，剩下的每 ${b} 个装一袋，能装几袋？`,a,`先求剩下：${a*b+c} − ${c} = ${a*b}，再看有几个 ${b}：${a*b} ÷ ${b} = ${a}（袋）。`,`(${a*b+c}-${c})/${b}`,{first:ask("第一步先求什么？","还剩几个橘子","能装几袋")})},

mba(){const D=["北","东","南","西"],f=rnd(0,3),s=one([["后面",2],["右手边",1],["左手边",3]]),a=D[(f+s[1])%4];return C(`面向${D[f]}站好，你的${s[0]}是什么方向？`,a,[a,...shuf(D.filter((d,i)=>d!==a&&i!==f)).slice(0,2)],`面向${D[f]}，后面是${D[(f+2)%4]}，右边是${D[(f+1)%4]}，左边是${D[(f+3)%4]}。`,`["北","东","南","西"][(${f}+${s[1]})%4]`,{pic:{k:"dir",f},first:ask(`先找到前面：前面是${D[f]}，后面是什么？`,D[(f+2)%4],D[(f+1)%4])})},
mbb(){const D=["北","东","南","西"],P=shuf(["学校","图书馆","超市","公园","邮局","医院"]),i=rnd(0,3);const a=D[(i+2)%4]+"面";
  return C(`${P[0]}在${P[1]}的${D[i]}面，${P[1]}在${P[0]}的哪一面？`,a,[a,D[i]+"面",D[(i+1)%4]+"面"],`${D[i]}和${D[(i+2)%4]}相对，反过来说就是${a}。`,`["北","东","南","西"][(${i}+2)%4]+"面"`,{pic:{k:"map",i,p:[P[0],P[1]]},first:ask(`${D[i]}和哪个方向相对？`,D[(i+2)%4],D[(i+1)%4])})},

m4a(){const k=rnd(0,3),h=rnd(1,9);let t=rnd(0,9),o=rnd(0,9);if(rnd(0,1))one([()=>t=0,()=>o=0])();if(!t&&!o)o=rnd(1,9);const n=h*100+t*10+o;
  if(k===0){const parts=[`${h} 个百`,t&&`${t} 个十`,o&&`${o} 个一`].filter(Boolean).join("、");return N(`${parts}，合起来是多少？`,n,`百位写 ${h}，十位写 ${t}，个位写 ${o}。哪一位没有就写 0。`,`${h}*100+${t}*10+${o}`,{pic:{k:"abacus",v:[h,t,o]},first:ask("十位上写几？",String(t),String(t===0?"不写":0))})}
  if(k===1)return N(`${read3(n)}，写作多少？`,n,`${h} 个百、${t} 个十、${o} 个一，写作 ${n}。`,`${n}`,{pic:{k:"abacus",v:[h,t,o]},first:ask("这个数是几位数？","三位数","两位数","四位数")});
  if(k===2){const wr=t===0?CN[h]+"百"+CN[o]:o===0?CN[h]+"百"+CN[t]:CN[h]+"百零"+CN[t]+"十"+CN[o];let m=n+(o===0?1:t===0?(o*10-o):10);if(m>999)m=n-10;return C(`${n} 读作什么？`,read3(n),[read3(n),wr,read3(m)],t===0?"中间有 0，要读一个“零”。":o===0?"末尾的 0 不读，但是“十”要读出来。":"从百位读起，几百几十几。",JSON.stringify(read3(n)),{first:t===0?ask("中间的 0 要读吗？","要读","不用读"):o===0?ask("末尾的 0 要读吗？","不用读","要读"):ask("从哪一位读起？","百位","个位")})}
  const up=rnd(1,4),v=5+up;return N(`算盘的百位上，拨 1 颗上珠和 ${up} 颗下珠，十位、个位都空着，表示多少？`,v*100,`上珠 1 颗是 5，下珠 ${up} 颗是 ${up}，百位是 ${v}，表示 ${v*100}。`,`(5+${up})*100`,{pic:{k:"abacus",v:[v,0,0]},first:ask("1 颗上珠表示几？","5","1")})},
m4b(){if(rnd(0,1)){let a=rnd(101,998),b;do b=one([a+rnd(-30,30),+[...String(a)].reverse().join(""),a+rnd(-9,9)*10]);while(b<100||b>999||b===a);const r=a>b?">":"<",i=[...String(a)].findIndex((d,j)=>d!==String(b)[j]),W=["百位","十位","个位"];return C(`${a} ○ ${b}，○ 里填什么？`,r,[">","<","="],`从高位比起，${W.slice(0,i).map(x=>x+"一样，").join("")}${W[i]} ${String(a)[i]} 和 ${String(b)[i]} 比，所以 ${a} ${r} ${b}。`,`${a}>${b}?">":"<"`,{first:ask("都是三位数，先比哪一位？","百位","个位")})}
  const h=rnd(2,9),t=rnd(1,8),o=rnd(1,9),L=[h*100+t*10+o,h*100+(t+1)*10+rnd(0,o-1),(h-1)*100+90+rnd(0,9)];const m=Math.max(...L);return C("哪个数最大？",m,L,"先比百位；百位一样，再比十位。",`Math.max(${L})`,{first:ask("都是三位数，先比哪一位？","百位","个位")})},
m4c(){const k=rnd(0,2);
  if(k===0){const a=rnd(3,9),b=rnd(11-a>1?11-a:2,9);return N(`${a}0 + ${b}0 = ?`,(a+b)*10,`${a} 个十加 ${b} 个十，是 ${a+b} 个十，等于 ${(a+b)*10}。`,`${a}0+${b}0`,{first:ask(`${a} 个十加 ${b} 个十，是几个十？`,`${a+b} 个十`,`${a+b} 个一`)})}
  if(k===1){const a=rnd(1,8)*100,b=rnd(1,9)*10;return N(`${a} + ${b} = ?`,a+b,`${a/100} 个百和 ${b/10} 个十合起来。`,`${a}+${b}`,{first:ask(`${b} 是几个十？`,`${b/10} 个十`,`${b/10} 个百`)})}
  const a=rnd(3,9),b=rnd(1,a-1);return N(`${a}00 − ${b}00 = ?`,(a-b)*100,`${a} 个百减 ${b} 个百，剩 ${a-b} 个百。`,`${a}00-${b}00`,{first:ask(`${a}00 是几个百？`,`${a} 个百`,`${a} 个十`)})},
m4d(){const k=rnd(0,2),n=one([rnd(1,9)*100+99,rnd(1,9)*100+rnd(1,8)*10+9]);
  if(k===0)return N(`${n} 后面一个数是多少？`,n+1,`个位满十，向前一位进 1，${n} + 1 = ${n+1}。`,`${n}+1`,{first:ask("个位的 9 再添 1，会怎么样？","满十，向十位进 1","变成 8")});
  if(k===1){const m=n+1>999?n-10+1:n+1;return N(`${m} 前面一个数是多少？`,m-1,`${m} − 1 = ${m-1}。`,`${m}-1`,{first:ask("找前面一个数，是加 1 还是减 1？","减 1","加 1")})}
  const s=rnd(1,8)*100+rnd(94,98),c=rnd(6,9);return N(`从 ${s} 一个一个数到 ${s+c}，一共数了几个数？`,c+1,`${s+c} − ${s} + 1 = ${c+1}，头和尾都要数进去。`,`${s+c}-${s}+1`,{first:ask(`${s} 自己也要算进去吗？`,"要算","不算")})},

m5a(){let a,b;do{a=rnd(12,79);b=rnd(12,79)}while(a%10+b%10<10||a+b>100);const s=a%10+b%10;return N(`${a} + ${b} = ?`,a+b,`个位 ${a%10} + ${b%10} = ${s}，写 ${s-10} 进 1；十位 ${a/10|0} + ${b/10|0} + 1 = ${(a+b)/10|0}。`,`${a}+${b}`,{pic:{k:"shu",a,b,op:"+"},first:ask(`个位 ${a%10} + ${b%10}，满十了吗？`,"满十了，要进 1","没满十，不用进")})},
m5b(){let a,b;do{a=rnd(31,99);if(rnd(0,3)===0)a=rnd(3,9)*10;b=rnd(12,a-3)}while(a%10>=b%10);return N(`${a} − ${b} = ?`,a-b,`个位 ${a%10} 减 ${b%10} 不够，从十位退 1 当 10，${a%10+10} − ${b%10} = ${a%10+10-b%10}；十位 ${a/10|0} − 1 − ${b/10|0} = ${(a-b)/10|0}。`,`${a}-${b}`,{pic:{k:"shu",a,b,op:"−"},first:ask(`个位 ${a%10} 减 ${b%10}，够减吗？`,"不够，从十位退 1","够减")})},
m5c(){const[p,q]=two(),k=rnd(0,2),d=rnd(5,18),a=rnd(25,60);
  if(k===0)return N(`${p}有 ${a} 张画片，${q}比${p}多 ${d} 张，${q}有多少张？`,a+d,`${q}多，用加法：${a} + ${d} = ${a+d}（张）。`,`${a}+${d}`,{pic:BAR(a,a+d,p,q,"b"),first:ask("谁的画片多？",q,p)});
  if(k===1)return N(`${p}有 ${a} 张画片，比${q}多 ${d} 张，${q}有多少张？`,a-d,`${p}多，${q}少，用减法：${a} − ${d} = ${a-d}（张）。`,`${a}-${d}`,{pic:BAR(a,a-d,p,q,"b"),first:ask("谁的画片多？",p,q)});
  return N(`${p}跳绳跳了 ${a+d} 下，${q}跳了 ${a} 下，${p}比${q}多跳几下？`,d,`比多少，大的减小的：${a+d} − ${a} = ${d}（下）。`,`${a+d}-${a}`,{pic:BAR(a+d,a,p,q,"d"),first:ask("求多几下，用什么方法？","大数减小数","两个数加起来")})},
m5d(){const k=rnd(0,1);if(k===0){const a=rnd(35,60),b=rnd(11,25),c=rnd(11,28);return N(`车上有 ${a} 人，到站下去 ${b} 人，又上来 ${c} 人，现在车上有多少人？`,a-b+c,`下去用减，上来用加：${a} − ${b} + ${c} = ${a-b+c}（人）。`,`${a}-${b}+${c}`,{first:ask("下车的人要怎么算？","减去","加上")})}
  const[p,q]=two(),a=rnd(22,45),d=rnd(4,9);return N(`${p}有 ${a} 张贴纸，${q}比${p}少 ${d} 张，两人一共有多少张？`,a+a-d,`先求${q}：${a} − ${d} = ${a-d}，再合起来：${a} + ${a-d} = ${a+a-d}（张）。`,`${a}+${a}-${d}`,{pic:BAR(a,a-d,p,q,"b"),first:ask("第一步先求什么？",`${q}有多少张`,"两人一共有多少张")})},

mca(){const y=rnd(1,9),j=rnd(1,9),k=rnd(0,2);if(k===0)return N(`${y} 元 ${j} 角 = (　) 角`,y*10+j,`${y} 元是 ${y*10} 角，再加 ${j} 角。`,`${y}*10+${j}`,{first:ask(`${y} 元是多少角？`,`${y*10} 角`,`${y} 角`)});
  if(k===1){let a,b;do{a=rnd(3,9);b=rnd(3,9)}while(a+b<=10);return N(`${a} 角 + ${b} 角 = 1 元 (　) 角`,a+b-10,`一共 ${a+b} 角，10 角换 1 元，还有 ${a+b-10} 角。`,`${a}+${b}-10`,{first:ask("几角可以换 1 元？","10 角","100 角")})}
  const n=one([[10,5],[20,5],[10,2],[20,10],[50,10]]);return N(`1 张 ${n[0]} 元可以换几张 ${n[1]} 元？`,n[0]/n[1],`换钱前后一样多，看 ${n[0]} 里有几个 ${n[1]}。`,`${n[0]}/${n[1]}`,{first:ask("换钱以后，总的钱数变了吗？","没有变","变多了")})},
mcb(){const k=rnd(0,2);if(k===0){const p=rnd(3,9),n=rnd(2,5),pay=p*n<20?20:50;return N(`一个本子 ${p} 元，买 ${n} 个，付 ${pay} 元，找回几元？`,pay-p*n,`先求用了多少：${n} × ${p} = ${n*p}，再求找回：${pay} − ${n*p} = ${pay-n*p}（元）。`,`${pay}-${p}*${n}`,{first:ask("第一步先求什么？",`${n} 个本子一共多少元`,"找回多少元")})}
  if(k===1){const p=rnd(12,45);return N(`付 50 元，买一个 ${p} 元的笔袋，找回几元？`,50-p,`找回的钱 = 付的钱 − 价钱：50 − ${p} = ${50-p}（元）。`,`50-${p}`,{first:ask("找回的钱怎么算？","付的钱减去价钱","付的钱加上价钱")})}
  const p=rnd(4,9),n=rnd(3,6),h=p*n+rnd(-3,3);return C(`一个风车 ${p} 元，买 ${n} 个，带 ${h} 元够吗？`,h>=p*n?"够":"不够",["够","不够"],`${n} × ${p} = ${n*p}（元），${h} ${h>n*p?">":h<n*p?"<":"="} ${n*p}，${h>=n*p?"够":"不够"}。`,`${h}>=${p}*${n}?"够":"不够"`,{first:ask("第一步先求什么？",`${n} 个风车一共多少元`,"还差多少元")})},

m6a(){const d=rnd(3,9),q=rnd(2,8),r=rnd(1,d-1),n=d*q+r,k=rnd(0,2),f=ask(`想 ${d} 的口诀，哪一句最靠近 ${n}，又不超过它？`,kj(q,d),kj(q+1,d));
  if(k===0)return N(`${n} ÷ ${d} = ${q}……(　)`,r,`${q} × ${d} = ${q*d}，${n} − ${q*d} = ${r}。`,`${n}%${d}`,{pic:n<41?G(q,d,r):null,first:f});if(k===1)return N(`${n} ÷ ${d} = (　)……${r}`,q,`${q} × ${d} = ${q*d}，还多 ${r}。`,`Math.floor(${n}/${d})`,{pic:n<41?G(q,d,r):null,first:f});
  return N(`(　) ÷ ${d} = ${q}……${r}，括号里填几？`,n,`商 × 除数 + 余数：${q} × ${d} + ${r} = ${n}。`,`${q}*${d}+${r}`,{first:ask("怎么求被除数？","商 × 除数 + 余数","商 + 除数 + 余数")})},
m6b(){const d=rnd(4,9),q=rnd(2,6),k=rnd(0,2),f=ask("余数和除数比，谁大？","除数大","余数大");
  if(k===0)return N(`□ ÷ ${d} = ${q}……○，○ 最大是几？`,d-1,`余数一定比除数小，比 ${d} 小的最大是 ${d-1}。`,`${d}-1`,{first:f});
  if(k===1)return N(`□ ÷ ${d} = ${q}……○，□ 最大是几？`,q*d+d-1,`余数最大是 ${d-1}，${q} × ${d} + ${d-1} = ${q*d+d-1}。`,`${q}*${d}+${d}-1`,{first:ask("要让 □ 最大，余数应该是几？",String(d-1),String(d))});
  return C(`一个数除以 ${d}，余数不可能是几？`,d,[d,d-1,1],`余数要比 ${d} 小，不能等于 ${d}。`,`${d}`,{first:f})},
m6c(){const d=rnd(3,8),q=rnd(3,7),r=rnd(1,d-1),n=d*q+r,k=rnd(0,3);
  const U=[[`${n} 个同学坐船，每条船最多坐 ${d} 人，至少要几条船？`,"条",1],[`${n} 本书，每个书包最多装 ${d} 本，全部装完至少要几个书包？`,"个",1],[`每件衣服钉 ${d} 颗扣子，${n} 颗扣子最多能钉几件？`,"件",0],[`一个本子 ${d} 元，${n} 元最多能买几个？`,"个",0]][k];
  return N(U[0],q+U[2],`${n} ÷ ${d} = ${q}……${r}。${U[2]?"剩下的也要坐上、装上，所以再加 1。":"剩下的不够再做一份，所以不加。"}`,U[2]?`Math.ceil(${n}/${d})`:`Math.floor(${n}/${d})`,{first:U[2]?ask("剩下的几个怎么办？","也要算一份，加 1","不管它，不加"):ask("剩下的几个怎么办？","不够一份，不加","也要算一份，加 1")})},
m6d(){if(rnd(0,2)){const L=shuf(["红","黄","蓝","绿","紫"]).slice(0,rnd(3,4)),n=rnd(13,34),r=n%L.length,a=L[(n-1)%L.length];return C(`彩旗按 ${L.join("、")} 的顺序一面接一面挂，第 ${n} 面是什么颜色？`,a,L,`${L.length} 面一组，${n} ÷ ${L.length} = ${n/L.length|0}${r?`……${r}，是一组里的第 ${r} 面`:`，正好分完，是一组里的最后一面`}。`,`${JSON.stringify(L)}[(${n}-1)%${L.length}]`,{first:ask("几面旗是一组？",`${L.length} 面`,`${L.length+1} 面`)})}
  const D="日一二三四五六",s=rnd(1,5),n=rnd(8,20),r=n%7;const a="星期"+D[(s+n)%7];return C(`今天是星期${D[s]}，再过 ${n} 天是星期几？`,a,[a,"星期"+D[(s+n+1)%7],"星期"+D[(s+n+6)%7]],`7 天一轮，${n} ÷ 7 = ${n/7|0}${r?`……${r}，从星期${D[s]}往后数 ${r} 天。`:"，正好几个星期，还是同一天。"}`,`"星期"+"日一二三四五六"[(${s}+${n})%7]`,{first:ask("几天是一轮？","7 天","10 天")})},
};
function koujue(lo,hi,need){const[a,b]=pairOf(Math.max(lo,2),hi,need),k=rnd(0,2);
  if(k===0){const s=kj(a,b),q=s.slice(0,2);return N(`口诀“${q}（　）”，后面的得数是多少？`,a*b,`口诀是“${s}”。`,`${a}*${b}`,{first:ask(`“${q}”说的是几个几？`,`${Math.min(a,b)} 个 ${Math.max(a,b)}`,`${Math.min(a,b)} 加 ${Math.max(a,b)}`)})}
  if(k===1&&a!==b){const x=`${a} × ${b}`,bad1=`${a} + ${b}`,bad2=`${a} × ${b===hi?b-1:b+1}`;return C(`“${kj(a,b)}”能写出哪道算式？`,`${x} = ${a*b}`,[`${x} = ${a*b}`,`${bad1} = ${a*b}`,`${bad2} = ${a*b}`],`口诀前两个字是两个乘数，后面是积。也能写 ${b} × ${a} = ${a*b}。`,JSON.stringify(`${x} = ${a*b}`),{first:ask("口诀前两个字是什么？","两个乘数","积")})}
  return N(`${a} × ${b} = ?`,a*b,`想口诀“${kj(a,b)}”。`,`${a}*${b}`,{pic:a*b<41?G(a,b):null,first:ask("想哪句口诀？",kj(a,b),kj(a,b===hi?b-1:b+1))})}
function divQ(lo,hi,need){const[a,b]=pairOf(lo,hi,need),k=rnd(0,3),f=ask("想哪句口诀？",kj(a,b),kj(a,b===hi?b-1:b+1));
  if(k<2)return N(`${a*b} ÷ ${a} = ?`,b,`想口诀“${kj(a,b)}”，商是 ${b}。`,`${a*b}/${a}`,{pic:a*b<41?G(a,b):null,first:f});if(k===2)return N(`(　) ÷ ${a} = ${b}，括号里填几？`,a*b,`被除数 = 除数 × 商：${a} × ${b} = ${a*b}。`,`${a}*${b}`,{first:ask("求被除数，用什么算？","除数 × 商","除数 + 商")});
  return N(`${a*b} ÷ (　) = ${b}，括号里填几？`,a,`想 ${b} 和几相乘得 ${a*b}：“${kj(a,b)}”。`,`${a*b}/${b}`,{first:f})}
if(typeof module!=="undefined")module.exports={GEN,rnd,one,shuf,kj,read3};
