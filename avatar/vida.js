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
const N={y:0,yaw:0,bx:0,bz:0,tw:0,sq:1,sit:0,lx:-2.42,ly:1.42,lz:.4,rx:2.42,ry:1.42,rz:.4,ox:0,oy:0,abE:1,abD:1,fel:0,tri:0,bra:0,sono:0,sur:0,sob:0,boc:.75,sor:.6,bo:0,bw:1,perto:0,orl:0,peE:0,peD:0,pas:0,luzC:1,and:0,pend:0,bal:0,abre:0,ag:0,enc:0,duro:0,esp:0,lin:0,inf:0,dei:0,dy:0};
const W={y:0,yaw:7,bx:7.5,bz:8,tw:8,sq:15,sit:7,lx:10,ly:10,lz:10,rx:10,ry:10,rz:10,ox:22,oy:22,abE:34,abD:34,fel:20,tri:12,bra:14,sono:9,sur:16,sob:16,boc:6,sor:14,bo:34,bw:26,perto:9,orl:9,peE:24,peD:24,pas:9,luzC:9,and:10,pend:9,bal:8,abre:14,ag:16,enc:15,esp:30,lin:18,inf:16,dei:5,dy:6},Z={sq:.4,bx:.62,bz:.62,tw:.72,lx:.6,ly:.6,lz:.68,rx:.6,ry:.6,rz:.68,abE:.9,abD:.9,bo:.9,bw:.9,fel:.9,sit:.75,yaw:.78};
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
let HI={},B=null,passoH=null,saco=[];const E={base:()=>BA(),cabe:x=>naTela(x),AC,X,so,K:null,lugar:null,num,cel:()=>CEL,r:()=>LAR,tem:(n,o)=>B.tem(n,o),tira:(...l)=>B.tira(...l.filter(x=>!X.segura?.includes(x))),luz:(i,v)=>NU[i].al=v,lado:(i,v,solta)=>{NU[i].ax=v;if(solta)NU[i].vx-=NU[i].x*22},torto:(i,v)=>NU[i].ar=v,passo:()=>X.vont.son>.7?1.15:X.vont.ene>.85?3.6:2};
export const nomes=()=>Object.entries(HI).map(([k,v])=>[k,v[0]]);
export const vive=(n,o={})=>{const d=DESEJOS[n];if(d){X.memo.push(n);if(X.memo.length>24)X.memo.shift();X.depois=d.p;X.motivo=d.m;for(const k in d.e)X.vont[k]=lim(X.vont[k]+d.e[k],0,1)}X.agora=HI[n][0];X.hist={n,fz:Math.random(),g:HI[n][1](),p:null,volta:o.volta};X.ac=null;X.ult2=n};
export const para=()=>{if(!X.hist)return;X.hist=null;X.deit=0;X.naCama=0;X.segura=null;B.tira();NU.forEach(n=>{n.ax=0;n.al=0;n.ar=0});X.pip=0;X.grao2=0;X.escuro=0;X.raio=0;X.prox=1};
function historia(a,dt){const h=X.hist,L=lugar;let p=h.p;if(!p||p.t>=p.d){const n=h.g.next();if(n.done){const v=h.volta;para();if(v)v();return}p=h.p={...n.value,t:0};p.x0=L.x;p.y0=L.y;p.s0=L.s;if(p.ate!=null){p.d=Math.max(.05,Math.abs(p.ate-L.x)/p.v)}if(p.pulo){p.arco=arcoP(L.x,L.y,L.s,...p.pulo,p.folga??(p.pulo[1]>L.y+1?.55:1));p.d=p.arco.d}if(p.desliza)p.x1=p.desliza;p.i?.()}
p.t+=dt;const k=lim(p.t/p.d,0,1);if(p.ate!=null){const d=Math.sign(p.ate-p.x0);L.x=mix(p.x0,p.ate,k);L.X=L.x;const c=p.v>3;if(p.d>.1){const vi=lim(p.t/.22,0,1),fi=lim((p.d-p.t)/.2,0,1);a.yaw=d*1.12*vi*Math.max(.25,fi);a.and=c?1.3:1.05;a.ox=d*.6;const f=S(fase);so(a,-1,1,2.3,2,.3+f*1.35*d*-1*(d));so(a,1,1,2.3,2,.3-f*1.35*d*-1*(d));const es=p.est||(X.vont.son>.72?'sono':p.v<3&&X.vont.ene>.7&&h.fz>.6?'feliz':'');if(es=='sono'){a.and=.45;a.sono=.75;a.abE=a.abD=S(fase*.5)>.75?0:.6;a.bz+=.12+.1*Math.abs(S(fase*.5));a.bx+=S(fase*.5)*.14;so(a,-1,1,2.2,1.2,.5);so(a,1,1,2.2,1.2,.5);a.orl=-1.2;a.sor=0}else if(es=='feliz'){a.y=Math.abs(S(fase))*.55;a.enc=.4*Math.abs(S(fase));so(a,-1,1,2.7,3.8+S(fase)*.7,.4);so(a,1,1,2.7,3.8-S(fase)*.7,.4);a.sor=1;a.bx+=S(fase)*.13;a.fel=S(fase*.3)>.2?1:0}else if(c){a.bz+=.12;a.sq=.97+Math.abs(S(fase))*.05}else a.sq=1-.03*Math.abs(S(fase))}passoV=p.v}
if(p.arco){const F=p.arco.f(a,p.t,L);L.X=L.x;L.Y=L.y;L.S=L.s;if(F=='pos'&&!p.caiu){p.caiu=1;p.bate?.()}}
if(p.x1){let q=k;const s=p.cai?q*q:p.lin?q:sm(q);L.x=L.X=mix(p.x0,p.x1[0],s);L.y=L.Y=mix(p.y0,p.x1[1],s);L.s=L.S=mix(p.s0,p.x1[2],s)}
p.f?.(a,p.t,k)}
let fase=0,passoV=2;
export const SONO={
lado(a,t){const r=S(t*1.25);a.dei=-1.42;a.dy=1.72;a.sq=1+r*.03;a.abE=a.abD=0;a.lx=-.9;a.rx=.7;a.ly=2.5;a.ry=2.9;a.lz=2.5;a.rz=2.4;a.orl=-1.2;a.luzC=.42+.28*r;a.sor=.45;a.bw=.5;a.peE=.12;a.peD=.2+.05*r},
bolinha(a,t){const r=S(t*1.25);a.sit=1;a.ag=.25;a.bz=.3+r*.02;a.sq=.93+r*.03;a.abE=a.abD=0;a.lx=-.8;a.rx=.8;a.ly=a.ry=2.3;a.lz=a.rz=2.6;a.orl=-1.6;a.luzC=.42+.28*r;a.sor=.5;a.boc=1.2}};
// ===== atividades com ramificacao: a espinha e a mesma, o jeito depende de como ele esta =====
// J: como ele esta agora. son, ene, ale de 0 a 1; pressa; tom que a cabeca mandou
// son sono, ene energia, ale alegria, pre pressa, cuid cuidado, ten tensao, car carencia, ted tedio, exc empolgacao do momento
const J0={son:.4,ene:.6,ale:.6,pre:.2,cuid:0,ten:.1,car:.3,ted:.3,exc:.2};let J={...J0},CAM={};try{const c=JSON.parse(localStorage.getItem('moto-jeitos2')||'{}');if(c&&typeof c=='object')CAM=c}catch{}
const prende=()=>{for(const k in J)J[k]=lim(+J[k]||0,0,1)};
export const jeito=o=>{for(const k in o)if(k in J0&&o[k]!=null)J[k]=o[k];prende()};export const corpoJ=()=>{passa();return{...J}};
// o que acontece na casa, e o fim de cada animacao, mexem no que ele sente
export const sente=o=>{passa();for(const k in o)if(k in J0)J[k]+=o[k];prende()};
let tJ=Date.now(),relJ=0;const passa=()=>{const n=Date.now()+0,d=Math.max(0,(X.rel>relJ&&X.hist?X.rel-relJ:(n-tJ)/1000));tJ=n;relJ=X.rel||0;const v=(k,b,s)=>J[k]=b+(J[k]-b)*Math.exp(-d/s);v('exc',.15,28);v('ten',.08,150);v('pre',.15,300);J.ted=lim(J.ted+d/2400,0,1)};
const trilha=[];export const caminho=()=>trilha.join(' > ');
// de que sentimento nasce cada jeito (positivo: puxa quando esta alto; negativo: puxa quando esta baixo)
const DE={cheira:{ale:.6,ted:-.3,pre:-.5},arrasta:{son:1.2,ene:-.7},lembra:{exc:.5,ene:.6,son:-.3},tropeca:{son:.6,pre:.8,exc:.4,cuid:-1},direto:{pre:1,ten:.3,son:.3,ted:-.2},paranumero:{ted:.6,pre:-.8,ene:-.2},ali:{pre:.8,ten:.2},senta:{son:.6,ene:-.7,exc:-.4},passeando:{ene:.7,ted:.6,ale:.3},sopra:{cuid:.9,ten:.4,pre:-.7},devagar:{pre:-.6,son:.4,ale:.2},voce:{car:1,ale:.3},devez:{pre:.9,exc:.6},derrama:{pre:.7,son:.4,cuid:-1},eletrico:{ene:.9,exc:.6,son:-.5},suspira:{ene:-.7,ale:-.4,car:.3},orgulho:{ale:.9,ene:.3,ten:-.3},
sorri:{ale:1,ten:-.4},resmunga:{ten:1,ale:-.7},vira:{ten:.3,ted:.5,ene:.4},ronca:{son:.8,ene:-.7},perna:{exc:.9,ene:.6},umolho:{ten:.8,car:.3},maiscinco:{son:1,ene:-.6},perdido:{ted:.4,son:.4,exc:-.3},afofa:{cuid:.6,ten:.3,pre:-.4},pula:{ale:.7,ene:.9,son:-.7},quica:{ene:.8,ale:.6},boceja:{son:1,ted:.4,exc:-.6},largado:{ene:-.8,ten:-.5},maonabarriga:{ale:.4,ten:-.3},cabeca:{ale:.6,ted:.4},espia:{ten:.8,exc:.3,car:.3},mexe:{ted:.7,ene:.4},fantasma:{ale:.9,ene:.7,ten:-.6},escorrega:{son:.8,ene:-.5},luta:{exc:.6,ene:.4},apaga:{son:.9,ene:-.6},procura:{ted:.5,ten:.4,pre:-.3},olhavoce:{car:.9,ted:.2},ajeita:{cuid:.6,ten:.4,pre:-.4},nada:{pre:.7,ted:-.2},cansa:{ene:-1,son:.5},coca:{ted:.6,ten:.3},balanca:{son:1.1,ene:-.4},cama:{son:.9,ene:-.4,ten:-.3},pufe:{ale:.4,ted:.6,son:-.4},cabaninha:{ten:1,ale:.3,car:-.3},beirada:{car:.9,pre:.4,ted:.2},
pe:{ene:.7,exc:.9,son:-.7},pipoca:{ale:.7,ted:.3,ten:-.3},almofada:{ten:.8,car:.8,son:.3},
gargalha:{exc:1.1,ale:.5},bate:{exc:.7,ene:.5},aponta:{car:.6,exc:-.2},segura:{exc:-.5,ten:.4},lagrima:{exc:1.4,ene:-.6},dedos:{ten:1.1,exc:.2},pulo:{ten:.7,exc:.9,ene:.4},encolhe:{ten:1,ene:-.6},enxuga:{exc:.8,ale:-.6},soluca:{ale:-1,exc:.6},coracao:{car:.8,exc:-.3},disfarca:{ten:.5,car:-.5},vai:{exc:.8,ene:.7},agonia:{ten:1.1},reclama:{ale:-.9,exc:.5},reza:{ten:.8,exc:-.4},punho:{ale:1,exc:.7},desvia:{exc:.7,ene:.6},socos:{exc:1.2,ene:.8},gruda:{ten:.7,exc:.1},uau:{exc:.6,ale:.5,ten:-.2},prende:{ten:1},queixo:{exc:-.5,ted:-.2},inclina:{ted:.3,exc:-.3,car:.2},anota:{ene:.4,exc:.2,ted:-.6},entende:{exc:.7,ale:.5},perto:{ted:-.6,exc:.4},mostra:{car:.7,exc:.5},ombros:{exc:.3,ale:.5},maos:{exc:1.1,ene:.7},palmas:{ale:.8,exc:.4},fecha:{exc:-.5,ene:-.4,ten:-.3},mic:{exc:.7,ale:.4},nota:{exc:1.2,ene:.4},cantarola:{exc:-.6,ene:-.2},concorda:{ale:.6,ted:-.4},discorda:{ale:-.8,ten:.4},orelha:{ted:-.5,exc:-.2},eita:{exc:.8,ten:.3},longe:{ted:.9,son:.3},suspiro:{car:.6,exc:-.2},timido:{car:-.2,ten:.5,exc:.3},abraco:{car:1.1},bochecha:{ale:.6,exc:.2},barriga:{exc:-.3,ene:-.3},lambe:{ale:.6,exc:.4},pega:{exc:.8,ene:.4},tamborila:{ted:.7,ene:.4},teto:{ted:.9,exc:-.4},pesca:{son:1.2,ene:-.6},espreguica:{son:.6,ene:-.3,ted:.3},segue:{ted:-.4,exc:.2},esse:{exc:.8,ale:.6},nao:{ale:-.8,ted:.4},impaciente:{ted:1,pre:.6}};
// o que cada jeito deixa nele depois
const DEIXA={gargalha:{exc:.25,ale:.12,ene:-.06},bate:{exc:.2,ene:-.05},aponta:{exc:.25,car:-.1},segura:{exc:.4},lagrima:{exc:-.55,ene:-.05,ale:.06},dedos:{ten:-.25,exc:.15},pulo:{ten:.15,exc:-.4,ene:-.08},encolhe:{ten:-.2,ene:.1,car:.12},espia:{ten:-.25,exc:.2},procura:{car:-.2,ten:-.15},enxuga:{exc:-.35,ale:.12},soluca:{exc:.15,car:.18,ale:.08},coracao:{car:-.3,exc:.25},disfarca:{ten:-.3,ale:-.08,exc:.2},vai:{exc:.2,ten:.2,ene:-.08},agonia:{ten:-.25,ale:-.12},reclama:{ale:.25,ten:.2,exc:-.2},reza:{ten:-.35,exc:.35,ale:.1},punho:{exc:-.35,ene:-.05},desvia:{exc:.25,ten:.15,ene:-.05},socos:{exc:-.5,ene:-.15},gruda:{exc:.3,ten:.15},uau:{exc:-.2,ten:.2},prende:{ten:-.45,exc:.3},queixo:{exc:.3,ted:-.05},inclina:{exc:.3,ted:-.12},anota:{exc:.2,ene:-.15,ted:.12},entende:{exc:-.4,car:.15,ale:.05},perto:{exc:-.15,ted:.12,car:.1},mostra:{car:-.4,exc:-.2},cabeca:{exc:.25,ene:-.03},ombros:{exc:.25,ene:-.05},maos:{exc:-.3,ene:-.08,ale:.05},palmas:{exc:.15,ale:.04,ene:-.04},fecha:{exc:.3,ene:.12},mic:{exc:.3,ene:-.05},nota:{exc:-.6,ene:-.08},cantarola:{exc:.35,ene:.05},concorda:{ale:-.12,exc:.12,ted:.06},discorda:{ale:.2,exc:.1},orelha:{exc:.3,ted:.08},eita:{exc:-.35,ted:-.1},longe:{ted:-.35,exc:.1},suspiro:{car:-.2,exc:.25},timido:{ten:-.3,car:.15},abraco:{car:-.4,ale:.05},bochecha:{ale:-.08,exc:-.15,car:.2},barriga:{exc:.3},lambe:{exc:.25,ale:-.1},pega:{exc:-.45,ale:-.06},boceja:{son:-.12,ted:-.05,exc:.1},tamborila:{ted:-.2,exc:.12},teto:{ted:-.25,exc:.2},pesca:{son:-.25,exc:.3},olhavoce:{car:-.35,ted:.05},suspira:{ene:.12,ale:.12,ted:-.05},espreguica:{son:-.25,ene:.12},segue:{exc:.2,ted:.1},esse:{exc:-.35},nao:{ale:.2,ted:.12},impaciente:{ted:-.25,pre:-.2,ale:-.05},pula:{exc:.2,ene:-.1},orgulho:{ale:.08,car:-.1},cansa:{ene:.15,son:.05},tropeca:{ten:.2,pre:-.3,cuid:.3},derrama:{cuid:.5,ale:-.15,ten:.15},eletrico:{ene:.1,son:-.2},arrasta:{ene:.05},lembra:{exc:.15},sorri:{ale:.1},resmunga:{ten:-.3,ale:.1},vira:{ten:-.1,ted:-.2},ronca:{ene:.15,son:-.1},perna:{exc:-.5},voce:{car:-.35},devagar:{pre:-.1},devez:{pre:-.2,exc:.2},fantasma:{ale:.05,ene:-.1},mexe:{ted:-.2},luta:{exc:-.3},afofa:{cuid:-.1}};
// nada de sorteio: vence o jeito que mais combina com o que ele sente agora. o que ele acabou de fazer enjoa e volta a dar vontade com o tempo
let novo=false;const ramo=(no,l)=>{passa();const u=CAM[no]&&typeof CAM[no]=='object'&&!Array.isArray(CAM[no])?CAM[no]:{},ag=Date.now()/1000,cl=no.startsWith('tv-')&&no!='tv-pose',rg=cl?X.rel:ag;let e=l[0][0],m=-9;for(const[n,p]of l){let v=cl?.6:lim(p,0,1.4)*.6+.2;if(p<=0)continue;for(const k in DE[n]||{})v+=DE[n][k]*(J[k]-.45)*.9;const q=u[n],d=q==null?1e9:cl?rg-q<0?1e9:rg-q:Math.max(0,rg-q);v-=(cl?1.1:.75)*Math.exp(-d/(cl?26:2400));if(v>m){m=v;e=n}}
u[e]=rg;CAM[no]=u;if(!cl)try{localStorage.setItem('moto-jeitos2',JSON.stringify(Object.fromEntries(Object.entries(CAM).filter(([k])=>!k.startsWith('tv-')||k=='tv-pose'))))}catch{}
for(const k in DEIXA[e]||{})J[k]+=DEIXA[e][k];prende();trilha.push(e);novo=true;return e};
// sem corte seco: antes de um jeito novo ele termina o gesto amortecendo, olha em volta e respira, sem largar o que tem na mao
function*liso(g){let u=null;for(;;){novo=false;const r=g.next();if(r.done)return r.value;const w=r.value;if(novo&&u&&u.f&&!w.pulo&&!w.dm&&!u.dm&&!X.naCama){const p=u,lado=J.car>.55?0:J.ten>.5?-1:.6,td=p.d||0,d=.55+J.son*.45-J.pre*.25+(1-J.exc)*.15;yield{d:Math.max(.35,d),f:(a,t,k)=>{p.f(a,td,1);const e=sm(k*1.6);a.ox=mix(a.ox,lado,e*.7);a.oy=mix(a.oy,.15,e*.6);a.sq*=1+.028*S(k*PI);a.sob=Math.max(a.sob||0,.15)}}}
novo=false;yield w;u=w.f&&!w.desliza&&!w.pulo?w:null}}
const v1=(d,q=.22)=>d*(1-q+Math.random()*q*2)*(1+J.son*.35-J.pre*.3),pe=(d,f,o={})=>({d:v1(d),f:(a,t,k)=>{a.sono=Math.max(a.sono,J.son*.55-.1);a.abE=Math.min(a.abE,1.15-J.son*.55);a.abD=Math.min(a.abD,1.15-J.son*.55);a.orl-=J.son*.8;f?.(a,t,k)},...o}),ges=n=>{const o={},A=AC[n];A.s?.(o);return pe(o.D||R(A.d[0],A.d[1]),(a,t,k)=>A.f(a,t,k,o))},pausa=(d=.7)=>{const x=R(-1,1),y=R(-.3,.6);return pe(d,a=>{a.ox=x;a.oy=y})};
const vaA=(x,f)=>{const L=lugar;return Math.abs(x-L.x)>.2?[{ate:x,v:mix(2.3,1.15,J.son)+J.pre*2.2,est:J.son>.6?'sono':J.ale>.75&&J.ene>.5?'feliz':'',f}]:[]};
const tropeca=function*(f){const d=lugar.x<0?1:-1;yield{d:.38,f:(a,t,k)=>{a.duro=1;a.bz+=.75*b(k);a.sur=1.2;a.bo=.5;a.sob=1;a.ag=.25*b(k);a.peD=.6*b(k);f?f(a,t,k):(so(a,-1,1,2.6,4,1.4),so(a,1,1,2.6,4,1.4))}};yield pe(.9,(a,t,k)=>{a.bx=S(t*13)*.18*(1-k);a.sur=.7*(1-k);f?f(a,t,k):(so(a,-1,1-k,2.7,3.6+S(t*13)*.8,.3),so(a,1,1-k,2.7,3.6-S(t*13)*.8,.3))});yield pe(1,(a,t)=>{a.ox=-d*.9;a.oy=-1;a.tw-=d*.4;a.bra=.3;a.sor=-.2;f?.(a,t,0)})},b=k=>S(lim(k,0,1)*PI);
// a casinha dele fica fora da tela: ele sai, pega, volta com a coisa na mao e depois leva de volta
const FORA=()=>LAR/2+2.2;function*sai(l,f){yield*vaA(l*FORA(),f);yield{d:v1(1.1),f:()=>{}}}
const canto=()=>naTela(R(-5.5,5.5));
// ---------- cafe ----------
function*cafe(){const c={};
const v=ramo('cafe-vontade',[['cheira',.6+J.ale*.5],['arrasta',J.son*1.3],['lembra',.55]]);
if(v=='cheira'){yield pe(1.6,(a,t,k)=>{a.ox=-1;a.oy=.6;a.bz-=.12;a.tw-=.35;a.boc=.4;a.inf=.35*Math.abs(S(t*5));a.sob=.7;a.orl=.8})}else if(v=='arrasta'){yield ges('boceja');yield pe(1.2,(a,t)=>{so(a,1,1,.7,4.6+S(t*8)*.16,2.15);a.abD=.1;a.bx+=.12})}else{yield pe(.6,a=>{a.sur=.7;a.sob=1.1;a.orl=1.3;a.oy=.8});yield pe(.8,a=>{a.ox=-1.1;a.tw-=.4;a.sor=1})}
yield*desce();const E1=X.esc||{},lad=ladoQ(E1);c.mesa=lad*FORA();const meio=lugar.x*.4+c.mesa*.35;
if(Math.abs(lugar.x-c.mesa)>4&&(J.son>.65||J.pre>.6)&&ramo('cafe-ida',[['tropeca',.5+J.son*.5+J.pre*.4-J.cuid*.8],['direto',.65]])=='tropeca'){yield*vaA(meio);yield*tropeca()}else if(J.ale>.55&&J.pre<.4&&ramo('cafe-ida',[['paranumero',.6],['direto',.6]])=='paranumero'){yield*vaA(meio);yield pe(1.6,(a,t)=>{a.ox=lad*.4;a.oy=1.2;a.bz-=.2;a.sob=.8;a.sor=1;so(a,1,1,2.1,4.6+S(t*5)*.2,1)});num(um([0,1,2,3]),.12)}
yield*sai(lad);B.tem('xicara',{vira:0});const X2=B.K.xicara.o,seg=(a,x=.62,y=2.55,z=2.65)=>{so(a,1,1,x,y,z);so(a,-1,1,x+.15,y-.1,z-.1)};
yield*vaA(E1.x!=null?paraX(E1.x):naTela(lad*R(1.5,5)),(a,t)=>seg(a,.6,2.55+S(t*9)*.05));
// onde ele toma
const onde=['ali','senta','passeando'].includes(E1.como)?E1.como:ramo('cafe-lugar',[['ali',.5+J.pre*.6],['senta',.5+J.son*.4],['passeando',.35+J.ale*.3]]);
if(onde=='senta'){yield pe(.7,(a,t,k)=>{a.sit=sm(k);seg(a)})}
if(onde=='numero'){const e=CEL[um([0,1])];yield*vaA(e.x-.4,(a,t)=>seg(a,.6,2.5));yield pe(.8,a=>{seg(a);a.oy=1.2;a.bz-=.15;a.sob=1});yield{d:.9,f:(a,t,k)=>{const q=sm(k*1.5);so(a,1,1,mix(.62,.75,q),mix(2.6,6.6,q),mix(2.6,.6,q));so(a,-1,1,mix(.8,.75,q),mix(2.5,6.6,q),mix(2.6,.6,q));a.oy=1.1;X2.cab=sm((k-.35)*2.2);a.sq=.97}};X2.cab=1;yield pe(.6,a=>{a.oy=1.2;a.sob=.8;a.sor=.6;so(a,-1,1,2.5,3.4,.4);so(a,1,1,2.5,3.4,.4)});yield*escala(e);yield{d:.9,f:(a,t,k)=>{const q=sm((k-.5)*2.4);a.sit=1;so(a,1,1,mix(.75,.62,q),mix(6.6,2.6,q),mix(.6,2.6,q));so(a,-1,1,mix(.75,.8,q),mix(6.6,2.5,q),mix(.6,2.6,q));X2.cab=1-sm((k-.4)*2.4);a.oy=.9*(1-q)}};X2.cab=0}
if(onde=='passeando')yield*vaA(naTela(lugar.x-lad*R(3,6)),(a,t)=>seg(a,.6,2.6));
const st=a=>{if(onde=='senta'||onde=='numero')a.sit=1};let queimou=false;
// sopra, cheira ou vai direto
const sp=ramo('cafe-sopro',[['sopra',.6+J.cuid*.8-J.pre*.4],['cheira',.45+J.son*.4],['direto',.25+J.pre*1.1-J.cuid*.6]]);
if(sp=='sopra')for(let i=0;i<um([1,2,3]);i++){yield pe(.5,(a)=>{st(a);seg(a);a.inf=.5;a.bz-=.06});yield pe(.9,(a,t)=>{st(a);seg(a,.6,2.95,2.75);a.inf=.8;a.bo=.2;a.bw=.35;a.sor=0;a.bz+=.16;a.oy=-.9})}
if(sp=='cheira')yield pe(1.8,(a,t,k)=>{st(a);seg(a,.55,3.0,2.6);a.abE=a.abD=k<.8?0:.8;a.bz+=.05-.14*k;a.sq=1+.05*sm(k);a.sor=1;a.orl=.4});
const gole=function*(d,olho){yield pe(d,(a,t,k)=>{st(a);const e=sm(Math.min(k*4,(1-k)*4));X2.vira=e;seg(a,.55,mix(2.7,3.75,e),2.6);a.abE=a.abD=olho?.8:e>.5?0:.8;if(olho){a.ox=0;a.oy=.05}a.bz-=.1*e});X2.vira=0};
yield*gole(sp=='direto'?.7:1);
if(sp=='direto'||J.pre>.7&&sp!='sopra'){queimou=true;X.cuidado=1;yield pe(.4,a=>{st(a);seg(a,.7,3,2.7);a.duro=1;a.sur=1.3;a.sob=1.4;a.sor=0;a.orl=1.7});yield pe(1.5,(a,t)=>{st(a);so(a,1,1,1.7,2.3,2.3);so(a,-1,1,1.05+S(t*26)*.35,4,2.6);a.lin=1.3;a.bo=.6;a.boc=1.7;a.pas=1;a.tw+=S(t*12)*.1;a.sob=1});yield pe(1.2,(a,t)=>{st(a);seg(a,.6,2.95,2.75);a.inf=1;a.bo=.2;a.bw=.35;a.bz+=.17;a.oy=-.9;a.bra=.35})}
const be=ramo('cafe-bebe',[['devagar',.55+J.son*.5],['voce',.5+J.ale*.4],['devez',.2+J.pre*.9+J.ene*.2]]);
if(be=='devagar'){for(let i=0;i<um([2,3]);i++){yield*gole(1.6);yield pe(R(1.2,2.6),(a,t)=>{st(a);seg(a);a.ox=S(t*.7)*.8;a.oy=.25;a.sor=.8;a.abE=a.abD=.75})}}else if(be=='voce'){yield*gole(2.1,1);yield pe(1.3,a=>{st(a);seg(a);a.ox=0;a.oy=0;a.sor=1;a.sob=.6;a.fel=1});yield*gole(1.4,1)}else{yield pe(2.1,(a,t,k)=>{st(a);const e=Math.min(1,k*3);X2.vira=e*1.25;seg(a,.5,3.85,2.5);a.abE=a.abD=0;a.bz-=.28*e;a.sq=1+.03*S(t*11)});X2.vira=0;yield pe(.7,a=>{st(a);seg(a);a.bo=.5;a.bw=.7;a.sor=.8;a.fel=1;a.sq=1.05})}
// derrama se estiver com pressa ou dormindo em pe
if((J.pre>.55||J.son>.8)&&ramo('cafe-acidente',[['derrama',.7-J.cuid*.7],['nada',.4]])=='derrama'&&onde!='numero'){yield pe(.45,(a,t,k)=>{a.duro=1;X2.vira=1.6*sm(k*2);seg(a,.9,2.4,2.8);a.sur=1.4;a.sob=1.4;a.bz+=.3});B.tem('mancha',{q:.8}).p.set(lugar.x+.35,lugar.y+.02,1.4);X2.vira=.3;X.cuidado=1;yield pe(.9,a=>{st(a);seg(a);a.oy=-1.1;a.ox=.4;a.sur=1;a.bo=.3});yield pe(1.3,(a,t,k)=>{seg(a);a.ox=k<.5?-1.2:1.2;a.oy=.1;a.sob=.8;a.tw+=k<.5?-.3:.3});yield pe(1.8,(a,t,k)=>{seg(a);a.ox=.4;a.oy=-1;a.peD=.35*Math.abs(S(t*9));a.bx+=S(t*9)*.08;B.K.mancha.o.q=.8*(1-k)});B.tira('mancha')}
// guarda no lugar e fica diferente
X2.vira=0;if(X.local=='numero'){yield pe(.6,a=>{seg(a);a.oy=-1});X.local='indo';yield{pulo:[naTela(lugar.x-1),BA().y,BA().s],d:1,f:a=>seg(a,.6,3)};X.local='chao'}else if(onde=='senta')yield pe(.7,(a,t,k)=>{a.sit=1-sm(k);seg(a)});
yield*sai(lad,(a,t)=>seg(a,.62,2.5+S(t*9)*.05));B.tira('xicara');
const antes=J.son;J.son=Math.max(.05,J.son-.4);J.ene=Math.min(1,J.ene+.35);const volta1=naTela(lad*R(-1,4));const fim=ramo('cafe-fim',[['eletrico',J.ene*.9+(be=='devez'?.6:0)-antes*.3],['suspira',.55+antes*.5],['orgulho',.35+J.ale*.4]]);
if(fim=='eletrico'){yield{ate:volta1,v:5};yield pe(1.3,(a,t)=>{a.pas=1.9;a.bx+=S(t*24)*.06;so(a,-1,1,2,2.6+S(t*24)*.4,1.2);so(a,1,1,2,2.6-S(t*24)*.4,1.2);a.sur=.9;a.luzC=2;a.sor=1;a.orl=1.5});yield ges('pulinho')}else if(fim=='suspira'){yield*vaA(volta1);yield ges('respira');yield pe(1.2,a=>{a.fel=1;a.sor=1;so(a,1,1,.6,2.2,2.3);so(a,-1,1,.7,2,2.3)})}else{yield*vaA(volta1);yield ges(um(['espreguica','joinha','balanca']))}}
// ---------- dormir: quatro jeitos diferentes, cada um com os seus caminhos ----------
const sonha=(a,t,e,w)=>{if(e=='sorri'){a.fel=1;a.sor=1;a.boc=1.5}if(e=='resmunga'){a.bo=.22*w*Math.abs(S(t*7));a.sor=-.3;a.bra=.35*w}if(e=='vira')a.tw+=.55*w;if(e=='ronca'){a.bo=.35*Math.abs(S(t*1.6));a.bw=.6;a.boc=.8}if(e=='perna'){a.peE=.3*w*Math.abs(S(t*10));a.peD=.3*w*Math.abs(S(t*10+1))}};
const base=(a,t,bx=.09)=>{const q=S(t*1.25);a.sono=.9;a.abE=a.abD=0;a.sq=1+q*.03;a.bx=bx;a.bz=-.06+q*.012;a.tw=.05;a.orl=-1.3;a.luzC=.42+.28*q;a.sor=.45;a.ox=a.oy=0;return q};
function*sono(seg,pose,zx,zy){const s=lugar.s;B.tem('zes2').p.set(lugar.x+zx,lugar.y+zy,1);X.naCama=1;const T=X.rel+seg;while(X.rel<T){yield{d:R(4,8),dm:1,f:(a,t)=>{X.escuro=.55;pose(a,X.rel)}};if(X.rel>T)break;const e=ramo('sono-sonho',[['sorri',.5+J.ale*.4],['resmunga',.45],['vira',.5],['ronca',.35+J.son*.4],['perna',.3]]);yield{d:R(1.8,3.2),dm:1,f:(a,t,k)=>{X.escuro=.55;pose(a,X.rel);sonha(a,t,e,b(k))}}}B.tira('zes2');X.escuro=0;X.naCama=0;J.son=.15;J.ene=Math.max(J.ene,.8);J.ted=.2;J.ten*=.4}
// acorda sempre devagar
function*acorda(pose){const ac=ramo('acorda',[['umolho',.6],['maiscinco',.35+J.son],['perdido',.5]]);yield{d:1.7,f:(a,t,k)=>{pose(a,X.rel);a.abE=k>.4?.4:0;a.abD=ac!='umolho'&&k>.65?.35:0}};if(ac=='maiscinco'){yield{d:R(3,5),f:(a,t,k)=>{pose(a,X.rel);a.bra=.3*(1-k)}};yield{d:1.4,f:(a,t,k)=>{pose(a,X.rel);a.abE=a.abD=.45*sm(k)}}}yield{d:ac=='perdido'?2.4:1.2,f:(a,t,k)=>{pose(a,X.rel);a.abE=a.abD=.5;a.sono=.4;a.orl=-.8;if(ac=='perdido'){a.ox=k<.5?-1:1;a.tw+=k<.5?-.35:.35}}};return ac}
// traz uma coisa grande de fora, puxando de costas
function*puxa(nome,l,x,lado=1.95){yield*sai(l);const k=B.tem(nome,{q:0}),L=lugar;k.p.set(l*(FORA()+1.2),CHAO,-.55);const x0=k.p.x,xe=x-l*lado,d=v1(3.2);L.x=L.X=l*(FORA()-.4);const m0=L.x;yield{desliza:[xe,CHAO,L.s],lin:1,d,f:(a,t,q)=>{passoV=1.6;a.and=.8;a.yaw=l*.95;a.bz-=.16;a.bx-=l*.1;so(a,-1,1,1,2.6+S(t*6)*.08,2.8);so(a,1,1,1,2.6+S(t*6)*.08,2.8);a.bra=.35;a.lin=.3;k.p.x=mix(x0,x,q)}};k.p.x=x;yield pe(.7,(a,t)=>{a.ox=l;a.tw+=l*.3;so(a,1,1,.9,5.4,1.7);a.sor=.6;a.bo=.2;a.bw=.6})}
function*devolve(nome,l,x){const k=B.K[nome],x0=k.p.x,d=v1(2.4);yield pe(.5,a=>{a.ox=l;a.tw+=l*.35});yield{desliza:[l*(FORA()-.6),CHAO,lugar.s],lin:1,d,f:(a,t,q)=>{passoV=2.4;a.and=.95;a.yaw=l*1.0;a.bz+=.18;so(a,-1,1,1,2.8,2.8);so(a,1,1,1,2.8,2.8);k.p.x=Math.abs(lugar.x+l*1.95)>Math.abs(x0)?lugar.x+l*1.95:x0}};B.tira(nome);yield{d:.6,f:()=>{}}}
const lugarS=l=>l*(LAR/2-1.95);
// 1. na cama
function*naCama(l,seg){const x=lugarS(l),L=lugar,s=L.s;yield*puxa('cama',l,x);const K=B.K.cama.o;
if(ramo('cama-antes',[['afofa',.7],['pula',J.ale*.6+J.ene*.3],['direto',J.son*.9]])=='afofa')yield pe(1.6,(a,t)=>{a.ox=l;a.tw+=l*.5;const w=Math.abs(S(t*8));so(a,l,1,2.7,3.2+w*.7,.9);K.af=1-w});K.af=0;
yield{desliza:[x,CHAO+.3,s],d:v1(1.3),f:(a,t,k)=>{passoV=1.5;a.and=.7*(1-k);a.yaw=l*.8*(1-k);a.pas=.8;a.sit=sm((k-.5)*2)*.7;a.sono=.5;a.abE=a.abD=.5}};
const po=(a,t)=>{const q=base(a,t);a.sit=.7;K.r=q*.035;so(a,-1,1,1.7,1.5,.5);so(a,1,1,1.7,1.5,.5);a.peE=a.peD=0};
if(ramo('cama-senta',[['quica',J.ene*.6+J.ale*.3],['boceja',.6],['nada',J.son*.6]])=='quica')yield{d:1.5,f:(a,t,k)=>{a.sit=.7;a.sq=1-.07*Math.abs(S(t*8))*(1-k);a.sor=1;a.fel=1}};else yield pe(1.6,(a,t,k)=>{AC.boceja.f(a,t,k,{l:1});a.sit=.7});
yield{d:v1(1.2),f:(a,t,k)=>{a.sit=.7;a.oy=-.9;a.abE=a.abD=.5;const h=mix(1.2,2.95,sm(k));so(a,-1,1,1,h-.6,1.8);so(a,1,1,1,h-.6,1.8);K.q=sm(k)}};yield{d:1.4,f:(a,t,k)=>{const o={...a};po(a,X.rel);a.abE=a.abD=.5*(1-sm(k*1.3));a.bx=mix(o.bx,a.bx,sm(k))}};
yield*sono(seg,po,.75,2.9);const ac=yield*acorda(po);
if(ac=='maiscinco')yield{d:2.2,f:(a,t,k)=>{po(a,X.rel);K.q=1+.75*b(k);0}};
yield{d:1,f:(a,t,k)=>{a.sit=.7;K.q=1-sm(k);a.abE=a.abD=.6;a.sono=.4;so(a,-1,1,1.6,mix(2.9,1.4,k),2.6);so(a,1,1,1.6,mix(2.9,1.4,k),2.6)}};yield pe(2.2,(a,t,k)=>{AC.espreguica.f(a,t,k);a.sit=.7});
yield{desliza:[x-l*1.95,CHAO,s],d:1.2,f:(a,t,k)=>{passoV=1.5;a.and=.8*k;a.yaw=-l*.8*b(k);a.sit=.7*(1-sm(k*2));a.sono=.3}};yield*devolve('cama',l,x)}
// 2. no pufe
function*noPufe(l,seg){const x=l*(LAR/2-2),L=lugar,s=L.s;yield*puxa('pufe',l,x,1.9);const K=B.K.pufe.o;
yield{desliza:[x,CHAO+.32,s],d:v1(1),f:(a,t,k)=>{passoV=1.6;a.and=.8*(1-k);a.yaw=l*.8*(1-k);a.pas=.7;a.sit=sm((k-.55)*2.4)}};yield{d:.7,f:(a,t,k)=>{a.sit=1;K.a=Math.exp(-t*4)*Math.cos(t*13)*.7+.6;a.ag=.25;a.sq=1-.1*Math.exp(-t*5)*Math.cos(t*13);a.fel=1;so(a,-1,1,2.6,3.4,.6);so(a,1,1,2.6,3.4,.6)}};
const j=ramo('pufe-pose',[['largado',.7],['maonabarriga',.6],['cabeca',.45+J.ale*.3]]),po=(a,t)=>{const q=base(a,t,j=='largado'?.2*l:.05);a.sit=1;a.ag=.22;a.bz=-.2+q*.015;K.a=.6+q*.06;if(j=='largado'){so(a,-1,1,2.7,1.7,.7);so(a,1,1,2.7,1.7,.7)}else if(j=='maonabarriga'){so(a,-1,1,.65,1.9,2.55);so(a,1,1,.65,1.9,2.55)}else{so(a,-1,1,1.9,5.3,-.6);so(a,1,1,1.9,5.3,-.6)}};
yield{d:2,f:(a,t,k)=>{po(a,X.rel);const w=k*4%1;a.abE=a.abD=.55*(1-k)*(w<.7?1:.3);a.ox=l*-.5}};yield*sono(seg,po,.7,2.7);yield*acorda(po);yield pe(2.2,(a,t,k)=>{AC.espreguica.f(a,t,k);a.sit=1});
yield{desliza:[x-l*1.9,CHAO,s],d:1.2,f:(a,t,k)=>{passoV=1.5;a.and=.8*k;a.sit=1-sm(k*2);a.yaw=-l*.8*b(k)}};yield*devolve('pufe',l,x)}
// 3. cabaninha
function*cabaninha(l,seg){yield*sai(l);B.tem('travesseiro');const abr=a=>{so(a,-1,1,.95,2.05,2.6);so(a,1,1,.95,2.05,2.6)},x=naTela(l*R(2.5,6.5));yield*vaA(x,abr);yield pe(.7,a=>{abr(a);a.oy=-.8;a.sob=.5});B.tira('travesseiro');const K=B.tem('cabana',{q:0}).o;
yield{d:.9,f:(a,t,k)=>{K.q=sm(k);a.oy=1;a.sq=1+.05*b(k)}};K.q=1;const e=ramo('cabana-dentro',[['espia',.7],['mexe',.6],['fantasma',J.ale*.7]]);
if(e=='mexe')yield{d:2.2,f:(a,t,k)=>{a.tw+=S(t*9)*.3*(1-k);a.bx+=S(t*7)*.14*(1-k);a.sit=sm(k)*.8}};if(e=='fantasma')yield{d:2.4,f:(a,t,k)=>{a.bx+=S(t*3)*.25;a.y=.12*Math.abs(S(t*5));a.pas=.6}};if(e=='espia'){yield{d:2,f:(a,t,k)=>{K.q=1-.62*b(k);a.ox=S(t*3);a.sit=.8*sm(k*2)}}}K.q=1;
const po=(a,t)=>{const q=base(a,t,.16*l);a.sit=1;a.bz=.08+q*.02;a.sq=.95+q*.045};yield{d:1.6,f:(a,t,k)=>{const o=a.bx;po(a,X.rel);a.bx=mix(o,a.bx,sm(k));a.sit=mix(.8,1,k)}};
yield*sono(seg,po,.8,2.9);yield{d:1.6,f:(a,t,k)=>{po(a,X.rel);a.tw+=S(t*8)*.15}};yield{d:2,f:(a,t,k)=>{K.q=1-.62*sm(k);a.sit=1;a.abE=a.abD=.5;a.sono=.5;a.ox=k<.6?-.8:.8}};yield{d:.7,f:(a,t,k)=>{K.q=.38*(1-k);a.sit=1-k}};B.tira('cabana');B.tem('travesseiro');yield pe(.8,a=>{abr(a);a.sono=.3});const l2=lugar.x>0?1:-1;yield*sai(l2,abr);B.tira('travesseiro');yield*vaA(naTela(l2*R(1,5)));yield ges('espreguica')}
// 4. encostado na beirada, abracado no travesseiro
function*naBeirada(l,seg){const abr=a=>{so(a,-1,1,.95,2.2,2.6);so(a,1,1,.95,2.2,2.6)};yield*sai(l);B.tem('travesseiro');const x=l*(LAR/2-1.35);yield*vaA(x,abr);
if(ramo('beira-antes',[['cheira',.6],['escorrega',.55+J.son*.4]])=='cheira')yield pe(1.6,(a,t)=>{abr(a);a.bz+=.14;a.abE=a.abD=0;a.sor=1;a.sq=1+.03*S(t*5)});
yield{d:v1(1.3),f:(a,t,k)=>{abr(a);a.sit=sm(k);a.bx=l*.26*sm(k);a.sono=.5;a.abE=a.abD=.5}};
const po=(a,t)=>{const q=base(a,t,.26*l);a.sit=1;a.bz=.1+q*.02;abr(a)};
const n=ramo('beira-luta',[['luta',.7],['apaga',J.son]]);if(n=='luta')for(let i=0;i<2;i++){yield{d:1.7,f:(a,t,k)=>{abr(a);a.sit=1;a.sono=.8;a.bx=l*.26;a.abE=a.abD=.55*(1-k);a.bz=.32*k*k}};yield{d:.6,f:(a,t,k)=>{abr(a);a.sit=1;a.bx=l*.22;a.abE=a.abD=.8;a.sob=.7*(1-k);a.bz=-.03}}}
yield{d:1.2,f:(a,t,k)=>{const z=a.bz;po(a,X.rel)}};yield*sono(seg,po,-l*.9,2.7);yield*acorda(po);yield{d:1,f:(a,t,k)=>{abr(a);a.sit=1-sm(k);a.sono=.4;a.abE=a.abD=.6}};yield*sai(l,abr);B.tira('travesseiro');yield*vaA(naTela(l*R(1,5)));yield ges('espreguica')}
// ---------- todas as outras: mesma regra. sai para buscar, escolhe onde fica, faz e leva de volta ----------
const COISA={violao:{o:['violao'],m:(a,t)=>{so(a,-1,1,.75,1.85,3);so(a,1,1,2.15,3.25,2.05)}},livro:{o:['livro'],m:a=>{so(a,-1,1,1.12,1.75,2.75);so(a,1,1,1.12,1.75,2.75)}},game:{o:['controle'],m:a=>{so(a,-1,1,.85,2.1,2.75);so(a,1,1,.85,2.1,2.75)}},fone:{o:['fone'],m:(a,t)=>{a.bx+=S(t*7)*.08;a.sor=.9}},desenha:{o:['papel','lapis'],m:a=>{so(a,-1,1,1.3,1.6,2.8);so(a,1,1,1,1.7,2.9)}}};
function*coisa(n){const D=COISA[n],q=X.esc||{};yield*desce();const l=ladoQ(q),x=q.x!=null?paraX(q.x):naTela(l*R(-3,6));
const v=ramo(n+'-vontade',[['lembra',.6],['procura',.6],['direto',.3+J.pre*.8],['arrasta',J.son*.9]]);if(v=='lembra'){yield pe(.6,a=>{a.sur=.6;a.sob=1.1;a.orl=1.3;a.oy=.7});yield pe(.7,a=>{a.ox=l;a.tw+=l*.4;a.sor=1})}if(v=='procura')yield pe(1.9,(a,t,k)=>{a.ox=k<.5?-1.1:1.1;a.tw+=k<.5?-.4:.4;so(a,1,1,.6,3,2.3);a.sob=.6;a.bra=.2});if(v=='arrasta')yield ges('suspira');
yield*sai(l);for(const o of D.o)B.tem(o);X.segura=D.o;if(n=='desenha')B.K.papel.o.q=0;yield*vaA(x,D.m);const m=ramo(n+'-antes',[['olhavoce',.5+J.ale*.3],['ajeita',.6],['nada',.3+J.pre*.6]]);if(m=='olhavoce')yield pe(1.1,(a,t)=>{D.m(a,t);a.ox=0;a.oy=0;a.sob=.7;a.sor=1;a.bx+=.12});if(m=='ajeita')yield pe(1.2,(a,t)=>{D.m(a,t);a.oy=-.9;a.tw+=S(t*6)*.12;a.sob=.4});
const g=HI[n][1](),T=X.rel+(q.s||0);for(;;){const z=g.next();if(z.done)break;const w=z.value,k=1+(J.son-.4)*.35-J.pre*.2;if(w.d&&!w.pulo&&!w.desliza&&w.ate==null)w.d*=k*R(.92,1.1);yield w;if(q.s&&X.rel>T){yield pe(.9,(a,t)=>{D.m(a,t);a.sob=.7;a.ox=um([-1,1])*.6;a.sor=-.1});break}}
yield*desce();const l2=lugar.x>0?1:-1;yield pausa(.5);yield*sai(l2,D.m);X.segura=null;B.tira(...D.o,'notas','tela','coracoes','zes','susto','duvida');yield*vaA(naTela(l2*R(0,5)));const e=ramo(n+'-fim',[['suspira',.5+J.son*.4],['orgulho',.5+J.ale*.3],['cansa',.4],['nada',.3]]);J.ene=Math.max(.1,J.ene-.15);if(e=='orgulho')yield ges(um(['joinha','calcanhar','balanca']));if(e=='suspira')yield ges('respira');if(e=='cansa')yield pe(R(4,8),a=>{a.sit=1;a.sono=.2})}
// ---------- vendo TV com alguem: ele escolhe o clima pelo que esta passando. cada clima tem varias reacoes, e a pose muda junto ----------
const MM=(a,x,y,z,x2=x,y2=y,z2=z)=>{so(a,-1,1,x,y,z);so(a,1,1,x2,y2,z2)},um1=()=>um([-1,1]);
const CLIMA={
ri:{gargalha:()=>pe(2.2,(a,t,k)=>{const q=Math.abs(S(t*13));a.sq*=1-.08*q;a.fel=1;a.bo=.6+.4*q;a.sor=1;a.bz-=.2*sm(k*3)*(1-k*.4);MM(a,1.0,2.0,2.3)}),
 bate:()=>{const l=um1();return pe(1.9,(a,t)=>{const q=Math.abs(S(t*9));a.fel=1;a.bo=.8;a.sor=1;a.bz+=.18;so(a,l,1,1.2,1.1+q*.9,2.5);so(a,-l,1,1,2.1,2.3);a.tw+=l*.15})},
 aponta:()=>pe(2,(a,t)=>{const q=S(t*11)*.06;so(a,-1,1,2.3,3.5+q,1.9);so(a,1,1,1,2.1,2.3);a.ox=t<1?-1:0;a.fel=t>1?1:0;a.bo=.6+q*4;a.sor=1;a.bx+=q}),
 segura:()=>pe(2.2,(a,t,k)=>{a.inf=k<.65?.8:0;a.bo=k<.65?0:.95;a.sor=1;a.sob=.6;a.duro=1;if(k<.65){MM(a,.5,2.5,2.5);a.bx+=S(t*38)*.03}else{a.fel=1;MM(a,1.9,3.2,1.6);a.sq*=1-.08*Math.abs(S(t*13))}}),
 lagrima:()=>{const l=um1();return pe(1.8,(a,t)=>{so(a,l,1,.75+S(t*7)*.12,3.6,2.5);a.fel=1;a.sor=1;a.bo=.25;a.tw+=l*.1})}},
medo:{dedos:()=>pe(3,(a,t,k)=>{const ab=k>.45&&k<.8?1:0;MM(a,mix(.5,1.05,ab),4.15,2.45);a.abE=a.abD=ab?1:.1;a.sur=ab*.7;a.bx+=S(t*44)*.02;a.sor=-.4;a.pas=.5}),
 pulo:()=>pe(1.3,(a,t,k)=>{a.sur=1.6*(1-k*.5);a.sob=1.5;a.orl=1.6;a.bo=.8*(1-k);a.sq*=1+.12*b2(Math.min(1,k*3));a.bz-=.25*(1-k);MM(a,1.6,4.4,1.8);a.duro=1}),
 encolhe:()=>pe(2.8,(a,t)=>{a.sq*=.86;MM(a,.8,2.5,2.5);a.bx+=S(t*46)*.03;a.sob=1;a.sor=-.5;a.orl=-1;a.oy=-.1;a.ox=-.9}),
 espia:()=>pe(2.8,(a,t,k)=>{const v=k<.55;a.tw+=v?.75:.1;a.ox=-1.2;a.abE=v?.55:1;a.abD=v?.55:1;a.sor=-.3;MM(a,.7,2.7,2.5)}),
 procura:()=>pe(1.8,(a,t,k)=>{a.ox=0;a.oy=.1;a.sob=1;a.sor=-.3;a.bx+=S(t*30)*.02;MM(a,.7,2.3,2.5)})},
chora:{enxuga:()=>{const l=um1();return pe(2.4,(a,t)=>{so(a,l,1,.75+S(t*4.5)*.18,3.55,2.5);a.abE=a.abD=.45;a.sor=-.7;a.sob=1;a.oy=-.5;a.orl=-1.2})},
 soluca:()=>pe(2.4,(a,t)=>{const q=Math.max(0,S(t*6))**6;a.sq*=1+.05*q;a.bz+=.12;a.sor=-.9;a.bo=.2*q;a.abE=a.abD=.5;a.oy=-.7;a.orl=-1.3;MM(a,.8,2.2,2.6)}),
 coracao:()=>pe(2.6,(a,t)=>{MM(a,.35,2.5,2.7);a.sob=1.1;a.sor=-.2;a.oy=.2;a.bx+=S(t*1.6)*.05;a.abE=a.abD=.8}),
 disfarca:()=>pe(2.4,(a,t,k)=>{a.tw+=.5*b2(k);a.ox=.9;a.oy=.8;a.sor=-.3;so(a,1,b2(k),.7,3.5,2.5);a.abE=a.abD=.7})},
torce:{vai:()=>pe(1.9,(a,t)=>{const q=Math.abs(S(t*7));MM(a,1.7,3.8+q*1.6,1.6);a.sq*=1+.05*q;a.bo=.7;a.sor=.8;a.bz+=.1}),
 agonia:()=>pe(2.2,(a,t)=>{MM(a,1.15,5.2,1.2);a.sur=.6;a.sob=1.2;a.bo=.35;a.sor=-.4;a.tw+=S(t*3)*.15;a.pas=.6}),
 reclama:()=>pe(1.9,(a,t)=>{const q=S(t*8);MM(a,2.2,2.9+q*.3,2.1);a.bra=1;a.bo=.45+.2*q;a.sor=-.6;a.bx+=q*.05}),
 reza:()=>pe(2.6,(a,t,k)=>{MM(a,.18,3+S(t*5)*.05,2.7);a.abE=a.abD=k<.6?.05:1;a.sor=-.1;a.bo=.12*Math.abs(S(t*9))}),
 punho:()=>{const l=um1();return pe(1.4,(a,t,k)=>{const e=b2(k);so(a,l,1,1.3,2.2+2.6*e,2.3);so(a,-l,1,1.1,1.8,2.3);a.bra=.5;a.sor=1;a.bo=.5*e;a.bz+=.1*e})}},
acao:{desvia:()=>pe(2,(a,t)=>{const q=S(t*4.2);a.bx+=q*.34;a.ox=q*.6;MM(a,1.1,2.7,2.5);a.bra=.6;a.sob=.4;a.duro=1}),
 socos:()=>pe(1.9,(a,t)=>{const q=S(t*11);so(a,-1,1,.7,3,2.2+Math.max(0,q)*1.1);so(a,1,1,.7,3,2.2+Math.max(0,-q)*1.1);a.bra=1;a.tw+=q*.16;a.sor=.3}),
 gruda:()=>pe(3,(a,t)=>{a.bz+=.3;a.sob=.9;a.sur=.4;a.ox=-.8+S(t*6)*.3;a.bo=.15;MM(a,1.1,1.6,2.6)}),
 uau:()=>pe(1.8,(a,t,k)=>{a.sur=1.3;a.sob=1.3;a.bo=.85*b2(Math.min(1,k*1.6));a.bz-=.15;MM(a,1.6,3.2,2.2);a.orl=1.3}),
 prende:()=>pe(2.6,(a,t,k)=>{a.inf=k<.7?.7:0;a.bo=k<.7?0:.4;a.sob=1;a.duro=1;MM(a,.9,2.4,2.6)})},
curioso:{queixo:()=>ges('queixo'),inclina:()=>ges('inclina'),anota:()=>pe(2.6,(a,t)=>{so(a,-1,1,.8,2.3,2.7);so(a,1,1,.3+S(t*9)*.12,2.5+S(t*13)*.05,2.8);a.oy=(t%1.3)<.8?-.7:.5;a.ox=(t%1.3)<.8?0:-1}),
 entende:()=>pe(1.8,(a,t,k)=>{a.sob=1.2*b2(k)+.2;a.sur=.5;a.bz+=S(t*7)*.09;a.sor=1;so(a,1,1,1.6,k>.2?4.8:3,2)}),perto:()=>pe(2.8,(a,t)=>{a.bz+=.26;a.tw-=.35;a.ox=-1;a.sob=.7;a.abE=.7;MM(a,1,1.7,2.6)}),mostra:()=>pe(2,(a,t)=>{so(a,-1,1,2.3,3.4,2);a.ox=t<.9?-1:0;a.oy=.1;a.sor=1;a.sob=.7})},
danca:{cabeca:()=>pe(2.8,(a,t)=>{const q=S(t*7);a.bz+=Math.abs(q)*.13;a.fel=1;a.sor=.9;MM(a,1.1,1.9,2.4)}),
 ombros:()=>pe(2.8,(a,t)=>{const q=S(t*7);a.bx+=q*.2;MM(a,1.7,2.6+q*.7,1.8,1.7,2.6-q*.7,1.8);a.sor=1;a.fel=S(t*2)>0?1:0}),
 maos:()=>pe(2.8,(a,t)=>{const q=S(t*7);MM(a,1.9+q*.35,5.4,1);a.bx+=q*.18;a.sor=1;a.bo=.35;a.fel=1}),
 palmas:()=>pe(2.4,(a,t)=>{const q=Math.abs(S(t*7));MM(a,.15+q*.7,3,2.7);a.sq*=1-.05*(1-q);a.sor=1;a.bx+=S(t*3.5)*.12}),
 fecha:()=>pe(3,(a,t)=>{a.abE=a.abD=.04;a.bx+=S(t*3)*.2;a.tw+=S(t*1.5)*.2;a.sor=.8;MM(a,.8,2.5,2.6)})},
canta:{mic:()=>{const l=um1();return pe(3,(a,t)=>{so(a,l,1,.35,2.95,2.75);so(a,-l,1,1.9+S(t*2)*.3,3.6+S(t*2)*.7,2);a.bo=.25+.5*Math.abs(S(t*5)*S(t*2.1+1));a.abE=a.abD=S(t*1.4)>0?.05:1;a.bx+=S(t*3)*.12;a.sob=.6})},
 nota:()=>pe(2.8,(a,t,k)=>{a.bz-=.22*sm(k*2);a.bo=.9*sm(k*3)*(1-sm((k-.8)*5))+.05*S(t*30);a.abE=a.abD=.04;a.sob=1.2;MM(a,.4,2.5,2.7,2.2,4.6,1.4)}),
 cantarola:()=>pe(2.8,(a,t)=>{a.bo=.12+.12*Math.abs(S(t*5));a.bx+=S(t*3.5)*.14;a.fel=1;a.sor=.7;a.oy=.6;MM(a,1.1,1.9,2.4)})},
escuta:{concorda:()=>pe(2.6,(a,t)=>{a.bz+=S(t*4.5)*.09+.05;a.sor=.5;a.oy=.2;MM(a,1,1.8,2.5)}),discorda:()=>pe(2.2,(a,t)=>{a.tw+=S(t*5.5)*.28;a.sor=-.3;a.bra=.3;MM(a,.7,2.3,2.6)}),
 orelha:()=>{const l=um1();return pe(2.6,(a,t)=>{so(a,l,1,1.75,3.9,1.5);so(a,-l,1,1,1.8,2.4);a.bx-=l*.18;a.tw+=l*.25;a.ox=-l*.6;a.oy=.6;a.sob=.7})},
 queixo:()=>ges('queixo'),eita:()=>pe(1.8,(a,t,k)=>{a.sur=1*b2(k);a.sob=1.3*b2(k);a.bo=.5*b2(k);a.ox=0;so(a,1,1,.6,3,2.7)}),longe:()=>pe(3,(a,t)=>{a.ox=.8;a.oy=1;a.abE=a.abD=.75;a.sor=.2;a.bx+=S(t*1.2)*.06})},
encanta:{suspiro:()=>pe(2.8,(a,t,k)=>{MM(a,.3,2.5,2.7);a.bz-=.1*b2(k);a.fel=k>.4?1:0;a.sor=1;a.bx+=S(t*1.8)*.1}),timido:()=>ges('timido'),abraco:()=>pe(2.6,(a,t)=>{MM(a,.55,2.6,2.6);a.bx+=S(t*2.4)*.16;a.fel=1;a.sor=1}),bochecha:()=>pe(2.8,(a,t)=>{MM(a,.95,3,2.4);a.sob=1;a.sor=.9;a.bo=.12;a.tw+=S(t*1.5)*.12})},
fome:{barriga:()=>pe(2.6,(a,t)=>{const q=S(t*5);so(a,-1,1,.5+q*.25,1.7,2.8);so(a,1,1,1,1.8,2.5);a.sor=.4;a.oy=k2(t)}),lambe:()=>pe(2,(a,t)=>{a.bo=.18+.12*Math.abs(S(t*7));a.sor=1;a.fel=S(t*2)>.2?1:0;MM(a,.4,2.3,2.7);a.bz+=.1}),pega:()=>pe(2.2,(a,t,k)=>{const e=b2(k);so(a,-1,1,mix(1,1.9,e),mix(1.8,3.1,e),mix(2.4,3.1,e));so(a,1,1,1,1.8,2.5);a.bz+=.2*e;a.ox=-1;a.sor=k>.75?-.5:.6;a.bo=.3*e})},
tedio:{boceja:()=>ges('boceja'),tamborila:()=>ges('tamborila'),teto:()=>pe(2.8,a=>{a.oy=1.3;a.ox=.4;a.abE=a.abD=.6;a.sor=-.2;MM(a,1.1,1.7,2.3)}),pesca:()=>pe(3,(a,t,k)=>{a.sono=.75;a.abE=a.abD=k<.8?.5*(1-k):1;a.bz+=k<.8?.34*k*k:0;a.sob=k>.8?1:0}),olhavoce:()=>pe(2.2,a=>{a.ox=0;a.oy=.1;a.abE=a.abD=.6;a.sor=-.3;a.tw+=.1;MM(a,.9,2,2.5)}),suspira:()=>ges('suspira')},
espera:{bate:()=>ges('pezinho'),olhavoce:()=>pe(2.2,(a,t)=>{a.ox=0;a.oy=.1;a.sob=.7;a.sor=.3;a.tw+=S(t*2)*.1}),pula:()=>pe(1.9,(a,t)=>{a.sq*=1+.05*S(t*9);so(a,-1,1,2.2,3.3,2);a.ox=-1;a.sor=.8}),espreguica:()=>ges('espreguica'),inclina:()=>ges('inclina'),ombros:()=>ges('ombros')}};
const k2=t=>S(t*1.3)>0?-.9:.3,b2=k=>Math.sin(Math.PI*lim(k,0,1));
// quem so passeia pelas telas: ele acompanha a escolha
CLIMA.escolhe={segue:()=>pe(3,(a,t)=>{a.ox=-1.1+S(t*2.4)*.5;a.oy=S(t*1.7)*.5;a.tw-=.2;a.sob=.4;a.sor=.3}),esse:()=>pe(1.8,(a,t)=>{so(a,-1,1,2.2,3.5+S(t*10)*.2,2);a.sor=1;a.sob=.8;a.ox=t<1?-1:0}),nao:()=>pe(1.8,(a,t)=>{a.tw+=S(t*7)*.3;a.sor=-.4;a.abE=a.abD=.7}),queixo:()=>ges('queixo'),impaciente:()=>ges('pezinho'),boceja:()=>ges('boceja')};
const MOLHO={medo:['susto'],encanta:['coracoes'],danca:['notas'],canta:['notas'],torce:['suor']};
function*assiste(seg){const q=X.esc||{},c=CLIMA[q.como]?q.como:'curioso',D=CLIMA[c];yield*desce();if(q.x!=null)yield*vaA(paraX(q.x));
const de=['danca','torce','canta'].includes(c),p=ramo('tv-pose',[['pe',de?1.1:.45],['senta',de?.35:.85],['pipoca',['ri','acao','curioso','medo'].includes(c)?.8:0],['almofada',['medo','chora','encanta'].includes(c)?.9:J.son*.6]]);
const s=p!='pe',alm=p=='almofada';if(alm){const l=ladoQ(q);yield*sai(l);B.tem('travesseiro');yield*vaA(q.x!=null?paraX(q.x):naTela(l*R(2,7)),a=>MM(a,.95,2.1,2.6))}
if(p=='pipoca'){const l=ladoQ(q),m=a=>MM(a,.75,1.75,2.7);yield*sai(l);X.pip=1;yield*vaA(q.x!=null?paraX(q.x):naTela(l*R(2,7)),m)}
const jeitoV=[-.8,-1,-.5][R(0,3)|0],T=X.rel+(seg||R(45,90)),pose=(f,solta)=>({...f,f:(a,t,k)=>{if(s)a.sit=1;f.f?.(a,t,k);if(alm&&!solta)MM(a,.95,2.1,2.6);if(s)a.sit=1}});
// olha a TV entre uma reacao e outra, com o corpo no clima
const ve=d=>pose({d,f:(a,t)=>{a.ox=jeitoV+ru(X.rel*.7,5)*.25;a.oy=.35+ru(X.rel*.6,3)*.2;a.tw+=jeitoV*.22;MM(a,s?1.02:1.25,s?1.45:1.7,s?2.5:1.9);if(c=='danca'||c=='canta')a.bx+=S(X.rel*3.5)*.1;if(c=='medo'){a.sq*=.95;a.sob=.7;a.sor=-.2}if(c=='chora')a.sor=-.35;if(c=='ri'||c=='encanta')a.sor=.8;if(c=='acao'||c=='torce'){a.bz+=.13;a.sob=.4}if(c=='tedio')a.abE=a.abD=.62}});
yield ve(R(1.5,4));while(X.rel<T){if(J.ene<.13&&c!='tedio'&&c!='chora'){yield pose(ges('respira'));J.ene=.3;break}const n=ramo('tv-'+c,Object.keys(D).map(k=>[k,1]));const m=MOLHO[c]&&J.exc>.42?um(MOLHO[c]):'';if(m)B.tem(m,m=='suor'?{f:.6}:{});yield pose(D[n](),['enxuga','dedos','lagrima','procura'].includes(n));if(m)B.tira(m);
if(p=='pipoca'&&J.exc<.6){X.pip=1;const l=um1();for(let i=0;i<(J.ene>.5?2:1);i++){yield{d:.75,f:(a,t,k)=>{a.sit=1;so(a,-l,1,1.02,1.45,2.5);so(a,l,1,mix(.45,.3,sm(k)),mix(2.35,3.65,sm(k)),2.5);X.grao2=k>.1?l:0;a.bo=k>.8?.6:0;a.ox=jeitoV}};X.grao2=0;yield{d:1.1,f:a=>{a.sit=1;MM(a,1.02,1.45,2.5);a.bo=.14+.14*Math.abs(S(X.rel*14));a.ox=jeitoV}}}}
yield ve(c=='danca'||c=='canta'?R(.4,1.5):R(2.5,8))}
X.grao2=0;if(p=='pipoca'){const l=ladoQ({});yield*sai(l,a=>MM(a,.75,1.75,2.7));X.pip=0;yield*vaA(naTela(l*R(2,7)))}if(alm){yield pe(.7,a=>MM(a,.95,2.1,2.6));const l=ladoQ({});yield*sai(l,a=>MM(a,.95,2.1,2.6));B.tira('travesseiro');yield*vaA(naTela(l*R(2,7)))}}
const ladoQ=q=>q.lado=='esquerda'?-1:q.lado=='direita'||X.area=='canto'?1:lugar.x>1?1:lugar.x<-1?-1:um([-1,1]);
const respiro=()=>{const sn=X.fica=='senta',ld=J.car>.55?0:J.ten>.5?-1:.5;return{d:.7+J.son*.5-J.pre*.3,f:(a,t,k)=>{if(sn)a.sit=1;a.sq*=1+.03*S(k*PI);a.ox=ld*sm(k*2);a.oy=.15}}};
// procura onde dormir: olha, experimenta um canto e so fica se gostar. com muito sono ele nem procura
function*procuraLugar(l){if(J.son>.85||X.area=='canto')return;const L=lugar,ex=-l*(LAR/2-2.6);yield pe(1.7,(a,t,k)=>{a.ox=k<.5?-1.1:1.1;a.tw+=k<.5?-.35:.35;a.oy=-.3;a.sob=.4;a.sono=.3});if(J.pre>.6)return;yield*vaA(naTela(ex));yield pe(1.8,(a,t)=>{a.oy=-1;a.bz+=.2;so(a,1,1,1.3,1.2+Math.abs(S(t*6))*.35,2.6);a.sob=.4;a.sono=.3});
if(J.ale<.8||J.ten>.4){yield pe(1.4,(a,t)=>{a.tw+=S(t*6)*.25;a.sor=-.3;a.abE=a.abD=.6;a.oy=-.3})}yield pe(1,(a,t,k)=>{a.ox=l*1.1;a.tw+=l*.35;a.sob=.7;a.sor=.5*k})}
const JEITOS={cama:naCama,pufe:noPufe,cabaninha,beirada:naBeirada};
function*dormir(seg=26){const si=ramo('sono-sinal',[['boceja',.7],['coca',.5+J.son*.4],['balanca',J.son*1.1]]);if(si=='boceja')yield ges('boceja');if(si=='coca')yield pe(1.6,(a,t)=>{so(a,1,1,.78,4.3+S(t*8)*.12,2.25);a.abD=.1;a.bx+=.1;a.sono=.5});if(si=='balanca'){yield pe(2.2,(a,t)=>{const e=Math.max(0,S(t*2));a.abE=a.abD=.55*(1-e);a.bx=.22*e;a.bz+=.12*e;a.sono=.7});yield pe(.5,a=>{a.sob=.8;a.bx=-.08})}
yield*desce();J.son=Math.max(J.son,.55);const E1=X.esc||{},l=ladoQ(E1),q=X.jeitoS||(JEITOS[E1.como]&&(X.area!='canto'||E1.como=='beirada')?E1.como:X.area=='canto'?'beirada':'')||ramo('sono-jeito',[['cama',.75+J.son*.5],['pufe',.8+J.ale*.1],['cabaninha',.7+J.ale*.3],['beirada',.65+J.son*.35]]);X.jeitoS='';if(X.ctxJ!=q)trilha.includes(q)||trilha.push(q);if(!(X.esc?.s>3600))yield*procuraLugar(l);yield*JEITOS[q](l,seg)}
export const ATV={cafe,dormir,assiste,...Object.fromEntries(Object.keys(COISA).map(n=>[n,()=>coisa(n)]))};const TOM={animado:{ale:.95,ene:.9,son:.15,pre:.3},sonolento:{son:.9,ene:.2,ale:.45,pre:.05},tranquilo:{son:.35,ene:.5,ale:.6,pre:.05},apressado:{pre:.9,ene:.8,son:.25,ale:.5},distraido:{son:.5,ene:.5,ale:.7,pre:.3},triste:{ale:.15,ene:.35,son:.5,pre:0}};export const comecaAtv=(n,volta,seg,jt)=>{X.jeitoS=jt||'';larga();limpaCasa();trilha.length=0;X.deit=0;X.ac=null;X.fila=[];X.hist={n:'mente',fz:0,g:liso(ATV[n](seg)),p:null,volta}};
const limpaCasa=()=>{X.segura=null;B.tira('xicara','travesseiro','zes2','mancha','cama','pufe','cabana');X.naCama=0;X.escuro=0};
const dormeP=(a,t,e)=>{a.sit=e;a.sono=e;a.bx=.2*e+S(t*.17)*.08;a.bz=.13*e;a.tw=.08;a.sq=1+S(t*1.25)*.032;a.abE=a.abD=e>.6?0:mix(1,.2,e);a.lx=-1.15;a.rx=1.15;a.ly=a.ry=1.7;a.lz=a.rz=2.15;a.orl=-1.3*e;a.luzC=.42+.28*S(t*1.25);a.sor=.3;a.ox=a.oy=0};
// a cabeca manda os passos; o corpo faz. uma atividade pode ser largada no meio
const OLHOS={voce:[0,.05],cima:[.1,1.3],baixo:[0,-1],esquerda:[-1.25,.1],direita:[1.25,.1],numeros:null};
export const pequenos=()=>Object.keys(AC);
// lugares: a tela inteira e dele. X.local diz onde ele resolveu ficar
const anda3=(x,y,sc,v=2.4)=>{const L=lugar,d=Math.max(.5,Math.hypot(x-L.x,(y-L.y)*.8,(sc-L.s)*5)/v),dr=Math.sign(x-L.x),dx=Math.abs(x-L.x)>.8?1:0;return{desliza:[x,y,sc],lin:1,d,f:(a,t,k)=>{const e=ate(k,Math.min(.4,.3/d));a.and=.95*e;passoV=v;a.yaw=dr*1.05*dx*e;a.ox=dr*.6*dx;a.sq=1-.03*Math.abs(S(fase));so(a,-1,1,2.3,2,.3+S(fase)*.9);so(a,1,1,2.3,2,.3-S(fase)*.9)}}};
// onde ele pode andar: no relogio, a tela toda; com a TV ligada, so o canto livre
const BA=()=>X.area=='canto'?{y:-3.72,s:.31,a:.24,b:.43,l:.19}:{y:CHAO,s:.42,a:-.4,b:.4,l:.2},naTela=x=>{const b=BA();return lim(x,b.a*LAR,b.b*LAR)},paraX=q=>{const b=BA();return LAR*mix(b.a,b.b,(lim(q,-1,1)+1)/2)};
function*desce(){const L=lugar,l=X.local,b=BA();if(l=='numero'||l=='cama'){X.local='indo';yield{pulo:[naTela(L.x+(l=='cama'?-2.2:um([-1,1])*.4)),b.y,b.s],d:1}}else if(l&&l!='chao'){X.local='indo';yield anda3(naTela(L.x),b.y,b.s)}else if(Math.abs(L.y-b.y)>.05||Math.abs(L.s-b.s)>.03)yield{pulo:[naTela(L.x),b.y,b.s],d:1};X.local='chao'}
// sobe no numero escalando: salta, segura na beira, balanca as pernas, faz forca e senta. mesmo tamanho o tempo todo
function*escala(c,uma){const L=lugar,b=BA(),s=b.s,y0=c.y-4.9*s,ma=(a,h,z=1.7)=>{so(a,-1,1,1.35,h,z);if(uma)uma(a);else so(a,1,1,1.35,h,z)};X.local='indo';
yield{d:.35,f:(a,t,k)=>{a.oy=1.2;a.ag=.45*sm(k);a.sq=1-.12*k;a.bz-=.1;so(a,-1,1,2,1.5,-.6);if(uma)uma(a);else so(a,1,1,2,1.5,-.6)}};
yield{desliza:[c.x,y0,s],d:.42,f:(a,t,k)=>{a.duro=1;a.sq=1.07;a.oy=1;ma(a,6.2,1);a.and=0;a.enc=.2}};num(c.i,.35);
yield{d:.75,f:(a,t,k)=>{a.oy=.9;ma(a,5.1);a.bx+=S(t*9)*.16*(1-k*.5);a.peE=.45*Math.max(0,S(t*13));a.peD=.45*Math.max(0,-S(t*13));a.bra=.35;a.lin=.4}};
yield{desliza:[c.x,c.y-1.1*s,s],d:.8,f:(a,t,k)=>{a.bz+=.42*S(k*PI*.8);ma(a,mix(5.1,1.5,sm(k)),mix(1.7,2.1,k));a.bra=.8;a.sor=-.2;a.boc=1.2;a.inf=.7*k;a.peE=.5*Math.max(0,S(t*12));a.peD=.5*Math.max(0,-S(t*12));a.bx+=S(t*30)*.02}};
yield{desliza:[c.x,c.y,s],d:.4,f:(a,t,k)=>{a.sit=sm(k*1.6);a.pend=1;ma(a,1.4,1);a.bx+=.15*S(k*PI)}};num(c.i,.5);X.local='numero';X.num=c.i;
yield{d:.8,f:(a,t,k)=>{a.sit=1;a.fel=k>.3?1:0;a.bo=.35*(1-k);a.sq=1+.04*S(t*9)*(1-k);so(a,-1,1,1.9,1.1,.7);if(uma)uma(a);else so(a,1,1,1.9,1.1,.7)}}}
function*vaiPara(q){const L=lugar,n=q.onde,x=q.x==null?naTela(L.x):paraX(q.x),l=X.local||'chao',b=BA(),canto=X.area=='canto';if(canto&&(n=='numero'||n=='perto'))return;
if(n=='numero'){const c=CEL[lim(Math.round(q.n||1)-1,0,3)];if(!c)return;if(l!='chao'&&l!='numero')yield*desce();if(l!='numero'){const lado=L.x<c.x?-1:1,px=c.x+lado*.9;if(Math.abs(px-L.x)>.4)yield{ate:naTela(px),v:2.3};yield{d:.6,f:a=>{a.ox=-lado*.7;a.oy=1.2;a.bz-=.18;a.sob=.9}}}yield*escala(c);return}
if(l=='numero')yield*desce();X.local='indo';
if(n=='perto'){yield anda3(naTela(x)*.8,-6.1,1.35,2.6);X.local='perto'}
else if(n=='longe'){yield anda3(x,canto?-3.3:-2.75,b.l,1.9);X.local='longe'}
else if(n=='borda'){const d=!canto&&(q.x??1)<0?-1:1;yield anda3(d*(LAR/2-.15),b.y,b.s,2.6);X.local='borda';X.lado=d}
else if(n=='fora'){const d=!canto&&(q.x??1)<0?-1:1;yield anda3(d*(LAR/2+2.4),b.y,b.s,2.6);X.local='fora';X.lado=d}
else{yield anda3(x,b.y,b.s);X.local='chao'}}
function*passos(l){const L=lugar;X.fica='';let iq=0;for(const q of l){const s=q.s;if(iq++&&q.a!='fica'&&q.a!='senta')yield respiro();if(q.a=='vai'){yield*vaiPara(q);X.fica='';continue}
if(q.a=='anda'){const l=X.local,x=paraX(q.x);if(l=='longe'||l=='perto'){yield anda3(x,L.y,L.s,l=='perto'?2.8:1.7);continue}if(l&&l!='chao'||Math.abs(L.y-BA().y)>.05)yield*desce();if(Math.abs(x-L.x)>.25)yield{ate:x,v:q.jeito=='correndo'?4.6:q.jeito=='devagar'?1.2:2.1,est:q.jeito=='devagar'?'sono':q.jeito=='feliz'?'feliz':''};continue}
if(q.a=='olha'){let p=OLHOS[q.onde];if(!p){const c=um(CEL.length?CEL:[{x:3}]);p=[lim((c.x-L.x)/3.4,-1.25,1.25),X.local=='numero'?-.9:.7]}const st=q.sentado;yield{d:s||2.5,f:(a,t,k)=>{a.ox=p[0]+ru(t,31)*.08;a.oy=p[1];const e=sm((t-.25)*2.2);a.tw+=p[0]*.5*e;a.bz-=p[1]*.13*e;a.sit=st?1:0}};continue}
if(q.a=='senta'){yield{d:s||12,f:a=>{a.sit=1}};X.fica='senta';continue}if(q.a=='fica'){yield{d:s||6,f:()=>{}};X.fica='';continue}
if(q.a=='sono'){for(const o of q.o||[]){const k=B.tem(o[0],o[1]);if(o[2])k.p.set(lugar.x+o[2][0]*lugar.s,lugar.y+o[2][1]*lugar.s,.1)}yield{d:s||40,dm:1,f:(a,t)=>SONO[q.p](a,t+9)};continue}
if(q.a=='dorme'){B.tem('zes');yield{d:s||40,dm:1,f:(a,t)=>dormeP(a,t,sm(t/2.4))};X.fica='dorme';continue}
if(AC[q.a]){const o={},A=AC[q.a];A.s?.(o);yield{d:o.D||R(A.d[0],A.d[1]),f:(a,t,k)=>A.f(a,t,k,o)};if(q.a!='joelhos')X.fica='';continue}
if(q.a=='pipoca'){yield*sai(ladoQ(q));X.pip=1;yield*vaA(naTela(lugar.x),a=>MM(a,.75,1.75,2.7));const se=a=>{a.sit=1;so(a,-1,1,1.02,1.45,2.5);so(a,1,1,1.02,1.45,2.5);a.oy=.4;a.ox=ru(X.rel*.8,9)*.7},T=X.rel+(s||30);while(X.rel<T){const l=um([-1,1]);yield{d:R(1,3.2),f:a=>{se(a);a.sor=.6}};yield{d:.75,f:(a,t,k)=>{se(a);so(a,l,1,mix(.45,.3,sm(k)),mix(2.35,3.65,sm(k)),2.5);X.grao2=k>.1?l:0;a.bo=k>.8?.6:0}};X.grao2=0;yield{d:1.2,f:(a,t)=>{se(a);a.bo=.14+.14*Math.abs(S(t*14));a.bw=.8;a.boc=1.4}}}X.grao2=0;{const l=ladoQ({});yield*sai(l,a=>MM(a,.75,1.75,2.7));X.pip=0;yield*vaA(naTela(l*R(2,7)))}X.fica='';continue}
if(ATV[q.a]){limpaCasa();trilha.length=0;X.esc=q;if(TOM[q.tom]){const o=TOM[q.tom];for(const k in o)J[k]=mix(J[k],o[k],.6);prende()}yield*liso(ATV[q.a](q.s));J.ted=Math.max(0,J.ted-.3);X.esc=null;X.deit=0;X.fica='';continue}
if(HI[q.a]&&X.area!='canto'){yield*desce();const g=HI[q.a][1](),t0=X.rel;for(;;){const n=g.next();if(n.done)break;yield n.value;if(s&&X.rel-t0>s){B.tira();NU.forEach(n=>{n.ax=0;n.al=0;n.ar=0});X.pip=X.grao2=X.escuro=X.raio=0;yield{d:.7,f:(a,t,k)=>{a.sob=.6;a.ox=.4}};break}}yield*desce();X.fica=''}}}
// larga o que esta fazendo; se estava no meio do caminho, volta para o chao
export const larga=()=>{if(!X.hist)return;para();if(!X.local||X.local=='chao'||X.local=='indo'){X.local='chao';const b=BA();vai(naTela(lugar.x),b.s,b.y)}};
export const compoe=(l,volta)=>{para();X.ac=null;X.fila=[];X.motivo='';X.agora='';X.hist={n:'mente',fz:0,g:passos(l),p:null,volta}};
export const roteiro=l=>{X.fila=[...l];X.ac=null},cena=c=>{para();X.cena=c;X.fica='';X.fila=[];X.ac=null;X.prox=1.2;X.tC=0};
export const falar=v=>{X.fala=v?{g:0,l:{x:2.3,y:2.5,z:1.2},r:{x:2.3,y:2.5,z:1.2},b:0,w:0,ale:v.ale??.7}:null};
export const toque=q=>{sente({car:-.25,ale:.12,exc:.2,ted:-.2,son:-.05});const g=performance.now(),dn=X.fica=='dorme'||X.hist?.p?.dm||X.cena=='dorme',perto=g-(X.tq||-1e9)<4500;X.tq=g;X.toques++;if(X.naCama){X.olho1=2.6;return}X.fica='';X.vont.sau=lim(X.vont.sau-.3,0,1);X.humor.ale=lim(X.humor.ale+.12,0,1.2);if(X.cena=='dorme'){faz('susto');return}if(X.hist)larga();else if(X.preso||X.local&&X.local!='chao'){roteiro([q=='cabeca'?'carinho':'cocegas']);return}if(dn){roteiro(['susto','carinho','boceja']);return}if(perto)roteiro(['caiRindo']);else roteiro([q=='cabeca'?(J.ten>.4||J.car<.2?'timido':'carinho'):q=='barriga'?'cocegas':J.ene>.45?'pulinho':'marcha','pegaDedo'])};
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
if(X.local=='numero'&&!X.deit){a.pend=1;a.sit=1;a.bal=.6+.4*S(t*.9);if(!X.ac&&X.fica!='dorme')a.sit=1}if(X.local=='borda'){a.bx-=X.lado*.3;a.tw-=X.lado*.2}
if(c=='acorda'&&!X.ac&&!X.fila.length)roteiro([X.tC<2?'espreguica':um(['acena','acenaDuas','pulinho','boceja','continencia']),.5]);
if(c=='gol'&&!X.ac&&!X.fila.length)faz(um(['comemora','danca','pirueta','risada'].filter(n=>n!=X.ult.at(-1))));
if(X.olho1>0){X.olho1-=dt;if(X.naCama){a.abD=.75;a.ox=0;a.oy=0;a.sor=.8}}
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
tg+=dt*9.5;fase+=dt*lim(passoV/(.58*L.s),5,13);B.passo(t,dt);for(const n of NU){n.v+=(-n.y*260-n.v*11)*dt;n.y+=n.v*dt;n.vx+=((n.ax-n.x)*300-n.vx*13)*dt;n.x+=n.vx*dt;n.l+=(n.al-n.l)*dt*6;n.vr+=((n.ar-n.r)*170-n.vr*13)*dt;n.r+=n.vr*dt}}
export function desenha(t,w,h){const m=M,L=lugar;m.raiz.position.set(L.x,L.y+A.y*L.s,0);m.raiz.scale.setScalar(L.s);m.raiz.rotation.y=A.giro+A.yaw-L.x*.035;m.raiz.rotation.z=A.dei;m.raiz.position.y+=A.dy*L.s;m.raiz.position.x-=Math.sin(-A.dei)*3.1*L.s;m.som.visible=Math.abs(A.dei)<.2;const by=-A.sit*(.62+A.pend*.3)-A.ag;m.G.position.y=by;
for(const b of m.br){const c=b.l<0?'l':'r',s=dobra(V3(b.l*1.82,3.45,.05)),e=dobra(V3(A[c+'x'],A[c+'y'],A[c+'z'])),d=e.clone().sub(s),C=lim(d.length(),2.25,3.15);let n=d.length();if(n>C){e.copy(s).addScaledVector(d,C/n);n=C}const f=Math.sqrt(Math.max(0,C*C-n*n))*.34,q=V3(b.l*.7,-.75,.3),u=d.clone().normalize();q.addScaledVector(u,-q.dot(u)).normalize();const mei=s.clone().add(e).multiplyScalar(.5).addScaledVector(q,f*2),P=[];
const nn=Math.max(n,1.2);for(let i=0;i<=16;i++){const rr=.42/nn,k=i<11?i/11*(1-rr):1-rr*(1-Math.sin((i-11)/5*PI/2)),p=s.clone().multiplyScalar((1-k)**2).addScaledVector(mei,2*k*(1-k)).addScaledVector(e,k*k),r=raio(p.y)+.27,o=Math.hypot(p.x,p.z);if(k>.2&&o<r&&o>.01){const j=mix(1,r/o,sm((k-.2)/.25));p.x*=j;p.z*=j}P.push(p)}for(let v=0;v<3;v++)for(let i=2;i<11;i++)P[i].multiplyScalar(.5).addScaledVector(P[i-1],.25).addScaledVector(P[i+1],.25);b.t.faz(P);b.P=P;const dir=P[13].clone().sub(P[9]).normalize(),la=V3(-b.l,0,.5);la.addScaledVector(dir,-la.dot(dir)).normalize();b.d.position.copy(P[10]).addScaledVector(la,.36).addScaledVector(dir,.1);b.d.quaternion.setFromUnitVectors(V3(0,1,0),dir.clone().addScaledVector(la,.6).normalize())}
for(const n of m.ant){const b=n.b0,d=n.p.clone().sub(b),q=b.clone().add(V3(n.l*.02,d.length()*.55,0).addScaledVector(d,.12)),P=[];for(let i=0;i<=10;i++){const k=i/10;P.push(b.clone().multiplyScalar((1-k)**2).addScaledVector(q,2*k*(1-k)).addScaledVector(n.p,k*k))}n.t.faz(P);n.b.position.copy(n.p)}
for(const p of m.pes){const pa=Math.max(0,S(tg+(p.l<0?0:PI)))*A.pas*.42,noar=A.y>.02||(L.t<9&&L.y>CHAO+.02),ar=noar?1:0,ki=p.l<0?A.peE:A.peD,vv=noar?lim((A.y>.02?A.vy:0)*.045,-.35,.6):0,f=fase+(p.l<0?0:PI),w=A.and,x=p.l*mix(.86,1.12,A.sit)*(1+A.abre*.7),z=mix(.32,mix(1.45,1.35,A.pend),A.sit)-S(f)*.82*w+ki*1.75-A.enc*.1,y=pa+ki*.95+A.enc*.5-ar*(1-A.enc)*.1+Math.max(0,-Math.cos(f))*.5*w-A.pend*(A.sit>.4?2.05:.35);const bl=A.bal*S(t*4.2+(p.l<0?0:PI))*.45;p.g.position.set(x,y+A.sit*.5,z+bl*.6);p.g.rotation.set(-A.sit*1.05*(1-A.pend*.75)+vv+A.enc*.25-ki*.35-pa*.3+S(f)*.35*w-bl,p.l*(.16+A.sit*.12),0);const s=dobra(V3(p.l*.78,1.05,0)).add(V3(0,by,0)),e=V3(0,.4,-.22).applyEuler(p.g.rotation).add(p.g.position),d=e.clone().sub(s),l=d.length();p.per.position.copy(s).addScaledVector(d,.5);p.per.scale.set(1,l+.1,1);p.per.quaternion.setFromUnitVectors(V3(0,1,0),d.normalize())}
const pc=X.cena=='pipoca'||!!X.pip;if(X.pip)X.grao=X.grao2||0;m.pip.visible=pc;if(pc)m.pip.position.copy(dobra(V3(0,1.45,2.75)));m.grao.visible=!!X.grao;if(X.grao){const b=m.br[X.grao<0?0:1];m.grao.position.copy(b.P[16]).add(V3(-X.grao*.12,.12,.2))}
B.desenha(t);const pu=.75+.35*Math.max(0,S(t*2.6))**6+.2*Math.max(0,S(t*2.6-.9))**8;m.mC.emissiveIntensity=pu*A.luzC*1.1;m.hC.position.copy(dobra(V3(0,1.92,raio(1.92)+.35)));m.hC.scale.setScalar(1.5+pu*.5);m.hC.material.opacity=.5*pu*A.luzC;m.som.material.opacity=.32*lim(1-A.y/2.4,.15,1);m.som.scale.setScalar(lim(1+A.y*.1,1,1.4));
const E={};for(const k of['ox','oy','abE','abD','fel','tri','bra','sono','sur','sob','boc','sor','bo','bw','perto','esp','lin','inf'])E[k]=A[k];E.ox=lim(E.ox,-1.3,1.3);E.oy=lim(E.oy,-1.2,1.3);E.bo=Math.max(0,E.bo);E.lin=Math.max(0,E.lin);E.inf=lim(E.inf,0,1.2);E.gir=t*9;E.abE=Math.max(0,E.abE);E.abD=Math.max(0,E.abD);rosto(m.rk.getContext('2d'),E);m.rt.needsUpdate=true;
if(m.w!=w||m.h!=h||m.q!=X.qual){m.q=X.qual;m.w=w;m.h=h;m.re.setPixelRatio(Math.min(X.qual||3,devicePixelRatio||1));m.re.setSize(w,h,false);m.cam.aspect=w/h;m.cam.position.set(0,.1,8/2/Math.tan(8*PI/180));m.cam.updateProjectionMatrix()}
m.re.toneMappingExposure+=((X.cena=='dorme'?.34:mix(X.noite?.72:1,.36,X.escuro||0))+(X.raio||0)*2.2-m.re.toneMappingExposure)*(X.raio?.5:.04);m.re.render(m.ce,m.cam)}
export const pose=()=>({A,lugar});
export const esquece=()=>{CAM={}};
