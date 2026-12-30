// antes e depois: o jeito de hoje e o jeito feito por animador, em tres camadas (base viva, gesto e olhar por cima)
import {mix,lim,sm} from './corpo.js';
import * as GE from './gente.js';
const S=Math.sin,PI=Math.PI,b=k=>S(lim(k,0,1)*PI);
export function prova(H){const{pe,so,MM,ges,ramo,desce,X,L,B,CHAO,ATV,quieto,vaA}=H;
X.dq??=null;const c=(n,o={})=>{const v=o.v||1,T=(o.ate??GE.dura(n))/v,t0=o.de||0;return{d:T-t0/v,i:o.i,f:(a,t,k)=>{GE.toca(a,n,t+t0/v,{...o,v,cab:X.cab});if(o.olha){const e=o.olha(t,k);a.ox=mix(a.ox,e[0],e[2]??1);a.oy=mix(a.oy,e[1],e[2]??1);a.tw+=e[0]*.16;a.bx+=e[0]*.05}o.f?.(a,t,k)}}};

return{
// so olhar: e onde a cabeca solta mais aparece
q_d_olha:function*(){yield*desce();yield pe(.5,a=>{a.ox=a.oy=0});const P=[[-1.15,.1,1.1],[1.15,.15,1.1],[.35,1.15,1.2],[.2,-1,1.1],[0,.05,.8]];for(const p of P)yield{d:p[2],f:(a,t)=>{a.ox=p[0];a.oy=p[1];a.tw+=p[0]*.32;a.bz-=p[1]*.1;a.sob=p[1]>.8?.8:.2;a.sor=.5}};yield pe(1.8,(a,t)=>{a.ox=0;a.oy=.05;a.bx+=.3;a.sob=.8;a.sor=.6;a.orl+=.5});yield pe(1.5,a=>{a.ox=0;a.oy=.05;a.bx-=.26;a.sor=1;a.fel=1});yield pe(.8)},
q_d_anda:function*(){yield*desce();const x=L.x;for(const d of[-2.6,2.4,0])yield*vaA(x+d);yield pe(1)},
q_a_senta:function*(){yield*desce();yield pe(.8);yield{d:.7,f:(a,t,k)=>{a.sit=sm(k*1.4)}};yield pe(5,(a,t)=>{a.sit=1;a.sor=.5});yield{d:.6,f:(a,t,k)=>{a.sit=1-sm(k*1.5)}};yield pe(1.2)},
q_d_senta:function*(){yield*desce();yield pe(.8);
yield c('senta',{chao:1,emenda:1,v:.86,olha:(t,k)=>[.35*b(k),k<.55?-.8:-.1,.8],f:(a,t,k)=>{a.sor=.4;a.lin=0;a.bo=k>.72?.25*b((k-.72)*3.6):0;a.abE=a.abD=k>.7&&k<.86?.2:1}});
const T=GE.dura('sentado');yield c('sentado',{chao:1,emenda:1,roda:1,ate:5.2,olha:(t)=>t<1.4?[0,.1,1]:t<3?[-1,.45,1]:t<4.1?[.7,.8,1]:[0,.05,1],f:(a,t)=>{a.sor=.75;a.sq*=1+S(t*2.1)*.014;a.peE+=.2*Math.max(0,S(t*3.4))*sm(t-1);a.peD+=.2*Math.max(0,-S(t*3.4))*sm(t-1);a.sob=t>1.3&&t<3?.5:0}});
yield c('levanta',{chao:1,emenda:1,v:.92,olha:(t,k)=>[0,k<.5?-.6:.25,.8],f:(a,t,k)=>{a.bra=.35*b(k*1.6);a.boc=1.1;a.sor=mix(.1,.8,sm(k*1.4-.4))}});
yield pe(1.6,(a,t,k)=>{const q=Math.exp(-t*4);a.sq*=1+.06*q*Math.cos(t*15);a.sor=.9;a.bx+=S(t*3)*.06})},
q_a_pega:function*(){yield*desce();const s=L.s,k=B().tem('livro'),z={x:L.x+2.3*s,y:L.y+.18*s,z:.3,s,rx:-PI/2,rz:.3,ry:0};k.o.solto=z;X.segura=null;yield pe(1);yield*vaA(z.x-.9);yield pe(1,(a,t,q)=>{a.oy=-1;a.bz+=.34*S(q*PI);so(a,1,1,1.6,.9,2.6);a.ox=.6});delete k.o.solto;X.segura=['livro'];const m=a=>{so(a,-1,1,1.12,1.75,2.75);so(a,1,1,1.12,1.75,2.75)};yield pe(3,(a,t)=>{m(a);a.oy=-.6});X.segura=null;B().tira('livro');yield pe(1)},
// abaixa de verdade: olha, dobra o joelho com as costas junto, as duas maos chegam no livro, faz forca, sobe passando um pouco e so entao olha o que pegou
q_d_pega:function*(){yield*desce();const s=L.s,k=B().tem('livro'),z={x:L.x+2.3*s,y:L.y+.18*s,z:.3,s,rx:-PI/2,rz:.3,ry:0};k.o.solto=z;X.segura=null;yield pe(1,(a,t)=>{const e=sm(t*3-.6);a.ox=1.05*e;a.oy=-.8*e;a.sob=.7*e});yield*vaA(z.x);
const z0={...z},zf=2.35*s,xf=L.x*(1-zf/28.46);yield{d:.7,f:(a,t,q)=>{const e=q<.22?-.13*S(q/.22*PI):sm((q-.22)/.72),u=lim(e,0,1);z.z=mix(z0.z,zf,sm(q*1.6));z.x=mix(z0.x,xf,sm(q*1.6));a.ag=.66*u;a.abre=.6*u;a.bz+=.5*e;a.sq=1-.13*e;a.oy=-1;a.ox=0;MM(a,1.15,mix(1.9,.95,u),mix(1.4,2.95,u))}};
const h0=.95;yield{d:.2,f:(a,t,q)=>{a.ag=.68;a.abre=.6;a.bz+=.52;a.sq=.86-.02*S(q*PI);a.oy=-1;MM(a,1.12,h0,2.95);z.y=mix(z0.y,L.y+.55*s,sm(q));z.rx=mix(z0.rx,-.9,sm(q));z.rz=mix(.3,0,sm(q))}};delete k.o.solto;X.segura=['livro'];
yield{d:.62,f:(a,t,q)=>{const e=1-(1-q)**2.3;a.ag=.66*(1-e);a.abre=.6*(1-e);a.bz+=.5*(1-e)-.14*b(q);a.sq=mix(.86,1.08,e);a.oy=mix(-1,-.3,e);MM(a,1.12,mix(h0,2.15,e),mix(2.95,2.75,e));a.bra=.3*b(q*1.4);a.lin=.4*(1-e);a.pn=.28*b(q)}};
yield pe(3.2,(a,t)=>{const m=Math.exp(-t*4.5),w=S(t*2.2);MM(a,1.12,1.85+.22*m*Math.cos(t*12)+w*.05,2.75);a.sq*=1+.05*m*Math.cos(t*12);a.bx+=w*.07;a.ox=t<1.7?S(t*4)*.35:0;a.oy=t<1.7?-.75:.1;a.sor=t<1.7?.4:1;a.fel=t>2?1:0;a.sob=t>1.1&&t<2?.9:0;a.sur=t>1.1&&t<1.7?.4:0});X.segura=null;B().tira('livro');yield pe(1)},
q_a_danca:function*(){X.dnova=0;yield*ATV.dancinha()},
q_d_danca:function*(){X.dnova=1;yield*ATV.dancinha();X.dnova=0},
q_a_tchau:function*(){yield*desce();yield pe(.6);yield ges('acena');yield pe(1)},
q_d_tchau:function*(){yield*desce();yield pe(.6);yield c('tchau3',{amp:1,olha:()=>[0,.1,1],f:(a,t,k)=>{a.sor=1;a.fel=k>.25&&k<.8?1:0;a.bo=.5*b(k*1.5);a.sq*=1+.035*S(t*7)*b(k);a.sob=.5}});yield pe(1.2,a=>{a.sor=.9})},
q_a_vibra:function*(){yield*desce();yield pe(.6);yield ges('comemora');yield pe(1)},
q_d_vibra:function*(){yield*desce();yield pe(.6);for(let i=0;i<2;i++)yield c('vibra3',{emenda:i?0:0,amp:1.35,l:i?-1:1,f:(a,t,k)=>{a.sor=1;a.fel=k>.2?1:0;a.bo=.9*b(k*1.2);a.boc=1.5;const p=Math.max(0,S(t*7.4));a.y+=.8*p*b(k);a.sq*=1+.05*p-.07*(1-p)*b(k)}});yield pe(1.1,a=>{a.sor=1})},
// ---- movimentos de robozinho ----
q_d_rdanca:function*(){yield*desce();B().tem('notas');yield pe(.6,(a,t)=>{a.sq*=1-.05*Math.abs(S(t*8));a.sor=1});for(let i=0;i<2;i++)yield c('r_danca',{gira:1,amp:1.2,emenda:i,l:i?-1:1,pes:0,f:(a,t)=>{const p=Math.abs(S(t*PI*2.4));a.sq*=1-.07*p;a.ag=(a.ag||0)+.14*p;a.sor=1;a.fel=S(t*1.9)>-.2?1:0;a.bo=.25+.2*p;a.pas=.5}});B().tira('notas');yield pe(1,a=>{a.sor=1})},
q_d_rtchau:function*(){yield*desce();yield pe(.4);yield c('r_tchau',{pes:0,f:(a,t,k)=>{a.sor=1;a.fel=k>.3&&k<.8?1:0;a.bo=.45*b(k*1.4);a.bx+=S(t*7)*.09*b(k);a.sq*=1+.03*S(t*14)*b(k)}});yield pe(1,a=>{a.sor=.9})},
q_d_rjoia:function*(){yield*desce();yield pe(.4);yield c('r_joia',{pes:0,f:(a,t,k)=>{const e=b(k);a.sor=1;a.bz-=.08*e;a.bx+=.12*e;a.sq*=1+.05*e;if(k>.4&&k<.7)a.abE=0}});yield pe(1,a=>{a.sor=.9})},
q_d_rsimnao:function*(){yield*desce();yield pe(.4);yield c('r_sim',{pes:0,maos:0,f:(a)=>{a.sor=1}});yield pe(.7);yield c('r_nao',{pes:0,maos:0,f:(a)=>{a.sor=-.35;a.bra=.15}});yield pe(1)},
// passinho de patinho: passo curto e rapido, o corpo tomba para o pe que esta no chao
q_d_pato:function*(){yield*desce();X.pato=1;const x=L.x;for(const d of[-1.6,2.4,-.8])yield*vaA(x+d);X.pato=0;yield pe(1.4,(a,t)=>{const m=Math.exp(-t*4);a.bx+=S(t*16)*.12*m;a.sor=1;a.fel=t>.4?1:0})},
...Object.fromEntries(Object.entries(CARA).map(([n,f])=>['q_d_'+n,function*(){yield*desce();const D=f.d||{};if(D.o)B().tem(D.o);yield pe(.35);for(let i=0;i<(D.x||1);i++)yield c(n,{amp:D.amp||1.35,v:D.v,pes:n[0]=='m'?undefined:0,emenda:i,l:D.vira&&i%2?-1:1,maos:D.maos,f:(a,t,k)=>{const e=Math.min(1,k*6,(1-k)*6);f.f(a,t,k,lim(e,0,1),S,b,so)}});if(D.o)B().tira(D.o);yield pe(1)}]))}}
// a cara dele em cada sentimento: o corpo veio da pessoa que animou, o rosto e do Moto
const L1=(a,k,v,e)=>a[k]=(a[k]??0)+(v-(a[k]??0))*e;
export const CARA={
s_pride:{f:(a,t,k,e,S,b,so)=>{so(a,-1,e*.9,2.1,2.15,1.25);so(a,1,e*.9,2.1,2.15,1.25);L1(a,'sor',1,e);a.sq*=1+.05*e;a.fel=k>.45&&k<.8?1:0;a.orl+=.7*e}},
s_embarrassment:{f:(a,t,k,e)=>{L1(a,'sor',.5,e);a.boc=1.5;a.orl-=1.1*e;a.sq*=1-.04*e;a.abE=a.abD=1-.35*e}},
s_fear:{f:(a,t,k,e,S,b,so)=>{so(a,-1,e*.9,.5,3.5,2.6);so(a,1,e*.9,.5,3.35,2.6);a.sur=.9*e;a.sob=1.1*e;L1(a,'sor',-.5,e);a.bo=.25*e;a.bx+=S(t*46)*.02*e;a.orl+=1.1*e;a.sq*=1-.07*e}},
s_surprise:{f:(a,t,k,e,S,b)=>{a.sur=1.2*e;a.sob=1.3*e;a.bo=.6*e;a.bw=.65;a.y+=.7*b(lim(k*4-.5,0,1));a.orl+=1.4*e}},
s_anger:{f:(a,t,k,e)=>{a.bra=1*e;L1(a,'sor',-.8,e);a.sq*=1-.05*e;a.orl-=.6*e}},
s_annoyance:{f:(a,t,k,e,S)=>{a.bra=.5*e;L1(a,'sor',-.4,e);a.abE=a.abD=1-.35*e;a.peD=.22*Math.max(0,S(t*9))*e}},
s_sadness:{f:(a,t,k,e)=>{a.tri=e;L1(a,'sor',-1,e);a.orl-=1.3*e;a.sq*=1-.07*e}},
s_grief:{f:(a,t,k,e,S,b,so)=>{so(a,-1,e,.76,4.75,2.6);so(a,1,e,.76,4.75,2.6);a.tri=e;L1(a,'sor',-1,e);a.orl-=1.6*e;a.sq*=1-.1*e+S(t*9)*.012*e;a.abE=a.abD=1-e*.9}},
s_disappointment:{f:(a,t,k,e)=>{a.tri=.6*e;L1(a,'sor',-.7,e);a.sq*=k<.3?1+.06*e:1-.08*e;a.orl-=.9*e;a.bo=k>.3&&k<.5?.25:0}},
s_relief:{f:(a,t,k,e)=>{L1(a,'sor',.8,e);a.sq*=k<.35?1+.08*e:1-.06*e;a.abE=a.abD=k>.25&&k<.7?0:1;a.bo=k>.35&&k<.65?.3:0;a.bw=.5}},
s_love:{f:(a,t,k,e)=>{L1(a,'sor',1,e);a.fel=k>.2&&k<.85?1:0;a.boc=1.6;a.luzC=1+.8*e},d:{o:'coracoes'}},
s_caring:{f:(a,t,k,e)=>{L1(a,'sor',.9,e);a.boc=1.4;a.sob=.6*e;a.luzC=1+.6*e}},
s_curiosity:{f:(a,t,k,e,S,b,so)=>{so(a,1,e,.42,3.1+S(t*3)*.05,2.45);a.sob=1*e;a.lin=.2*e;a.abE=1+.15*e;a.abD=1-.25*e;a.orl+=.9*e;L1(a,'sor',.2,e)}},
s_confusion:{f:(a,t,k,e)=>{a.sob=1*e;L1(a,'sor',-.25,e);a.orl+=.4*e},d:{o:'duvida'}},
s_nervousness:{f:(a,t,k,e,S,b,so)=>{so(a,-1,e*.9,.36+S(t*6)*.1,2.35,2.7);so(a,1,e*.9,.36+S(t*6+1)*.1,2.55,2.6);a.sob=.8*e;L1(a,'sor',-.35,e);a.bx+=S(t*30)*.01*e;a.bo=.12*e}},
s_excitement:{f:(a,t,k,e,S)=>{L1(a,'sor',1,e);a.bo=.7*e;a.fel=S(t*3)>-.2?1:0;a.boc=1.5;a.y+=.35*Math.abs(S(t*7.8))*e}},
s_joy:{f:(a,t,k,e,S)=>{L1(a,'sor',1,e);a.bo=.8*e;a.fel=1;a.boc=1.5;a.y+=.3*Math.abs(S(t*7.8))*e},d:{x:2}},
s_optimism:{f:(a,t,k,e,S,b,so)=>{const u=b(lim(k*2.4-.1,0,1));so(a,-1,e,1.9,3.6+1.9*u,1.5);a.y+=.35*b(lim(k*4-.6,0,1));L1(a,'sor',1,e);a.bra=.2*e;a.bo=.35*e;a.sq*=1+.05*e;a.orl+=.6*e}},
s_realization:{f:(a,t,k,e,S,b,so)=>{const u=lim(k*7-.4,0,1);so(a,-1,e,2.35,3+2.8*u+.1*S(t*5),1.1);a.sur=k<.5?.7*e:0;a.sob=1*e;L1(a,'sor',.9,e);a.bo=.35*e;a.orl+=1.1*e}},
s_gratitude:{f:(a,t,k,e)=>{L1(a,'sor',.9,e);a.abE=a.abD=k>.3&&k<.62?0:1}},
s_amusement:{f:(a,t,k,e,S,b,so)=>{so(a,1,e,.45,3.45+Math.abs(S(t*13))*.08,2.5);L1(a,'sor',1,e);a.fel=k>.12&&k<.9?1:0;a.bo=(.3+.35*Math.abs(S(t*13)))*e;a.sq*=1-.045*Math.abs(S(t*13))*e;a.boc=1.4}},
s_admiration:{f:(a,t,k,e,S)=>{L1(a,'sor',1,e);a.fel=1;a.bo=.35*e;a.sq*=1+.03*S(t*16)},d:{x:3}},
s_hitarea_hands:{f:(a,t,k,e,S,b,so)=>{so(a,-1,e,2.75+S(t*11)*.4,5.2+S(t*11+1.4)*.12,.8);a.bx+=.12*e;L1(a,'sor',1,e);a.fel=k>.3&&k<.75?1:0;a.bo=.35*e}},
m_charleston:{f:(a,t,k,e,S)=>{a.sor=1;a.fel=S(t*2)>-.3?1:0;a.bo=.3;a.sq*=1-.05*Math.abs(S(t*8.4))},d:{o:'notas',x:2,amp:1.2}},
m_pump:{f:(a,t,k,e,S)=>{a.sor=1;a.fel=S(t*2)>-.3?1:0;a.bo=.35;a.sq*=1-.06*Math.abs(S(t*9.4))},d:{o:'notas',x:3,amp:1.5}},
m_dab:{f:(a,t,k,e)=>{a.sor=1;a.fel=k>.35&&k<.75?1:0;a.bo=.3*e},d:{x:2,vira:1,amp:1.4}},
m_bateria:{f:(a,t,k,e,S)=>{a.sor=1;a.bo=.25;a.bra=.15;a.bz+=.05*Math.abs(S(t*9))},d:{o:'notas'}}};
