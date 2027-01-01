// o jeito de gente: ritmo, peso e balanco tirados de gravacoes de atores (veja gestos.js)
// nada aqui e video: sao curvas que as molas dele usam, misturadas pelo que ele sente e passadas para a perna curta
import {mix,lim,sm,raio} from './corpo.js';
import {PASSO,PULO,CLIPE as CL} from './gestos.js';
import {FEITO} from './gestos2.js';
import {COMUM} from './gestos3.js';
import {PESQ} from './gestos4.js';
const CLIPE={...CL,...FEITO,...COMUM,...PESQ},F=c=>c.f||15;
export const TODOS=CLIPE;const C=Math.cos,S=Math.sin,PI=Math.PI,E=1.62;
// ---------- andar: cada sentimento anda do jeito que uma pessoa anda quando sente aquilo ----------
export const NOMES=Object.keys(PASSO);
export const mistura=(v,J)=>{const cor=sm((v-3.3)/1.2),p=(x,b,g)=>Math.max(0,x-b)*g,W={normal:.35,cansado:p(J.son,.45,2.6),triste:p(.45-J.ale,0,3.4)+p(J.sau,.3,1.8),alegre:p(J.ale,.55,2.2),crianca:p(J.emp,.3,2.6)+p(J.exc,.55,1),bravo:p(J.fru,.3,3)+p(J.tei,.45,1.4),orgulho:p(J.org,.35,3),timido:p(J.ver,.25,3.4)+p(J.med,.3,2.8),solto2:p(J.ene,.7,1.6)};let s=0;for(const n in W){W[n]=W[n]**1.6;s+=W[n]}for(const n in W)W[n]*=(1-cor)/s;W.corre=cor;return W};
const val=(k,W,f)=>{let s=0;for(const n in W){const w=W[n];if(!(w>.004))continue;const c=PASSO[n][k];let v=c[0];for(let i=1;i*2<c.length;i++)v+=c[i*2-1]*C(i*f)+c[i*2]*S(i*f);s+=v*w}return s},med=(k,W)=>{let s=0;for(const n in W)if(W[n]>.004)s+=PASSO[n][k][0]*W[n];return s};
// quanto ele anda em uma volta completa: o pe que esta no chao nao escorrega
export const volta=W=>{let s=0;for(const n in W)s+=PASSO[n].d*W[n];return Math.max(.6,s)*E};
const baixo={},PB={};for(const n in PASSO){let m=9;for(let i=0;i<64;i++)m=Math.min(m,val('a',{[n]:1},i/64*2*PI));baixo[n]=m}
export function pe(W,f){let b0=0;for(const n in W)b0+=baixo[n]*W[n];const z=(val('f',W,f)-med('f',W))*E,p=lim(val('p',W,f)*.01745,-1.15,.6)*.72;let y=Math.max(0,val('a',W,f)-b0)*E*.72;const mi=.8*Math.abs(S(p));if(y<mi)y=mix(y,mi,.86);return{z,y,p:-p}}
const braco=(W,f)=>({z:.25+(val('mz',W,f)-med('mz',W))*4.0,y:1.42+lim((med('my',W)+.52)*2,-.2,1.6)+(val('my',W,f)-med('my',W))*3.2,x:1.72});
export function tronco(W,f){const y=val('y',W,f)-med('y',W),x=val('x',W,f),g=1+(W.alegre||0)*.5+(W.crianca||0)*.6;return{y:y*E*1.9*g,x:x*E*2.4,bx:x*3.1*g+val('tr',W,f)*.02,tw:val('oy',W,f)*.018,ro:val('qy',W,f)*.007,bz:.05+lim(med('tp',W)*.014,-.12,.24)+(W.corre||0)*.08+(val('tp',W,f)-med('tp',W))*.02,sq:lim(1+y*.85*g,.93,1.07),mE:braco(W,f+PI),mD:braco(W,f)}}
// ---------- curvas ----------
const cu=(l,x)=>{if(l.length<2)return l[0];x=lim(x,0,l.length-1);const i=Math.min(l.length-2,Math.floor(x)),u=x-i,p0=l[Math.max(0,i-1)],p1=l[i],p2=l[i+1],p3=l[Math.min(l.length-1,i+2)];return .5*(2*p1+(p2-p0)*u+(2*p0-5*p1+4*p2-p3)*u*u+(3*p1-p0-3*p2+p3)*u*u*u)};
// ---------- pulo ----------
export const TP={pre:.6,pos:.72};const ku=(l,k)=>cu(l,lim(k,0,1)*(l.length-1));
const maos=(a,z,y)=>{for(const c of['l','r']){const s=c=='l'?-1:1,tr=lim(-z*1.6,0,1);a[c+'x']=s*(2.3+.25*tr);a[c+'y']=lim(3.45+y*4.6,.9,6.4);a[c+'z']=.1+z*(z<0?3.6:5.2)}};
export function pulo(a,t,h,G){const V=2*Math.sqrt(2*h/G);a.duro=1;if(t<TP.pre){const k=t/TP.pre,p=PULO.pre,y=ku(p.h,k),e=sm(k*5),c=Math.max(0,-y);a.ag=c*1.15;a.abre=c*1.1;a.sq=1-c*.62+sm((k-.86)/.14)*.07;a.bz+=(ku(p.t,k)-.45)*.42*e;maos(a,ku(p.z,k)*e,mix(-.45,ku(p.y,k),e));a.oy=k<.75?-.45:.8;a.pn=sm((k-.82)/.18)*.55;return'pre'}t-=TP.pre;
if(t<V){const v=G*V/2,k=t/V,p=PULO.ar;a.y=v*t-G*t*t/2;a.sq=1.07-.09*sm(k*3)+.05*sm((k-.75)*4);a.bz+=(ku(p.t,k)-.12)*.3;maos(a,ku(p.z,k)*1.15,ku(p.y,k)+.5*(1-k)+.22*S(k*PI));a.enc=.75*Math.max(0,S(PI*Math.min(1,k*1.05)))**1.5;a.pn=.55*(1-sm(k*3))-.12*sm((k-.7)*3);a.sor=1;a.bo=.5;a.oy=k<.5?.7:-.4;return'ar'}t-=V;const k=t/TP.pos,p=PULO.pos,y=ku(p.h,k),c=Math.max(0,-y);a.ag=c*1.35;a.abre=c*1.5;a.sq=1-c*.95+Math.max(0,y)*.5;a.bz+=(ku(p.t,k)-.45)*.36*(1-sm((k-.6)*2.5));const f=1-sm((k-.55)/.45);maos(a,ku(p.z,k)*f+.05,mix(-.44,ku(p.y,k)+.1,f));a.oy=-.3*(1-k);a.sor=1;return'pos'}
export const durP=(h,G)=>TP.pre+2*Math.sqrt(2*h/G)+TP.pos;
// ---------- movimentos inteiros: rir, dancar, chutar, dar tchau, varrer... ----------
export const dura=n=>(CLIPE[n].h.length-1)/F(CLIPE[n]);
// n: movimento, t: segundos dentro dele, o.e: quanto entra (0 a 1), o.v: ritmo, o.l=-1: espelhado, o.pes: 0 deixa os pes dele em paz
export function toca(a,n,t,o={}){const c=CLIPE[n],L=c.h.length-1,x=o.roda?(t*F(c)*(o.v||1))%L:t*F(c)*(o.v||1),e=(o.e??1)*(o.emenda?1:sm(x/4)*sm((L-x)/4+.02)),l=o.l||1,g=k=>cu(c[k],x)/100,q=(k,v)=>{a[k]=mix(a[k]??0,v,e)},am=o.amp||1;if(e<=0)return e;a.duro=1;const ba=Math.max(0,-g('h')),dn=sm((ba-.5)/.25);const chao=o.chao?lim(ba/.7,0,1):0;if(o.chao){q('sit',sm(chao*1.05));q('ag',.42*S(chao*PI)*(1-chao*.4));q('sq',1-.12*S(chao*PI))}else{q('ag',Math.min(.5,ba*1.15));q('sq',1-Math.min(.28,ba*.5));q('sit',dn*.9)}a.y=(a.y||0)+g('ar')*E*1.25*am*e;
a.bz+=lim(g('bz')*.42-.05,-.4,.62)*e*am;a.bx+=lim(g('bx')*.6,-.4,.4)*l*e*am;a.tw+=lim(g('tw')*.7,-.5,.5)*l*e;if(!o.reto)a.yaw+=lim(g('yw')*.8,-1,1)*l*e;q('ox',lim(g('ox')*1.1,-1.1,1.1)*l);q('oy',lim(g('oy')*1.1+.25,-1,1));
// robozinho: a cabeca dele gira separada. no Moto, cabeca e corpo sao um so, entao o giro vai para o tronco e, se passar de meia volta, para o corpo todo
if(c.s&&o.cab){const z=g('ox')*l;a.cy+=lim(z*.95,-.8,.8)*e;a.cp-=lim(g('oy')*.75,-.35,.4)*e;q('ox',lim(z*1.4,-1.1,1.1));q('oy',lim(g('oy')*1.4,-1,1));a.semOlho=1}else if(c.s){const z=g('ox')*l;a.tw+=lim(z*.75,-.6,.6)*e;a.yaw+=lim(z*.3,-.25,.25)*e;q('ox',lim(z*2,-1.15,1.15));a.bz-=lim(g('oy')*.6,-.3,.4)*e;q('oy',lim(g('oy')*2.1,-1.1,1.1))}
if(c.r&&o.cab&&!o.gira){const z=g('ox')*l;a.cy+=lim(z*2.4,-.95,.95)*e;a.cp-=lim(g('oy')*1.5,-.42,.42)*e;q('ox',lim(z*1.4,-1,1));q('oy',lim(g('oy')*1.2,-1,1));a.semOlho=1}else if(c.r){const z=g('ox')*l;if(o.gira){a.giro=z*e;q('ox',0)}else{a.tw+=lim(z*2.6,-.8,.8)*e;a.yaw+=lim(z*.9,-.3,.3)*e;q('ox',lim(z*2.2,-1.1,1.1))}a.bz-=lim(g('oy')*(o.gira?.95:1.7),-.5,.5)*e;q('oy',lim(g('oy')*2,-1,1))}
for(const[k,s]of[['E',1],['D',-1]]){const d=s*l,m=d<0?'l':'r';if(o.maos!==0){let vx=g('mx'+k)*l*2.7+d*.18,vy=g('my'+k)*2.75,vz=g('mz'+k)*2.8;const n=Math.hypot(vx,vy,vz)||1,c2=lim(n,1.5,2.42)/n;let X=d*1.82+vx*c2,Y=3.45+vy*c2,Z=.05+vz*c2;
// mao no peito, no queixo, na boca, palmas, bracos cruzados: a barriga dele e larga, entao a mao vai para a frente dela, no mesmo lugar do corpo
if(c.f&&!c.r){const f=g('mx'+k)*l*d,w=sm((-.06-f)/.2)*sm((g('mz'+k)-.08)*4);if(w>0){const x=d*lim(1+f*2.9,-.35,1)*1.25,y=lim(3.45+g('my'+k)*2.6,1.4,5),r=raio(y)+.42;X=mix(X,x,w);Y=mix(Y,y,w);Z=mix(Z,Math.sqrt(Math.max(.2,r*r-x*x)),w)}}q(m+'x',X);q(m+'y',Y);q(m+'z',Z)}
if(o.pes!==0){const P=d<0?'pl':'pr';{const mn=c.f?.74+ba*.4:.5+ba*.75;a[P+'x']=lim(d*.3+g('x'+k)*l*E*.95,d<0?-1.9:mn,d<0?-mn:1.9)}a[P+'y']=Math.min(1.7,g('y'+k)*E*1.05);a[P+'z']=Math.max(lim(.32+g('z'+k)*E*.9,-1.1,1.8),-1.1+ba*3.6);a[P+'p']=-lim(g('p'+k),-1,.7)*.7}}if(o.pes!==0)a.mo=e*(1-(o.chao?sm(chao*2.2):dn));return e}
// quanto o corpo da pessoa andou (para a esquerda dela e para a frente)
export const anda=(n,t,o={})=>{const c=CLIPE[n],x=t*F(c)*(o.v||1);return{x:cu(c.rx,x)/100*E*(o.l||1),z:cu(c.rz,x)/100*E}};
// a hora em que o pe vai mais longe para a frente: e ali que ele acerta a bola
export const batida=(n,k)=>{const l=CLIPE[n]['z'+k];return l.indexOf(Math.max(...l))/F(CLIPE[n])};

export const fixa=(w,v)=>{const c=sm((v-3.3)/1.2),W={};for(const n of NOMES)W[n]=0;let s=0;for(const n in w)s+=w[n];for(const n in w)W[n]=w[n]/s*(1-c);W.corre=(W.corre||0)+c;return W};
