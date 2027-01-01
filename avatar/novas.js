// jeitos refeitos para o corpo de capuz: cada um com comeco, meio e fim que da para entender de longe
import {mix,lim,sm} from './corpo.js';
const S=Math.sin,C=Math.cos,PI=Math.PI,b=k=>S(lim(k,0,1)*PI),ou=x=>1-(1-lim(x,0,1))**3,R=(a,b)=>a+Math.random()*(b-a);
export function novas(H){const{pe,so,MM,ges,ramo,desce,vaA,naTela,X,L,lar,B,CHAO,J}=H,px=x=>{L.x=L.X=x},feliz=(a,x=1)=>{a.sor=1;a.bo=.35*x;a.boc=1.2},
// mao com direcao: d para onde vao os dedos, n para onde olha a palma, cu quanto fecha, ind indicador esticado
mao=(l,w,d,n,cu=.08,ind=0,pol=0)=>{(X.maoQ??={})[l<0?"l":"r"]={w,d,n,cu,ind,pol,em:X.rel}},
pe2=(a,x,y,z,p,x2,y2,z2,p2)=>{a.mo=1;a.plx=x;a.ply=y;a.plz=z;a.plp=p;a.prx=x2;a.pry=y2;a.prz=z2;a.prp=p2},
po=(x,n=4,f=1)=>{const k=B().tem('poeira');for(let i=0;i<n;i++)(k.o.q||=[]).push({x:x+R(-.3,.3),y:CHAO+R(0,.15),z:.9,vx:R(-1,1)*f,vy:R(.3,1.2)*f,e:0})};
// espaco livre: da beira da hora (se tiver) ate a borda. ele comeca numa ponta e vai para a outra, sem passar na frente da hora
const zona=()=>{const s=L.s,c=H.cel?.()||[],d=c.length?Math.max(...c.map(q=>q.x+(q.w||0)/2))+1.5*s:-1e9,m=lar()/2-2.5*s,a=Math.max(d,-m);return m-a>3*s?[a,m]:[-m,m]},
ponta=function*(){const[a,m]=zona(),l=m-L.x>=L.x-a?1:-1,x=l>0?a:m,falta=5.5*L.s-Math.abs((l>0?m:a)-L.x);if(L.x<a-.3||L.x>m+.3||falta>0){const y=l>0?Math.max(a,Math.min(L.x,m-5.5*L.s)):Math.min(m,Math.max(L.x,a+5.5*L.s));if(Math.abs(y-L.x)>.3)yield*vaA(y)}return[l,a,m]};
// maos tapando os olhos, palma no rosto, dedos para cima
const tapa=(a,e,l,ab=0)=>{so(a,l,1,mix(2.2,.84+ab*1.25,e),mix(1.6,4.06-ab*.5,e),mix(.8,2.25-ab*.15,e));mao(l,e,[-l*(.22-ab*.5),1,-.06],[0,0,-1],.06)};
return{mao,
*cade(){yield*desce();yield pe(.8,a=>{a.cy=0;a.tw=0;a.ox=0;a.oy=.1;a.sor=1;a.sob=.6});const n=2+(J().ale>.6);for(let i=0;i<n;i++){const esp=i==n-1?1:0;
yield{d:.45,f:(a,t,k)=>{const e=sm(k*1.2);tapa(a,e,-1);tapa(a,e,1);a.bz+=.06*e;a.abE=a.abD=k>.6?0:1}};
yield pe(R(1.1,1.5),(a,t)=>{tapa(a,1,-1);tapa(a,1,1);a.abE=a.abD=0;a.bx+=S(t*3.4)*.07;a.sor=.6;a.sq=1-.03*Math.abs(S(t*3.4))});
if(esp)for(const l of[-1,1])yield{d:1,f:(a,t,k)=>{const e=sm(k*5)*(1-sm((k-.75)*5));tapa(a,1,l,e);tapa(a,1,-l);a[l<0?'abE':'abD']=e>.3?.8:0;a[l<0?'abD':'abE']=0;a.bx+=-l*.1*e;a.ox=l*.3*e;a.sor=1}};
yield{d:1,f:(a,t,k)=>{const e=ou(k*3.2)*(1-.25*sm((k-.6)*2.5));for(const l of[-1,1]){so(a,l,1,mix(.9,2.35,e),mix(4.06,4.1,e),mix(2.25,1.5,e));mao(l,1,[l*.45*e-l*.2*(1-e),1,0],[0,0,e>.35?1:-1],0)}a.abE=a.abD=1;a.sur=.8*(1-k);a.sob=1;feliz(a,2.2);a.y=.45*b(k*2.2);a.sq=1+.07*b(k*2.2);a.ox=0;a.oy=.1;a.fel=k>.55?1:0}}}
yield ges('risada')},

*umpe(){yield*desce();const l=ramo('umpe-lado',[['direita',.5],['esquerda',.5]])=='direita'?1:-1,pos=(a,e,w=0,h=1)=>{const y=1.0*e*h,z=mix(.3,1.75,e)+w*.2;a.mo=1;const A=l>0?'pr':'pl',Q=l>0?'pl':'pr';a[A+'x']=l*mix(.86,.8,e);a[A+'y']=y;a[A+'z']=z;a[A+'p']=.15*e;a[Q+'x']=-l*mix(.86,.3,e);a[Q+'y']=0;a[Q+'z']=.3;a[Q+'p']=0;a.bx+=-l*.1*e+w*.13};
yield{d:.5,f:(a,t,k)=>{a.bx+=l*.1*b(k);a.ag=.15*b(k);MM(a,2.5,2.4,.5);a.oy=-.5}};yield{d:.55,f:(a,t,k)=>{const e=sm(k*1.1);pos(a,e);MM(a,mix(2.5,2.9,e),mix(2.4,3.6,e),.4);a.oy=-.4;a.sob=.4}};
yield pe(3.2,(a,t)=>{const q=Math.min(1,t/2.6),w=S(t*3.1)*.5+S(t*7.3)*.5*q;pos(a,1,w,1+.06*S(t*5));so(a,-1,1,2.9,3.6+w*.75*(.4+q),.4);so(a,1,1,2.9,3.6-w*.75*(.4+q),.4);a.oy=-.1;a.lin=.5;a.sob=.4+.3*q});
if(ramo('umpe-fim',[['p_firme',.45+J().cuid*.3],['p_cai',.45+J().son*.3]])=='p_firme'){yield{d:.3,f:(a,t,k)=>{pos(a,1-sm(k));MM(a,2.6,3,.6)}};yield ges('comemora')}
else{const x0=L.x;for(let i=0;i<3;i++)yield{d:.3,f:(a,t,k)=>{px(x0-l*.42*L.s*(i+k));pos(a,1-.15*i,S(k*9));a.y=.35*b(k);a.sur=1;a.bo=.5;so(a,-1,1,2.8,3.6+S(t*16+i)*1.2,.5);so(a,1,1,2.8,3.6-S(t*16+i)*1.2,.5);if(k>.95)po(L.x,1)}};yield{d:.3,f:(a,t,k)=>{pos(a,1-sm(k*1.4));a.sq=1-.08*b(k);a.sur=.6;MM(a,2.4,2.2,1)}};yield ges('risada')}},

// perna que vai para tras, chute, bola que bate la na frente e volta, e ele para com a sola
*chuteNovo(P,k,y0,xp){const s=L.s,Y=1.28,cor=(a,e=1)=>{a.yaw=Y*e;a.ox=.5;a.oy=-.45;a.lin=.3},x0=L.x,bx=x0+2.25*s,ve=6.5+J().emp*3;
yield{d:.35,f:(a,t,q)=>{const e=sm(q*1.2);cor(a,e);P.x=mix(xp,bx,e);P.z=mix(1.2,.75*s,e);k.o.vx=(bx-xp)*3;MM(a,2.2,2.2,.6)}};
yield{d:.38,f:(a,t,q)=>{const e=sm(q*1.15);cor(a);k.o.vx=0;pe2(a,-.7,0,.5,0,.7,.75*e,mix(.3,-2.3,e),.75*e);a.bz-=.1*e;a.tw-=.3*e;so(a,-1,1,2.1,mix(2.2,3.9,e),mix(.6,1.9,e));so(a,1,1,2.3,2.6,-.8*e)}};
yield{d:.12,f:(a,t,q)=>{const e=q*q;cor(a);a.duro=1;pe2(a,-.7,0,.5,0,.7,mix(.75,.12,sm(q*1.3)),mix(-2.3,2.7,e),mix(.75,-.1,e));a.tw+=mix(-.3,.25,e);so(a,-1,1,2.1,3.7,mix(1.9,-.6,e));so(a,1,1,2.3,3,mix(-.8,1.7,e))}};
const m=Math.min(lar()/2-.7*s,x0+6.5*s);let vx=ve,vy=5+J().emp*2,x=P.x,y=y0,volta=0,ta=0;k.o.am=1;const D=lim((m-bx)/ve*2.5,1.1,2.3);
yield{d:D,f:(a,t,q)=>{const d=lim(t-ta,0,.05);ta=t;vy-=20*d;y+=vy*d;if(y<y0){y=y0;vy=Math.abs(vy)*.55;if(vy<.8)vy=0}if(!volta){x+=vx*d;if(x>m){x=m;volta=t;k.o.am=1}}else{const r=lim((t-volta)/Math.max(.2,D-volta),0,1);x=mix(m,bx,ou(r)*.35+r*.65)}P.x=x;P.y=y;k.o.vx=volta?-4:vx;
const e=ou(t*9),f=1-sm((t-.28)*3.2);cor(a);a.duro=t<.3?1:0;if(f>.01)pe2(a,-.7,0,.5,0,.7,mix(.12,1.2,e)*f,mix(.3,3.1,f),-.45*e*f);a.bz-=.16*f*e;a.y=.12*f*e;so(a,-1,1,2.2,mix(2.4,3.2,f),mix(.6,-.8,f));so(a,1,1,2.3,mix(2.4,3.8,f),mix(.6,1.6,f));a.bo=.5*f;a.ox=lim((P.x-L.x)/5,.2,1);a.oy=lim((P.y-L.y)/s/5-.5,-.6,.6);a.sob=.6;a.sor=.8}};
P.y=y0;k.o.vx=0;yield{d:.34,f:(a,t,q)=>{const e=sm(q*1.5);cor(a);P.x=bx;k.o.vx=0;pe2(a,-.7,0,.3,0,.7,1.12*e,mix(.3,3.1,e),-.15);MM(a,2.5,2.9,.5)}};yield pe(.55,(a,t)=>{cor(a);a.yaw=.9;pe2(a,-.7,0,.3,0,.7,1.12,3.1,-.15);MM(a,2.3,2.6,.5);a.ox=-.4;a.oy=.1;feliz(a,1.2)});
yield{d:.4,f:(a,t,q)=>{const e=sm(q);a.yaw=mix(.9,.4,e);pe2(a,-.7,0,.3,0,.7,1.12*(1-e),mix(3.1,.3,e),0);P.z=mix(.75*s,1.2,e)}}},

// de lado na prancha, pe de tras empurra o chao, agacha, pula com a prancha girando e freia
*skate(){yield*desce();const[l,za,zm]=yield*ponta(),s=L.s,K=B().tem('skate',{y:.54,gi:0,dx:-9}),o=K.o,Y0=L.y,alt=.58*s,vira=(a,e=1)=>{a.yaw=l*.42*e;a.cy=(a.cy||0)+l*.5*e;a.ox=l*.7*e;a.sor=.8},base=(a,ab=1,ag=.18)=>{vira(a);const X1=1.75*ab;pe2(a,-X1,0,.45,0,X1,0,.45,0);a.ag=ag},br=(a,t,h=3.1)=>{so(a,-1,1,2.8,h+S(t*3.3)*.45,.5);so(a,1,1,2.8,h-S(t*3.3)*.45,.5)},sobe=y=>{L.y=L.Y=Y0+y;o.y=.54-y/s};X.peB=1;
// a prancha chega rolando e ele para com o pe
const q0=5.5*s;o.dx=-l*q0/s;yield{d:.9,f:(a,t,k)=>{o.dx=-l*q0/s*(1-sm(k*1.05));a.ox=-l*(1-k);a.oy=-.5;a.sob=.6;a.sor=.7;const e=sm((k-.55)*3);a.mo=e;const A=l>0?'pl':'pr',Q=l>0?'pr':'pl';a[A+'x']=-l*1.2;a[A+'y']=.95*b(k*1.1);a[A+'z']=.5;a[Q+'x']=l*.86;a[Q+'z']=.3}};
yield{d:.4,f:(a,t,k)=>{const e=sm(k);base(a,mix(.5,1,e),.3*b(k));sobe(alt*e);a.y=.35*b(k);br(a,t);a.oy=-.5}};
const anda=(x1,d,f,lin=1)=>{const x0=L.x;return{d,f:(a,t,k)=>{px(mix(x0,x1,lin?k:sm(k)));o.roda=(x1-x0)/d*(lin?1:1-k);base(a);br(a,t);f?.(a,t,k)}}};
const ini=L.x,A=l>0?'pl':'pr';const empurra=(a,t,k)=>{const q=(k*2)%1,e=b(q*1.05);a[A+'x']=-l*mix(1.2,3.2,sm(q*1.4))*Math.max(.4,e)-l*.3;a[A+'y']=-.95*b(q*1.3)+.25*(q>.75?b((q-.75)*4):0);a[A+'z']=mix(.45,2.1,b(q*1.1));a.ag=.34*e;a.bx+=l*.2*e;a.bra=.25;so(a,-l,1,2.2,2.5,-.3);so(a,l,1,2.1,3.2+e*.5,1.8)};
const ida=lim(ini+l*3.2*s,za,zm),fim=lim(ini+l*6.6*s,za,zm),meio=mix(ida,fim,.35);
yield anda(ida,2,empurra);yield anda(meio,.5,(a,t,k)=>{a.ag=.18+.55*sm(k*1.6);a.sq=1-.1*sm(k*1.5);so(a,-1,1,2.4,1.9,.6);so(a,1,1,2.4,1.9,.6);a.oy=-.2});
const x2=mix(meio,fim,.62);yield anda(x2,.78,(a,t,k)=>{const h=4*k*(1-k);a.duro=1;a.y=1.35*h;a.ag=.55*b(k);a.sq=1+.05*b(k*2)-.08*sm((k-.85)*7);o.gi=sm(k)*2*PI;o.y=-.04-.55*b(k);so(a,-1,1,2.9,mix(2.4,5,b(k)),.5);so(a,1,1,2.9,mix(2.4,5,b(k)),.5);a.sur=k<.5?1:0;a.fel=k>.5?1:0;feliz(a,2)});o.gi=0;o.y=-.04;po(L.x,3);
yield anda(fim,.7,(a,t,k)=>{a.ag=.6*Math.exp(-t*7)+.18;feliz(a,1.5);a.fel=1},0);yield pe(.45,(a,t)=>{base(a);br(a,t);a.oy=0});
yield{d:.4,f:(a,t,k)=>{const e=sm(k);vira(a,1-e);a.mo=1-e;a.plx=-1.2;a.prx=1.2;a.plz=a.prz=.45;sobe(alt*(1-e));a.y=.4*b(k);o.dx=l*3.2*sm(k*.6)}};sobe(0);X.peB=0;
yield{d:.7,f:(a,t,k)=>{o.dx=l*(1.15+6.5*k*k+k);a.ox=l*.8;a.oy=-.4;a.sob=.5;MM(a,2.3,2.2,.7)}};B().tira('skate');yield ges('comemora')},

// cambalhota: corre, agacha, apoia as maos, vira uma bola, rola duas voltas e para de pe com os bracos abertos
*jo_rola(){yield*desce();const[l,za,zm]=yield*ponta(),s=L.s,x0=L.x,Yw=l*1.35,V=Math.max(3*s,Math.min(6.4*s,l>0?zm-x0:x0-za));
yield{d:.35,f:(a,t,k)=>{const e=sm(k*1.4);a.yaw=Yw*e;a.ox=l*.5;a.bra=.25;a.sor=.5;MM(a,2.1,2.6,.8)}};
yield{d:.5,f:(a,t,k)=>{const e=sm(k*1.2);a.yaw=Yw;pe2(a,-.9,0,.7,0,.9,0,-.5,.3*e);a.ag=.95*e;a.bz+=.34*e;a.sq=1-.14*e;a.cp=(a.cp||0)+.25*e;MM(a,1.5,mix(2.6,1.7,e),mix(.8,3.4,e));a.bra=.3;a.lin=.5}};
const x1=x0+l*.5*s,N=2;let pz=0;yield{d:1.55,f:(a,t,k)=>{const q=sm(k*.97+.015),z=q*N*2*PI,e=sm(k*9)*(1-sm((k-.88)*8.5));a.duro=2;a.yaw=Yw;px(mix(x0,x0+l*V,q)+0);X.rola=1;X.tb=1;a.tom=z;a.dy=0;a.bz+=.42*e;a.sq=mix(.86,.88,e);a.cp=(a.cp||0)+.95*e;pe2(a,-.75,1.0*e,2.2*e+.3,-.5*e,.75,1.0*e,2.2*e+.3,-.5*e);MM(a,1.3,mix(1.7,1.5,e),mix(3.4,2.9,e));a.fel=1;a.sor=.6;if(Math.floor(k*6)>pz){pz=Math.floor(k*6);po(L.x-l*1.2*s,2,.8)}}};X.volta360=N;X.rola=0;
yield{d:.32,f:(a,t,k)=>{const e=sm(k);a.duro=1;a.yaw=Yw;pe2(a,-.9,0,.7,0,.9,0,-.1,0);a.ag=.8*(1-e);a.bz+=.3*(1-e);a.sq=mix(.88,1.04,e);MM(a,mix(1.3,2.6,e),mix(1.6,5,e),mix(2.9,.8,e));a.sor=1}};
yield pe(1.3,(a,t)=>{const e=Math.exp(-t*3);a.yaw=Yw*(1-sm(t*3));a.y=.25*Math.abs(S(t*9))*e;MM(a,2.5,5+S(t*16)*.15*e,.7);for(const l2 of[-1,1])mao(l2,1,[l2*.5,1,0],[0,0,1],0);feliz(a,2);a.fel=t>.3?1:0});
if(ramo('rola',[['tonto_r',.3+J().son*.3],['firme',.7]])=='tonto_r'){B().tem('tonto');yield pe(1.8,(a,t)=>{const w=S(t*4.4);pe2(a,-1.1,.35*Math.max(0,w),.4,0,1.1,.35*Math.max(0,-w),.4,0);a.bx+=w*.3;a.esp=1;MM(a,2.2,2.8+w,1.2,2.2,2.8-w,1.2)});B().tira('tonto');yield ges('risada')}B().tira('poeira')},

// pe ante pe: joelho alto, pisa na ponta, para, faz shh para quem olha, e segue
*jo_sorrateiro(){yield*desce();const[l,za,zm]=yield*ponta(),s=L.s,Yw=l*.95,pata=(a,t)=>{for(const g of[-1,1]){so(a,g,1,1.15,3.35+S(t*3+g)*.12,2.9);mao(g,1,[-g*.1,-.15,1],[0,-1,-.1],.42)}},
passo=(g,d=.95)=>{const x0=L.x,A=g<0?'pl':'pr',Q=g<0?'pr':'pl';return{d,f:(a,t,k)=>{const sb=b(lim(k/.86,0,1))**.8,fr=sm((k-.18)/.6);a.yaw=Yw;a.mo=1;a[A+'x']=g*.75;a[A+'y']=1.12*sb;a[A+'z']=mix(-1.3,1.7,fr);a[A+'p']=.35*sb;a[Q+'x']=-g*.75;a[Q+'y']=.0;a[Q+'z']=mix(1.7,-1.3,fr);a[Q+'p']=.3*sm((k-.5)*2);px(x0+l*1.75*s*fr);a.y=.14*sb;a.ag=.3-.22*sb;a.bz+=.2-.08*sb;a.bx+=-g*.05*sb;pata(a,t+g);a.ox=l*.5;a.oy=-.05;a.sob=.3;a.sor=.3;a.lin=.3}}};
const shh=function*(){yield{d:.3,f:(a,t,k)=>{const e=ou(k*1.6);a.duro=1;a.yaw=mix(Yw,l*.15,e);a.sur=.8;a.sob=.9;a.ag=.25*e;pata(a,0)}};yield pe(1.7,(a,t)=>{const e=sm(t*4)*(1-sm((t-1.45)*5));a.yaw=l*.15;a.ag=.22;so(a,1,1,mix(1.3,.32,e),mix(3.1,2.98,e),mix(2.4,2.45,e));mao(1,e,[-.1,1,-.08],[-1,0,-.25],.85,1);so(a,-1,1,1.5,1.9,1.9);a.ox=0;a.oy=.1;a.bo=.22*e;a.bw=.35;a.sob=.9;a.abE=t>.9&&t<1.2?0:1})};
const tem=()=>l>0?L.x+1.7*s<zm:L.x-1.7*s>za;yield{d:.5,f:(a,t,k)=>{const e=sm(k*1.3);a.yaw=Yw*e;a.ag=.3*e;a.bz+=.2*e;a.ox=l*(k<.5?-.9:.6);pata(a,0)}};
let g=-l;for(let i=0;i<3&&tem();i++){yield passo(g);g=-g}yield*shh();for(let i=0;i<3&&tem();i++){yield passo(g,.85);g=-g}
yield{d:.25,f:(a,t,k)=>{a.ag=.5*k;a.yaw=Yw*(1-k);MM(a,1.6,2.4,1.8)}};yield{d:.5,f:(a,t,k)=>{a.y=.8*b(k);a.sq=1+.06*b(k);MM(a,2.4,5,.9);feliz(a,1.6)}};yield ges('risada')},

// pedra, papel e tesoura: a mao balanca com a contagem e mostra a escolha virada para quem joga. X.jk diz em que pe esta o jogo
*jokenpo(){yield*desce();while(X.jk){const k=X.jk,f=k.f;
if(f=='conta')yield{d:.1,f:(a,t,q)=>{const r=(X.rel-k.em),y=Math.abs(S(r*PI/k.T));so(a,1,1,1.5,2.35+1.15*y,2.6);mao(1,1,[-.25,.25,1],[-1,.1,0],1);so(a,-1,1,1.2,2.1,2.5);mao(-1,1,[.55,.1,.7],[0,1,0],.05);a.sq=1-.03*(1-y);a.ag=.08*(1-y);a.ox=0;a.oy=.1;a.sor=.8;a.sob=.5;a.boc=1.1}};
else if(f=='mostra')yield{d:.1,f:(a,t,q)=>{const e=ou((X.rel-k.em)*6),m=k.m;so(a,1,1,mix(1.5,2.75,e),mix(2.5,3.7,e),mix(2.6,2.3,e));mao(1,1,[-.08,1,.22],[0,-.1,1],m=='palma'?0:1,m=='tesoura'?2:0);so(a,-1,1,1.9,1.9,1.4);a.ox=.1;a.oy=0;a.sur=.5*(1-e);a.sob=.7;a.sor=.7;a.bz+=.06}};
else if(f=='ganhou')yield pe(.1,a=>{const r=X.rel-k.em;MM(a,2.3,5+S(r*15)*.15,.9);for(const l of[-1,1])mao(l,1,[l*.4,1,0],[0,0,1],.9);a.y=.4*Math.abs(S(r*7.5));feliz(a,2);a.fel=1});
else if(f=='perdeu')yield pe(.1,a=>{const r=X.rel-k.em;MM(a,1.1,2,1.8);a.bz+=.24;a.ag=.15;a.tri=.6;a.sor=-.6;a.oy=-.6;a.bx+=S(r*2.2)*.05});
else if(f=='empate')yield pe(.1,a=>{const r=X.rel-k.em;so(a,-1,1,2.2,3.2,1.6);so(a,1,1,2.2,3.2,1.6);for(const l of[-1,1])mao(l,1,[l*.8,.25,.5],[0,1,0],.05);a.sob=.9;a.sor=.5;a.cr=(a.cr||0)+.12*S(r*3)});
else yield pe(.1,a=>{a.ox=0;a.oy=.1;a.sor=.8;a.sob=.5})}},
// tira de tras das costas, luva bate com luva, tres combinacoes com alvo de estrela, bracos para cima
*pega(o,f){const V=-.45;yield{d:.4,f:(a,t,k)=>{const e=sm(k*1.3);MM(a,mix(2.2,1.2,e),mix(1.6,1.9,e),mix(.6,-1.9,e));a.yaw=V*e;a.ox=-.5;a.sor=.7;a.sob=.5;a.bz-=.05*e}};B().tem(...o);yield{d:.5,f:(a,t,k)=>{const e=ou(k*1.2);f(a,e);a.sq=1+.04*b(k);feliz(a)}}},
*larga(o,f){yield{d:.45,f:(a,t,k)=>{const e=sm(k*1.2);f(a,1-e);a.sor=.6}};B().tira(o);yield{d:.35,f:(a,t,k)=>{const e=1-sm(k*1.2);MM(a,mix(2.2,1.2,e),1.9,mix(.6,-1.9,e));a.sor=.6}}}
}}
