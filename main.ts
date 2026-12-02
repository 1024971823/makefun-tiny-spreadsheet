import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const IN=process.env.MAKEFUN_INPUT_DIR??'/input',OU=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const fl=Math.floor,tr=Math.trunc,cf=s=>[s.charCodeAt(0)-64,+s.slice(1)],TH=c=>{throw{e:c}};
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function ps(src){
const ts=[],rf=[];let m;RX.lastIndex=0;
while(RX.lastIndex<src.length&&(m=RX.exec(src))){
if(m[1])ts.push(['n',+m[1]]);
else if(m[2])ts.push(['n',m[2].slice(1,-1).replaceAll('""','"')]);
else if(m[3]){const v=m[3].replaceAll('$',''),a=v.split(':'),p=cf(a[0]),q=a[1]?cf(a[1]):p;ts.push(a[1]?['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]:['r',p[0],p[1]]);rf.push(ts[ts.length-1]);}
else if(m[4])ts.push(['w',m[4].toUpperCase()]);
else ts.push(['o',m[5]]);}
let i=0;
const op=v=>ts[i]&&ts[i][0]==='o'&&ts[i][1]===v;
const LV=['^','*/','+-','&','=<><=>='];
const ex=d=>{let a=d?ex(d-1):un();while(ts[i]&&ts[i][0]==='o'&&LV[d].includes(ts[i][1])){const o=ts[i++][1];a=['b',o,a,d?ex(d-1):un()];}return a;};
const pr=()=>{const t=ts[i++];
if(t[0]==='n'||t[0]==='r'||t[0]==='g')return t;
if(t[0]==='w'){if(op('(')){i++;const a=[];if(!op(')')){a.push(ex(4));while(op(',')){i++;a.push(ex(4));}}i++;return['f',t[1],a];}if(t[1]==='TRUE'||t[1]==='FALSE')return['n',t[1]==='TRUE'];return['x',t[1]];}
const e=ex(4);i++;return e;};
const un=()=>{let a=op('-')||op('+')?['u',ts[i++][1],un()]:pr();while(op('%')){i++;a=['u','%',a];}return a;};
const a=ex(4);a.refs=rf;return a;}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const fin=x=>isFinite(x)?x:TH('#NUM!');
const tn=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(typeof v==='boolean')return v?1:0;const m=NR.exec(v);if(!m)TH('#VALUE!');return m[2]?+m[1]/100:+m[1];};
const tt=v=>typeof v==='string'?v:v===null?'':typeof v==='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+ +v.toPrecision(15);
const tb=v=>typeof v==='boolean'?v:typeof v==='number'?v!==0:v===null?false:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:TH('#VALUE!');
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const nz=(a,b)=>a===null?(typeof b==='number'?0:typeof b==='string'?'':false):a;
const od=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0;};
const SK={};
const EP0=-2209161600000;
const fm=v=>typeof v==='string'?JSON.stringify(v):typeof v==='number'?''+(v===0?0:v):v===null?'0':v?'TRUE':'FALSE';
function wb(text){
const cm=new Map();
for(const line of text.split('\n')){if(!line)continue;const t=line.indexOf('\t'),ref=line.slice(0,t),s=line.slice(t+1),[c,r]=cf(ref),x={c,r,k:ref};if(s[0]==='=')x.a=ps(s.slice(1));else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;cm.set(r*32+c,x);}
const fs=[...cm.values()].filter(x=>x.a);
for(const f of fs){const s=new Set();for(const n of f.a.refs){if(n[0]==='r'){const g=cm.get(n[2]*32+n[1]);if(g&&g.a)s.add(g);}else for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])s.add(g);}f.d=[...s];}
const ci=new Set();
for(const f of fs){const sn=new Set([f]),st=[...f.d];let w;while(w=st.pop()){if(w===f){ci.add(f);break;}if(!sn.has(w)){sn.add(w);st.push(...w.d);}}}
const gt=(c,r)=>{const x=cm.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(ci.has(x))TH('#CIRC!');if(x.v===undefined)x.v=ev(x.a);return x.v;};
const rc=n=>n[0]==='g'?[n[1],n[2],n[3],n[4]]:n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const cs=(q,s)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){try{o.push(gt(c,r));}catch(e){if(s)o.push(SK);else throw e;}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===SK||x===null||v===null||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const ns=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cs(q))if(typeof v==='number')o.push(v);}else o.push(tn(ev(n)));}return o;};
const ag=a=>{const x=ns(a);return[x,x.reduce((s,v)=>s+v,0)];};
const cn=(a,l,h)=>a.length>=l&&a.length<=h;
const sd=(a,l)=>{if(!cn(a,1,2))TH('#VALUE!');const t=tt(ev(a[0])),n=a.length===2?tr(tn(ev(a[1]))):1;if(n<0)TH('#VALUE!');return l?t.slice(0,n):n===0?'':t.slice(-n);};
const pt=(a,k)=>{if(!cn(a,1,1))TH('#VALUE!');const n=fl(tn(ev(a[0])));if(!(n>=61&&n<=2958465))TH('#NUM!');const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const X={
SUM:a=>fin(ag(a)[1]),
AVERAGE:a=>{const[x,s]=ag(a);if(!x.length)TH('#DIV/0!');return fin(s/x.length);},
MIN:a=>{const x=ag(a)[0];return x.length?Math.min(...x):0;},
MAX:a=>{const x=ag(a)[0];return x.length?Math.max(...x):0;},
COUNT:a=>{let n=0;const c=v=>{if(typeof v==='number'||typeof v==='boolean')n++;else if(typeof v==='string'){try{tn(v);n++;}catch(e){}}};for(const x of a){const q=rc(x);if(q)for(const v of cs(q,1)){if(typeof v==='number')n++;}else{try{c(ev(x));}catch(e){}}}return n;},
IF:a=>{if(!cn(a,2,3))TH('#VALUE!');return tb(ev(a[0]))?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{if(!cn(a,3,4))TH('#VALUE!');const v=ev(a[0]);if(v===null)TH('#N/A');const q=rc(a[1]);if(!q)TH('#VALUE!');const c=tr(tn(ev(a[2]))),p=a.length===4?tb(ev(a[3])):true;if(c<1)TH('#VALUE!');if(c>q[2]-q[0]+1)TH('#REF!');const k=lk(v,cs([q[0],q[1],q[0],q[3]],1),p?1:0);if(k<0)TH('#N/A');return gt(q[0]+c-1,q[1]+k);},
INDEX:a=>{if(!cn(a,2,3))TH('#VALUE!');const q=rc(a[0]);if(!q)TH('#VALUE!');let r=tr(tn(ev(a[1]))),c=1;if(a.length===3)c=tr(tn(ev(a[2])));else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)TH('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)TH('#REF!');return gt(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{if(!cn(a,2,3))TH('#VALUE!');const v=ev(a[0]);if(v===null)TH('#N/A');const q=rc(a[1]);if(!q)TH('#VALUE!');let t=1;if(a.length===3)t=Math.sign(tr(tn(ev(a[2]))));if(q[1]!==q[3]&&q[0]!==q[2])TH('#N/A');const k=lk(v,cs(q,1),t);return k<0?TH('#N/A'):k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)])s+=tt(v);}return s;},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{if(!cn(a,1,1))TH('#VALUE!');return tt(ev(a[0])).length;},
DATE:a=>{if(!cn(a,3,3))TH('#VALUE!');const g=i=>tr(tn(ev(a[i]))),y=g(0),m=g(1),d=g(2);if(y<1900||y>9999)TH('#NUM!');const s=fl((Date.UTC(y,m-1,d)-EP0)/864e5);if(!(s>=61&&s<=2958465))TH('#NUM!');return s;},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
const bn=(o,a,b)=>{if(o==='&')return tt(a)+tt(b);if('=<><=>='.includes(o)){const d=od(a,b);return{'=':d===0,'<>':d!==0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o];}const x=tn(a),y=tn(b);if(o==='+')return fin(x+y);if(o==='-')return fin(x-y);if(o==='*')return fin(x*y);if(o==='/')return y===0?TH('#DIV/0!'):fin(x/y);if(x===0&&y===0)TH('#NUM!');if(x===0&&y<0)TH('#DIV/0!');const p=x**y;return p!==p?TH('#NUM!'):fin(p);};
function ev(n){const k=n[0];if(k==='n')return n[1];if(k==='x')TH('#NAME?');if(k==='r')return gt(n[1],n[2]);if(k==='g')TH('#VALUE!');if(k==='u'){const v=ev(n[2]);if(n[1]==='%')return tn(v)/100;const x=tn(v);return n[1]==='-'?(x===0?0:-x):x;}if(k==='f'){const f=X[n[1]];if(!f)TH('#NAME?');return f(n[2]);}return bn(n[1],ev(n[2]),ev(n[3]));}
return fs.map(f=>{try{return f.k+'\t'+fm(gt(f.c,f.r))+'\n';}catch(e){if(e&&e.e)return f.k+'\t'+e.e+'\n';throw e;}}).join('');}
for(const id of readdirSync(IN)){const o=OU+'/'+id;mkdirSync(o,{recursive:true});writeFileSync(o+'/values.txt',wb(readFileSync(IN+'/'+id+'/workbook.txt','utf8')));}
