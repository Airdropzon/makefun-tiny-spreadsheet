import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const p=process.env,I=p.MAKEFUN_INPUT_DIR??'/input',O=p.MAKEFUN_OUTPUT_DIR??'/output';
const[EV,ED,EN,ER,EA,EC,EM]=['#VALUE!','#DIV/0!','#NUM!','#REF!','#N/A','#CIRC!','#NAME?'].map(e=>({e}));
const isE=v=>v?.e;
const Cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){let t=s.match(/\d+(?:\.\d+)?|"(?:[^"]|"")*"|\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?|[A-Za-z_][\w.]*|<>|<=|>=|[-+*/^&=<>%(),]/g)||[],i=0;
const o=v=>t[i]==v;
const B=(n,a)=>()=>{let x=n();while(a.includes(t[i]))x=[5,t[i++],x,n()];return x};
const pr=()=>{let x=t[i++];if(/^\d/.test(x))return[0,+x];if(x[0]=='"')return[0,x.slice(1,-1).replace(/""/g,'"')];if(/^\$?[A-Z]\$?\d/.test(x)){let y=x.replace(/\$/g,'').split(':'),a=Cc(y[0]),b=y[1]?Cc(y[1]):a;return y[1]?[2,[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]]:[1,a[0],a[1]]}if(/^[A-Za-z_]/.test(x)){let w=x.toUpperCase(),g=[];if(o('(')){for(i++;!o(')');o(',')&&i++)g.push(cm());i++;return[4,w,g]}return w=='TRUE'?[0,true]:w=='FALSE'?[0,false]:[3]}let e=cm();i++;return e};
const pc=()=>{let a=o('-')||o('+')?[6,t[i++],pc()]:pr();for(;o('%');i++)a=[7,a];return a};
const pw=B(pc,'^'),pd=B(pw,'*/'),sm=B(pd,'+-'),cn=B(sm,'&'),cm=B(cn,'=<> < > <= >=');
return cm()}
function wb(text){
const M=[],D=[],A=[];
for(const l of text.split('\n')){if(!l)continue;let k=l.indexOf('\t'),f=l.slice(0,k),s=l.slice(k+1),x={};
if(s[0]=='='){x.a=P(x.s=s.slice(1));D.push(f);A.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
let z=Cc(f);M[z[1]*32+z[0]]=x}
for(const f of A){let S=new Set();for(let m of f.s.match(/\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?/g)||[]){let y=m.replace(/\$/g,'').split(':'),a=Cc(y[0]),b=y[1]?Cc(y[1]):a;for(let r=Math.min(a[1],b[1]);r<=Math.max(a[1],b[1]);r++)for(let c=Math.min(a[0],b[0]);c<=Math.max(a[0],b[0]);c++){let g=M[r*32+c];if(g&&g.a)S.add(g)}}f.d=[...S]}
const K=new Set();
for(const f of A){let s=[...f.d],e=new Set();while(s.length){let g=s.pop();if(g===f){K.add(f);break}if(e.has(g))continue;e.add(g);s.push(...g.d)}}
const f=x=>isFinite(x)?x:EN;
const N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(isE(v))throw v;if(typeof v=='boolean')return v?1:0;let m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);if(!m)throw EV;return m[2]?+m[1]/100:+m[1]};
const T=v=>{if(typeof v=='string')return v;if(v===null)return '';if(isE(v))throw v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return v===0?'0':''+Number(v.toPrecision(15))};
const B=v=>{if(typeof v=='boolean')return v;if(isE(v))throw v;if(v===null)return false;if(typeof v=='number')return v!==0;let u=v.toUpperCase();if(u=='TRUE')return true;if(u=='FALSE')return false;throw EV};
const H=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const E=(a,b)=>{if(a===null&&b===null)return 0;a??=[0,'',false][H(b)];b??=[0,'',false][H(a)];let x=H(a),y=H(b);if(x!=y)return x<y?-1:1;if(x==1){let l=a.toLowerCase(),m=b.toLowerCase();return l<m?-1:l>m?1:0}return a<b?-1:a>b?1:0};
const L=(v,l,t)=>{let z=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||isE(x)||H(x)!=H(v))continue;let o=E(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)z=k;else break}return z};
const G=(c,r)=>{let x=M[r*32+c];if(!x)return null;if(!x.a)return x.v;if(K.has(x))return EC;if(x.v===undefined){try{let v=ev(x.a);x.v=v===null?0:v}catch(e){x.v=e}}return x.v};
const R=n=>n[0]==2?n[1]:n[0]==1?[n[1],n[2],n[1],n[2]]:null;
const O=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(G(c,r));return o};
const U=a=>{let o=[];for(let n of a){let q=R(n);if(q){for(let v of O(q)){if(isE(v))throw v;if(typeof v=='number')o.push(v)}}else o.push(N(ev(n)))}return o};
const wi=a=>Math.trunc(N(ev(a)));
const C=(a,l,h)=>a.length>=l&&a.length<=h;
const S=(a,L)=>{if(!C(a,1,2))throw EV;let t=T(ev(a[0]));let n=a.length==2?wi(a[1]):1;if(n<0)throw EV;return L?t.slice(0,n):n==0?'':t.slice(-n)};
const Q=(a,k)=>{if(!C(a,1,1))throw EV;let n=Math.floor(N(ev(a[0])));if(n<61||n>2958465)throw EN;let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const F={
SUM:a=>f(U(a).reduce((s,v)=>s+v,0)),
AVERAGE:a=>{let x=U(a);return x.length?f(x.reduce((s,v)=>s+v,0)/x.length):ED},
MIN:a=>{let x=U(a);return x.length?Math.min(...x):0},
MAX:a=>{let x=U(a);return x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(let x of a){let q=R(x);if(q){for(let v of O(q))if(typeof v=='number')n++;continue}let v;try{v=ev(x)}catch(e){v=e}if(typeof v=='number')n++;else if(typeof v=='boolean')n++;else if(typeof v=='string'){try{N(v);n++}catch(e){}}}return n},
IF:a=>{if(!C(a,2,3))throw EV;let c=B(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(!C(a,3,4))throw EV;let v=ev(a[0]);if(isE(v))return v;if(v===null)throw EA;let q=R(a[1]);if(!q)throw EV;let col=wi(a[2]),ap=a.length==4?B(ev(a[3])):true;if(col<1)throw EV;if(col>q[2]-q[0]+1)throw ER;let k=L(v,O([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)throw EA;return G(q[0]+col-1,q[1]+k)},
INDEX:a=>{if(!C(a,2,3))throw EV;let q=R(a[0]);if(!q)throw EV;let r=wi(a[1]),c=1;if(a.length==3)c=wi(a[2]);else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)throw EV;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)throw ER;return G(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(!C(a,2,3))throw EV;let v=ev(a[0]);if(isE(v))return v;if(v===null)throw EA;let q=R(a[1]);if(!q)throw EV;let t=1;if(a.length==3){t=wi(a[2]);t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])throw EA;let k=L(v,O(q),t);if(k<0)throw EA;return k+1},
CONCAT:a=>{let s='';for(let n of a){let q=R(n);for(let v of q?O(q):[ev(n)])s+=T(v)}return s},
LEFT:a=>S(a,1),RIGHT:a=>S(a,0),
LEN:a=>{if(!C(a,1,1))throw EV;return T(ev(a[0])).length},
DATE:a=>{if(!C(a,3,3))throw EV;let y=wi(a[0]),m=wi(a[1]),d=wi(a[2]);if(y<1900||y>9999)throw EN;let mo=y*12+m-1,yy=Math.floor(mo/12),s=Date.UTC(yy,mo-yy*12,1)/864e5+d-1+25569;if(s<61||s>2958465)throw EN;return s},
YEAR:a=>Q(a,0),MONTH:a=>Q(a,1),DAY:a=>Q(a,2)};
function ev(n){let k=n[0];
if(k<4)return k<2?(k?G(n[1],n[2]):n[1]):k==2?EV:EM;
if(k==6){if(n[1]=='+')return ev(n[2]);let x=N(ev(n[2]));return x==0?0:-x}
if(k==7){let x=N(ev(n[1]));return x/100}
if(k==4){let z=F[n[1]];return z?z(n[2]):EM}
let a=ev(n[2]),o=n[1];
if(o=='&'){let s=T(a);return s+T(ev(n[3]))}
if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){if(isE(a))return a;let b=ev(n[3]);if(isE(b))return b;let d=E(a,b);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}
if(isE(a))return a;let x=N(a),b=ev(n[3]);if(isE(b))return b;let y=N(b);
if(o=='+')return f(x+y);if(o=='-')return f(x-y);if(o=='*')return f(x*y);
if(o=='/')return y==0?ED:f(x/y);
if(x==0&&y==0)return EN;if(x==0&&y<0)return ED;let p=Math.pow(x,y);return p!=p?EN:f(p)}
return D.map(f=>{let z=Cc(f),v=G(z[0],z[1]);return f+'\t'+(isE(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+(v||0))+'\n'}).join('')}
for(const id of b(I).sort()){let o=O+'/'+id;a(o,{recursive:true});d(o+'/values.txt',wb(c(I+'/'+id+'/workbook.txt','utf8')))}
