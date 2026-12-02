import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const isE=v=>Array.isArray(v)&&typeof v[0]==='string';
const cf=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(s){const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,t=[];let m,i=0;while(RX.lastIndex<s.length&&(m=RX.exec(s)))t.push(m);
const op=v=>t[i]&&t[i][5]===v;
const pr=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const p=x[3].replaceAll('$','').split(':'),a=cf(p[0]);if(p.length<2)return['r',a[0],a[1]];const q=cf(p[1]);return['g',Math.min(a[0],q[0]),Math.min(a[1],q[1]),Math.max(a[0],q[0]),Math.max(a[1],q[1])];}
if(x[4]){const w=x[4].toUpperCase();if(op('(')){i++;const a=[];if(!op(')')){a.push(ex(4));while(op(',')){i++;a.push(ex(4));}}i++;return['f',w,a];}
return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['x',w];}
const y=ex(4);return i++,y;};
const pc=()=>{let a=op('-')||op('+')?['u',t[i++][5],pc()]:pr();while(op('%')){i++;a=['p',0,a];}return a;};
const LV=['^','*/','+-','&','=<><=>='];
const ex=g=>{let a=g?ex(g-1):pc();while(t[i]&&t[i][5]&&LV[g].includes(t[i][5])){const o=t[i++][5];a=['b',o,a,g?ex(g-1):pc()];}return a;};
return ex(4);}
const fin=x=>Number.isFinite(x)?x:['#NUM!'],wh=v=>isE(v)?v:Math.trunc(v);
const tn=v=>{const t=typeof v;if(t==='number')return v;if(v===null)return 0;if(isE(v))return v;if(t==='boolean')return v?1:0;const m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?m[2]?+m[1]/100:+m[1]:['#VALUE!'];};
const tt=v=>{const t=typeof v;if(t==='string')return v;if(v===null)return'';if(isE(v))return v;if(t==='boolean')return v?'TRUE':'FALSE';return v===0?'0':''+ +v.toPrecision(15);};
const tb=v=>{const t=typeof v;if(t==='boolean')return v;if(isE(v))return v;if(v===null)return false;if(t==='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:['#VALUE!'];};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const od=(a,b)=>{if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false;if(b===null)b=typeof a==='number'?0:typeof a==='string'?'':false;const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;return x===1?(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0:a<b?-1:a>b?1:0;};
const DD=(y,m,d)=>{const a=y>=0&&y<100?146097:0;return Date.UTC(y+(a?400:0),m-1,d)/864e5-a;};
const cv=z=>new Date((z-25569)*864e5).toISOString().slice(0,10).split('-').map(Number);
function wb(s){const M=new Map(),R=[];
for(const l of s.split('\n')){if(!l)continue;const[f,x]=l.split('\t'),c=f.charCodeAt(0)-64,r=+f.slice(1),y={c,r,f};
if(x[0]==='='){y.a=ps(x.slice(1));R.push(y);}else y.v=x[0]==="'"?x.slice(1):x==='TRUE'?true:x==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(x)?+x:x;
M.set(r*32+c,y);}
const L=[...M.values()].filter(x=>x.a);
const dp=f=>{const o=new Set();
const w=n=>{const k=n[0];
if(k==='r'){const g=M.get(n[2]*32+n[1]);if(g&&g.a)o.add(g);}
else if(k==='g'){for(const g of L)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g);}
else if(k!=='l'&&k!=='x'){const h=k==='b'?[n[2],n[3]]:k==='f'?n[2]:[n[2]];for(const a of h)w(a);}};
w(f.a);return[...o];};
const C=new Set();
for(const f of L){const S=new Set(),T=dp(f);let g;
while(g=T.pop()){if(g===f){C.add(f);break;}if(!S.has(g)){S.add(g);T.push(...dp(g));}}}
const gv=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(C.has(x))return['#CIRC!'];if(x.v===undefined&&(x.v=ev(x.a))===null)x.v=0;return x.v;};
const rc=n=>n[0]==='g'?n.slice(1):n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gv(c,r));return o;};
const lk=(v,l,t)=>{let f=-1;const q=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==q)continue;const o=od(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const ns=a=>{const o=[];for(const n of a){const q=rc(n);for(const v of q?cs(q):[tn(ev(n))]){if(isE(v))return v;if(!q||typeof v==='number')o.push(v);}}return o;};
const Z=n=>wh(tn(ev(n)));
const H=(a,d,h)=>{const x=ns(a);if(isE(x))return x;let s=0,m=x.length?x[0]:0;for(const v of x){s+=v;if(h?v>m:v<m)m=v;}return d==='s'?fin(s):d==='a'?(x.length?fin(s/x.length):['#DIV/0!']):m;};
const cn=(a,l,h)=>a.length>=l&&a.length<=h;
const sd=(a,l)=>{if(!cn(a,1,2))return['#VALUE!'];const t=tt(ev(a[0]));if(isE(t))return t;const n=a.length>1?Z(a[1]):1;if(isE(n))return n;if(n<0)return['#VALUE!'];return l?t.slice(0,n):n===0?'':t.slice(-n);};
const pt=(a,k)=>{if(!cn(a,1,1))return['#VALUE!'];const n=Z(a[0]);if(isE(n))return n;return n<61||n>2958465?['#NUM!']:cv(n)[k];};
const F={
SUM:a=>H(a,'s'),AVERAGE:a=>H(a,'a'),MIN:a=>H(a,'m',0),MAX:a=>H(a,'m',1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cs(q))if(typeof v==='number')n++;}else{const v=ev(x),t=typeof v;if(t==='number'||t==='boolean')n++;else if(t==='string'&&!isE(tn(v)))n++;}}return n;},
IF:a=>{if(!cn(a,2,3))return['#VALUE!'];const c=tb(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{if(!cn(a,3,4))return['#VALUE!'];const v=ev(a[0]);if(isE(v))return v;if(v===null)return['#N/A'];const q=rc(a[1]);if(!q)return['#VALUE!'];const col=Z(a[2]);if(isE(col))return col;const ap=a.length===4?tb(ev(a[3])):true;if(isE(ap))return ap;if(col<1)return['#VALUE!'];if(col>q[2]-q[0]+1)return['#REF!'];const k=lk(v,cs([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?['#N/A']:gv(q[0]+col-1,q[1]+k);},
INDEX:a=>{if(!cn(a,2,3))return['#VALUE!'];const q=rc(a[0]);if(!q)return['#VALUE!'];let r=Z(a[1]);if(isE(r))return r;let c=1;if(a.length===3){c=Z(a[2]);if(isE(c))return c;}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return['#VALUE!'];if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return['#REF!'];return gv(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{if(!cn(a,2,3))return['#VALUE!'];const v=ev(a[0]);if(isE(v))return v;if(v===null)return['#N/A'];const q=rc(a[1]);if(!q)return['#VALUE!'];let t=1;if(a.length===3){t=Z(a[2]);if(isE(t))return t;t=Math.sign(t);}if(q[1]!==q[3]&&q[0]!==q[2])return['#N/A'];const k=lk(v,cs(q),t);return k<0?['#N/A']:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){const t=tt(v);if(isE(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!cn(a,1,1))return['#VALUE!'];const t=tt(ev(a[0]));return isE(t)?t:t.length;},
DATE:a=>{if(!cn(a,3,3))return['#VALUE!'];const p=a.map(Z);for(const n of p)if(isE(n))return n;const[y,m,d]=p;if(y<1900||y>9999)return['#NUM!'];const mo=y*12+(m-1),yy=Math.floor(mo/12),s=DD(yy,mo-yy*12+1,1)+(d-1)+25569;return s<61||s>2958465?['#NUM!']:s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){const k=n[0];
if(k==='l'||k==='x')return k==='l'?n[1]:['#NAME?'];
if(k==='r')return gv(n[1],n[2]);if(k==='g')return['#VALUE!'];
if(k==='u'){const v=ev(n[2]);if(n[1]==='+')return v;const x=tn(v);return isE(x)?x:x===0?0:-x;}
if(k==='p'){const x=tn(ev(n[2]));return isE(x)?x:x/100;}
if(k==='f'){const f=Object.hasOwn(F,n[1])&&F[n[1]];return f?f(n[2]):['#NAME?'];}
const a=ev(n[2]),b=ev(n[3]),o=n[1];
if(o==='&'){const s=tt(a);if(isE(s))return s;const t=tt(b);return isE(t)?t:s+t;}
if(isE(a))return a;if(isE(b))return b;
if('=<><=>='.includes(o)){const d=od(a,b);return{'=':d===0,'<>':d!==0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o];}
const x=tn(a);if(isE(x))return x;const y=tn(b);if(isE(y))return y;
if(o==='^'){if(x===0&&y===0)return['#NUM!'];if(x===0&&y<0)return['#DIV/0!'];const p=x**y;return p!==p?['#NUM!']:fin(p);}
return{'+':fin(x+y),'-':fin(x-y),'*':fin(x*y),'/':y===0?['#DIV/0!']:fin(x/y)}[o];}
const fm=v=>isE(v)?v[0]:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v===null?'0':''+(v===0?0:v);
return R.map(y=>y.f+'\t'+fm(gv(y.c,y.r))+'\n').join('');}
for(const id of b(I)){const o=O+'/'+id;a(o,{recursive:true});d(o+'/values.txt',wb(c(I+'/'+id+'/workbook.txt','utf8')));}
