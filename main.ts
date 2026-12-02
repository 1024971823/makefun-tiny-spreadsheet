import{readFileSync as r,writeFileSync as w,mkdirSync as k,readdirSync as d}from'node:fs'
const E=x=>{throw x}
const N=v=>v=='TRUE'?1:v=='FALSE'?0:typeof v!='string'?+v:(v=v.trim(),v==''?E('#VALUE!'):(v=v.endsWith('%')?+v.slice(0,-1)/100:+v,v!=v?E('#VALUE!'):v))
const X=v=>v==null?'':typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+''
const B=v=>typeof v=='boolean'?v:v==null?false:typeof v=='number'?v!=0:({TRUE:true,FALSE:false})[String(v).toUpperCase()]??E('#VALUE!')
const H=(v,o)=>v==null?({number:0,string:'',boolean:false})[typeof o]:v
const O=(a,b)=>{a=H(a,b);b=H(b,a);let q='nsb'.indexOf((typeof a)[0]),s='nsb'.indexOf((typeof b)[0]);if(q!=s)return q-s;if(q==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const W=(a,b)=>{a=N(a);b=N(b);if(!a)return b?b<0?E('#DIV/0!'):0:E('#NUM!');a=a**b;return a!=a?E('#NUM!'):a}
let M=new Map(),S=new Set(),CC,RR,Q
const V=(c,r)=>{let k=r*32+c,x=M.get(k);if(!x)return null;if('v'in x)return x.v;if(S.has(k)||x.q)E('#CIRC!');S.add(k);try{return x.v=eval(x.f)}finally{S.delete(k)}}
const Y=(q,n)=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){let w=V(c,r);if(!n||typeof w=='number')o.push(w)}return o}
const L=(v,l,u)=>{let f=-1;for(let k=0;k<l.length;k++){let o=O(l[k],v);if(u==0){if(o==0)return k}else if(o<=0)f=k;else break}return f}
const G=a=>a.flatMap(v=>Array.isArray(v)?Y(v,1):[N(v)])
const SUM=(...a)=>G(a).reduce((s,v)=>s+v,0)
const AVERAGE=(...a)=>{let x=G(a);return x.length?SUM(...x)/x.length:E('#DIV/0!')}
const MM=(f,a)=>{let x=G(a);return x.length?Math[f](...x):0},MIN=(...a)=>MM('min',a),MAX=(...a)=>MM('max',a)
const COUNT=(...a)=>{let n=0;for(let v of a){if(Array.isArray(v))for(let r=v[1];r<=v[3];r++)for(let c=v[0];c<=v[2];c++)try{typeof V(c,r)=='number'&&n++}catch(e){}else if(v!=null)try{N(v);n++}catch(e){}}return n}
const VLOOKUP=(a,q,c,p)=>{if(c<1)E('#VALUE!');if(c>q[2]-q[0]+1)E('#REF!');let k=L(a,Y([q[0],q[1],q[0],q[3]],0),p);return k<0?E('#N/A'):V(q[0]+c-1,q[1]+k)}
const INDEX=(q,r,c)=>{c=c??1;if(r<1||c<1)E('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)E('#REF!');return V(q[0]+c-1,q[1]+r-1)}
const MATCH=(a,q,u)=>{let k=L(a,Y(q,0),u);return k<0?E('#N/A'):k+1}
const CONCAT=(...a)=>{let s='';for(let v of a)for(let w of Array.isArray(v)?Y(v,0):[v])s+=X(w);return s}
const LEFT=(a,b)=>X(a).slice(0,b??1)
const RIGHT=(a,b)=>X(a).slice(-(b??1))
const LEN=a=>X(a).length
const DATE=(y,m,d)=>y<1900?E('#NUM!'):(Date.UTC(y,m-1,d)+2209161600000)/864e5
const D=a=>new Date(864e5*(a-25569))
const YEAR=a=>D(a).getUTCFullYear()
const MONTH=a=>D(a).getUTCMonth()+1
const DAY=a=>D(a).getUTCDate()
const TK=s=>s.match(/"[^"]*"|\$?[A-P]\$?\d+(?::\$?[A-P]\$?\d+)?|[A-Z]+|\d+\.?\d*|<>|<=|>=|[+\-*/^%()=,&<>]/g)
let T=[],i=0
const rc=s=>[s.charCodeAt(0)-64,+s.slice(1)]
const RT=q=>{let t=T[i++].replaceAll('$',''),p=t.split(':'),a=rc(p[0]),b=p[1]?rc(p[1]):a;if(p[1]&&b[0]==CC&&b[1]==RR)Q=1;return q?`[${a},${b}]`:p[1]?`E('#VALUE!')`:`V(${a})`}
const R={SUM:63,AVERAGE:63,MIN:63,MAX:63,COUNT:63,CONCAT:63,VLOOKUP:2,INDEX:1,MATCH:2}
const arg=(m,k)=>m>>k&1&&/^\$?[A-P]\$?[0-9]/.test(T[i])&&(T[i+1]==','||T[i+1]==')')?RT(true):C(0)
const J=o=>(a,b)=>`O(${a},${b})${o}0`,K=o=>(a,b)=>`(N(${a})${o}N(${b}))`
const P={'=':[1,J('==')],'<>':[1,J('!=')],'<':[1,J('<')],'>':[1,J('>')],'<=':[1,J('<=')],'>=':[1,J('>=')],'&':[2,(a,b)=>`X(${a})+X(${b})`],'+':[3,K('+')],'-':[3,K('-')],'*':[4,K('*')],'/':[4,(a,b)=>`(N(${a})/(N(${b})||E('#DIV/0!')))`],'^':[5,(a,b)=>`W(${a},${b})`]}
const C=p=>{let a=U();for(;;){let o=T[i],q=P[o];if(!q||q[0]<p)break;i++;a=q[1](a,C(q[0]+1))}return a}
const U=()=>{if(T[i]=='-'){i++;return `(-N(${U()}))`}if(T[i]=='+'){i++;return U()}let a=A();for(;T[i]=='%';i++)a=`(N(${a})/100)`;return a}
const A=()=>{
let t=T[i]
if(t=='('){i++;let a=C(0);i++;return `(${a})`}
if(t[0]=='"'||t[0]>='0'&&t[0]<='9'){i++;return t}
if(/^[A-Z]+$/.test(t)){
i++
if(T[i]=='('){
i++
let n=t,a=[],m=R[n]||0,k=0
if(T[i]!=')')for(;;){a.push(arg(m,k++));if(T[i]!=',')break;i++}
i++
if(n=='IF')return `(B(${a[0]})?${a[1]}:${a[2]||'false'})`
return `${n}(${a})`
}
return t=='TRUE'?'true':t=='FALSE'?'false':`E('#NAME?')`
}
return RT(false)
}
const I=process.env.MAKEFUN_INPUT_DIR||'/input',Z=process.env.MAKEFUN_OUTPUT_DIR||'/output'
for(let q of d(I)){
M.clear()
let out='',fs=[]
for(let line of r(I+'/'+q+'/workbook.txt','utf8').trim().split('\n')){
let [ref,ct]=line.split('\t')
let [c,r]=rc(ref),k=r*32+c
if(ct[0]=='='){CC=c;RR=r;Q=0;T=TK(ct.slice(1));i=0;let f=C(0);M.set(k,{c,r,ref,f,q:Q});fs.push(k)}
else M.set(k,{c,r,ref,v:ct[0]=="'"?ct.slice(1):({TRUE:true,FALSE:false})[ct]??(isNaN(ct)?ct:+ct)})
}
for(let k of fs){let x=M.get(k);let v,o='';try{v=V(x.c,x.r)}catch(e){o=typeof e=='string'?e:'#NAME?'}out+=x.ref+'\t'+(o||(v==null?'0':typeof v=='boolean'?v?'TRUE':'FALSE':JSON.stringify(v)))+'\n'}
k(Z+'/'+q,{recursive:true})
w(Z+'/'+q+'/values.txt',out)
}
