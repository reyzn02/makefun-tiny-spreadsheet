import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const EC=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'];
const isE=v=>v!==null&&typeof v==='object'&&'e'in v;
const er=i=>({e:EC[i]});
const EP=-2209161600000;
const T=()=>{throw 0};
const G=[v=>+v,v=>v.slice(1,-1).replaceAll('""','"'),v=>v.replaceAll('$',''),v=>v.toUpperCase(),v=>v];
function tok(s){const o=[];let a=0;s=s.trim();const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;while(a<s.length){R.lastIndex=a;const m=R.exec(s);if(!m)T();a=R.lastIndex;for(let k=1;k<6;k++)if(m[k]!==undefined){o.push(['nsrwo'[k-1],G[k-1](m[k])]);break;}}return o}
function parse(s){const t=tok(s);let i=0;const is=v=>t[i]&&t[i][0]==='o'&&t[i][1]===v;
const PS='=<>&+-*/^',PL='111233445';
const e=m=>{let a;const x=t[i];
if(x&&x[0]==='o'&&'+-'.includes(x[1])){i++;a=[3,x[1],e(6)];}
else a=prim();
for(;;){if(is('%')){i++;a=[4,a];continue;}
const y=t[i];if(!y||y[0]!=='o')break;const p=PL[PS.indexOf(y[1][0])];if(!(p>=m))break;i++;a=[7,y[1],a,e(+p+1)];}
return a;};
const prim=()=>{const x=t[i++];if(!x)T();
if(x[0]==='n'||x[0]==='s')return[0,x[1]];
if(x[0]==='r'){const p=x[1].split(':'),h=z=>[z.charCodeAt(0)-64,+z.slice(1)];if(p.length===1){const q=h(p[0]);return[1,q[0],q[1]];}const a=h(p[0]),b=h(p[1]);return[2,a[0],a[1],b[0],b[1]];}
if(x[0]==='w'){const w=x[1];if(is('(')){i++;const a=[];if(!is(')')){a.push(e(1));while(is(',')){i++;a.push(e(1));}}if(!is(')'))T();i++;return[5,w,a];}if(w==='TRUE'||w==='FALSE')return[0,w==='TRUE'];return[6,w];}
if(x[0]==='o'&&x[1]==='('){const z=e(1);if(!is(')'))T();i++;return z;}
T();};
const tr=e(1);if(i<t.length)T();return tr}
const constOf=c=>c[0]==="'"?c.slice(1):c==='TRUE'?true:c==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c;
function sheet(cells){
const at={};
for(const cl of cells){const f=cl[3][0]==='=';cl.f=f;cl.a=f?parse(cl[3].slice(1)):null;cl.v=f?undefined:constOf(cl[3]);at[cl[2]*32+cl[1]]=cl;}
const fin=x=>isFinite(x)?x:er(5);
const cellV=(c,r)=>{const x=at[r*32+c];if(x===undefined)return null;if(!x.f)return x.v;if(x.v===x)return er(6);if(x.v===undefined){x.v=x;x.v=ev(x.a)??0;}return x.v};
const toN=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(isE(v))return v;if(typeof v==='boolean')return v?1:0;const t=v.trim(),c=t.endsWith('%'),p=c?t.slice(0,-1).trim():t,n=+p;return p&&!/[^0-9.eE+-]/.test(p)&&n===n?n*(c?0.01:1):er(1)};
const toT=v=>typeof v==='string'?v:v===null?'':isE(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':v===0?'0':''+(+v.toPrecision(15));
const toB=v=>typeof v==='boolean'?v:isE(v)?v:v===null?false:typeof v==='number'?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:er(1))(v.toUpperCase());
const rk=v=>('ns'.indexOf((typeof v)[0])+3)%3;
const nz=(v,t)=>v===null?[0,'',false][rk(t)]:v;
const ord=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);if(x!==y)return x>y?1:-1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return(a>b)-(a<b);};
const rect=n=>n[0]===2?n:n[0]===1?['range',n[1],n[2],n[1],n[2]]:null;
const cellsOf=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cellV(c,r));return o};
const nums=args=>{const o=[];for(const a of args){const q=rect(a);if(q!==null){for(const v of cellsOf(q)){if(isE(v))return v;if(typeof v==='number')o.push(v);}}else{const v=toN(ev(a));if(isE(v))return v;o.push(v);}}return o};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||isE(x)||isE(v)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f};
const wi=a=>{const v=toN(ev(a));return isE(v)?v:Math.trunc(v)};
const cnt=(a,l,h)=>a.length>=l&&a.length<=h;
const ag=(a,f)=>{const x=nums(a);if(isE(x))return x;return f(x.reduce((p,v)=>p+v,0),x.length)};
const mm=(a,g)=>{const x=nums(a);if(isE(x))return x;return x.length?x.reduce((m,v)=>g(v,m)?v:m):0};
const F={
SUM:a=>ag(a,fin),
AVERAGE:a=>ag(a,(s,n)=>n?fin(s/n):er(0)),
MIN:a=>mm(a,(v,m)=>v<m),
MAX:a=>mm(a,(v,m)=>v>m),
COUNT:a=>{let n=0;for(const g of a){const q=rect(g);if(q!==null){for(const v of cellsOf(q))if(typeof v==='number')n++;continue;}const v=ev(g);if(typeof v==='number'||typeof v!=='object'&&!isE(toN(v)))n++;}return n},
IF:a=>{if(!cnt(a,2,3))return er(1);const c=toB(ev(a[0]));if(isE(c))return c;if(c)return ev(a[1]);return a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(!cnt(a,3,4))return er(1);const v=ev(a[0]);if(isE(v))return v;const q=rect(a[1]);if(q===null)return er(1);const c=wi(a[2]);if(isE(c))return c;const p=a.length===4?toB(ev(a[3])):true;if(isE(p))return p;if(c<1)return er(1);if(c>q[3]-q[1]+1)return er(2);const k=look(v,cellsOf(['range',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return er(4);return cellV(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(!cnt(a,2,3))return er(1);const q=rect(a[0]);if(q===null)return er(1);let r=wi(a[1]);if(isE(r))return r;let c=1;if(a.length===3){c=wi(a[2]);if(isE(c))return c;}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return er(1);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return er(2);return cellV(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(!cnt(a,2,3))return er(1);const v=ev(a[0]);if(isE(v))return v;const q=rect(a[1]);if(q===null)return er(1);let t=1;if(a.length===3){t=wi(a[2]);if(isE(t))return t;t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return er(4);const k=look(v,cellsOf(q),t);return k<0?er(4):k+1},
CONCAT:a=>{let s='';for(const g of a){const q=rect(g);for(const v of q!==null?cellsOf(q):[ev(g)]){const t=toT(v);if(isE(t))return t;s+=t;}}return s},
LEFT:a=>side(a,true),RIGHT:a=>side(a,false),
LEN:a=>{if(!cnt(a,1,1))return er(1);const t=toT(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{if(!cnt(a,3,3))return er(1);const p=a.map(wi);for(const x of p)if(isE(x))return x;if(p[0]<1900||p[0]>9999)return er(5);const mo=p[0]*12+(p[1]-1),yy=(mo/12)|0,s=(Date.UTC(yy,mo-yy*12,p[2])-EP)/864e5;if(s<61||s>2958465)return er(5);return s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function side(a,l){if(!cnt(a,1,2))return er(1);const t=toT(ev(a[0]));if(isE(t))return t;const n=a.length===2?wi(a[1]):1;if(isE(n))return n;if(n<0)return er(1);return l?t.slice(0,n):t.slice(t.length-n);}
function part(a,k){if(!cnt(a,1,1))return er(1);let n=wi(a[0]);if(isE(n))return n;if(n<61||n>2958465)return er(5);const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
const H=[n=>n[1],
n=>cellV(n[1],n[2]),
()=>er(1),
n=>{const v=ev(n[2]);if(n[1]==='+')return v;const x=toN(v);return isE(x)?x:-x;},
n=>{const x=toN(ev(n[1]));return isE(x)?x:x/100;},
n=>{const f=F[n[1]];return f===undefined?er(3):f(n[2]);},
()=>er(3),
n=>{const op=n[1],a=ev(n[2]),b=ev(n[3]);if(isE(a))return a;if(isE(b))return b;
if(op==='&')return toT(a)+toT(b);
if('=<>'.includes(op[0])){const o=ord(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0;}
const x=toN(a);if(isE(x))return x;const y=toN(b);if(isE(y))return y;
if(op==='/'||op==='^'){if(op==='/')return y===0?er(0):fin(x/y);if(x===0&&y===0)return er(5);if(x===0&&y<0)return er(0);const p=x**y;return p!==p?er(5):fin(p);}
return fin(op==='+'?x+y:op==='-'?x-y:x*y);}];
function ev(n){return H[n[0]](n);}
return cellV;}
function main(){
const fm=v=>isE(v)?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):v===null?'0':''+v;
for(const id of fs.readdirSync(I).sort()){
const lines=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n').filter(l=>l);
const cells=[];
for(const line of lines){const t=line.indexOf('\t');cells.push([line.slice(0,t),line.charCodeAt(0)-64,+line.slice(1,t),line.slice(t+1)]);}
const sh=sheet(cells);
const out=cells.filter(x=>x[3][0]==='=').map(x=>x[0]+'\t'+fm(sh(x[1],x[2]))+'\n').join('');
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',out);}
}
main();
