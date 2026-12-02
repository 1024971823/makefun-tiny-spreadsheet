import{readFileSync as r,writeFileSync as w,mkdirSync as k,readdirSync as d}from'node:fs';
const E=x=>{throw x};
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v!='string')return+v;let m=R.exec(v);if(!m)E('#VALUE!');return m[2]?+m[1]/100:+m[1]};
const T=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':String(+v.toPrecision(15));
const B=v=>{if(typeof v!='string')return!!v;return{TRUE:true,FALSE:false}[v.toUpperCase()]??E('#VALUE!')};
const Q=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const O=(a,b)=>{if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;let x=Q(a)-Q(b);if(x)return x;if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const F=x=>Number.isFinite(x)?x:E('#NUM!');
const D=(a,b)=>{a=N(a);b=N(b);if(b==0)E('#DIV/0!');return F(a/b)};
const P=(a,b)=>{a=N(a);b=N(b);if(!a&&b<=0)E(b<0?'#DIV/0!':'#NUM!');let p=Math.pow(a,b);if(p!==p)E('#NUM!');return F(p)};
const IN=(a,i)=>Math.trunc(N(ev(a[i])));
const RC=n=>Array.isArray(n)?n[0]=='r'?[n[1],n[2],n[1],n[2]]:n[0]=='g'?n.slice(1):null:null;
const NV=a=>{let o=[];for(let x of a){let q=RC(x);if(q){for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){let v=G(c,r);if(typeof v=='number')o.push(v)}}else o.push(N(ev(x)))}return o};
const CL=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o};
const LK=(k,l,ap)=>{let t=-1;for(let i=0;i<l.length;i++){let v=l[i];if(v===null||v&&typeof v=='object')continue;if(Q(v)!==Q(k))continue;let d=O(v,k);if(d==0)return i;if(ap){if(d<0)t=i;else break}}return t};
const PD=(v,p)=>{let n=Math.trunc(N(v));if(n<61||n>2958465)E('#NUM!');let d=new Date((n-25569)*864e5);return p==0?d.getUTCFullYear():p==1?d.getUTCMonth()+1:d.getUTCDate()};
const FN={
SUM:a=>F(NV(a).reduce((s,x)=>s+x,0)),
AVERAGE:a=>{let x=NV(a);return x.length?F(x.reduce((s,y)=>s+y,0)/x.length):E('#DIV/0!')},
MIN:a=>{let x=NV(a);return x.length?Math.min(...x):0},
MAX:a=>{let x=NV(a);return x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(let x of a){let q=RC(x);if(q){for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)if(typeof g(c,r)=='number')n++}else{let v;try{v=ev(x)}catch(e){v=null}if(typeof v=='number')n++;else if(typeof v=='boolean')n++;else if(typeof v=='string'&&R.test(v))n++}}return n},
IF:a=>B(ev(a[0]))?ev(a[1]):a.length==3?ev(a[2]):false,
VLOOKUP:a=>{if(a.length<3||a.length>4)E('#VALUE!');let v=ev(a[0]);if(v===null)E('#N/A');let q=RC(a[1]);if(!q)E('#VALUE!');let c=IN(a,2),p=a.length==4?B(ev(a[3])):true;if(c<1)E('#VALUE!');if(c>q[2]-q[0]+1)E('#REF!');let k=[];for(let r=q[1];r<=q[3];r++)k.push(g(q[0],r));let i=LK(v,k,p);if(i<0)E('#N/A');return G(q[0]+c-1,q[1]+i)},
INDEX:a=>{if(a.length<2||a.length>3)E('#VALUE!');let q=RC(a[0]);if(!q)E('#VALUE!');let r=IN(a,1),c=1;if(a.length==3)c=IN(a,2);else if(q[3]==q[1]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)E('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)E('#REF!');return G(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)E('#VALUE!');let v=ev(a[0]);if(v===null)E('#N/A');let q=RC(a[1]);if(!q)E('#VALUE!');let t=a.length==3?Math.sign(IN(a,2)):1;if(q[1]!=q[3]&&q[0]!=q[2])E('#N/A');let l=CL(q);if(t==0){let i=LK(v,l,false);if(i<0)E('#N/A');return i+1}if(t==-1){let f=-1;for(let i=0;i<l.length;i++){let y=l[i];if(y===null)continue;if(Q(y)!==Q(v))continue;if(O(y,v)>=0)f=i;else break}if(f<0)E('#N/A');return f+1}if(l.length==0)E('#N/A');let i=LK(v,l,true);if(i<0)E('#N/A');return i+1},
CONCAT:a=>{let s='';for(let x of a){let q=RC(x);if(q){for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)s+=T(G(c,r))}else s+=T(ev(x))}return s},
LEFT:a=>SD(a,1),
RIGHT:a=>SD(a,0),
LEN:a=>{if(a.length!=1)E('#VALUE!');return T(ev(a[0])).length},
DATE:a=>{if(a.length!=3)E('#VALUE!');let y=IN(a,0),m=IN(a,1),dy=IN(a,2);if(y<1900||y>9999)E('#NUM!');let s=Date.UTC(y,m-1,dy)/864e5+25569;if(s!==s||s<61||s>2958465)E('#NUM!');return s},
};
const SD=(a,l)=>{if(a.length<1||a.length>2)E('#VALUE!');let t=T(ev(a[0])),n=a.length==2?IN(a,1):1;if(n<0)E('#VALUE!');return l?t.slice(0,n):n==0?'':t.slice(-n)};
['YEAR','MONTH','DAY'].forEach((n,i)=>FN[n]=a=>{if(a.length!=1)E('#VALUE!');return PD(ev(a[0]),i)});
const RX=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z]\w*)|(<>|<=|>=|.))/y;
const CF=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TK=s=>{let o=[],m;RX.lastIndex=0;while(m=RX.exec(s)){if(m[1]!==undefined)o.push(['n',+m[1]]);else if(m[2]!==undefined)o.push(['s',m[2].slice(1,-1)]);else if(m[3]!==undefined){let p=m[3].replaceAll('$','').split(':'),a=CF(p[0]),b=p[1]?CF(p[1]):a;o.push(['r',[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]])}else if(m[4]!==undefined)o.push(['w',m[4].toUpperCase()]);else o.push(['o',m[5]])}return o};
let Z,z,GR;
const isO=o=>z<Z.length&&Z[z][0]=='o'&&Z[z][1]==o;
function bi(n,ops){let a=n();while(z<Z.length&&Z[z][0]=='o'&&ops.indexOf(Z[z][1])+1){let o=Z[z++][1];a=[o,a,n()]}return a}
function cmp(){return bi(cat,['=','<>','<','>','<=','>='])}
function cat(){return bi(add,['&'])}
function add(){return bi(mul,['+','-'])}
function mul(){return bi(pow,['*','/'])}
function pow(){return bi(pct,['^'])}
function pct(){let a=un();while(isO('%')){z++;a=['%',a]}return a}
function un(){if(isO('-')){z++;return['m',un()]}if(isO('+')){z++;return un()}return pr()}
function pr(){let t=Z[z++];if(t[0]=='n'||t[0]=='s')return t[1];if(t[0]=='r'){let q=t[1];GR.push(q);return q[0]==q[2]&&q[1]==q[3]?['r',q[0],q[1]]:['g',...q]}if(t[0]=='w'){if(t[1]=='TRUE')return true;if(t[1]=='FALSE')return false;if(isO('(')){z++;let a=[];if(!isO(')')){a.push(cmp());while(isO(',')){z++;a.push(cmp())}}z++;return['f',t[1],a]}return['?',0]}let e=cmp();z++;return e}
function ev(n){if(!Array.isArray(n))return n;let k=n[0];if(k=='r')return G(n[1],n[2]);if(k=='g'||k=='?')return E(k=='g'?'#VALUE!':'#NAME?');if(k=='m')return-N(ev(n[1]))||0;if(k=='%')return N(ev(n[1]))/100;if(k=='f'){let f=FN[n[1]];if(!f)E('#NAME?');return f(n[2])}let a=ev(n[1]),b=ev(n[2]);if(k=='&')return T(a)+T(b);if(k=='+')return F(N(a)+N(b));if(k=='-')return F(N(a)-N(b));if(k=='*')return F(N(a)*N(b));if(k=='/')return D(a,b);if(k=='^')return P(a,b);let o=O(a,b);return k=='='?o==0:k=='<>'?o!=0:k=='<'?o<0:k=='>'?o>0:k=='<='?o<=0:o>=0}
const FV=v=>typeof v=='object'?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v||0);
const CN=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:+s==s?+s:s;
let M={},VS;
const V=k=>{let x=M[k];if(x===undefined)return null;if(x.v!==undefined)return x.v;if(VS.has(k))return{e:'#CIRC!'};VS.add(k);try{let v=ev(x.a);x.v=v===null?0:v}catch(e){x.v={e:e}}VS.delete(k);return x.v};
const G=(c,r)=>{let v=V(r*32+c);if(v&&typeof v=='object')throw v.e;return v};
const g=(c,r)=>V(r*32+c);
const ip=process.env.MAKEFUN_INPUT_DIR??'/input',op=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(let id of d(ip)){let L=r(ip+'/'+id+'/workbook.txt','utf8').split('\n');L.pop();let fs=[];M={};VS=new Set();for(let l of L){let p=l.split('\t'),f=p[0],s=p[1],c=f.charCodeAt(0)-64,n=+f.slice(1),x={k:n*32+c,ref:f,f:s[0]=='=',s};M[x.k]=x;if(x.f){GR=[];Z=TK(s.slice(1));z=0;x.a=cmp();if(GR.some(q=>c>=q[0]&&c<=q[2]&&n>=q[1]&&n<=q[3]))x.v={e:'#CIRC!'};fs.push(x)}else x.v=CN(s)}let ou=fs.map(x=>x.ref+'\t'+FV(V(x.k)));k(op+'/'+id,{recursive:true});w(op+'/'+id+'/values.txt',ou.join('\n')+(ou.length?'\n':''))}
