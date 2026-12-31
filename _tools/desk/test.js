/* 数学出题验算：node _tools/desk/test.js */
const {GEN}=require("./gen_math.js");let n=0,bad=0;const show=process.argv[2];
for(const[k,g]of Object.entries(GEN)){const seen=new Set();for(let i=0;i<4000;i++){const q=g();n++;const e=[];let v;try{v=eval(q.x)}catch(x){e.push("式子错 "+x)}
  if(String(v)!==q.a)e.push(`验算 ${v} ≠ ${q.a}`);if(q.o){if(!q.o.includes(q.a)||q.o.length<2||new Set(q.o).size!==q.o.length)e.push("选项")}else if(!/^\d{1,4}$/.test(q.a))e.push("不是整数 "+q.a);
  if(!q.first)e.push("没有第一步");else if(!q.first.o.includes(q.first.a)||new Set(q.first.o).size!==q.first.o.length)e.push("第一步选项");if(/undefined|NaN|null/.test([q.t,q.w,(q.o||[]).join(),q.first.q,q.first.o.join()].join("|")))e.push("空值");
  if(q.pic&&q.pic.k==="groups"&&q.pic.n*q.pic.e+q.pic.r>90)e.push("图太大");
  if(e.length&&bad++<20)console.log(k,e.join("；"),q);seen.add(q.t)}
 if(seen.size<6)console.log(k,"花样太少",seen.size);if(show){console.log("== "+k+" "+seen.size);for(let i=0;i<+show;i++){const q=g();console.log("  ",q.t,"→",q.a,q.o?"["+q.o+"]":"","|",q.first.q,"→",q.first.a,"/",q.first.o.filter(x=>x!==q.first.a).join("/"),"|",q.w)}}}
console.log(n+" 题，"+(bad?bad+" 题有错":"全部验算通过"));process.exit(bad?1:0);
