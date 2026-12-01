import*as f from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR||'/input',O=E.MAKEFUN_OUTPUT_DIR||'/output';
const V={e:'#VALUE!'},D={e:'#DIV/0!'},Rf={e:'#REF!'},Nm={e:'#NAME?'},Na={e:'#N/A'},Nu={e:'#NUM!'},Ci={e:'#CIRC!'};
const isE=v=>v?.e;
const ser=(y,m,d)=>Date.UTC(y,m-1,d)/864e5+25569;
const prt=(n,k)=>{const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const TT='TRUE',FF='FALSE';
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const cf=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let N;
function parse(s){let i=0,cur;
const lx=()=>{RX.lastIndex=i;const m=RX.exec(s);if(!m)return cur=null;i=RX.lastIndex;cur=m[1]?['n',+m[1]]:m[2]?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4]]:['o',m[5]];};
lx();
const is=v=>cur&&cur[0]=='o'&&cur[1]==v;
const bin=(nx,ops)=>()=>{let a=nx();while(cur&&ops.includes(cur[1])){const o=cur[1];lx();a=['b',o,a,nx()];}return a;};
const prim=()=>{const x=cur;lx();if(!x)throw 0;
if(x[0]=='n'||x[0]=='s')return['l',x[1]];
if(x[0]=='r'){const p=x[1].split(':'),A=cf(p[0]),B=cf(p[1]||p[0]);const nd=p.length==1?['r',A[0],A[1]]:['R',Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])];N.push(nd);return nd;}
if(x[0]=='w'){if(is('(')){lx();const g=[];while(!is(')')){g.push(cmp());if(!is(','))break;lx();}if(!is(')'))throw 0;lx();return['f',x[1],g];}if(x[1]==TT||x[1]==FF)return['l',x[1]==TT];return['N',x[1]];}
if(x[1]=='('){const e=cmp();if(!is(')'))throw 0;lx();return e;}
throw 0;};
const un=()=>{if(is('-'))return['u',(lx(),un())];if(is('+'))return(lx(),un());return prim();};
const pc=()=>{let a=un();while(is('%')){lx();a=['p',a];}return a;};
const pw=bin(pc,'^'),pr=bin(pw,'*/'),sm=bin(pr,'+-'),cc=bin(sm,'&'),cmp=bin(cc,'=<><=>=');
const tree=cmp();if(cur)throw 0;return tree;}
function wb(text){
const at=[],fm=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r,ref};
if(s[0]=='='){N=[];x.a=parse(s.slice(1));x.N=N;fm.push(x);}else x.v=s[0]==="'"?s.slice(1):s==TT?true:s==FF?false:(s&&+s==+s)?+s:s;
at[r*32+c]=x;}
for(const f of fm){const o=new Set();
for(const n of f.N)if(n[0]=='r'){const g=at[n[2]*32+n[1]];if(g&&g.a)o.add(g);}else for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){const g=at[r*32+c];if(g&&g.a)o.add(g);}
f.d=[...o];}
const circ=new Set();
const cyc=f=>{const s=new Set([f]);const r=v=>v.d.some(w=>w===f||!s.has(w)&&(s.add(w),r(w)));return r(f);};
for(const f of fm)if(cyc(f))circ.add(f);
const fin=x=>isFinite(x)?x:Nu;
const cv=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.a)return x.v;if(circ.has(x))return Ci;if(x.v==null){if((x.v=ev(x.a))===null)x.v=0;}return x.v;};
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(isE(v))return v;if(typeof v=='boolean')return+v;const m=NT.exec(v);return m==null?V:m[2]=='%'?+m[1]/100:+m[1];};
const toT=v=>{if(typeof v=='string')return v;if(v==null)return'';if(isE(v))return v;if(typeof v=='boolean')return v?TT:FF;return!v?'0':+v.toPrecision(15)+'';};
const toB=v=>{if(typeof v=='boolean')return v;if(isE(v))return v;if(v==null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u==TT?true:u==FF?false:V;};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ord2=(a,b)=>{if(a==null)a=[0,'',false][rk(b)];if(b==null)b=[0,'',false][rk(a)];
const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;
if(x===1){const A=a.toLowerCase(),B=b.toLowerCase();return A<B?-1:+(A>B);}
return a-b;};
const rect=n=>n[0]=='R'?n:n[0]=='r'?['R',n[1],n[2],n[1],n[2]]:null;
const cells=(q,e)=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=(e||q[3]);c++)o.push(cv(c,r));return o;};
const nums=args=>{const o=[];for(const a of args){const q=rect(a);if(q){for(const v of cells(q)){if(isE(v))return v;if(typeof v=='number')o.push(v);}}else{const v=toN(ev(a));if(isE(v))return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;const w=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x==null||isE(x)||rk(x)!==w)continue;const o=ord2(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const wn=x=>{const v=toN(ev(x));return isE(v)?v:v|0;};
const ck=(a,l,h)=>a.length<l||a.length>h;
const nm=f=>a=>{const x=nums(a);return isE(x)?x:f(x);};
const G={__proto__:null,
SUM:nm(x=>fin(x.reduce((a,b)=>a+b,0))),
AVERAGE:nm(x=>x.length?fin(x.reduce((a,b)=>a+b,0)/x.length):D),
MIN:nm(x=>x.length?x.reduce((a,b)=>a<b?a:b):0),
MAX:nm(x=>x.length?x.reduce((a,b)=>a>b?a:b):0),
COUNT:a=>{let n=0;for(const x of a){const q=rect(x);if(q){for(const v of cells(q))if(typeof v=='number')n++;continue;}const v=ev(x);if(typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&!isE(toN(v))))n++;}return n;},
IF:a=>{if(ck(a,2,3))return V;const c=toB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{if(ck(a,3,4))return V;const v=ev(a[0]);if(isE(v))return v;if(v==null)return Na;const q=rect(a[1]);if(!q)return V;const col=wn(a[2]);if(isE(col))return col;const ap=toB(a.length==4?ev(a[3]):true);if(isE(ap))return ap;if(col<1)return V;if(col>q[3]-q[1]+1)return Rf;const k=lk(v,cells(q,q[1]),ap?1:0);return k<0?Na:cv(q[1]+col-1,q[2]+k);},
INDEX:a=>{if(ck(a,2,3))return V;const q=rect(a[0]);if(!q)return V;let row=wn(a[1]);if(isE(row))return row;let col=a.length==3?wn(a[2]):q[2]==q[4]&&q[3]>q[1]?row:1;if(isE(col))return col;if(a.length==2&&q[2]==q[4]&&q[3]>q[1])row=1;if(row<1||col<1)return V;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return Rf;return cv(q[1]+col-1,q[2]+row-1);},
MATCH:a=>{if(ck(a,2,3))return V;const v=ev(a[0]);if(isE(v))return v;if(v==null)return Na;const q=rect(a[1]);if(!q)return V;let t=a.length==3?wn(a[2]):1;if(isE(t))return t;t=Math.sign(t);if(q[2]!=q[4]&&q[1]!=q[3])return Na;const k=lk(v,cells(q),t);return k<0?Na:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(const v of q?cells(q):[ev(x)]){const t=toT(v);if(isE(t))return t;s+=t;}}return s;},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(a.length-1)return V;const t=toT(ev(a[0]));return isE(t)?t:t.length;},
DATE:a=>{if(a.length!=3)return V;const p=a.map(wn);for(const v of p)if(isE(v))return v;if(p[0]<1900||p[0]>9999)return Nu;const s=ser(p[0],p[1],p[2]);return s<61||s>2958465?Nu:s;},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function side(a,l){if(ck(a,1,2))return V;const t=toT(ev(a[0]));if(isE(t))return t;const n=a.length==2?wn(a[1]):1;if(isE(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n);}
function part(a,k){if(a.length-1)return V;let n=toN(ev(a[0]));if(isE(n))return n;n|=0;return n<61||n>2958465?Nu:prt(n,k);}
function ev(n){const k=n[0];if(k=='l')return n[1];if(k=='r')return cv(n[1],n[2]);if(k=='R')return V;if(k=='N')return Nm;if(k=='u'){const x=toN(ev(n[1]));return isE(x)?x:-x||0;}if(k=='p'){const x=toN(ev(n[1]));return isE(x)?x:x/100;}if(k=='f'){const f=G[n[1]];return f?f(n[2]):Nm;}const o=n[1],a=ev(n[2]),b=ev(n[3]);
if(o=='&'){const s=toT(a);if(isE(s))return s;const t=toT(b);return isE(t)?t:s+t;}
if('=<><=>='.includes(o)){if(isE(a))return a;if(isE(b))return b;const c=ord2(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0;}
const x=toN(a);if(isE(x))return x;const y=toN(b);if(isE(y))return y;
if(o=='^'){if(x==0&&y==0)return Nu;if(x==0&&y<0)return D;const p=x**y;return p!=p?Nu:fin(p);}
if(o=='/')return y==0?D:fin(x/y);
return fin(o=='+'?x+y:o=='-'?x-y:x*y);}
const fmt=v=>isE(v)?v.e:typeof v=='boolean'?(v?TT:FF):typeof v=='string'?JSON.stringify(v):''+(v||0);
return fm.map(x=>x.ref+'\t'+fmt(cv(x.c,x.r))+'\n').join('');}
for(const id of f.readdirSync(I)){f.mkdirSync(O+'/'+id,{recursive:true});f.writeFileSync(O+'/'+id+'/values.txt',wb(''+f.readFileSync(I+'/'+id+'/workbook.txt')));}
