/* 知识点：每个单元拆成几个小关。P[单元] = [{id, n 名字, one 一句话, life 例子, pic, say 讲一讲, ...}]
   数学的题来自 gen_math.js；语文、英语的题在这里现场组。 */
const MP={ // 数学
m1:[["m1a","几个几相加","几个相同的数相加，可以写成乘法。","一盒牛奶 4 瓶，买 3 盒，就是 3 个 4：4 + 4 + 4 = 3 × 4。",G(3,4),"“3 个 5 相加”和“3 和 5 相加”，有什么不一样？"],
 ["m1b","口诀和算式","一句口诀能写两道乘法算式，两个乘数一样的只能写一道。","“三四十二”：3 × 4 = 12，4 × 3 = 12。“四四十六”只有 4 × 4 = 16。",G(3,4),"挑一句口诀，说出它能写的算式。"],
 ["m1c","乘加和乘减","有乘有加减，先算乘法。多一份就加，少一份就减。","4 袋饼干，每袋 5 块，又买来 1 袋，就是 5 个 5。",G(5,5),"4 × 6 + 6 为什么就是 5 × 6？"],
 ["m1d","是乘还是加","每份一样多，用乘法；几份不一样多，用加法合起来。","3 盒彩笔每盒 6 支，用 3 × 6。一盒 3 支、一盒 6 支，用 3 + 6。",G(3,6),"怎样一眼看出一道题该用乘法？"]],
m2:[["m2a","平均分","每份分得一样多，叫平均分，用除法。","12 块饼干分给 3 个人，问每人几块；每人 3 块，问能分给几个人。两道题都是 12 ÷ 3。",G(3,4),"“每份几个”和“能分几份”，你怎么分清楚？"],
 ["m2b","想口诀求商","做除法，倒着想乘法口诀。","24 ÷ 6，想“四六二十四”，商是 4。",G(4,6),"算 30 ÷ 5，你心里想的是哪句口诀？"],
 ["m2c","用乘还是用除","总数不知道，用乘法；总数知道、要平均分，用除法。","5 袋苹果每袋 4 个，问一共，用乘。20 个苹果装 5 袋，问每袋，用除。",G(5,4),"拿到一道题，你先看什么？"],
 ["m2d","剪绳子","剪 1 次变成 2 段，段数总比次数多 1。","拿一根纸条剪一剪：剪 2 次，数一数是 3 段。",{k:"rope",n:3},"为什么剪 4 次是 5 段？拿纸条剪给爸爸妈妈看。"]],
ma:[["maa","认识七巧板","七块板：5 个三角形、1 个正方形、1 个平行四边形。","2 个小三角形，能拼成正方形，也能拼成平行四边形和中三角形。",null,"用两块板拼一个图形，说说用了哪两块。"]],
m3:[["m3a","7、8、9 的口诀","忘了一句，就从旁边那句加一份。","忘了七八五十六？想七七四十九，再加 1 个 7，就是 56。",null,"你最容易忘哪一句？用旁边的口诀把它推出来。"],
 ["m3b","最大能填几","找口诀里最靠近、又没有超过的那一句。","坐船每船 7 人，50 人能坐满几条船？想 7 × 7 = 49，再多一条就坐不满了。",null,"为什么不能再多填 1？"],
 ["m3c","几个几的变化","多 1 份就加 1 份，少 1 份就减 1 份。","一盒 9 块，4 盒就是 40 块少 4 块，等于 36 块。",G(4,9),"7 × 8 + 8 为什么是 8 × 8？"],
 ["m3d","两步应用题","先问自己：第一步求什么？求出来，再走第二步。","3 支笔 27 元，要买 5 支。先求一支几元，再求 5 支。",null,"这道题先算什么，再算什么？为什么？"]],
mb:[["mba","东南西北","面向东，后面是西，左手边是北，右手边是南。","早上对着太阳站，你面向的就是东。",{k:"dir",f:1},"现在站起来，面向窗户，说说你的四面各是什么方向。"],
 ["mbb","谁在谁的哪面","东和西相对，南和北相对。换一个人看，方向就反过来。","学校在我家东面，我家就在学校西面。",{k:"map",i:1,p:["学校","我家"]},"说一个你家附近的地方，再反过来说一遍。"]],
m4:[["m4a","读数和写数","从百位写起，哪一位没有就写 0。","305 元：3 张一百元、5 张一元，没有十元，十位写 0，读作三百零五。",{k:"abacus",v:[3,0,5]},"305 和 350 有什么不一样？"],
 ["m4b","比大小","先看百位，百位一样看十位，十位一样看个位。","298 元和 305 元，百位 3 比 2 大，305 元更贵。",null,"为什么 298 的 9 很大，却比 305 小？"],
 ["m4c","整十整百加减","把它们看成几个十、几个百来算。","9 张十元和 6 张十元，是 15 张十元，一共 150 元。",null,"90 + 60 你是怎么想的？"],
 ["m4d","数的顺序","满十就向前一位进 1：199 后面是 200。","翻书翻到 199 页，下一页就是 200 页。",null,"从 98 数到 105，为什么是 8 个数，不是 7 个？"]],
m5:[["m5a","进位加法","个位相加满十，向十位进 1，十位要记得加上它。","47 元和 38 元：7 元加 8 元是 15 元，换成 1 张十元和 5 元。",{k:"shu",a:47,b:38,op:"+"},"进上去的 1 是几？最后有没有加上它？"],
 ["m5b","退位减法","个位不够减，从十位退 1 当 10，十位要记得少 1。","有 72 元，要付 45 元，零钱不够，就把 1 张十元换成 10 张一元。",{k:"shu",a:72,b:45,op:"−"},"退走的 1 去哪里了？十位还剩几？"],
 ["m5c","比多比少","先判断谁多谁少，再选加或减。看见“多”不一定用加。","小红有 30 张，比小明多 8 张。小红多，小明少，小明有 30 − 8 张。",BAR(30,22,"小红","小明","b"),"题里写着“多”，为什么可能要用减法？"],
 ["m5d","两步加减","按发生的先后，一步一步算。","车上有人下去，先减；又有人上来，再加。",null,"先发生了什么，后发生了什么？"]],
mc:[["mca","元和角","1 元 = 10 角。元和角要换成一样的，才能相加。","3 元 5 角：3 元是 30 角，再加 5 角，是 35 角。",null,"为什么 3 元和 5 角不能直接 3 + 5？"],
 ["mcb","付钱和找零","找回的钱 = 付的钱 − 用掉的钱。","买 3 个 6 元的本子，付 20 元。先算用掉 18 元，再找回 2 元。",null,"去超市时，找一样东西，算算该找回多少钱。"]],
m6:[["m6a","商和余数","平均分以后，剩下不够再分一份的，就是余数。","17 块糖，每人 5 块，分给 3 个人，还剩 2 块：17 ÷ 5 = 3……2。",G(3,5,2),"怎样检查有余数的除法算得对不对？"],
 ["m6b","余数比除数小","余数和除数一样大，就还能再分一份。","每人分 5 块，要是还剩 5 块，就能再分给一个人。",G(3,5,4),"除数是 6，余数可以是哪些数？为什么不能是 6？"],
 ["m6c","要不要加 1","剩下的也要坐船、也要装，就加 1；剩下的不够做一个，就不加。","26 人坐船，每船 4 人，6 条船还剩 2 人，这 2 人也要一条船。",G(6,4,2),"坐船为什么加 1，做衣服为什么不加？"],
 ["m6d","排队找规律","几个一组，就除以几，看余数是一组里的第几个。","红、黄、蓝三面一组，第 10 面：10 ÷ 3 = 3……1，是红色。",null,"余数是 0 的时候，应该是一组里的哪一个？"]]};
const MN={m1:"1～6 的乘法",m2:"1～6 的除法",ma:"七巧板",m3:"7～9 的乘除",mb:"认识方向",m4:"三位数",m5:"两位数加减",mc:"购物街",m6:"有余数的除法"};

/* 语文 */
const chunk=(a,n)=>{const k=Math.max(1,Math.round(a.length/n)),r=[];for(let i=0;i<k;i++)r.push(a.slice(Math.round(i*a.length/k),Math.round((i+1)*a.length/k)));return r};
const wordQ=w=>({kind:"dict",id:w[0],t:w[2].replace(w[0],"＿".repeat(w[0].length)),py:w[1],a:w[0],speak:w[2],w:w[2]});
const xzQ=(x,W)=>C(x[1].replace("（\u3000）","（　）"),x[2],[...x[0]],W[x[0]],null,{speakless:1,first:null,hint:W[x[0]]});
const duoQ=d=>C(`“${d[1]}”的“${d[0]}”读什么？`,d[2],[d[2],d[3]],`“${d[1]}”的“${d[0]}”读 ${d[2]}。`,null,{hint:`另一个读音是 ${d[3]}。把两个音都放进“${d[1]}”里读一读，哪个顺口？`,word:d[1]});
const lines=p=>p[2].split("|").join("").split(/(?<=[，。？！])/).filter(Boolean);
function poemQs(P,all){const out=[];for(const p of P){const L=lines(p);for(let i=0;i<L.length-1;i++){const strip=s=>s.replace(/[，。？！]$/,""),a=strip(L[i+1]);const pool=[...new Set(all.flatMap(q=>lines(q)).map(strip))].filter(x=>x!==a&&x.length===a.length);const oth=shuf([...new Set([...L.map(strip).filter(x=>x!==a&&x!==strip(L[i])&&x.length===a.length),...pool])]).slice(0,2);if(oth.length)out.push(C(`《${p[0]}》　“${strip(L[i])}”的下一句是？`,a,[a,...oth],`${strip(L[i])}，${a}。`,null,{hint:"先小声从头背一遍，再选。"}))}}return out}
function juQs(J){return J.map(s=>{const i=s.indexOf("，");if(i<0)return null;const a=s.slice(i+1).replace("。",""),oth=shuf(D.allju.filter(x=>x!==s&&x.includes("，")).map(x=>x.slice(x.indexOf("，")+1).replace("。","")).filter(x=>x!==a)).slice(0,2);return C(`“${s.slice(0,i)}”的后面是？`,a,[a,...oth],s,null,{hint:"把前半句读两遍，再接下去。"})}).filter(Boolean)}

/* 英语：先点线索词，再选 */
const cap=s=>s[0].toUpperCase()+s.slice(1), an=w=>/^[aeiou]/.test(w)?"an ":"a ";
const HE=["dad","uncle","grandpa","brother"],SHE=["mum","aunt","grandma","sister"];
const cl=(pre,post,a,o,w,key,clue)=>({kind:"clue",pre,post,t:`${pre} ____ ${post}`.trim(),a,o:shuf(o),w,key,clue,en:1});
const EG={
e1:["He's 和 She's","男的用 He's，女的用 She's。","dad、uncle、brother 是男的。mum、aunt、sister 是女的。","指一张家里的照片，说：This is my … He's / She's …",()=>{const m=rnd(0,1),p=one(m?HE:SHE),ad=one(["tall","short","slim","cute"]);return cl(`This is my ${p}.`,`${ad}.`,m?"He's":"She's",["He's","She's"],`${p} 是${m?"男的，用 He's":"女的，用 She's"}。`,p,"先点出说的是谁")}],
e2:["have 和 has","I、you、we、they 用 have；he、she、it 用 has。","I have a rabbit. She has a lamb.","说说家里人各有什么：I have … My mum has …",()=>{const[s,h]=one([["I",0],["You",0],["We",0],["They",0],["He",1],["She",1],["It",1],["My mum",1],["My uncle",1]]);const o=s==="It"?one(["a long tail","a short tail","a long neck"]):one(["a rabbit","a brown dog","a white cat","a hamster","a black bird"]);return cl(s,o+".",h?"has":"have",["have","has"],`${s} ${h?"是“他、她、它”，用 has":"后面用 have"}。`,s,"先点出句子的主人")}],
e3:["it has 说动物","说一只动物有什么，用 has。long 是长，short 是短。","Look at the giraffe. It has a long neck.","选一种动物，用 It has … 说两句，让爸爸妈妈猜。",()=>{const k=rnd(0,1);if(k){const[a,b,l]=one([["giraffe","neck","long"],["monkey","tail","long"],["bear","tail","short"],["rabbit","tail","short"],["tiger","tail","long"]]);return cl(`The ${a} has a`,`${b}.`,l,["long","short"],`${a} 的 ${b} 是${l==="long"?"长":"短"}的。`,a,"先点出是哪种动物")}const[a,b]=one([["giraffe","a long neck"],["bear","a short tail"],["monkey","a long tail"],["elephant","big ears"]]);return cl(`Look at the ${a}. It`,`${b}.`,"has",["have","has"],"主语是 It，用 has。","It","先点出句子的主人")}],
e4:["一个还是几个","一个用 this、that、is；几个用 these、those、are，后面的词要加 s。","This is an apple. These are apples.","拿一个和几个水果，用 This is … These are … 各说一句。",()=>{const s=one(["apple","pear","orange","pumpkin","potato","melon"]),pl=s==="potato"?"potatoes":s+"s",k=rnd(0,2);if(k===0){const m=rnd(0,1);return cl("",`${m?"are "+pl:"is "+an(s)+s}.`,m?"These":"This",["This","These"],m?`${pl} 有 ${s==="potato"?"es":"s"}，是几个，用 These。`:`${an(s)}${s} 是一个，用 This。`,m?pl:s,"先看东西是一个还是几个")}if(k===1){const m=rnd(0,1);return cl(m?"Those":"That",`${m?pl:an(s)+s}.`,m?"are":"is",["is","are"],m?"Those 是那些，用 are。":"That 是那个，用 is。",m?"Those":"That","先点出线索词")}return cl("What are those?",`${pl}.`,"They're",["It's","They're"],"问的是 those（那些），用 They're 回答。","those","先点出问的是一个还是几个")}],
e5:["some 和数量","some 后面，能数的加 s，果汁、牛奶这样不能数的不加。","some pears，some juice。两个以上也要加 s：two tarts。","请爸爸妈妈喝下午茶：Have some …, please.",()=>{const u=rnd(0,1);if(u){const w=one(["juice","milk","tea","yogurt","cola"]);return cl("Have some",", please.",w,[w,w+"s"],`${w} 不能一个一个数，不加 s。`,"some","先点出说数量的词")}const[s,p]=one([["pear","pears"],["apple","apples"],["tart","tarts"],["cupcake","cupcakes"],["sandwich","sandwiches"]]),q=one(["some","two","three"]);return cl(`I have ${q}`,".",p,[s,p],`${q} ${s==="sandwich"?"后面是几个，加 es":"后面是几个，加 s"}：${p}。`,q,"先点出说数量的词")}],
e6:["Let's 和 we、our","Let's 后面直接跟动作；we 是我们，our 是我们的。","Let's play! We like our school.","用 Let's 约爸爸妈妈一起做一件事。",()=>{const k=rnd(0,2),v=one(["read","sing","dance","play","run","draw"]);if(k===0)return cl("Let's",one(["at school.","every day.","today."]),v,[v,v+"s"],`Let's 后面直接用 ${v}，不加 s。`,"Let's","先点出最前面的词");if(k===1){const n=one(["school","classroom","teacher"]);return cl("This is",`${n}.`,"our",["we","our"],`后面有 ${n}，说“我们的”，用 our。`,n,"后面有没有东西？点出来")}return cl("",`${v} at school.`,"We",["We","Our"],`后面是动作 ${v}，说“我们”，用 We。`,v,"后面是动作还是东西？点出来")}],
e7:["问近处的东西","一个：What's this? It's a …　几个：What are these? They're …","What's this? It's a chair. What are these? They're desks.","指着家里的家具，问一问，再自己回答。",()=>{const s=one(["chair","desk","table","door","window","bed"]),m=rnd(0,1);return m?cl("What are these?",`${s}s.`,"They're",["It's","They're"],"these 是这些，用 They're。","these","先点出问的是一个还是几个"):cl("What's this?",`a ${s}.`,"It's",["It's","They're"],"this 是这个，用 It's。","this","先点出问的是一个还是几个")}],
e8:["a、an 和职业","职业前面要有 a；开头是元音，用 an。","a doctor，a nurse，an artist","介绍家里两个人的工作：My … is a … He's / She's …",()=>{const k=rnd(0,1),j=one(["doctor","teacher","nurse","farmer","worker","cook","singer","driver","artist","artist"]);if(k){const m=rnd(0,1),p=one(m?HE:SHE);return cl(`My ${p} is ${an(j)}${j}.`,`${one(["tall","slim","short"])}.`,m?"He's":"She's",["He's","She's"],`${p} 是${m?"男的，用 He's":"女的，用 She's"}。`,p,"先点出说的是谁")}return cl("My uncle is",`${j}.`,an(j).trim(),["a","an"],/^[aeiou]/.test(j)?`${j} 开头是元音，用 an。`:`${j} 开头不是元音，用 a。`,j,"先点出职业，读一读开头的音")}],
};
const EMO={uncle:"👨",aunt:"👩",mum:"👩",dad:"👨",grandpa:"👴",grandma:"👵",brother:"👦",sister:"👧",rabbit:"🐰",hamster:"🐹",dog:"🐶",cat:"🐱",kitten:"🐱",piglet:"🐷",puppy:"🐶",birdie:"🐦",zoo:"🦁",bear:"🐻",tiger:"🐯",monkey:"🐵",giraffe:"🦒",fish:"🐟",lion:"🦁",horse:"🐴",elephant:"🐘",zebra:"🦓",sheep:"🐑",goat:"🐐",autumn:"🍁",pumpkin:"🎃",apple:"🍎",orange:"🍊",potato:"🥔",pear:"🍐",melon:"🍈",cucumber:"🥒",radish:"🥕",juice:"🧃",yogurt:"🥛",sandwich:"🥪",cupcake:"🧁",tea:"🍵",hamburger:"🍔",candy:"🍬",milk:"🥛",cola:"🥤",school:"🏫",read:"📖",write:"✍️",sing:"🎤",dance:"💃",game:"🎮",run:"🏃",walk:"🚶",cook:"👨‍🍳",draw:"🎨",listen:"👂",basketball:"🏀",football:"⚽",clean:"🧹",chair:"🪑",door:"🚪",window:"🪟",bed:"🛏️",sofa:"🛋️",doctor:"👨‍⚕️",teacher:"👩‍🏫",nurse:"👩‍⚕️",farmer:"👨‍🌾",worker:"👷",singer:"🎤",policeman:"👮",artist:"👩‍🎨",night:"🌙",farm:"🚜",love:"❤️",happy:"😊"};
const enWordQ=(u,x,spell)=>{const sm=u.words.filter(y=>y!==x&&y[1]!==x[1]);return spell?{kind:"spell",id:x[0],t:x[1],a:x[0],au:x,en:1,w:`${x[0]}　${x[1]}`,img:D.img[x[0]]}:C("听一听，是哪个意思？",x[1],[x[1],...shuf(sm).slice(0,2).map(y=>y[1])],`${x[0]}　${x[1]}`,null,{au:x,id:x[0],enword:x[0],img:null})};
const sentQ=x=>({kind:"order",id:x[0],t:x[1],a:x[0],au:x,en:1,w:`${x[0]}　${x[1]}`});

/* 组装 */
let P={},PT={},UN={};
function build(){
  for(const u of D.sx){UN[u.id]={...u,s:"sx",n:MN[u.id],nn:"",short:MN[u.id]};P[u.id]=MP[u.id].map(([id,n,one1,life,pic,say])=>({id,u:u.id,s:"sx",n,one:one1,life,pic,say,
    guide:()=>uniq(GEN[id]||(()=>stat(u.base)),2),solo:k=>uniq(GEN[id]||(()=>stat(u.base)),k)}))}
  for(const u of D.yw){const i=+u.id[1],B=[];UN[u.id]={...u,s:"yw",n:u.no,short:u.xie[0][0]==="古诗二首"?u.xie[1][0]:u.xie[0][0]};const gs=chunk(u.words,10);
    gs.forEach((g,k)=>B.push({id:u.id+"w"+k,u:u.id,s:"yw",n:`听写（${k+1}）`,one:"先听整句话，再写里面的词。",life:null,words:g,say:u.jiang[k]||`用“${g[1][0]}”和“${g[g.length-1][0]}”各说一句话。`,
      guide:()=>shuf(g).slice(0,3).map(w=>({...wordQ(w),peek:1})),solo:(n,bad=[])=>{const b=g.filter(w=>bad.includes(w[0]));return shuf([...b,...shuf(g.filter(w=>!b.includes(w)))].slice(0,n>=4?8:n+1)).map(wordQ)}}));
    const W=D.xzw;B.push({id:u.id+"x",u:u.id,s:"yw",n:"容易混的字",one:"看偏旁、想意思，再选字。",kv:[...u.xing,...[...new Set(u.xz.map(x=>x[0]))].filter(k=>!u.xing.some(y=>[...k].every(c=>y[0].includes(c)))).map(k=>[[...k].join(" / "),W[k]])].slice(0,6),say:`挑一组字，讲给爸爸妈妈听：怎样就不会写混？`,guide:()=>shuf(u.xz).slice(0,2).map(x=>xzQ(x,W)),solo:n=>shuf(u.xz).slice(0,n+1).map(x=>xzQ(x,W))});
    B.push({id:u.id+"d",u:u.id,s:"yw",n:"多音字",one:"同一个字，意思不同，读音也不同。",kv:u.duo.map(d=>[`${d[0]}　${d[2]}`,d[1]]),say:"挑一个多音字，用两个读音各说一句话。",guide:()=>shuf(u.duo).slice(0,2).map(duoQ),solo:n=>shuf(u.duo).slice(0,n+1).map(duoQ)});
    if(u.poems.length||u.ju.length){const all=D.yw.flatMap(x=>x.poems),qs=()=>shuf([...poemQs(u.poems,all),...juQs(u.ju)]);B.push({id:u.id+"b",u:u.id,s:"yw",n:u.poems.length?"古诗和名句":"名句积累",one:"先读顺，再想画面，最后背出来。",poems:u.poems,ju:u.ju,say:u.poems.length?`背一遍《${u.poems[0][0]}》，再说说你看到了怎样的画面。`:"挑一句，说说它告诉我们什么。",guide:()=>qs().slice(0,2),solo:n=>qs().slice(0,n)})}
    P[u.id]=B}
  for(const u of D.en){UN[u.id]={...u,s:"en",n:u.name,short:u.name};const B=[],gs=chunk(u.words,9),g=EG[u.id];
    gs.forEach((ws,k)=>B.push({id:u.id+"w"+k,u:u.id,s:"en",n:`单词（${k+1}）`,one:"点一下听声音，跟着读一遍。",ew:ws,say:`看着图或中文，说出这几个词，再选一个说一句英文。`,guide:()=>shuf(ws).slice(0,4).map(x=>enWordQ(u,x)),solo:(n,bad=[])=>{const b=ws.filter(w=>bad.includes(w[0]));return [...b,...shuf(ws.filter(w=>!b.includes(w)))].slice(0,n+1).map(x=>enWordQ(u,x,1))}}));
    const ss=u.sents.filter(x=>{const c=(x[0].match(/[.?!]/g)||[]).length,n=x[0].split(" ").length;return c===1&&n>=3&&n<=8});
    B.push({id:u.id+"g",u:u.id,s:"en",n:g[0],one:g[1],life:g[2],enlife:1,say:g[3],guide:()=>uniq(g[4],3),solo:k=>uniq(g[4],k+1)});
    B.push({id:u.id+"s",u:u.id,s:"en",n:"句子",one:"先听，再跟读，最后自己拼出来。",es:u.sents.slice(0,8),say:`用这个句型说两句：${u.frame}`,guide:()=>shuf(ss).slice(0,2).map(x=>({...sentQ(x),peek:1})),solo:n=>shuf(ss).slice(0,n).map(sentQ)});
    P[u.id]=B}
  for(const k in P)P[k].forEach(p=>PT[p.id]=p)}
const stat=b=>{const q=one(b);return q.o?C(q.q,q.a,q.o,q.w,null,{first:null}):N(q.q,q.a,q.w,null,{first:null})};
const uniq=(g,n)=>{const r=[],s=new Set();let i=0;while(r.length<n&&i++<200){const q=g();if(!s.has(q.t)){s.add(q.t);r.push(q)}}return r};
