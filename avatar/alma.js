// A alma dele: por que ele sente, como esta o dia, o jeito que muda com as semanas, as vontades que enchem,
// o que ele espera que aconteca, o que ele aguenta quieto e o que ainda chama a atencao dele.
// Tudo nasce do que aconteceu. Nao tem sorteio, nem relogio mandando fazer.
const lim=(x,a,b)=>Math.max(a,Math.min(b,x)),H=3600e3,K='moto-alma';
const BOM={ale:1,org:.7,ali:.5,cari:.7,emp:.7,cur:.2},RUIM={fru:1,med:.8,ten:.4,sau:.6,sol:.8,ver:.5,cul:.5,inv:.4};
// quais atividades matam cada vontade
export const MATA={gente:['vidro','aceno','cade','desenha','pravoce','afago'],brincar:['bola','skate','corda','polichinelo','umpe','cade','game','bolhas','balao','varre'],criar:['violao','desenha','dancinha'],descobrir:['livro','espelho','borboleta','planta','esconde'],sossego:['cafe','fone','livro','planta','lua'],mexer:['halter','ginastica','corda','skate','polichinelo','dancinha']};
const novoZ=()=>({d:0,c:0,n:0,T:{cor:.5,ape:.5,cur:.5,bri:.5,cal:.5},L:{},W:{gente:.2,brincar:.4,criar:.3,descobrir:.5,sossego:.1,mexer:.3},E:{},A:{},zz:0,ap:''});
let Z=novoZ(),MOT={},ev=null,gEm=0;
try{const q=JSON.parse(localStorage.getItem(K)||'null');if(q&&q.T){const b=novoZ();for(const k in b.T)if(Number.isFinite(q.T[k]))b.T[k]=lim(q.T[k],.15,.88);for(const k in b.W)if(Number.isFinite(q.W?.[k]))b.W[k]=lim(q.W[k],0,1);for(const k of['d','c','n','zz'])if(Number.isFinite(q[k]))b[k]=q[k];b.d=lim(b.d,-1,1);if(q.L&&typeof q.L=='object')for(const k in q.L)if(Number.isFinite(q.L[k]))b.L[k]=q.L[k];b.ap=String(q.ap||'').slice(0,60);Z=b}}catch{}
export const guarda=()=>{gEm=Date.now();try{localStorage.setItem(K,JSON.stringify({...Z,A:{},E:{}}))}catch{}};
export const liga=f=>{ev=f},dia=()=>Z.d,jeito=k=>Z.T[k],vontade=k=>Z.W[k],cheio=()=>Z.c;
export const ve=()=>({dia:Z.d,cheio:Z.c,noites:Z.n,jeito:{...Z.T},vontade:{...Z.W},espera:Object.values(Z.E).map(e=>({...e})),aprendeu:Z.ap,motivo:{...MOT}});
const licao=(k,v)=>{Z.L[k]=lim((Z.L[k]||0)+v,-1.5,1.5)};
// o que chega nele passa pelo jeito dele e pelo dia que esta tendo. o que e pequeno e chato ele aguenta quieto, e vai juntando
export const sente=(o,pq)=>{const T=Z.T,r={},c0=Z.c;let b=0;for(const k in o){let v=o[k];if(v>0){if(k=='med'||k=='ten')v*=1.35-.7*T.cor;else if(k=='ver')v*=1.3-.6*T.cor;else if(k=='sau'||k=='car'||k=='sol')v*=.65+.7*T.ape;else if(k=='cari')v*=.75+.5*T.ape;else if(k=='cur')v*=.7+.6*T.cur;if(BOM[k])v*=1+.3*Z.d;if(RUIM[k])v*=1-.3*Z.d;
if((k=='fru'||k=='ver'||k=='ten')&&o[k]<.24&&o[k]>=.05){Z.c+=v*.5*(1.3-.6*T.cal);v*=.55}else if(k=='fru'||k=='ten')Z.c+=v*.16}
b+=v*(BOM[k]||0)*(v>0?1:.6)-v*(RUIM[k]||0)*(v>0?1:.5);r[k]=v;if(pq&&v>=.08)MOT[k]={t:pq,em:Date.now(),v}}
Z.d=lim(Z.d+b*.13*(1-Math.abs(Z.d)*.55),-1,1);const s=licao,p=k=>Math.max(0,o[k]||0),g=k=>Math.max(0,(o[k]||0)-.12);
s('cor',p('ali')*.35+p('org')*.3+p('emp')*.12-p('med')*.4-p('ver')*.15);s('ape',p('cari')*.4+(o.sau<0?-o.sau*.3:0)-p('sol')*.3);s('cur',p('cur')*.3+p('emp')*.1-p('med')*.12);s('bri',p('ale')*.25+p('emp')*.15-g('fru')*.2);s('cal',p('ali')*.25+p('cari')*.12-g('fru')*.45);if(c0<1&&Z.c>=1)ev?.('estoura',{});return r};
export const porque=k=>{const m=MOT[k];return m&&Date.now()-m.em<14*H?m.t:''};
// o tempo passa: as vontades enchem devagar, cada uma pelo que ele vive, e o dia ruim vai assentando
export const passa=(d,J,X)=>{const h=d/3600,W=Z.W,T=Z.T;if(!(h>0))return;Z.d*=Math.exp(-h/11);Z.c=Math.max(0,Z.c*Math.exp(-h/11));{let q=0;for(const k in W)if(W[k]>1.25)q++;if(q)Z.d=lim(Z.d-q*.035*h,-1,1)}
if(X.naCama){Z.zz+=d;return}if(Z.zz>0){if(Z.zz>2.5*3600)aprende();Z.zz=0}
const s=(k,v)=>{W[k]=lim(W[k]+v*h,0,1.35)};s('gente',.05+.2*T.ape+J.car*.18+J.sol*.2);s('brincar',.06+J.ene*.26*(.6+.8*T.bri)+J.ted*.15);s('criar',.08+J.sau*.18+J.ale*.12);s('descobrir',.05+.3*T.cur*(.5+J.cur));s('sossego',.04+J.ten*.35+J.fru*.2+(1-J.ene)*.12);s('mexer',.05+J.ene*.16+J.fru*.18);
for(const k in Z.A)Z.A[k]*=Math.exp(-h/1.6);const n=Date.now();for(const k in Z.E){const e=Z.E[k];if(n>e.em+25*6e4&&!e.tarde){e.tarde=1;ev?.('naoveio',e)}if(n>e.em+5*H)delete Z.E[k]}if(n-gEm>60000)guarda()};
// dormindo, o dia vira jeito: um pouquinho por noite, com piso e teto. o medo desaprende quando as coisas melhoram
const NOME={cor:['mais corajoso','mais cauteloso'],ape:['mais grudento','mais na dele'],cur:['mais curioso','menos curioso'],bri:['mais brincalhão','mais sério'],cal:['mais calmo','mais esquentado']};
const aprende=()=>{let m=0,q='';for(const k in Z.T){const v=lim((Z.L[k]||0)*.05,-.035,.035)+(.5-Z.T[k])*.03;Z.T[k]=lim(Z.T[k]+v,.15,.88);if(Math.abs(v)>Math.max(.008,m)){m=Math.abs(v);q=NOME[k][v>0?0:1]}}Z.ap=q;Z.L={};Z.d*=.35;Z.c*=.2;Z.n++;MOT={};guarda();ev?.('aprendeu',{t:q})};
// vontade cheia transborda: devolve as atividades que matam a mais cheia, entre as que da para fazer agora
export const sonha=()=>{aprende();Z.zz=0};
export const transborda=l=>{let m=1,q=null,n='';for(const k in Z.W)if(Z.W[k]>=m){const c=MATA[k].filter(x=>l.includes(x));if(c.length){m=Z.W[k];q=c;n=k}}return q?{l:q,k:n}:null};
// matar uma vontade cheia faz bem para o dia, e ensina
export const fez=n=>{for(const k in MATA)if(MATA[k].includes(n)){if(Z.W[k]>.8){Z.d=lim(Z.d+.02*(1-Math.abs(Z.d)),-1,1);licao(k=='sossego'?'cal':k=='descobrir'?'cur':'bri',.018)}Z.W[k]*=k=='gente'?.45:.12}};
export const teveGente=()=>{Z.W.gente*=.2};
// expectativa: ele espera uma coisa numa hora. cedo e surpresa boa, tarde e alivio, e se nao vem ele se decepciona
export const espera=(id,em,t)=>{const e=Z.E[id];if(e){if(!e.tarde)e.em+=(em-e.em)*.2;return}Z.E[id]={id,em,t,tarde:0}},esquece=id=>{delete Z.E[id]};
export const veio=id=>{const e=Z.E[id];if(!e)return'';delete Z.E[id];const m=(e.em-Date.now())/6e4;return e.tarde?'tarde':m>35?'cedo':'hora'};
// guardar e desabafar
export const estoura=()=>Z.c>=1,desabafou=()=>{Z.c=.08};
// atencao: o novo puxa o olho, o repetido cansa. volta a interessar se ficar um tempo sem aparecer
export const chama=(id,forca=1)=>{const h=Z.A[id]||0,i=lim((1-h)*(.55+.6*Z.T.cur)*forca,0,1);Z.A[id]=h+(1-h)*.34;return i};
