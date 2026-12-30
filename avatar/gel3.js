// corpo de gel dentro do motor de vida: a pose que ja existia (andar, sentar, ler, dancar) entra aqui e sai em gel
import * as T3 from 'three';
import {raio,D as DV0,VE} from './corpo.js';
import {ME,K as SK,W as SW,F as SF,L as SL,OV,OF} from './gel-luz.js';
const H=c=>{const n=parseInt(c.slice(1),16);return[n>>16&255,n>>8&255,n&255].map(v=>v/255)},lim=(x,a,b)=>Math.max(a,Math.min(b,x)),sv=(a,b,x)=>{x=lim((x-a)/(b-a),0,1);return x*x*(3-2*x)};
// todos do mesmo tamanho: o fator acerta a altura de cada um para nao ter um grandao e um pequenininho
const ALT={cachorro:223,dino:234,gota:211,triste:210,gotaverde:203,blocoazul:179,curioso:206,blocotorto:203,feliz:209,estrela:209,estrelaroxa:206,cone:209,sono:167,pedra:174,pera:187,sino:209,calmo:194,animado:226,fantasma:225,gomos:199,bolinha:228,chifrinho:226,foguinho:238,pintor:228},TAM=n=>Math.min(1.2,Math.pow(212/(ALT[n]||212),.8));
let E7=.7;let T=0,nome='calmo',fase=0,and=0,ol=0,fila=[],CENA=null;const alvo={},pula=()=>{},mao=()=>{},H3=[[0,0,0],[0,0,0]],maoAqui=i=>H3[i];
const cz=(x=0)=>({x,v:0}),M={};for(const n of['mo','x','y','sx','sy','be','ya','to','ab','cu','bo','mx','my','rx','ry','ox','oy','b0','b1','pz','se','dx','dy'])M[n]=cz();M.sx.x=M.sy.x=M.ab.x=1;
const S={calmo:{f:0,A:'#74d98a',B:'#cdeea6',C:'#96e368',r:[0,3.05],o:[1.2,2.3],br:0,ol:0,ab:1,cu:1,rit:1.5},
feliz:{f:3,A:'#fb66b2',B:'#fdc58a',C:'#fb6680',r:[0,2.95],o:[1.12,1.85],br:.5,ol:1,ab:1,cu:1.5,rit:3.2},
sono:{f:4,A:'#9478f0',B:'#cfb0f7',C:'#ee7fd2',r:[0,2.5],o:[1.5,2.0],br:-.12,ol:-1,ab:.1,cu:.5,rit:.85},
triste:{f:2,A:'#5fb0f7',B:'#c3a3f7',C:'#8f82f2',r:[0,2.65],o:[1.28,1.95],br:-.2,ol:0,ab:.8,cu:-1,rit:1},
curioso:{f:1,A:'#ff9a5a',B:'#ffc9a6',C:'#ffa93a',r:[0,3.55],o:[1.12,2.4],br:.05,ol:0,ab:1.18,cu:.35,rit:1.8},
animado:{f:5,A:'#ffb347',B:'#ffd9a8',C:'#ff6f3d',r:[0,3.2],o:[1.12,2.3],br:.3,ol:0,ab:1.1,cu:1.3,rit:2.6}};
// a turma: cada amigo e uma receita. corpo do mesmo gel, mais as pecas que so ele tem
const AM={
 foguinho:{f:6,A:'#ff3a3a',B:'#ff9a3d',C:'#ff7a22',D:'#ffd034',ch:1,pad:3,r:[.08,2.72],o:[1.32,1.95],br:.1,ol:0,ab:1.02,cu:.6,rit:2.4,od:.42,ot:1.12,bo:.62,yb:-.12},
 chifrinho:{f:0,A:'#6fd9a0',B:'#a5ecb0',C:'#a8f060',D:'#eef7ee',ch:.25,pad:0,r:[0,3.05],o:[1.2,2.3],br:-.05,ol:0,ab:.9,cu:.55,rit:1.2,od:.62,ot:1.12},
 cachorro:{f:7,A:'#f4e6df',B:'#ffe9dc',C:'#ff9a66',D:'#fbf5f0',ch:1,pad:1,r:[0,3.62],o:[1.2,2.25],br:.05,ol:0,ab:.62,cu:0,rit:2.2,od:.3,ot:.72,sb:1,ya:-.5},
 dino:{f:8,A:'#45b878',B:'#8fdc8e',C:'#7fe070',D:'#8fd39a',ch:1,pad:2,r:[0,3.12],o:[1.18,1.85],br:-.05,ol:0,ab:.86,cu:0,rit:1.1,od:.86,ot:1.1,sb:1,ya:-.72},
 pintor:{f:9,A:'#b49bf5',B:'#e6d2f8',C:'#a79af7',D:'#eeeaf0',ch:.4,pad:0,r:[0,3.25],o:[1.12,2.0],br:.1,ol:2,ab:1,cu:0,rit:1.6,od:.42,ot:1,sb:1}};
Object.assign(S,AM);const NC=12,FACE={od:.55,ot:1,sb:0,ch:0,pad:0,ya:-.12,D:'#ffffff',bo:0,yb:0,mw:1},fc=()=>({...FACE,...S[nome]});
const volta0=p=>{const m=n=>M[n].x,e=S[nome],re=Math.sin(T*e.rit)*.014,sx=m('sx')-re*.7,sy=m('sy')+re,y=Math.max(p[1],0)*.25,to=m('to')+Math.sin(fase)*and*.055,ya=m('ya');let X=(p[0]+m('be')*y*y)*sx,Y=p[1]*sy,Z=p[2]*sx;const x2=Math.cos(to)*X-Math.sin(to)*Y,y2=Math.sin(to)*X+Math.cos(to)*Y;return[Math.cos(ya)*x2-Math.sin(ya)*Z+m('dx'),y2+m('y')+m('dy'),Math.sin(ya)*x2+Math.cos(ya)*Z]};
const PC=(c,s,cor,ex)=>({c:volta3(c),s,A:cor[0],B:cor[1],C:cor[2],ry:-M.ya.x,...ex,r:((ex&&ex.r)||0)+M.to.x-M.be.x*c[1]*.06});
const VERDE=['#2f6a4c','#3f8260','#25573e'],CINZA=['#77737c','#96929a','#5f5b64'],PRETO=['#15151a','#26262e','#0c0c10'],ROXO=['#6d50d8','#8f72f0','#5a40bd'],DV=['#4fb87a','#7ed592','#3f9f68'];
// jeito de cada um: o que faz sozinho e quais pecas balancam
const JEITO={
 foguinho:{t:0,oc:.62,ov:0,al:.62,px:3,passo(dt){this.t+=dt;if((this.px-=dt)<0){this.al=this.al>.3?0:.62;this.px=this.al?5+Math.random()*4:4+Math.random()*3;this.mx=1.1;M.sy.v+=1.4}this.ov+=((this.al-this.oc)*110-this.ov*11)*dt;this.oc+=this.ov*dt;this.mx=Math.max(0,(this.mx||0)-dt);
   alvo.pz=this.mx>0?1:0;if(this.mx>0){mao(1,1.42,2.72+this.oc,.72);mao(0,-1.62,1.35,.2)}alvo.bo=this.oc>.3?.62:.05;alvo.cu=this.oc>.3?.6:1.1},
  pecas(){const y=2.78+this.oc,z=1.27-this.oc*.13,b=[],l=(x,yy,zz,s,c,e)=>b.push(PC([x+.08,y+yy,z+zz],s,c,{r:-.05,...e}));for(const q of[-1,1]){l(q*.58,0,.02,[.53,.37,.09],PRETO,{n:3.1});l(q*.58,-.01,.085,[.41,.26,.055],['#1b1b24','#4a4656','#101016'],{n:2.8});l(q*.58+.1,.01,.135,[.075,.2,.012],['#6a6676','#8d899a','#565262'],{n:3,r:-.35});l(q*1.13,.16,-.38,[.055,.075,.5],PRETO,{n:4})}l(0,.1,.05,[.16,.07,.07],PRETO,{n:3});l(0,.28,.03,[1.12,.085,.085],PRETO,{n:5});return b}},
 chifrinho:{t:0,ver:6,passo(dt){this.t+=dt;if((this.ver-=dt)<0){this.ver=7+Math.random()*5;this.v=2.2}this.v=Math.max(0,(this.v||0)-dt);alvo.pz=this.v>.3?1:0;if(this.v>.3){mao(0,-.62,2.62,1.22);mao(1,.62,2.62,1.22);alvo.to=.05;alvo.cu=.9}else{alvo.to=0;alvo.cu=.55}},
  pecas(){const o=[],w=Math.sin(this.t*1.7)*.05;for(const l of[-1,1]){const k=(x,y,s,r)=>o.push(PC([l*x,y,0],s,VERDE,{n:2.2,r:-l*(r+w)}));k(.7,4.05,[.17,.48,.17],.32);k(.9,4.58,[.16,.44,.16],.1);k(1.1,4.34,[.14,.33,.14],.95);k(1.3,4.58,[.14,.31,.14],-.08)}return o}},
 cachorro:{t:0,p:0,passo(dt){this.t+=dt;if((this.p-=dt)<0){this.p=4+Math.random()*4;pula(4.6);fila.push([.75,()=>pula(3.8)])}},
  pecas(){const t=this.t,w=Math.sin(t*11)*.32,lg=.5+.5*Math.sin(t*9),fl=Math.max(-.3,Math.min(.3,M.sy.v*.06)),o=[];for(const l of[-1,1]){o.push(PC([l*.62,4.32,-.12],[.33,.52,.24],CINZA,{n:2.3,tap:-.62,r:-l*(.12+fl)}))}
   o.push(PC([.0,3.06,1.92],[.33,.24,.2],['#3a2620','#5c4034','#241712'],{n:2.5}),PC([.02,2.13-lg*.05,1.42],[.27,.33+lg*.05,.1],['#ff86ad','#ffa6c4','#f2648f'],{n:2.6}));
   for(let i=0;i<14;i++){const u=i/13;o.push(PC([-.55-u*1.35,.75+u*u*.95+w*u*.75,-.95-Math.sin(u*2)*.25+w*u*.6],Array(3).fill(.4*(1-u*u*.68)),CINZA))}return o}},
 dino:{t:0,p:3,passo(dt){this.t+=dt;if((this.p-=dt)<0){this.p=6+Math.random()*4;this.b=1.5}this.b=Math.max(0,(this.b||0)-dt);if(this.b>0)M.dy.x=Math.abs(Math.sin(this.b*8.4))*.09;alvo.to=this.b>0?Math.sin(this.b*8.4)*.07:0;alvo.pz=this.b>0?1:0;mao(0,-1.05,2.0,1.0);mao(1,1.05,2.0,1.0)},
  pecas(){const t=this.t,o=[];[[4.45,-.1,.4,0],[4.25,-.95,.44,.55],[3.62,-1.55,.47,1.0],[2.85,-1.78,.47,1.35],[2.08,-1.72,.44,1.6],[1.4,-1.62,.36,1.75]].forEach(([y,z,s,r],i)=>{const w=1+Math.sin(t*2.6-i*.7)*.045;o.push(PC([0,y,z],[.2,s*1.3*w,s*1.0],['#4fa968','#7fcf86','#3b8a55'],{n:2.1,rx:-r}))});
   const w=Math.sin(t*2.1)*.16;for(let i=0;i<16;i++){const u=i/15;o.push(PC([-.3-u*1.15+w*u*1.6,.72-Math.sin(u*2.6)*.16+u*u*.62,-.85-u*1.35],Array(3).fill(.62*(1-u*.74)),DV))}for(const l of[-1,1])o.push(PC([l*.11,2.98,1.33],[.032,.026,.03],['#2c6a47','#2c6a47','#2c6a47'],{}));return o}},
 pintor:{t:0,a:[0,0],v:[0,0],p:2,tr:[],passo(dt){this.t+=dt;for(const i of[0,1]){this.v[i]+=(-this.a[i]*120-this.v[i]*5-M.x.v*2-M.sy.v*(i?1:-1)*3-M.be.v*9)*dt;this.a[i]+=this.v[i]*dt}
   if((this.p-=dt)<0){this.p=7+Math.random()*4;this.k=3.2;this.cor=(this.cor||0)+1}this.k=Math.max(0,(this.k||0)-dt);alvo.pz=1;mao(1,1.42,1.62,.75);const k=this.k;if(k>0){const u=3.2-k,x=-1.55+Math.sin(u*2.6)*.5,y=2.75+Math.sin(u*5.2)*.42;mao(0,x,y,1.0);ol=1;alvo.mx=-.12;if(u>.35&&(this.q=(this.q||0)-dt)<0){this.q=.07;const h=maoAqui(0);this.tr.push([h[0]-.3,h[1]+1.0,h[2]+.1,2.6,['#8f72f0','#4fbf8a','#ffc845','#ff7fa8'][this.cor%4]])}}else{mao(0,-1.5,1.55,.55);ol=2}for(const r of this.tr)r[3]-=dt;this.tr=this.tr.filter(r=>r[3]>0)},
  pecas(){const t=this.t,o=[],b=(c,s,cor,e)=>o.push(PC(c,s,cor,e));for(const l of[-1,1]){const a=this.a[l<0?0:1]*.12;b([l*.62,3.98,0],[.24,.5,.24],['#cfc4f4','#ece6f5','#c3b6f2'],{n:2.6,tap:-.72,r:-l*.12});b([l*.7+a,4.82+Math.sin(t*2+l)*.03,0],[.17,.17,.17],ROXO,{luz:.25})}
   const u=Math.sin(t*1.3)*.07,X=1.28,Y=3.05+u,Z=-.35;[[.06,0,.52],[.34,.27,.33],[-.08,.36,.33],[.42,-.1,.33],[.2,-.36,.34],[-.16,-.26,.32]].forEach(([x,y,s])=>b([X+x,Y+y,Z],[s,s,s*.9],ROXO));const p=(t%3.7)<.12?.02:.085;for(const l of[0,1])b([X+.0+l*.25,Y+.05,Z+.5],[.04,p,.03],PRETO);
   const h=maoAqui(1),g=maoAqui(0),R=(c,s,cor,e)=>o.push({c,s,A:cor[0],B:cor[1],C:cor[2],...e});R([h[0]+.12,h[1]+.1,h[2]+.5],[.62,.6,.075],['#efe3d3','#fdf4e8','#d9c8b4'],{n:2.4});[['#8f72f0',-.05,.36],['#4fae82',-.34,.12],['#2a2a32',-.2,-.26],['#ffc845',.24,-.2],['#ff7fa8',.33,.14]].forEach(([c,x,y])=>R([h[0]+.12+x,h[1]+.1+y,h[2]+.6],[.125,.105,.05],[c,c,c],{luz:.1}));
   const r=.38,q=(d,s,cor,e)=>R([g[0]-Math.sin(r)*d-.02,g[1]+Math.cos(r)*d,g[2]+.42],s,cor,{r,...e});q(.12,[.085,.72,.085],['#6f4f3e','#8f6a55','#533a2d'],{n:4});q(.88,[.1,.1,.1],['#d8cfc4','#f0e8dd','#b9aea2'],{n:4});q(1.12,[.115,.22,.115],ROXO,{tap:-.45,luz:.2});
   for(const z of this.tr){const s=.12*Math.min(1,z[3]*1.4);R([z[0],z[1],z[2]],[s,s,s],[z[4],z[4],z[4]],{luz:.12})}return o}}};
const amigo=()=>!CENA&&JEITO[nome];
Object.assign(S,{
 estrela:{f:3,A:'#d58cf5',B:'#c9a8ff',C:'#86a6ff',D:'#dcc0fa',ch:.75,pad:0,r:[0,2.95],o:[1.12,1.85],br:0,ol:0,ab:.95,cu:1,rit:1.5,od:.5,ot:1.05},});
const BR=['#e9e6f0','#ffffff','#cfcbe0'],CHF=['#8d8aa8','#b3b0c8','#6f6c8c'],CHD=['#d9a262','#efc58a','#b98246'];
// olho grande: bola branca, iris e pupila que olham junto com ele, e pisca
const olhao=(o,x,y,z,R,cor)=>{const p=Math.max(.06,Math.min(1.05,M.ab.x)),gx=M.mx.x*.55,gy=M.my.x*.5,b=(c,s,k,e)=>o.push(PC(c,s,k,e));b([x,y,z],[R,R*1.08*p,R*.62],BR);b([x+gx*R*1.6,y+gy*R*1.6*p,z+R*.42],[R*.64,R*.68*p,R*.32],cor);b([x+gx*R*1.9,y+gy*R*1.9*p,z+R*.62],[R*.4,R*.44*p,R*.2],PRETO);b([x+gx*R*1.9-R*.16,y+gy*R*1.9*p+R*.2*p,z+R*.82],[R*.13,R*.14*p,R*.05],BR,{luz:.3})};
const IRIS=['#1f7fae','#3aa6cf','#135d86'];
Object.assign(JEITO,{
 estrela:{t:0,passo(dt){this.t+=dt;const c=Math.max(0,Math.sin(this.t*1.15))**3;alvo.pz=1;mao(0,-.62,1.95+c*.25,1.2+c*.3);mao(1,.62,1.95+c*.25,1.2+c*.3);alvo.cu=1+c*.6;this.c=c},
  pecas(){const o=[],c=this.c||0,q=(1+c*.35)*(1+Math.sin(this.t*7)*.03),y=2.08+c*.3,z=1.6+c*.3;for(const l of[-1,1])o.push(PC([l*.135*q,y,z],[.2*q,.36*q,.15*q],['#cdb9f7','#eadfff','#b79cf2'],{r:-l*.62,luz:.12+c*.2}));return o}},
});
const B0={ch:0,pad:0,ol:0,ab:1,cu:1,br:0,rit:1.5,od:.55,ot:1};
Object.assign(S,{
 pera:{...B0,f:12,A:'#4fd69a',B:'#d8f59a',C:'#8fe07a',r:[0,3.0],o:[1.3,2.25]},
 blocoazul:{...B0,f:17,A:'#4a8df7',B:'#9fe6e6',C:'#3f86f0',r:[0,2.95],o:[1.4,2.05],od:.66},
 estrelaroxa:{...B0,f:3,A:'#eaa0f5',B:'#b48cf8',C:'#ff9f78',r:[0,2.9],o:[1.12,1.85]},
 gota:{...B0,f:2,A:'#4fa9fb',B:'#d9a2f7',C:'#8f6cf2',r:[0,2.7],o:[1.28,1.95]},
 pedra:{...B0,f:18,A:'#62c99a',B:'#e4eccb',C:'#aeea62',r:[0,2.85],o:[1.35,2.0],rit:1.1},
 blocotorto:{...B0,f:19,A:'#ff6a3c',B:'#ffc27a',C:'#ff8438',r:[.1,3.35],o:[1.12,2.3],od:.5},
 gotaverde:{...B0,f:20,A:'#8f8af5',B:'#5fcfe0',C:'#46e2c4',r:[0,2.55],o:[1.35,1.75]},
 sino:{...B0,f:13,A:'#3fd98a',B:'#c8f5a0',C:'#7be86a',r:[0,3.35],o:[1.3,2.3],od:.46},
 fantasma:{...B0,f:14,A:'#ff8434',B:'#ffd79a',C:'#ffb23a',r:[.05,3.5],o:[1.12,2.3],od:.46,rit:1.9},
 gomos:{...B0,f:15,A:'#4fa8ff',B:'#cdb6f7',C:'#7f86ff',r:[0,3.2],o:[.95,2.15],od:.5},
 cone:{...B0,f:16,A:'#f06be0',B:'#ffb38a',C:'#ff5f9a',r:[0,2.75],o:[1.3,2.0],od:.5},
 bolinha:{...B0,f:0,A:'#8f86ff',B:'#7cc4ff',C:'#e07bf0',r:[0,3.0],o:[1.2,2.3],od:.48}});
JEITO.bolinha={t:0,passo(dt){this.t+=dt},pecas(){const t=this.t,p=1+Math.sin(t*2.2)*.04;return[PC([Math.sin(t*1.1)*.12,4.95+Math.sin(t*2.2)*.12,0],[.36*p,.36/p,.36*p],['#6d6af5','#8fa4ff','#8f5cf0'],{luz:.25})]}};
const TODOS=[['calmo','Ovinho'],['pera','Pera'],['pedra','Pedrinha'],['sino','Sino'],['animado','Brotinho'],['curioso','Bloco laranja'],['blocotorto','Bloco torto'],['fantasma','Fantasminha'],['blocoazul','Bloco azul'],['gota','Gota azul'],['triste','Gota triste'],['gotaverde','Gota verde-água'],['gomos','Dois gomos'],['sono','Cogumelo'],['estrelaroxa','Estrela roxa'],['feliz','Estrela rosa'],['cone','Cone rosa'],['bolinha','Bolinha'],['estrela','Estrela do coração'],['chifrinho','Chifrinho'],['cachorro','Cachorro'],['dino','Dino'],['foguinho','Foguinho'],['pintor','Pintor']];

// rabo e orelha sao do mesmo gel do corpo. a: raiz, m: meio, p: ponta, r: grossura (raiz, barriga, ponta)
const RABO={cachorro:{a:[0,1.0,-.85],m:[0,.55,-2.05],p:[0,1.95,-2.75],r:[.5,.2,.15],amp:.34,f:5.5,k:90,c:7},
 dino:{a:[0,1.05,-.55],m:[0,.35,-2.55],p:[0,1.55,-3.35],r:[.98,.02,.2],amp:.2,f:1.9,k:40,c:6}},
ORELHA={cachorro:{b:[.52,3.72,-.22],p:[.68,4.56,-.3],r:[.5,.2],cai:.5},pintor:{b:[.6,3.5,0],p:[.7,4.42,0],r:[.24,.09],cai:.2}},
VIRA={cachorro:.62,dino:.68,pintor:.12};
JEITO.cachorro.pecas=function(){const t=this.t,lg=.5+.5*Math.sin(t*5),v=lim(M.sy.v*.05,-.16,.16);return[PC([0,3.2,1.82],[.37,.27,.24],['#2d1d18','#50372f','#1c110d'],{n:2.25,tap:.2,rx:-.12}),PC([.0,2.0-lg*.05+v,1.5],[.35,.38+lg*.05,.11],['#ff8fb2','#ffadc9','#ff78a2'],{n:2.35,rx:.12+v,luz:.12})]};
{const v=JEITO.dino.pecas;JEITO.dino.pecas=function(){const t=this.t,o=[],CR=['#4fae6c','#86d68e','#3a8c58'];[[4.5,-.12,.46,-.05],[4.24,-1.06,.5,.62],[3.52,-1.62,.52,1.1],[2.66,-1.76,.5,1.42],[1.86,-1.8,.44,1.66]].forEach(([y,z,q,a],i)=>{const w=1+Math.sin(t*2.6-i*.7)*.04;o.push(PC([0,y,z],[.27,q*1.2*w,q*.98],CR,{n:2.2,tap:-.3,rx:-a}))});
 if(TR){for(const[u,q]of[[.36,.32],[.66,.24]]){const c=bezJ(u),d=bezJ(u+.06),dy=d[1]-c[1],dz=d[2]-c[2],l=Math.hypot(dy,dz)||1,rr=mix2(TR.r[0],TR.r[2],u)*.92;o.push(PC([c[0],c[1]+Math.abs(dz)/l*rr,c[2]+dy/l*rr],[.18,q*1.2,q*.95],CR,{n:2.2,tap:-.3,rx:-Math.atan2(-dy,-dz)*-.6}))}}
 for(const l of[-1,1])o.push(PC([l*.11,2.98,1.34],[.034,.028,.03],['#2c6a47','#2c6a47','#2c6a47'],{}));return o}}
{const v=JEITO.pintor.pecas;JEITO.pintor.pecas=function(){const o=v.call(this);return o.filter(q=>q.A!=='#cfc4f4')}}
let TR=null;const mix2=(a,b,k)=>a+(b-a)*k,TB=[[0,0,0],[0,0,0],[0,0,0]],bezJ=u=>[0,1,2].map(i=>mix2(mix2(TB[0][i],TB[1][i],u),mix2(TB[1][i],TB[2][i],u),u));
JEITO.estrela.pecas=function(){const o=[],c=this.c||0,q=(1+c*.2)*(1+Math.sin(this.t*4.5)*.03),y=1.62+c*.12,z=1.62+c*.12;for(const l of[-1,1])o.push(PC([l*.15*q,y,z],[.22*q,.39*q,.17*q],['#d9c8fb','#f2eaff','#c3a9f6'],{r:-l*.62,luz:.12+c*.18}));return o};
export {S,TODOS};
S.cachorro.gola=2.4;S.cachorro.decote=.6;S.sono.ab=.9;S.sono.ol=0;const POSE={bx:0,bz:0,tw:0,sx:1,sy:1};
const ida=p=>{let[x,y,z]=p;x*=POSE.sx;z*=POSE.sx;y*=POSE.sy;const h=lim(y/(4.4*POSE.sy),0,1.2),a=POSE.tw*h,c=Math.cos(a),s=Math.sin(a);return[x*c+z*s+POSE.bx*h*h,y,-x*s+z*c+POSE.bz*h*h]};
const vem=p=>{let[x,y,z]=p;const h=lim(y/(4.4*POSE.sy),0,1.2),a=POSE.tw*h,c=Math.cos(a),s=Math.sin(a);x-=POSE.bx*h*h;z-=POSE.bz*h*h;return[(x*c-z*s)/POSE.sx,y/POSE.sy,(x*s+z*c)/POSE.sx]};
const volta3=ida;
// malha: pontos bem espalhados numa bolinha, um pedaco para cada parte
const bola=n=>{const v=[],ix=[];for(let f=0;f<6;f++){const b=v.length;for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){const a=Math.tan((i/n*2-1)*Math.PI/4),c=Math.tan((j/n*2-1)*Math.PI/4),p=[[1,a,c],[-1,a,c],[a,1,c],[a,-1,c],[a,c,1],[a,c,-1]][f],l=Math.hypot(...p);v.push(p.map(x=>x/l))}for(let i=0;i<n;i++)for(let j=0;j<n;j++){const k=b+i*(n+1)+j;ix.push(k,k+1,k+n+1,k+1,k+n+2,k+n+1)}}return{v,ix}};
export function gel(m){const u={},U=(n,v)=>u[n]={value:v};for(const n of['esc','noite','mo','abre','yaw','bend','curva','boca','olhoA','tomb','meio','raiva','cheio','pad','od','ot','sb','bz','torce','tt','uT2','uM'])U(n,0);u.mw={value:1};for(const n of['pos','sq','rosto','mira','omb','R','gp','orr','uF'])U(n,new T3.Vector2());for(const n of['h0','h1','e0','e1','p0','p1','cA','cB','cC','cD','camL','luzL','dirX','dirY','t0','t1','t2','o0','o1','o2','tr','rc1','rc2','rc2b','rc3','rc4','rc5'])U(n,new T3.Vector3());U('uR',new T3.Vector4());U('fa',0);U('fb',0);
 const VB=[],IX=[];for(const[q,n]of[[0,46],[1,20],[2,20],[3,24],[4,24],[5,22],[6,14],[7,14]]){const b=VB.length/4,{v,ix}=bola(n);for(const p of v)VB.push(...p,q);for(const i of ix)IX.push(b+i)}
 const TX=128,TY=Math.ceil(VB.length/4/TX),d=new Float32Array(TX*TY*4);d.set(VB);const sem=new T3.DataTexture(d,TX,TY,T3.RGBAFormat,T3.FloatType);sem.needsUpdate=true;const rt=new T3.WebGLRenderTarget(TX,TY,{count:2,type:T3.FloatType,minFilter:T3.NearestFilter,magFilter:T3.NearestFilter,depthBuffer:false});
 const quad=(v,f,x,gl3)=>{const c=new T3.Scene(),k=new T3.Mesh(new T3.PlaneGeometry(2,2),new T3.RawShaderMaterial({vertexShader:v,fragmentShader:f,uniforms:{...u,...x},depthTest:false,depthWrite:false,...(gl3?{glslVersion:T3.GLSL3}:{})}));k.frustumCulled=false;c.add(k);return c},cam0=new T3.Camera();
 const conta=quad('in vec3 position;void main(){gl_Position=vec4(position.xy,0.,1.);}',SK,{sem:{value:sem}},1);
 const g=new T3.BufferGeometry(),uv=[];for(let i=0;i<VB.length/4;i++)uv.push((i%TX+.5)/TX,((i/TX|0)+.5)/TY);g.setAttribute('a',new T3.Float32BufferAttribute(uv,2));g.setAttribute('position',new T3.Float32BufferAttribute(new Float32Array(VB.length/4*3),3));g.setIndex(IX);
 const corpo=new T3.Mesh(g,new T3.RawShaderMaterial({vertexShader:SW,fragmentShader:SF,uniforms:{...u,pA:{value:rt.textures[0]},pB:{value:rt.textures[1]}},side:T3.DoubleSide}));corpo.frustumCulled=false;
 const GR=new T3.Group();GR.scale.setScalar(1/E7);GR.add(corpo);m.G.add(GR);
 // mede a largura de cada forma em volta e por altura; o motor usa isso para vestir, segurar e por coisas na cabeca
 const mq=quad('in vec3 position;void main(){gl_Position=vec4(position.xy,0.,1.);}',ME,{},1),mr=new T3.WebGLRenderTarget(32,54,{count:2,type:T3.FloatType,minFilter:T3.NearestFilter,magFilter:T3.NearestFilter,depthBuffer:false}),mb0=new Float32Array(32*54*4),GR0=new Float32Array(32*54),VT=new T3.DataTexture(new Uint16Array(33*64*4),33,64,T3.RGBAFormat,T3.HalfFloatType);VT.minFilter=VT.magFilter=T3.LinearFilter;DV0.uV.value=VT;let topo=4.4,capY=4.2,an5=[],medido='';
 const Rg=(th,y)=>{const a=((th/6.2831853+.5)*32-.5+32)%32,b=lim(y*10,0,52.99),i=Math.floor(a),j=Math.floor(b),u=a-i,v=b-j,q=(x,z)=>GR0[(x%32)+z*32];return(q(i,j)*(1-u)+q(i+1,j)*u)*(1-v)+(q(i,j+1)*(1-u)+q(i+1,j+1)*u)*v};
 const fy=y=>{for(let i=1;i<an5.length;i++)if(y<=an5[i][0]){const a=an5[i-1],b=an5[i];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0])}return an5[an5.length-1][1]};
 const mede=n=>{const R=m.re,o0=R.getRenderTarget();u.fa.value=S[n].f;R.setRenderTarget(mr);R.render(mq,cam0);R.setRenderTarget(o0);R.readRenderTargetPixels(mr,0,0,32,54,mb0);for(let i=0;i<32*54;i++)GR0[i]=mb0[i*4];topo=0;capY=0;for(let j=0;j<54;j++){let s=0;for(let i=0;i<32;i++)s+=GR0[i+j*32];s/=32;if(s>.02)topo=j*.1;if(s>.72)capY=j*.1}
  const e=S[n],yf=e.r[1]/E7;an5=[[0,0],[2.3,Math.min(2.3,yf-1.35)],[3.95,yf-.42],[4.5,yf],[6.29,Math.max(yf+.5,(topo-capY>.4?capY+.24:topo)/E7)]];const pont=topo-capY>.4,yd=capY-.4,Rd=[...Array(33)].map((_,i)=>Rg((i+.5)/33*6.2831853-3.14159265,yd));const dt=VT.image.data,hf=T3.DataUtils.toHalfFloat;for(let j=0;j<64;j++){const y=j/63*6.6,yo=Math.min(y,6.29),y2=fy(yo);for(let i=0;i<33;i++){const k=(i+j*33)*4;dt[k]=hf((pont&&y2*E7>yd?Rd[i]*Math.sqrt(Math.max(0,1-((y2*E7-yd)/.64)**2)):Rg((i+.5)/33*6.2831853-3.14159265,y2*E7))/E7);dt[k+1]=hf(y2);dt[k+2]=hf(raio(Math.max(.72,yo)));dt[k+3]=hf(1)}}VT.needsUpdate=true;medido=n};
 // do corpo antigo para o de agora: mesma folga da pele, altura do rosto certa, e dobra junto
 const gira=(p,a)=>{const c=Math.cos(a),s=Math.sin(a);return[p[0]*c+p[2]*s,p[1],-p[0]*s+p[2]*c]},veste=v=>{const yo=v.y,r=Math.hypot(v.x,v.z),th=Math.atan2(v.x,v.z),y2=yo>6.29?capY/E7+(yo-6.29):yo<0?yo:fy(yo),ro=raio(lim(yo,.72,6.28)),R2=Rg(th,y2*E7)/E7,rn=r>=ro?R2+(r-ro):r/Math.max(ro,.01)*R2,k=r>1e-4?rn/r:0;const q=gira(ida([v.x*k*E7,y2*E7,v.z*k*E7]),vir[0]);return v.set(q[0]/E7,(q[1]+altT)/E7,q[2]/E7)};
 VE.f=v=>medido?veste(v):v;VE.push=(p,f)=>{const q=vem([...gira([p.x*E7,p.y*E7-altT,p.z*E7],-vir[0])]),r=Math.hypot(q[0],q[2]),R2=Rg(Math.atan2(q[0],q[2]),q[1])+f*E7;if(r<R2&&r>.01){const k=R2/r,w=gira(ida([q[0]*k,q[1],q[2]*k]),vir[0]);p.set(w[0]/E7,(w[1]+altT)/E7,w[2]/E7)}return p};
 VE.d=()=>{const h=.85,k=2*h/(4.4*POSE.sy);return{x:Math.atan(POSE.bx*k),z:Math.atan(POSE.bz*k),t:POSE.tw*h+vir[0]}};
 VE.fone=(ar,c,d)=>{const y0=S[nome].r[1]+.02,w=Math.max(Rg(1.57,y0),Rg(-1.57,y0))+.1,H2=Math.max(capY+.32-y0,.7),pt=(x,y,z)=>{const q=gira(ida([x,y,z]),vir[0]);return new T3.Vector3(q[0]/E7,(q[1]+altT)/E7,q[2]/E7)};ar.forEach((x,i)=>{const a=Math.PI*i/32,y=y0+Math.sin(a)*H2,l=Math.cos(a);x.position.copy(pt(Math.sign(l)*Math.max(Math.abs(l)*w,Math.abs(l)>.35?Rg(l>0?1.57:-1.57,y)+.08:0),y,-.12));x.scale.setScalar(1.15)});c.forEach((x,i)=>{const l=i?1:-1;for(const q of[x,d[i]]){q.position.copy(pt(l*(Rg(l*1.57,y0)+.06),y0,-.05));q.rotation.set(0,vir[0]+POSE.tw*.8,Math.PI/2)}})};
 // roupas
 const RO={pijama:{t:1,c:['#a98fda','#ffe9b8','#efe6ff'],m:.82,y:.62},capa:{t:2,c:['#ffc31f','#e59f00','#fff3c4'],m:.84,y:.66},camisa:{t:3,p:0,c:['#f3f3f5','#17171b'],b:'#17171b',n:'#17171b',mg:'#f3f3f5',s:'#f3f3f5'},camisa2:{t:3,p:1,c:['#17171b','#f3f3f5'],b:'#17171b',n:'#f3f3f5',mg:'#17171b',s:'#1b1b20'},camisa3:{t:3,p:2,c:['#1a1a1f','#f3f3f5'],b:'#f3f3f5',n:'#f3f3f5',mg:'#1a1a1f',s:'#1a1a1f'}},lum=c=>{const q=H(c);return q[0]*.3+q[1]*.59+q[2]*.11};for(const i of[4,5,6,7])RO['camisa'+i]={...RO.camisa};
 const kit=(n,q)=>{if(n==='capa'){if(q.am)RO.capa.c[0]=q.am;if(q.de)RO.capa.c[1]=q.de;return}const c=q.corpo,d=q.det||(lum(c)>.5?'#17171b':'#f3f3f5');RO[n]={t:3,p:{listras:1,finas:2,faixa:3,aros:4}[q.pano]||0,c:[c,q.cor2||d],b:d,n:lum(c)>.5?'#17171b':'#f3f3f5',mg:q.manga||c,s:q.short||'#1b1b20'}};
 const rs=[0,0];let rn='';
 // halo: luz macia em volta, em tamanho pequeno
 const lt=new T3.WebGLRenderTarget(128,128,{depthBuffer:false}),luz=quad('precision highp float;attribute vec3 position;varying vec2 t;void main(){t=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',SL,{});
 const hal=new T3.Mesh(new T3.PlaneGeometry(12,8.4),new T3.RawShaderMaterial({vertexShader:'precision highp float;attribute vec3 position;attribute vec2 uv;uniform mat4 modelViewMatrix,projectionMatrix;varying vec2 t;void main(){t=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'precision mediump float;varying vec2 t;uniform sampler2D tx;void main(){gl_FragColor=vec4(texture2D(tx,t).rgb,0.);}',uniforms:{tx:{value:lt.texture}},transparent:true,depthWrite:false,blending:T3.CustomBlending,blendSrc:T3.OneFactor,blendDst:T3.OneFactor}));hal.position.set(0,3,-1.4);hal.renderOrder=-2;GR.add(hal);
 // pecas de cada um (orelha, rabo, oculos, crista)
 const og=bola(18),gg=new T3.BufferGeometry();gg.setAttribute('position',new T3.Float32BufferAttribute(og.v.flat(),3));gg.setIndex(og.ix);const PP=[],pega=i=>{if(!PP[i]){const w={};for(const n of['c','s','cA','cB','cC'])w[n]={value:new T3.Vector3()};for(const n of['n','r','rx','ry','tap','luz'])w[n]={value:0};w.camL=u.camL;w.luzL=u.luzL;const k=new T3.Mesh(gg,new T3.RawShaderMaterial({vertexShader:OV,fragmentShader:OF,uniforms:w,side:T3.DoubleSide}));k.frustumCulled=false;GR.add(k);PP[i]=k}return PP[i]};
 // o corpo antigo continua fazendo as contas, so nao aparece
 const some=o=>o.traverse(q=>{if(q.material)q.material.visible=false});for(const o of m.G.children.slice(0,5))some(o);some(m.hC);for(const n of m.ant){some(n.t.m);some(n.b)}for(const b of m.br){some(b.t.m);some(b.d)}for(const p of m.pes){some(p.g);some(p.per)}
 const FS={cheio:0,od:.55,ot:1},C={A:H(S.calmo.A),B:H(S.calmo.B),C:H(S.calmo.C)},mix=mix2,rb={x:[0,0],mx:[0,0],y:[0,0],on:0},oq=[0,1].map(()=>({x:[0,0],y:[0,0],z:[0,0]})),mb=[0,1].map(i=>({x:[i?.6:-.6,-1.3,.1],v:[0,0,0]})),ml={bx:[0,0],bz:[0,0],tw:[0,0],sq:[1,0]};let fluA=0,vir=[0,0],yaA=0,pisE=2,pisL=0,fa=0,fb=0,pec=1,altV=0,altT=0,ocup=0,pv=0,V=null,ult=0,sac=0;const inv=new T3.Matrix4(),v3=new T3.Vector3(),qq=new T3.Quaternion(),cor3={};
 const troca=n=>{if(n===nome||V)return;V={n,t:0}},ja=n=>{nome=n;E7=.7/TAM(n);GR.scale.setScalar(1/E7);fa=fb=S[n].f;const e={...FACE,...S[n]};FS.cheio=e.ch;FS.od=e.od;FS.ot=e.ot;for(const k of'ABC')C[k]=H(S[n][k])};
 const mola=(q,al,k,c,dt)=>{q[1]+=((al-q[0])*k-q[1]*c)*dt;q[0]+=q[1]*dt;return q[0]};
 return{troca,ja,kit,vira:()=>!!V,get nome(){return nome},corpo,tremor:()=>sac,poe(A,DD,o){const dt=lim(o.t-ult,0,.05);ult=o.t;T+=dt;fase=o.fase;and=o.and;const e={...FACE,...S[nome]},es=o.est||{},n=Math.max(1,Math.ceil(dt/.008)),h=dt/n;
  // mole ou duro: cada um responde ao movimento do seu jeito
  const kk=es.k||170,cc=es.c||16,am=es.dobra??1,sqA=1+(DD.uS.value-1)*(1+((es.amassa??1.1)-1)*.5)*(1-lim(and,0,1)*.45);let mel=1,lar=1;if(V){V.t+=dt;const t=V.t;if(!V.v&&t>.62){V.v=1;ja(V.n)}if(!V.v)mel=1-sv(.08,.5,t)*.8;else mel=.2+.8*(1-Math.exp(-(t-.62)*6.5)*Math.cos((t-.62)*13));lar=1/Math.sqrt(Math.max(.34,mel));if(t>1.7)V=null}
  // parado, cada um tem a sua mania: balanca, respira, flutua ou fica virando para olhar
  const pr=es.par||{},qp=(1-lim(and,0,1))*(o.dorme?.35:1)*(1-ocup*.6),pbx=(pr.bx||0)*Math.sin(T*(pr.f||1))*qp,psq=(pr.sq||0)*Math.sin(T*(pr.fs||1))*qp,ptw=(pr.tw||0)*Math.sin(T*(pr.ft||1))*qp;fluA+=((pr.y&&!o.senta&&!o.cama?pr.y*(1-ocup*.7):0)-fluA)*(1-Math.exp(-dt*3));const flu=fluA*(1+Math.sin(T*(pr.fy||1.5)));
  for(let i=0;i<n;i++){mola(ml.bx,DD.uB.value.x*4.4*am+DD.uH.value.z*1.7+pbx,kk,cc,h);mola(ml.bz,DD.uB.value.y*3.6*am+DD.uH.value.y*1.7,kk,cc,h);mola(ml.tw,DD.uT.value+DD.uH.value.x*1.2+ptw,kk*1.2,cc,h);mola(ml.sq,sqA+psq-(o.pisou||0)*(es.peso||0),kk*1.6,cc*.9,h);pv+=((V&&(!V.v||V.t<.86)?0:1)-pec)*190*h-pv*15*h;pec=Math.max(0,pec+pv*h)}
  sac=(o.pisou||0)*(es.treme||0);M.sy.v=ml.sq[1];M.be.x=ml.bx[0]*.25;M.x.v=o.vx||0;
  POSE.bx=ml.bx[0];POSE.bz=ml.bz[0];POSE.tw=ml.tw[0];const sqL=1+(lim(ml.sq[0],.7,1.35)-1)*(1-lim(and,0,1)*.4);POSE.sy=sqL*mel;POSE.sx=lim(1/Math.sqrt(sqL),.85,1.2)*lar;
  for(const k of'ABC'){const h2=H(S[V?V.n:nome][k]);for(let i=0;i<3;i++)C[k][i]+=(h2[i]-C[k][i])*(1-Math.exp(-dt*5))}
  altV+=((o.senta?0:.17)-altV)*(1-Math.exp(-dt*5));altT=altV+flu;GR.position.y=altT/E7;const g=m.G.position,W=[];m.br.forEach((b,i)=>{const q=b.P[14],p=[q.x*E7,q.y*E7-altT,q.z*E7+.05];H3[i]=p;const r=vem(p),l=i?1:-1,s=[l*(e.o[0]-.06),e.o[1],.05];let dx=r.map((v,j)=>v-s[j]),c=Math.hypot(...dx)||1;
   // braco de gelatina: toquinho curto, sem osso. balanca atrasado, entorta de leve e so estica para alcancar alguma coisa
   const solto=1-ocup,an=lim(and,0,1)*solto,cor=o.corre||0,B=es.br;let colo=0,q3=dx.map(v=>v/c);if(B&&an>.02){const z=q3[2],k=[l*B.x,B.y+Math.abs(z)*(B.sobe||0),B.z+z*(B.vai??.3)];q3=q3.map((v,j)=>mix(v,k[j],an*B.f));const w=Math.hypot(...q3)||1;q3=q3.map(v=>v/w)}
   if(es.colo&&o.rep>.02){const w=o.rep*(1-lim(and,0,1))*solto*(o.dorme?0:1),k=es.colo,z=[-l*k[0]+0,k[1],k[2]],lz=Math.hypot(...z);q3=q3.map((v,j)=>mix(v,z[j]/lz,w));const q4=Math.hypot(...q3)||1;q3=q3.map(v=>v/q4);colo=w}const cima=sv(-.1,.7,q3[1]),curto=(es.braco||.8)+cima*.3+cor*.05,dentro=sv(.25,.75,(e.o[0]-l*r[0])/e.o[0])*sv(.2,.7,r[2])*(1-an),cmp=mix(mix(Math.min(c,mix(curto,2.3,dentro)),es.colo?es.colo[3]:1,colo),lim(c,.5,2.5),ocup);dx=q3.map(v=>v*cmp);
   const y=mb[i],kb=kk*.75+30,cb=cc*.5+2.2;for(let q=0;q<n;q++)for(let j=0;j<3;j++){y.v[j]+=((dx[j]-y.x[j])*kb-y.v[j]*cb)*h;y.x[j]+=y.v[j]*h}
   const d2=dx.map((v,j)=>mix(v,y.x[j],solto)),L=Math.min(1,2.5/(Math.hypot(...d2)||1)),a=s.map((v,j)=>v+d2[j]*L);
   u[i?'e1':'e0'].value.set(...s.map((v,j)=>(v+a[j])/2+(dx[j]-d2[j])*.45+(j===1?-.05-.12*ocup-.42*Math.max(dentro,ocup)*sv(.1,.7,q3[1]):j===0?l*.05*ocup+l*.2*Math.max(dentro,ocup)*sv(.1,.7,q3[1]):0)));u[i?'h1':'h0'].value.set(...a);H3[i]=ida(a)});
  m.pes.forEach((p,i)=>{const q=p.g.position,r=vem([(q.x-g.x)*.79,(q.y-g.y)*E7+.52-altT+flu*.8,(q.z-.32)*E7]);r[1]=Math.max(r[1],.2-altT+flu*.8);u[i?'p1':'p0'].value.set(...r);W[i]=q.y;u.gp.value[i?'y':'x']=lim(p.g.rotation.x,-.9,1.1)});
  u.bend.value=POSE.bx;u.bz.value=POSE.bz;u.torce.value=POSE.tw;u.sq.value.set(POSE.sx,POSE.sy);u.omb.value.set(e.o[0],e.o[1]);u.fa.value=fa;u.fb.value=fb;u.mo.value=0;u.cheio.value=FS.cheio;u.od.value=FS.od;u.ot.value=FS.ot;u.pad.value=e.pad;u.sb.value=e.sb;
  // rabo: a raiz mexe, a ponta chega depois. abana conforme o animo, arrasta quando ele vira
  u.tt.value=T;const Q=RABO[nome],F0=o.rosto,anda1=lim(and,0,1),gy=((o.giro||0)-yaA)/Math.max(dt,.004);yaA=o.giro||0;rb.on+=((o.dorme&&o.cama?0:1)-rb.on)*(1-Math.exp(-dt*5));TR=Q;
  if(Q){const feliz=lim((F0.fel||0)+(F0.sor>.8?.4:0),0,1),tri=lim((F0.tri||0)+(o.dorme?1:0),0,1),fr=Q.f*(1+feliz*1.1+anda1*.5),am2=Q.amp*(1+feliz*.9+anda1*.35)*(1-tri*.92);rb.fz=(rb.fz||0)+dt*fr;const al=Math.sin(rb.fz)*am2-lim(gy*.09,-.7,.7)+Math.sin(fase)*anda1*(nome==='dino'?.3:.06);
   for(let i=0;i<n;i++){mola(rb.mx,al,Q.k*1.8,Q.c*1.7,h);mola(rb.x,rb.mx[0]*1.9,Q.k,Q.c,h);mola(rb.y,-tri*.75+feliz*.18-lim(ml.sq[1]*.12,-.4,.4)+(o.senta?-.15:0),Q.k*.9,Q.c,h)}
   const e2=rb.on,sen=o.senta?1:0;TB[0]=[Q.a[0],Q.a[1],Q.a[2]];TB[1]=[rb.mx[0]*1.15,Q.m[1]+sen*.35+rb.y[0]*.25,Q.m[2]*mix(.45,1,e2)];TB[2]=[rb.x[0]*1.05,Q.p[1]+sen*.1+rb.y[0],Q.p[2]*mix(.4,1,e2)+Math.abs(rb.x[0])*.25];
   for(let i=0;i<3;i++)u['t'+i].value.set(...TB[i]);const g=Math.min(1,pec*1.02)*mix(.45,1,e2);u.tr.value.set(Math.max(.02,Q.r[0]*g),Q.r[1]*g,Math.max(.02,Q.r[2]*g))}else u.tr.value.set(0,0,0);
  const O=ORELHA[nome];if(O){if((pisE-=dt)<0){pisE=2.2+Math.random()*4.5;pisL=Math.random()<.5?0:1;oq[pisL].x[1]+=5;oq[pisL].y[1]-=5}const cai=lim((F0.tri||0)+(o.dorme?.8:0)+(F0.sono||0)*.5,0,1)*O.cai;
   for(const i of[0,1]){const l=i?1:-1,q=oq[i];for(let j=0;j<n;j++){mola(q.x,cai*1.1-l*lim(gy*.02,-.2,.2),190,11,h);mola(q.y,-cai*1.1-lim(ml.sq[1]*.05,-.22,.22),190,11,h);mola(q.z,-lim(Math.abs(o.vx||0)*.05,0,.32)-(F0.bra||0)*.35,120,10,h)}
    u[i?'o2':'o1'].value.set(l*(O.p[0]+q.x[0]*.7),O.b[1]+(O.p[1]+q.y[0]*.7-O.b[1])*pec,O.p[2]+q.z[0])}u.o0.value.set(...O.b);u.orr.value.set(O.r[0]*Math.min(1,pec),O.r[1]*Math.min(1,pec))}else u.orr.value.set(0,0);
  // parado e sem nada na mao, fica meio de lado, virado para o meio da tela
  {const al=(VIRA[nome]||.1)*(o.lado||-1)*(o.vago?1:0)*(1-anda1);for(let i=0;i<n;i++)mola(vir,al,26,9,h);GR.rotation.y=vir[0]}
  for(const k of'ABC')u['c'+k].value.set(...C[k]);u.cD.value.set(...H(e.D));u.rosto.value.set(e.r[0],e.r[1]);
  if(medido!==nome)mede(nome);u.fa.value=fa;DV0.uVe.value=1;DV0.uP.value.set(POSE.bx,POSE.bz,POSE.tw,POSE.sy);DV0.uQ.value.set(POSE.sx,E7,altT,vir[0]);
  {const q=RO[o.roupa];if(q){const k=[H(q.c[0]),H(q.c[1]),H(q.c[2]||q.mg)];u.rc1.value.set(...k[0]);u.rc2.value.set(...k[1]);u.rc3.value.set(...k[2]);if(q.t===3){u.rc2b.value.set(...H(q.b));u.rc4.value.set(...H(q.n));u.rc5.value.set(...H(q.s));u.uT2.value=q.p;u.uM.value=1}u.uR.value.set(q.t,q.y||.6,e.gola||Math.min(e.o[1]+.32,e.r[1]-.52),q.m||.52);u.uF.value.set(e.r[1]-.08,q.t===2?(e.f===7?.95:.62):e.decote||.05)}else u.uR.value.x=0}
  const F=o.rosto,ab=lim(Math.min(F.abE,F.abD)*(1-F.sono*.45)+(F.sur||0)*.18,.1,1.3);M.ab.x=ab;M.mx.x=F.ox*.15;M.my.x=F.oy*.1;u.mira.value.set(F.ox*.15,Math.max(F.oy*.11,e.f===7?-.02:-9));u.abre.value=ab*(e.ab||1);u.olhoA.value=o.dorme?-1:F.fel>.5?1:(e.ol===2&&F.fel<=.5?2:0);u.curva.value=lim(.35+F.sor*1.1-(F.tri||0)*1.6,-1.2,1.7);u.boca.value=lim(F.bo,0,1);u.raiva.value=lim(F.bra||0,0,1);
  corpo.updateWorldMatrix(true,false);inv.copy(corpo.matrixWorld).invert();u.camL.value.copy(m.cam.position).applyMatrix4(inv);v3.set(.549,.619,.559).transformDirection(inv);u.luzL.value.copy(v3);v3.set(1,0,0).transformDirection(inv);u.dirX.value.copy(v3);v3.set(0,1,0).transformDirection(inv);u.dirY.value.copy(v3);corpo.getWorldQuaternion(qq);hal.quaternion.copy(qq).invert();v3.set(0,0,1).transformDirection(inv);hal.position.set(-v3.x*1.6,2.6-v3.y*1.6,-v3.z*1.6);
  ocup+=((o.ocup?1:0)-ocup)*(1-Math.exp(-dt*9));const J=JEITO[nome];let L=[];if(J){ol=0;J.passo(dt);L=pec>.02&&!(o.tapa&&nome==='foguinho')?J.pecas():[]}for(let i=0;i<Math.max(L.length,PP.length);i++){const k=pega(i),q=L[i];let pq=pec;if(q&&(nome==='pintor'||nome==='estrela')){const h=u.h0.value,g=u.h1.value,p=q.c,dd=Math.min(Math.hypot(p[0]-h.x,p[1]-h.y,p[2]-h.z),Math.hypot(p[0]-g.x,p[1]-g.y,p[2]-g.z));if(dd<1.35&&p[2]>.3||q.luz===.12)pq*=1-ocup}k.visible=!!q&&pq>.02;if(!k.visible)continue;const w=k.material.uniforms,z=x=>cor3[x]||(cor3[x]=H(x));w.c.value.set(...q.c);w.s.value.set(...q.s.map(v=>Math.max(.001,v*pq)));w.n.value=q.n||2;w.r.value=q.r||0;w.rx.value=q.rx||0;w.ry.value=q.ry||0;w.tap.value=q.tap||0;w.luz.value=q.luz||0;w.cA.value.set(...z(q.A));w.cB.value.set(...z(q.B));w.cC.value.set(...z(q.C))}
  const R=m.re,o0=R.getRenderTarget();R.setRenderTarget(rt);R.render(conta,cam0);R.setRenderTarget(lt);R.render(luz,cam0);R.setRenderTarget(o0);
  if((globalThis.DG=(globalThis.DG||0)+1)===40){try{const gl=R.getContext(),b=new Float32Array(TX*TY*4);const er0=gl.getError();R.readRenderTargetPixels(rt,0,0,TX,TY,b);let y0=9,y1=-9,nn=0;for(let i=0;i<13254;i++){const y=b[i*4+1];if(!isFinite(y))nn++;y0=Math.min(y0,y);y1=Math.max(y1,y)}const o=[];for(const i of[0,500,7000])o.push([b[i*4],b[i*4+1],b[i*4+2],b[i*4+3]].map(v=>+v.toFixed(3)),[d[i*4],d[i*4+1],d[i*4+2]].map(v=>+v.toFixed(3)));
   gl.bindFramebuffer(gl.FRAMEBUFFER,R.properties.get(rt).__webglFramebuffer);const st=gl.checkFramebufferStatus(gl.FRAMEBUFFER);R.setRenderTarget(null);R.resetState();
   console.log('GELDIAG '+JSON.stringify({y0,y1,nn,o,st,er0,er:gl.getError(),ext:!!gl.getExtension('EXT_color_buffer_float'),v:gl.getParameter(gl.VERSION),r:gl.getParameter(gl.RENDERER),vt:gl.getParameter(gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS),topo,capY,hp:gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT).precision}))}catch(e){console.log('GELDIAG erro '+e)}}
  if(m.som.material.color)m.som.material.color.setRGB(...C.C)}}}
