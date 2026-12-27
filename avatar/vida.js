// a vida: cada acao so diz para onde ele quer ir; molas misturam tudo, entao nada comeca, corta ou se repete igual
import {monta,dobra,raio,mix,lim,sm,V3,D} from './corpo.js';
import {rosto} from './rosto.js';
import {brinquedos} from './coisas.js';
import {historias,CHAO} from './atos.js';
import {DESEJOS} from './propria.js';
import {salto,durS,arco as arcoP,GR} from './salto.js';
const S=Math.sin,PI=Math.PI,R=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),um=l=>l[Math.floor(Math.random()*l.length)],arco=k=>S(lim(k,0,1)*PI),ate=(k,a=.18)=>sm(Math.min(k/a,(1-k)/a));
// ruido suave: a base de todo movimento parado
const semA=R(99),ru=(t,n)=>(S(t*1.13+n*7.1+semA)+S(t*.71+n*3.7+semA*2)*.8+S(t*1.93+n*1.3)*.45)/2.25;
const N={y:0,yaw:0,bx:0,bz:0,tw:0,sq:1,sit:0,lx:-2.42,ly:1.42,lz:.4,rx:2.42,ry:1.42,rz:.4,ox:0,oy:0,abE:1,abD:1,fel:0,tri:0,bra:0,sono:0,sur:0,sob:0,boc:.75,sor:.6,bo:0,bw:1,perto:0,orl:0,peE:0,peD:0,pas:0,luzC:1,and:0,pend:0,bal:0,abre:0,ag:0,enc:0,duro:0,esp:0,lin:0,inf:0};
const W={y:0,yaw:7,bx:7.5,bz:8,tw:8,sq:15,sit:7,lx:10,ly:10,lz:10,rx:10,ry:10,rz:10,ox:22,oy:22,abE:34,abD:34,fel:20,tri:12,bra:14,sono:9,sur:16,sob:16,boc:6,sor:14,bo:34,bw:26,perto:9,orl:9,peE:24,peD:24,pas:9,luzC:9,and:10,pend:9,bal:8,abre:14,ag:16,enc:15,esp:30,lin:18,inf:16},Z={sq:.4,bx:.62,bz:.62,tw:.72,lx:.6,ly:.6,lz:.68,rx:.6,ry:.6,rz:.68,abE:.9,abD:.9,bo:.9,bw:.9,fel:.9,sit:.75,yaw:.78};
// mao num ponto: l=-1 esquerda da tela, 1 direita
const mao=(a,l,x,y,z)=>{const c=l<0?'l':'r';a[c+'x']=x*l;a[c+'y']=y;a[c+'z']=z},so=(a,l,k,x,y,z)=>{const c=l<0?'l':'r';a[c+'x']=mix(a[c+'x'],x*l,k);a[c+'y']=mix(a[c+'y'],y,k);a[c+'z']=mix(a[c+'z'],z,k)};
// ate onde da para pular sem sair pela tela
const alt=h=>Math.min(h,Math.max(.3,(4.15-lugar.y-7.0*lugar.s)/lugar.s));
// ---- repertorio. a = alvo, t = tempo na acao, k = 0..1, o = sorteio daquela vez ----
export const AC={
escutaMao:{d:[2,2.6],s:o=>o.l=um([-1,1]),f(a,t,k,o){const e=ate(k);a.bx+=-o.l*-.2*e;a.tw+=-o.l*.3*e;so(a,o.l,e,1.95,4.5+S(t*3)*.05,.9);a.sur=.5*e;a.sob=.7*e;a.orl=e;a.perto=e}},
escutaPerto:{d:[1.9,2.5],f(a,t,k,o){const e=ate(k);a.bz+=.34*e;a.sur=.8*e;a.sob=e;a.orl=1.2*e;a.perto=1.6*e;so(a,-1,e,1.1,2.2,2.1);so(a,1,e,1.1,2.2,2.1)}},
escutaLado:{d:[1.9,2.5],s:o=>o.l=um([-1,1]),f(a,t,k,o){const e=ate(k),n=S(t*5)*Math.max(0,S(t*1.7));a.bx+=.24*o.l*e;a.bz+=n*.09*e;a.sob=.5*e;a.orl=e;so(a,-1,e,1.9,1.5,-1);so(a,1,e,1.9,1.5,-1)}},
queixo:{d:[1.8,2.6],s:o=>o.l=um([-1,1]),f(a,t,k,o){const e=ate(k);so(a,o.l,e,.45,3.05+S(t*6)*.05,2.3);so(a,-o.l,e,.7,1.9,2.2);a.bx+=-.13*o.l*e;a.tw+=.24*o.l*e;a.ox=mix(a.ox,.8*o.l,e);a.oy=mix(a.oy,.9,e);a.sor=mix(a.sor,-.1,e);a.sob=.6*e;a.bw=.7}},
tamborila:{d:[1.7,2.4],f(a,t,k){const e=ate(k);so(a,-1,e,.75,2.0+Math.abs(S(t*9))*.22,2.35);so(a,1,e,.75,2.0+Math.abs(S(t*9+1.2))*.22,2.35);a.ox=mix(a.ox,S(t*2.4)*1,e);a.oy=mix(a.oy,.7,e);a.bx+=S(t*2.4)*.1*e;a.sor=mix(a.sor,.1,e);a.bw=.6}},
procura:{d:[1.6,2.2],f(a,t,k){const e=ate(k);a.tw+=S(t*3.4)*.75*e;a.ox=S(t*3.4+.5)*1.2;a.oy=.2;a.sob=.8*e;so(a,1,e,1.3,5.5,1.5);a.bz+=.12*e}},
cocaCabeca:{d:[1.7,2.3],s:o=>o.l=um([-1,1]),f(a,t,k,o){const e=ate(k);so(a,o.l,e,1.75+S(t*17)*.1,5.75+S(t*17+1)*.12,.5);a.bx+=-.2*o.l*e;a.ox=mix(a.ox,-.7*o.l,e);a.oy=mix(a.oy,.7,e);a.sor=mix(a.sor,-.2,e);a.bw=.7}},
acena:{d:[1.6,2.3],s:o=>{o.l=um([-1,1]);o.v=R(10,14)},f(a,t,k,o){const e=ate(k,.2);so(a,o.l,e,2.75+S(t*o.v)*.5,5.2+S(t*o.v+1.5)*.12,.7);a.bx+=-.17*o.l*e+S(t*o.v*.5)*.03;a.fel=k>.3&&k<.85?1:0;a.sor=1;a.sob=.4*e;a.bo=k>.25&&k<.6?.45:0}},
acenaDuas:{d:[1.5,2],f(a,t,k){const e=ate(k,.2),q=S(t*12);so(a,-1,e,2.6+q*.4,4.9,.6);so(a,1,e,2.6-q*.4,4.9,.6);a.bx+=q*.05;a.fel=k>.25&&k<.85?1:0;a.sor=1;a.bo=.6*e}},
pulinho:{d:[1,1],s:o=>{o.h=alt(R(.8,1.5));o.D=durS(o.h)},f(a,t,k,o){const q=salto(a,t,o.h);a.fel=q.F=='ar'||q.F=='pos'?1:0;a.bo=q.F=='ar'?.5:0;a.sor=1}},
pirueta:{d:[1,1],s:o=>{o.l=um([-1,1]);o.h=alt(R(1.5,2));o.D=durS(o.h)+.25},f(a,t,k,o){const q=salto(a,t,o.h);if(q.F=='pre')a.tw+=-o.l*.55*sm(q.k*1.6)*(q.k<.8?1:0);if(q.F=='ar'){a.giro=o.l*2*PI*(q.k*.86+.14*sm(q.k));so(a,-1,1,1.5,2.7,1.7);so(a,1,1,1.5,2.7,1.7)}if(q.F=='pos'){a.fel=1;a.bx+=S(t*13)*.07*(1-q.k);const e=sm((q.k-.4)/.5);so(a,-1,e,2.6,5,.5);so(a,1,e,2.6,5,.5)}a.sor=1}},
danca:{d:[2.6,3.8],s:o=>{o.v=R(6,8);o.m=um([0,1,2])},f(a,t,k,o){const e=ate(k,.12),q=S(t*o.v),b=Math.abs(Math.cos(t*o.v));a.sq=1-.1*b*e;a.bx+=q*.26*e;a.pas=e*1.2;if(o.m==0){so(a,-1,e,2.3,3+q*1.4,1.2);so(a,1,e,2.3,3-q*1.4,1.2)}if(o.m==1){so(a,-1,e,2.4+q*.5,4.9,.6);so(a,1,e,2.4-q*.5,4.9,.6)}if(o.m==2){so(a,-1,e,1.2-q*.6,2.4,2.2);so(a,1,e,1.2+q*.6,2.4,2.2);a.tw+=q*.5*e}a.fel=S(t*1.7)>.1?1:0;a.sor=1;a.bo=.25*e}},
comemora:{d:[1,1],s:o=>{o.h=alt(R(.9,1.5));o.n=um([2,3]);o.m=um([0,1,2]);o.D=durS(o.h,o.n)},f(a,t,k,o){const q=salto(a,t,o.h,o.n),l=q.i%2?-1:1;if(q.F=='ar'){if(o.m==1){so(a,l,1,1.8,6,.8);so(a,-l,1,2.2,2.1,1)}a.bx+=.13*l*S(q.k*PI);if(o.m==2)a.tw+=.5*l*S(q.k*PI)}a.fel=q.F=='pre'?0:1;a.sor=1;a.bo=q.F=='ar'?1:.55;a.bw=1.1}},
tristinho:{d:[1.8,2.4],f(a,t,k){const e=ate(k);a.sq=mix(1,.9,e);a.bz+=.22*e;a.tri=e;a.sor=mix(a.sor,-1,e);a.orl=-1.2*e;a.oy=mix(a.oy,-.8,e);so(a,-1,e,2.1,1.35,.8);so(a,1,e,2.1,1.35,.8)}},
continencia:{d:[1.2,1.6],f(a,t,k){const e=ate(k,.14);so(a,1,e,1.55,5.0,1.75);so(a,-1,e,2.25,1.4,0);a.sq=mix(1,1.06,e);a.sor=.8;a.sob=.4*e;a.bz+=-.05*e}},
joinha:{d:[1.2,1.7],s:o=>o.l=um([-1,1]),f(a,t,k,o){const e=ate(k,.16);so(a,o.l,e,1.75,3.5+S(Math.min(1,t*3)*PI)*.3,2.2);a.bx+=.1*o.l*e;if(k>.25&&k<.7)a[o.l<0?'abE':'abD']=0;a.sor=1}},
mostra:{d:[1.5,2.2],f(a,t,k){const e=ate(k,.18);so(a,1,e,3.3,3.5+S(t*4)*.12,1);a.tw+=.3*e;a.bx+=.09*e;a.ox=k<.45?1.1:a.ox;a.sor=1;a.sob=.3*e}},
ceu:{d:[2,2.6],s:o=>o.l=um([-1,1]),f(a,t,k,o){const e=ate(k);a.bz+=-.24*e;a.oy=mix(a.oy,1.3,e);a.ox=mix(a.ox,.4*o.l,e);so(a,o.l,e,2.5,3.7+S(t*3)*.08,1.7);a.sob=.7*e;a.sor=.3}},
timido:{d:[1.7,2.3],f(a,t,k){const e=ate(k),q=S(t*3.2)*.12;so(a,-1,e,.38+q*.3,2.5,2.45);so(a,1,e,.38-q*.3,2.5,2.45);a.tw+=q*2*e;a.bx+=.1*e;a.boc=1.35;a.oy=mix(a.oy,-.7,e);a.ox=mix(a.ox,.6,e);a.sor=.8}},
risada:{d:[1.3,1.9],f(a,t,k){const e=ate(k,.15),q=Math.abs(S(t*13));a.sq=1-.07*q*e;a.bz+=(.12-.05*q)*e;a.fel=1;a.bo=.65+.35*q;a.sor=1;so(a,-1,e,1.05,2.1,2.2);so(a,1,e,1.05,2.1,2.2)}},
boceja:{d:[2,2.6],s:o=>o.l=um([-1,1]),f(a,t,k,o){const e=arco(k);a.bz+=-.13*e;a.sq=1+.06*e;a.bo=e>.3?e:0;a.bw=.65;a.sor=0;a.abE=a.abD=k<.75?Math.max(0,1-e*1.5):1;so(a,o.l,sm(e*1.5),.6,3.55,2.35);a.tri=.3*e;a.orl=-.6*e}},
espreguica:{d:[2,2.7],f(a,t,k){const e=arco(k);so(a,-1,sm(e*1.4),2.1,5.9,0);so(a,1,sm(e*1.4),2.1,5.9,0);a.sq=1+.14*e;a.bx+=S(t*2.4)*.15*e;a.abE=a.abD=e>.25?0:1;a.bo=e>.7?.4:0;a.bz+=-.1*e;if(k>.8)a.sq=.95}},
espia:{d:[1.7,2.6],s:o=>o.l=um([-1,1]),f(a,t,k,o){const e=ate(k,.16);a.bx+=.34*o.l*e;a.tw+=.65*o.l*e;a.ox=1.2*o.l*e;a.sob=.7*e;a.sur=.4*e;so(a,-o.l,e,2.5,2.6,.2);a.pas=k<.2?.5:0}},
balanca:{d:[2.4,3.6],s:o=>o.v=R(2.2,3.2),f(a,t,k,o){const e=ate(k);a.bx+=S(t*o.v)*.17*e;so(a,-1,e,1.9,1.5,-1);so(a,1,e,1.9,1.5,-1);a.fel=S(t*.9)>.2?1:0;a.sor=1;a.sq=1-.03*Math.abs(S(t*o.v))}},
olhaMao:{d:[2,2.8],s:o=>o.l=um([-1,1]),f(a,t,k,o){const e=ate(k);so(a,o.l,e,1.5,3.3+S(t*2)*.12,2.4);a.oy=mix(a.oy,-.9,e);a.ox=mix(a.ox,.8*o.l,e);a.bz+=.12*e;a.sob=.5*e;a.bx+=.1*o.l*S(t*2)*e}},
marcha:{d:[1.5,2.2],f(a,t,k){const e=ate(k),q=S(t*9);a.pas=1.6*e;so(a,-1,e,2.3,2.2+q*.6,.4+q*1.1);so(a,1,e,2.3,2.2-q*.6,.4-q*1.1);a.bx+=q*.06*e;a.sor=1}},
soPisca:{d:[1.2,2],f(a,t,k){a.sob=.4*ate(k);a.sor=.9;if(k>.3&&k<.42||k>.52&&k<.64)a.abE=a.abD=0}},
susto:{d:[.9,1.2],f(a,t,k){const e=1-sm(k*1.2);a.y=k<.3?arco(k/.3)*.6:0;a.sur=1.2*e;a.sob=1.3*e;a.bo=.5*e;a.bw=.6;a.sor=0;so(a,-1,e,2.6,4,1);so(a,1,e,2.6,4,1);a.orl=1.5*e;a.bz+=-.15*e}},
pegaDedo:{d:[1.5,2.1],f(a,t,k){const e=ate(k,.18),x=X.dedo?.x??0,y=X.dedo?.y??.2;a.ox=x;a.oy=y;a.sur=.6*e;a.sob=.7*e;a.sor=1;so(a,-1,e,-x*1.4+.55,3.6+y*1.5+S(t*8)*.25,2.9);so(a,1,e,x*1.4+.55,3.6+y*1.5-S(t*8)*.25,2.9);a.bz+=.12*e;a.lin=.5*e}},
caiRindo:{d:[2.6,3.2],f(a,t,k){a.sit=k<.86?sm(t*7):1-sm((k-.86)/.14);const q=S(t*18);a.duro=t<.6?1:0;a.ag=.5*Math.exp(-t*6);a.sq=1-.22*Math.exp(-t*6)*Math.cos(t*20)-.03*Math.abs(q);a.fel=1;a.bo=.85;a.sor=1;a.boc=1.6;a.bx+=S(t*9)*.16;a.tw+=q*.16;a.pas=k<.8?.8:0;so(a,-1,1,.95,1.8+q*.2,2.3);so(a,1,1,.95,1.8-q*.2,2.3)}},
carinho:{d:[1.8,2.4],f(a,t,k){const e=ate(k);a.fel=1;a.sor=1;a.boc=1.4;a.sq=mix(1,.94,e)+S(t*7)*.012;a.bx+=S(t*3.5)*.12*e;a.orl=-.7*e;so(a,-1,e,1.2,2.2,2.1);so(a,1,e,1.2,2.2,2.1)}},
// movimentos pequenos: o vocabulario de sentimento
ombros:{d:[1.2,1.7],f(a,t,k){const e=ate(k,.25);so(a,-1,e,2.55,3.5,1.2);so(a,1,e,2.55,3.5,1.2);a.sq=mix(a.sq,1.06,e);a.sob=.9*e;a.sor=mix(a.sor,-.15,e);a.bx+=.1*e;a.orl=.5*e}},
inclina:{d:[1.7,2.8],s:o=>o.l=um([-1,1]),f(a,t,k,o){const e=ate(k,.2);a.bx+=.34*o.l*e;a.sob=.7*e;a.ox=mix(a.ox,-.3*o.l,e);a.oy=mix(a.oy,.15,e);a.orl=.7*e;a.sor=mix(a.sor,.1,e);a.bw=.7}},
pezinho:{d:[1.9,3.2],s:o=>o.l=um([-1,1]),f(a,t,k,o){const e=ate(k,.12);a[o.l<0?'peE':'peD']=Math.max(0,S(t*12))*.26*e;so(a,-1,e,1.75,2,1.1);so(a,1,e,1.75,2,1.1);a.bra=.35*e;a.sor=mix(a.sor,-.25,e);a.bx-=.08*o.l*e;a.ox=mix(a.ox,S(t*.9)*.9,e)}},
abraco:{d:[2.6,5],f(a,t,k){const e=ate(k,.15);so(a,-1,e,.45,2.55,2.55);so(a,1,e,.45,2.75,2.45);a.sq=mix(a.sq,.94,e);a.orl=-.8*e;a.oy=mix(a.oy,-.35,e);a.bx+=S(t*1.3)*.06*e}},
aponta:{d:[2,2.8],s:o=>o.l=um([-1,1]),f(a,t,k,o){const e=ate(k,.16);so(a,o.l,e,3.1,3.9+S(t*7)*.1,1.3);a.bx+=.12*o.l*e;a.tw+=(k<.5?.4:.1)*o.l*e;a.ox=mix(a.ox,k<.5?1.2*o.l:0,e);a.oy=mix(a.oy,k<.5?.4:0,e);a.sob=.8*e;a.sor=.8}},
joelhos:{d:[5,9],f(a,t,k){a.sit=k<.93?1:0;so(a,-1,1,.7,1.45,2.75);so(a,1,1,.7,1.45,2.75);a.bz+=S(t*1.5)*.15;a.bx+=S(t*.7)*.05;a.sor=.35}},
respira:{d:[3.4,4.8],f(a,t,k){const e=ate(k,.1),q=k<.42?sm(k/.42):1-sm((k-.42)/.5);a.sq=mix(a.sq,.96+.14*q,e);a.bz-=.1*q*e;a.abE=a.abD=k>.12&&k<.85?0:1;a.bo=k>.45&&k<.85?.2:0;a.bw=.45;a.sor=.35;a.orl=(q-.5)*e;a.ly+=.4*q;a.ry+=.4*q}},
treme:{d:[1.5,2.6],f(a,t,k){const e=ate(k,.12);a.duro=1;a.bx+=S(t*47)*.032*e;a.tw+=S(t*41)*.05*e;so(a,-1,e,.75,2.4,2.4);so(a,1,e,.75,2.4,2.4);a.sq=.95;a.bo=.14*e;a.bw=1.1;a.sor=-.25;a.sob=.7*e}},
costas:{d:[4,6.5],s:o=>o.l=um([-1,1]),f(a,t,k,o){const e=ate(k,.13);a.yaw=o.l*(k>.55&&k<.8?1.35:2.75)*e;a.ox=k>.55&&k<.8?-o.l*1.2:0;a.sq=mix(a.sq,.95,e);a.orl=-e;a.sor=-.5;a.bz+=.08*e;so(a,-1,e,1.7,1.9,1.4);so(a,1,e,1.7,1.9,1.4)}},
calcanhar:{d:[1.3,2],f(a,t,k){const e=ate(k,.15),q=Math.abs(S(t*9.5));a.y=q*.17*e;a.sq=1-.03*q*e;so(a,-1,e,1.1,3+q*.25,2.3);so(a,1,e,1.1,3+q*.25,2.3);a.fel=k>.2?1:0;a.sor=1;a.bo=.4*e}},
suspira:{d:[2,2.8],f(a,t,k){const e=arco(k);a.sq=k<.35?1+.07*sm(k/.35):1.07-.14*sm((k-.35)/.35);a.bo=k>.35&&k<.75?.22:0;a.bw=.5;a.sor=-.2;a.orl=k>.35?-1:0;a.oy=mix(a.oy,k>.4?-.7:.2,e);a.sono=.25*e}},
cocegas:{d:[1.5,2.1],f(a,t,k){const e=ate(k,.12),q=S(t*19);a.tw+=q*.3*e;a.bx+=S(t*11)*.16*e;a.fel=1;a.bo=.8;a.sor=1;a.sq=.94+Math.abs(q)*.05;so(a,-1,e,1,1.9+q*.2,2.3);so(a,1,e,1,1.9-q*.2,2.3);a.pas=e}}
};
// ---- mente ----
const X={cena:'ok',fila:[],ac:null,ult:[],prox:1.6,humor:{ale:.7,ene:.8,cur:.6},olho:{x:0,y:0,t:1},dedo:null,pis:{t:2,f:0},fala:null,letra:'',toques:0,vont:{ene:.6,son:.3,ted:.4,cur:.6,sau:.2},memo:[],depois:null,motivo:'',agora:'',hora:null};
export const mente=X;
const OCIO={olha:3};const ocioso=()=>{const h=X.humor,l=[['espia',2.2*h.cur],['cocaCabeca',.7*h.cur],['olhaMao',.8*h.cur],['balanca',1.6*h.ale],['acena',1.1*h.ale],['pulinho',1*h.ene],['pirueta',.55*h.ene],['danca',.8*h.ene*h.ale],['marcha',.7*h.ene],['espreguica',.9*(1.3-h.ene)],['boceja',.9*(1.3-h.ene)],['timido',.6],['soPisca',.9],['tamborila',.5],['ceu',.5*h.cur]].filter(q=>!X.ult.includes(q[0]));let s=R(l.reduce((a,q)=>a+q[1],0));for(const q of l)if((s-=q[1])<0)return q[0];return l[0][0]};
export const faz=(n,o)=>{const A=AC[n];if(!A)return;X.ac={n,t:0,d:R(A.d[0],A.d[1]),o:{...o}};A.s?.(X.ac.o);if(X.ac.o.D)X.ac.d=X.ac.o.D;X.ult.push(n);if(X.ult.length>5)X.ult.shift()};
// numeros da tela: cada um e uma molinha que ele pode pisar, empurrar e limpar
const NU=[0,1,2,3].map(()=>({y:0,v:0,x:0,vx:0,ax:0,l:0,al:0,r:0,vr:0,ar:0}));let CEL=[],LAR=17.6;export const numeros=(c,r)=>{CEL=c;LAR=r;const n=X.local=='numero'&&c[X.num];if(n){lugar.x=lugar.X=n.x;lugar.y=lugar.Y=n.y}},num=(i,f)=>{NU[i].v+=f*9},estadoNum=()=>NU;
let HI={},B=null,passoH=null,saco=[];const E={AC,X,so,K:null,lugar:null,num,cel:()=>CEL,r:()=>LAR,tem:(n,o)=>B.tem(n,o),tira:(...l)=>B.tira(...l),luz:(i,v)=>NU[i].al=v,lado:(i,v,solta)=>{NU[i].ax=v;if(solta)NU[i].vx-=NU[i].x*22},torto:(i,v)=>NU[i].ar=v,passo:()=>X.vont.son>.7?1.15:X.vont.ene>.85?3.6:2};
export const nomes=()=>Object.entries(HI).map(([k,v])=>[k,v[0]]);
export const vive=(n,o={})=>{const d=DESEJOS[n];if(d){X.memo.push(n);if(X.memo.length>24)X.memo.shift();X.depois=d.p;X.motivo=d.m;for(const k in d.e)X.vont[k]=lim(X.vont[k]+d.e[k],0,1)}X.agora=HI[n][0];X.hist={n,fz:Math.random(),g:HI[n][1](),p:null,volta:o.volta};X.ac=null;X.ult2=n};
export const para=()=>{if(!X.hist)return;X.hist=null;B.tira();NU.forEach(n=>{n.ax=0;n.al=0;n.ar=0});X.pip=0;X.grao2=0;X.escuro=0;X.raio=0;X.prox=1};
function historia(a,dt){const h=X.hist,L=lugar;let p=h.p;if(!p||p.t>=p.d){const n=h.g.next();if(n.done){const v=h.volta;para();if(v)v();return}p=h.p={...n.value,t:0};p.x0=L.x;p.y0=L.y;p.s0=L.s;if(p.ate!=null){p.d=Math.max(.05,Math.abs(p.ate-L.x)/p.v)}if(p.pulo){p.arco=arcoP(L.x,L.y,L.s,...p.pulo,p.folga??(p.pulo[1]>L.y+1?.55:1));p.d=p.arco.d}if(p.desliza)p.x1=p.desliza;p.i?.()}
p.t+=dt;const k=lim(p.t/p.d,0,1);if(p.ate!=null){const d=Math.sign(p.ate-p.x0);L.x=mix(p.x0,p.ate,k);L.X=L.x;const c=p.v>3;if(p.d>.1){const vi=lim(p.t/.22,0,1),fi=lim((p.d-p.t)/.2,0,1);a.yaw=d*1.12*vi*Math.max(.25,fi);a.and=c?1.25:.85;a.ox=d*.6;const f=S(fase);so(a,-1,1,2.3,2,.3+f*1.35*d*-1*(d));so(a,1,1,2.3,2,.3-f*1.35*d*-1*(d));const es=p.est||(X.vont.son>.72?'sono':p.v<3&&X.vont.ene>.7&&h.fz>.6?'feliz':'');if(es=='sono'){a.and=.45;a.sono=.75;a.abE=a.abD=S(fase*.5)>.75?0:.6;a.bz+=.12+.1*Math.abs(S(fase*.5));a.bx+=S(fase*.5)*.14;so(a,-1,1,2.2,1.2,.5);so(a,1,1,2.2,1.2,.5);a.orl=-1.2;a.sor=0}else if(es=='feliz'){a.y=Math.abs(S(fase))*.55;a.enc=.4*Math.abs(S(fase));so(a,-1,1,2.7,3.8+S(fase)*.7,.4);so(a,1,1,2.7,3.8-S(fase)*.7,.4);a.sor=1;a.bx+=S(fase)*.13;a.fel=S(fase*.3)>.2?1:0}else if(c){a.bz+=.12;a.sq=.97+Math.abs(S(fase))*.05}else a.sq=1-.03*Math.abs(S(fase))}passoV=p.v}
if(p.arco){const F=p.arco.f(a,p.t,L);L.X=L.x;L.Y=L.y;L.S=L.s;if(F=='pos'&&!p.caiu){p.caiu=1;p.bate?.()}}
if(p.x1){let q=k;const s=p.cai?q*q:p.lin?q:sm(q);L.x=L.X=mix(p.x0,p.x1[0],s);L.y=L.Y=mix(p.y0,p.x1[1],s);L.s=L.S=mix(p.s0,p.x1[2],s)}
p.f?.(a,p.t,k)}
let fase=0,passoV=2;
const dormeP=(a,t,e)=>{a.sit=e;a.sono=e;a.bx=.2*e+S(t*.17)*.08;a.bz=.13*e;a.tw=.08;a.sq=1+S(t*1.25)*.032;a.abE=a.abD=e>.6?0:mix(1,.2,e);a.lx=-1.15;a.rx=1.15;a.ly=a.ry=1.7;a.lz=a.rz=2.15;a.orl=-1.3*e;a.luzC=.42+.28*S(t*1.25);a.sor=.3;a.ox=a.oy=0};
// a cabeca manda os passos; o corpo faz. uma atividade pode ser largada no meio
const OLHOS={voce:[0,.05],cima:[.1,1.3],baixo:[0,-1],esquerda:[-1.25,.1],direita:[1.25,.1],numeros:null};
export const pequenos=()=>Object.keys(AC);
// lugares: a tela inteira e dele. X.local diz onde ele resolveu ficar
const anda3=(x,y,sc,v=2.4)=>{const L=lugar,d=Math.max(.5,Math.hypot(x-L.x,(y-L.y)*.8,(sc-L.s)*5)/v),dr=Math.sign(x-L.x),dx=Math.abs(x-L.x)>.8?1:0;return{desliza:[x,y,sc],lin:1,d,f:(a,t,k)=>{const e=ate(k,Math.min(.4,.3/d));a.pas=1.1*e;a.yaw=dr*1.05*dx*e;a.ox=dr*.6*dx;a.sq=1-.03*Math.abs(S(t*9));so(a,-1,1,2.3,2,.3+S(t*9)*.9);so(a,1,1,2.3,2,.3-S(t*9)*.9)}}};
// onde ele pode andar: no relogio, a tela toda; com a TV ligada, so o canto livre
const BA=()=>X.area=='canto'?{y:-3.72,s:.31,a:.24,b:.43,l:.19}:{y:CHAO,s:.5,a:-.42,b:.42,l:.24},naTela=x=>{const b=BA();return lim(x,b.a*LAR,b.b*LAR)},paraX=q=>{const b=BA();return LAR*mix(b.a,b.b,(lim(q,-1,1)+1)/2)};
function*desce(){const L=lugar,l=X.local,b=BA();if(l=='numero'){X.local='indo';yield{pulo:[naTela(L.x+um([-1,1])*.4),b.y,b.s],d:1}}else if(l&&l!='chao'){X.local='indo';yield anda3(naTela(L.x),b.y,b.s)}else if(Math.abs(L.y-b.y)>.05||Math.abs(L.s-b.s)>.03)yield{pulo:[naTela(L.x),b.y,b.s],d:1};X.local='chao'}
function*vaiPara(q){const L=lugar,n=q.onde,x=q.x==null?naTela(L.x):paraX(q.x),l=X.local||'chao',b=BA(),canto=X.area=='canto';if(canto&&(n=='numero'||n=='perto'))return;
if(n=='numero'){const c=CEL[lim(Math.round(q.n||1)-1,0,3)];if(!c)return;if(l!='chao'&&l!='numero')yield*desce();if(l!='numero'){const lado=L.x<c.x?-1:1,px=c.x+lado*.9;if(Math.abs(px-L.x)>.4)yield{ate:naTela(px),v:2.3};yield{d:.6,f:a=>{a.ox=-lado*.7;a.oy=1.2;a.bz-=.18;a.sob=.9}}}X.local='indo';yield{pulo:[c.x,c.y,.3],d:1,bate:()=>num(c.i,.9)};X.local='numero';X.num=c.i;yield{d:.9,f:(a,t,k)=>{const e=1-k;a.bx=S(t*13)*.2*e;so(a,-1,1,2.7,3.6+S(t*13)*e,.3);so(a,1,1,2.7,3.6-S(t*13)*e,.3)}};return}
if(l=='numero')yield*desce();X.local='indo';
if(n=='perto'){yield anda3(naTela(x)*.8,-6.1,1.35,2.6);X.local='perto'}
else if(n=='longe'){yield anda3(x,canto?-3.3:-2.75,b.l,1.9);X.local='longe'}
else if(n=='borda'){const d=!canto&&(q.x??1)<0?-1:1;yield anda3(d*(LAR/2-.15),b.y,b.s,2.6);X.local='borda';X.lado=d}
else if(n=='fora'){const d=!canto&&(q.x??1)<0?-1:1;yield anda3(d*(LAR/2+2.4),b.y,b.s,2.6);X.local='fora';X.lado=d}
else{yield anda3(x,b.y,b.s);X.local='chao'}}
function*passos(l){const L=lugar;X.fica='';for(const q of l){const s=q.s;if(q.a=='vai'){yield*vaiPara(q);X.fica='';continue}
if(q.a=='anda'){const l=X.local,x=paraX(q.x);if(l=='longe'||l=='perto'){yield anda3(x,L.y,L.s,l=='perto'?2.8:1.7);continue}if(l&&l!='chao'||Math.abs(L.y-BA().y)>.05)yield*desce();if(Math.abs(x-L.x)>.25)yield{ate:x,v:q.jeito=='correndo'?4.6:q.jeito=='devagar'?1.2:2.1,est:q.jeito=='devagar'?'sono':q.jeito=='feliz'?'feliz':''};continue}
if(q.a=='olha'){let p=OLHOS[q.onde];if(!p){const c=um(CEL.length?CEL:[{x:3}]);p=[lim((c.x-L.x)/3.4,-1.25,1.25),X.local=='numero'?-.9:.7]}const st=q.sentado;yield{d:s||2.5,f:(a,t,k)=>{a.ox=p[0]+ru(t,31)*.08;a.oy=p[1];const e=sm((t-.25)*2.2);a.tw+=p[0]*.5*e;a.bz-=p[1]*.13*e;a.sit=st?1:0}};continue}
if(q.a=='senta'){yield{d:s||12,f:a=>{a.sit=1}};X.fica='senta';continue}if(q.a=='fica'){yield{d:s||6,f:()=>{}};X.fica='';continue}
if(q.a=='dorme'){B.tem('zes');yield{d:s||40,dm:1,f:(a,t)=>dormeP(a,t,sm(t/2.4))};X.fica='dorme';continue}
if(AC[q.a]){const o={},A=AC[q.a];A.s?.(o);yield{d:o.D||R(A.d[0],A.d[1]),f:(a,t,k)=>A.f(a,t,k,o)};if(q.a!='joelhos')X.fica='';continue}
if(q.a=='pipoca'){X.pip=1;const se=a=>{a.sit=1;so(a,-1,1,1.02,1.45,2.5);so(a,1,1,1.02,1.45,2.5);a.oy=.4;a.ox=ru(X.rel*.8,9)*.7},T=X.rel+(s||30);while(X.rel<T){const l=um([-1,1]);yield{d:R(1,3.2),f:a=>{se(a);a.sor=.6}};yield{d:.75,f:(a,t,k)=>{se(a);so(a,l,1,mix(.45,.3,sm(k)),mix(2.35,3.65,sm(k)),2.5);X.grao2=k>.1?l:0;a.bo=k>.8?.6:0}};X.grao2=0;yield{d:1.2,f:(a,t)=>{se(a);a.bo=.14+.14*Math.abs(S(t*14));a.bw=.8;a.boc=1.4}}}X.pip=0;X.grao2=0;X.fica='senta';continue}
if(HI[q.a]&&X.area!='canto'){yield*desce();const g=HI[q.a][1](),t0=X.rel;for(;;){const n=g.next();if(n.done)break;yield n.value;if(s&&X.rel-t0>s){B.tira();NU.forEach(n=>{n.ax=0;n.al=0;n.ar=0});X.pip=X.grao2=X.escuro=X.raio=0;yield{d:.7,f:(a,t,k)=>{a.sob=.6;a.ox=.4}};break}}yield*desce();X.fica=''}}}
// larga o que esta fazendo; se estava no meio do caminho, volta para o chao
export const larga=()=>{if(!X.hist)return;para();if(!X.local||X.local=='chao'||X.local=='indo'){X.local='chao';const b=BA();vai(naTela(lugar.x),b.s,b.y)}};
export const compoe=(l,volta)=>{para();X.ac=null;X.fila=[];X.motivo='';X.agora='';X.hist={n:'mente',fz:0,g:passos(l),p:null,volta}};
export const roteiro=l=>{X.fila=[...l];X.ac=null},cena=c=>{para();X.cena=c;X.fica='';X.fila=[];X.ac=null;X.prox=1.2;X.tC=0};
export const falar=v=>{X.fala=v?{g:0,l:{x:2.3,y:2.5,z:1.2},r:{x:2.3,y:2.5,z:1.2},b:0,w:0,ale:v.ale??.7}:null};
export const toque=q=>{const g=performance.now(),dn=X.fica=='dorme'||X.hist?.p?.dm||X.cena=='dorme',perto=g-(X.tq||-1e9)<4500;X.tq=g;X.toques++;X.fica='';X.vont.sau=lim(X.vont.sau-.3,0,1);X.humor.ale=lim(X.humor.ale+.12,0,1.2);if(X.cena=='dorme'){faz('susto');return}if(X.hist)larga();else if(X.preso||X.local&&X.local!='chao'){roteiro([q=='cabeca'?'carinho':'cocegas']);return}if(dn){roteiro(['susto','carinho','boceja']);return}if(perto)roteiro(['caiRindo']);else roteiro([q=='cabeca'?um(['carinho','timido']):q=='barriga'?'cocegas':um(['pulinho','marcha']),'pegaDedo'])};
function alvo(t,dt){X.rel=(X.rel||0)+dt;const a={...N},c=X.cena,h=X.humor;X.tC=(X.tC||0)+dt;a.giro=0;
// respiracao e peso do corpo, sempre
const rs=S(t*(c=='dorme'?1.25:2.1));a.sq=1+rs*(c=='dorme'?.03:.013);a.ly+=rs*.05;a.ry+=rs*.05;a.bx=ru(t*.55,1)*.07;a.bz=ru(t*.45,2)*.045;a.tw=ru(t*.4,3)*.13;a.lx+=ru(t*.6,4)*.14;a.rx+=ru(t*.6,5)*.14;a.lz+=ru(t*.5,6)*.25;a.rz+=ru(t*.5,7)*.25;a.sor=.35+h.ale*.5;
// olhar: pula de um lugar para outro, e o corpo vai atras
const O=X.olho;O.t-=dt;if(X.dedo&&X.dedo.t>0){X.dedo.t-=dt;O.x=X.dedo.x;O.y=X.dedo.y;O.t=.3}else if(O.t<0){O.t=R(.5,2.6);if(Math.random()<.45){O.x=0;O.y=0}else{O.x=R(-1,1);O.y=R(-.55,.7)}}a.ox=O.x;a.oy=O.y;const seg=X.dedo&&X.dedo.t>0?1:.5;a.tw+=O.x*.42*seg;a.bz-=O.y*.12*seg;a.bx+=O.x*.06*seg;
// piscada
X.pis.t-=dt;if(X.pis.t<0)X.pis.t=Math.random()<.18?.28:R(1.4,5);if(X.pis.t<.11&&c!='dorme')a.abE=a.abD=0;
if(c=='dorme'){const e=sm(X.tC/2.6);a.sit=e;a.sono=e;a.abE=a.abD=X.tC>1.5?0:mix(1,.35,X.tC/1.5);a.bx=mix(a.bx,.2+S(t*.17)*.16,e);a.bz=.12*e+rs*.03;a.tw=.12*S(t*.13);a.lx=-1.15;a.rx=1.15;a.ly=a.ry=1.7;a.lz=a.rz=2.15;a.ox=a.oy=0;a.sor=.25;a.orl=-1.3*e;a.luzC=.45+.25*rs;const g=t%17;if(g<1.6){a.bo=.25*arco(g/1.6);a.bx+=.1*arco(g/1.6);a.rx+=.6*arco(g/1.6)}}
if(c=='pipoca'){a.sit=1;const p=3.1,k=(t%p)/p,b=k<.2?sm(k/.2):k<.38?1:k<.55?1-sm((k-.38)/.17):0,l=Math.floor(t/p)%2?1:-1;a.oy=.45+ru(t,8)*.2;a.ox=ru(t*.8,9)*.7;for(const m of[-1,1]){if(m==l)mao(a,m,mix(.45,.3,b),mix(2.35,3.65,b),mix(2.75,2.35,b));else mao(a,m,.95,1.5,2.75)}X.grao=b>.15&&k<.37?l:0;a.bo=k>.3&&k<.38?.7:k>.4&&k<.75?.14+.12*Math.abs(S(t*15)):0;a.bw=.8;a.sur=S(t*.37)>.8?.8:0;a.sob=a.sur;if(S(t*.29)>.86)a.fel=1}else if(!X.pip)X.grao=0;
if(c=='fraco'){a.sit=1;a.sq*=.93;a.sono=.75;a.tri=.35;a.sor=-.6;a.bz+=.2+.05*S(t*.8);a.oy=-.5;a.ly=a.ry=1.1;a.lx=-2.05;a.rx=2.05;a.orl=-1.5;a.luzC=.25+.2*(S(t*3)>0);if(t%6<.9)a.abE=a.abD=0}
if(c=='calor'){const q=S(t*13);mao(a,1,2.0+q*.35,4.6,1.5);a.bo=.4+.2*S(t*8);a.bw=.75;a.sor=-.1;a.sono=.45;a.boc=1.5;a.sq*=.96+S(t*8)*.012;a.bx-=.08;a.orl=-.8}
// falando: gestos sorteados na hora, no ritmo das palavras
if(X.fala){const F=X.fala;F.g-=dt;if(F.g<0){F.g=R(.38,.95);const p=()=>um([{x:2.7,y:R(2.6,3.6),z:R(.9,1.6)},{x:1.5,y:R(2.1,3),z:R(1.9,2.4)},{x:2.2,y:R(3.4,4.5),z:R(1,1.8)},{x:2.4,y:R(1.6,2.1),z:R(.5,1)}]);if(Math.random()<.45)F.l=F.r=p();else if(Math.random()<.5)F.l=p();else F.r=p();F.b=R(-.17,.17);F.w=R(-.32,.32)}
const L=X.letra.toLowerCase(),v=/[aáãâ]/.test(L)?[.95,1]:/[oóôõ]/.test(L)?[.75,.6]:/[eéê]/.test(L)?[.55,1.1]:/[ií]/.test(L)?[.35,1.2]:/[uú]/.test(L)?[.45,.5]:/[mbp]/.test(L)?[0,1]:/\w/.test(L)?[.28,.95]:[0,1];if(X.amp!=null)v[0]=X.amp*(.35+v[0]*.75);a.bo=v[0];a.bw=v[1];a.sor=.3+F.ale*.7;mao(a,-1,F.l.x,F.l.y,F.l.z);mao(a,1,F.r.x,F.r.y,F.r.z);a.bx+=F.b;a.tw+=F.w;a.bz+=v[0]*.05;a.sq+=v[0]*.025;a.sob=Math.max(0,S(t*2.3))*.5;a.ox*=.4;a.oy*=.4}
// acao da vez
if(X.hist)historia(a,dt);else if(!X.ac&&X.fila.length){const f=X.fila.shift();if(typeof f=='function')f();else if(typeof f=='number')X.ac={n:null,t:0,d:f};else faz(f)}
if(X.hist);else if(X.ac){const A=X.ac;A.t+=dt;if(A.t>=A.d)X.ac=null;else if(A.n)AC[A.n].f(a,A.t,A.t/A.d,A.o)}
else if(c=='ok'&&X.fica){if(X.fica=='senta')a.sit=1;else dormeP(a,t,1)}
if(X.local=='numero'){a.pend=1;a.bal=.6+.4*S(t*.9);if(!X.ac&&X.fica!='dorme')a.sit=1}if(X.local=='borda'){a.bx-=X.lado*.3;a.tw-=X.lado*.2}
if(c=='acorda'&&!X.ac&&!X.fila.length)roteiro([X.tC<2?'espreguica':um(['acena','acenaDuas','pulinho','boceja','continencia']),.5]);
if(c=='gol'&&!X.ac&&!X.fila.length)faz(um(['comemora','danca','pirueta','risada'].filter(n=>n!=X.ult.at(-1))));
// as vontades mudam com o tempo e com o horario
{const v=X.vont;v.cur=.6}
// humor anda devagar
h.ale=lim(h.ale+(.7-h.ale)*dt*.02,0,1.2);h.ene=lim(.35+X.vont.ene*.8-X.vont.son*.3+ru(t*.05,11)*.2,.2,1.1);h.cur=lim(.7+ru(t*.06,12)*.4,.2,1.1);return a}
// ---- corpo com molas ----
const cal=matchMedia('(prefers-reduced-motion:reduce)').matches?.35:1,DU={sq:44,ag:44,enc:24,lx:19,ly:19,lz:19,rx:19,ry:19,rz:19,bx:14,bz:15};
const A={...N},Ve=Object.fromEntries(Object.keys(N).map(k=>[k,0]));let M,lugar={x:0,s:.52,y:CHAO,X:0,S:.52,Y:CHAO,t:9},tg=0,ant0=[0,0],vPul=0,yy=0;
E.lugar=lugar;export const vai=(x,s,y=CHAO)=>{if(X.hist)return;if(Math.abs(lugar.X-x)<.01&&Math.abs(lugar.S-s)<.01&&Math.abs(lugar.Y-y)<.01)return;Object.assign(lugar,{t:0,arco:null,dx:lugar.x,ds:lugar.s,dy:lugar.y,X:x,S:s,Y:y})},poe=(x,s)=>{if(X.hist)return;Object.assign(lugar,{arco:null,x,s,y:CHAO,X:x,S:s,Y:CHAO,t:9})};
export const inicia=cv=>{M=monta(cv);B=brinquedos(M);E.K=B.K;HI=historias(E);{const v=[];M.ce.traverse(o=>{v.push([o,o.visible]);o.visible=true});M.re.compile(M.ce,M.cam);for(const[o,q]of v)o.visible=q}return M};const tm=V3(0,0,0),tv=V3(0,0,0);
export function passo(t,dt){const a=alvo(t,dt),L=lugar;let yP=0;
if(L.t<9){if(!L.arco)L.arco=arcoP(L.dx,L.dy,L.ds,L.X,L.Y,L.S,.8);L.t+=dt;L.arco.f(a,L.t,L);if(L.t>=L.arco.d){L.x=L.X;L.y=L.Y;L.s=L.S;L.t=9;L.arco=null}}

for(const k in N){let w=W[k];if(!w)continue;let z=Z[k]??.8;if(a.duro&&DU[k]){w=DU[k];if(k=='sq'||k=='ag')z=1}Ve[k]+=(w*w*(a[k]-A[k])-2*z*w*Ve[k])*dt;A[k]+=Ve[k]*dt}
const yN=a.y*cal;const v0=(yN-yy)/dt;yy=yN;A.y=yy;A.vy=v0;A.giro=a.giro;
// antenas: massa na ponta, presas por mola; sentem a dobra, o pulo e a freada
D.uB.value.set(A.bx,A.bz);D.uS.value=lim(A.sq,.6,1.35);D.uT.value=A.tw;const ac=lim((v0-vPul)/dt,-160,160);vPul=v0;
for(const n of M.ant){const b=dobra(tm.set(n.l*.68,6.02,.02)),q=dobra(tv.set(n.l*(1.1-A.orl*.1),6.02+.88+A.orl*.12,.05));n.b0=b.clone();if(!n.l0)n.l0=1;const f=[q.x-n.p.x,q.y-n.p.y,q.z-n.p.z];n.v.x+=(f[0]*210-n.v.x*7)*dt;n.v.y+=(f[1]*260-n.v.y*9-ac*.55)*dt;n.v.z+=(f[2]*210-n.v.z*7)*dt;n.p.addScaledVector(n.v,dt);const d=tv.copy(n.p).sub(b),l=d.length();n.p.copy(b).addScaledVector(d,lim(l,.6,1.25)/l)}
// passinhos
tg+=dt*9.5;fase+=dt*lim(passoV/(.66*L.s),5,13);B.passo(t,dt);for(const n of NU){n.v+=(-n.y*260-n.v*11)*dt;n.y+=n.v*dt;n.vx+=((n.ax-n.x)*300-n.vx*13)*dt;n.x+=n.vx*dt;n.l+=(n.al-n.l)*dt*6;n.vr+=((n.ar-n.r)*170-n.vr*13)*dt;n.r+=n.vr*dt}}
export function desenha(t,w,h){const m=M,L=lugar;m.raiz.position.set(L.x,L.y+A.y*L.s,0);m.raiz.scale.setScalar(L.s);m.raiz.rotation.y=A.giro+A.yaw-L.x*.035;const by=-A.sit*.62-A.ag;m.G.position.y=by;
for(const b of m.br){const c=b.l<0?'l':'r',s=dobra(V3(b.l*1.82,3.45,.05)),e=dobra(V3(A[c+'x'],A[c+'y'],A[c+'z'])),d=e.clone().sub(s),C=lim(d.length(),2.25,3.15);let n=d.length();if(n>C){e.copy(s).addScaledVector(d,C/n);n=C}const f=Math.sqrt(Math.max(0,C*C-n*n))*.34,q=V3(b.l*.7,-.75,.3),u=d.clone().normalize();q.addScaledVector(u,-q.dot(u)).normalize();const mei=s.clone().add(e).multiplyScalar(.5).addScaledVector(q,f*2),P=[];
const nn=Math.max(n,1.2);for(let i=0;i<=16;i++){const rr=.42/nn,k=i<11?i/11*(1-rr):1-rr*(1-Math.sin((i-11)/5*PI/2)),p=s.clone().multiplyScalar((1-k)**2).addScaledVector(mei,2*k*(1-k)).addScaledVector(e,k*k),r=raio(p.y)+.27,o=Math.hypot(p.x,p.z);if(k>.2&&o<r&&o>.01){const j=mix(1,r/o,sm((k-.2)/.25));p.x*=j;p.z*=j}P.push(p)}for(let v=0;v<3;v++)for(let i=2;i<11;i++)P[i].multiplyScalar(.5).addScaledVector(P[i-1],.25).addScaledVector(P[i+1],.25);b.t.faz(P);b.P=P;const dir=P[13].clone().sub(P[9]).normalize(),la=V3(-b.l,0,.5);la.addScaledVector(dir,-la.dot(dir)).normalize();b.d.position.copy(P[10]).addScaledVector(la,.36).addScaledVector(dir,.1);b.d.quaternion.setFromUnitVectors(V3(0,1,0),dir.clone().addScaledVector(la,.6).normalize())}
for(const n of m.ant){const b=n.b0,d=n.p.clone().sub(b),q=b.clone().add(V3(n.l*.02,d.length()*.55,0).addScaledVector(d,.12)),P=[];for(let i=0;i<=10;i++){const k=i/10;P.push(b.clone().multiplyScalar((1-k)**2).addScaledVector(q,2*k*(1-k)).addScaledVector(n.p,k*k))}n.t.faz(P);n.b.position.copy(n.p)}
for(const p of m.pes){const pa=Math.max(0,S(tg+(p.l<0?0:PI)))*A.pas*.42,noar=A.y>.02||(L.t<9&&L.y>CHAO+.02),ar=noar?1:0,ki=p.l<0?A.peE:A.peD,vv=noar?lim((A.y>.02?A.vy:0)*.045,-.35,.6):0,f=fase+(p.l<0?0:PI),w=A.and,x=p.l*mix(.86,1.12,A.sit)*(1+A.abre*.7),z=mix(.32,1.45,A.sit)-S(f)*.82*w+ki*1.75-A.enc*.1,y=pa+ki*.95+A.enc*.5-ar*(1-A.enc)*.1+Math.max(0,-Math.cos(f)*-1)*.42*w-A.pend*(A.sit>.4?.95:.35);const bl=A.bal*S(t*4.2+(p.l<0?0:PI))*.45;p.g.position.set(x,y+A.sit*.5,z+bl*.6);p.g.rotation.set(-A.sit*1.05*(1-A.pend*.75)+vv+A.enc*.25-ki*.35-pa*.3+S(f)*.35*w-bl,p.l*(.16+A.sit*.12),0);const s=dobra(V3(p.l*.78,1.05,0)).add(V3(0,by,0)),e=V3(0,.4,-.22).applyEuler(p.g.rotation).add(p.g.position),d=e.clone().sub(s),l=d.length();p.per.position.copy(s).addScaledVector(d,.5);p.per.scale.set(1,l+.1,1);p.per.quaternion.setFromUnitVectors(V3(0,1,0),d.normalize())}
const pc=X.cena=='pipoca'||!!X.pip;if(X.pip)X.grao=X.grao2||0;m.pip.visible=pc;if(pc)m.pip.position.copy(dobra(V3(0,1.45,2.75)));m.grao.visible=!!X.grao;if(X.grao){const b=m.br[X.grao<0?0:1];m.grao.position.copy(b.P[16]).add(V3(-X.grao*.12,.12,.2))}
B.desenha(t);const pu=.75+.35*Math.max(0,S(t*2.6))**6+.2*Math.max(0,S(t*2.6-.9))**8;m.mC.emissiveIntensity=pu*A.luzC*1.1;m.hC.position.copy(dobra(V3(0,1.92,raio(1.92)+.35)));m.hC.scale.setScalar(1.5+pu*.5);m.hC.material.opacity=.5*pu*A.luzC;m.som.material.opacity=.32*lim(1-A.y/2.4,.15,1);m.som.scale.setScalar(lim(1+A.y*.1,1,1.4));
const E={};for(const k of['ox','oy','abE','abD','fel','tri','bra','sono','sur','sob','boc','sor','bo','bw','perto','esp','lin','inf'])E[k]=A[k];E.ox=lim(E.ox,-1.3,1.3);E.oy=lim(E.oy,-1.2,1.3);E.bo=Math.max(0,E.bo);E.lin=Math.max(0,E.lin);E.inf=lim(E.inf,0,1.2);E.gir=t*9;E.abE=Math.max(0,E.abE);E.abD=Math.max(0,E.abD);rosto(m.rk.getContext('2d'),E);m.rt.needsUpdate=true;
if(m.w!=w||m.h!=h||m.q!=X.qual){m.q=X.qual;m.w=w;m.h=h;m.re.setPixelRatio(Math.min(X.qual||3,devicePixelRatio||1));m.re.setSize(w,h,false);m.cam.aspect=w/h;m.cam.position.set(0,.1,8/2/Math.tan(8*PI/180));m.cam.updateProjectionMatrix()}
m.re.toneMappingExposure+=((X.cena=='dorme'?.34:mix(X.noite?.72:1,.36,X.escuro||0))+(X.raio||0)*2.2-m.re.toneMappingExposure)*(X.raio?.5:.04);m.re.render(m.ce,m.cam)}
export const pose=()=>({A,lugar});
