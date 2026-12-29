// a chuva dele: so existe quando esta chovendo de verdade. cada vez sai de um jeito, pelo que ele sente
import {mix,lim,sm} from './corpo.js';
const S=Math.sin,PI=Math.PI,um=l=>l[Math.floor(Math.random()*l.length)],R=(a,b)=>a+Math.random()*(b-a),b=k=>S(lim(k,0,1)*PI);
export const DE_C={ch_corre:{emp:.9,ale:.7,ene:.6,med:-1},ch_curioso:{cur:.7,ali:.3},ch_foge:{med:1.3,ten:.7,emp:-.5},ch_veste:{org:.5,tei:.5,cuid:.4},
c_pinga:{cur:.6,ale:.2},c_corre:{ene:.9,emp:.7,ale:.4},c_pega:{cur:.6,cari:.2},c_poca:{ale:.7,emp:.5,ene:.3},c_numeros:{med:.7,ver:.6,ale:.2},c_guarda:{tei:.6,org:.4,son:.2},c_tenda:{ene:-1.1,med:.8,son:.6},
c_pula:{emp:.6,ene:.6,org:.3},c_desiste:{ene:-.8,fru:.6,ver:.3},c_ri:{ale:.9,ver:-.4},c_ver:{ver:.9,ten:.3}};
export const DEIXA_C={c_corre:{ene:-.16,ted:-.4,ale:.12},c_poca:{ene:-.1,ted:-.3,ale:.12},c_pega:{ted:-.25,ale:.06},c_pinga:{ted:-.2,cur:-.05},c_numeros:{med:-.25,ten:-.2,ale:.05},c_guarda:{ted:-.3},c_tenda:{ene:.12,med:-.4,ali:.4,ten:-.3},c_pula:{org:.4,ale:.12},c_desiste:{fru:.15},c_ri:{ver:-.4,ale:.12},c_ver:{ver:.15}};
export function chuvas(H){const{pe,so,MM,ges,ramo,vaA,sai,troca,desce,naTela,anda3,sente,X,L,BA,cel,lar,NU,bateN,FORA,B,CHAO,quieto}=H,J=()=>H.J();
const canto=l=>naTela(l*lar()*.42),molha=v=>{X.molha=lim((X.molha||0)+v,0,1)};
// ---------- pedacos ----------
const pingo=(a,k)=>{a.sq*=1-.07*Math.exp(-k*9);};
function*espirra(){yield pe(1.1,(a,t,k)=>{a.bz-=.26*sm(k*1.3);a.abE=a.abD=mix(.8,.1,sm(k*2));a.bo=.35*k;a.bw=.6;a.sor=-.1;a.orl=1.2*k;a.inf=k;so(a,1,sm(k*2),.5,3.5,2.6)});yield{d:.22,f:(a,t,k)=>{a.duro=1;a.bz+=.7*sm(k*2);a.abE=a.abD=0;a.bo=1;a.sq*=.86;a.y=.12*b(k);MM(a,1.4,2.2,2.6)}};yield pe(.9,(a,t,k)=>{a.bz+=.2*(1-k);a.abE=a.abD=k<.3?.1:.9;a.sob=.7;so(a,1,1,.35,3.3+S(t*14)*.1,2.75);a.sor=.1})}
function*sacode(){yield{d:.3,f:(a,t,k)=>{a.sq*=1-.12*sm(k);MM(a,1.6,1.5,1)}};X.sacudiu=X.agT||0;yield pe(1,(a,t,k)=>{const e=1-k*.6;a.duro=1;a.tw=S(t*30)*.6*e;a.bx+=S(t*27)*.16*e;a.abE=a.abD=.08;MM(a,2.7,2.7+S(t*30)*.5,.2);a.orl=S(t*30)});molha(-.35);yield pe(.6,a=>{a.sor=.9;a.fel=1})}
function*escorrega(d){const x0=L.x,x1=naTela(x0+d*1.5);yield{desliza:[x1,L.y,L.s],lin:1,d:.42,f:(a,t,k)=>{a.duro=1;a.bz-=.5*sm(k*1.5);a.sur=1.3;a.sob=1.2;a.bo=.7;a.enc=.7*k;MM(a,2.7,5,.7)}};X.poca=X.agT||0;yield{d:.7,f:(a,t,k)=>{a.duro=1;a.sit=1;a.ag=.45*Math.exp(-k*5);a.sq=1-.2*Math.exp(-k*5)*Math.cos(k*14);a.abE=a.abD=k<.35?0:1;MM(a,2.4,1.3,.5)}};
const v=ramo('ch-caiu',[['c_ri',.6],['c_ver',.5]]);if(v=='c_ri')yield pe(1.7,(a,t)=>{a.sit=1;const q=Math.abs(S(t*13));a.fel=1;a.sor=1;a.bo=.4+.4*q;a.sq*=1-.07*q;a.peE=.15*Math.max(0,S(t*9));a.peD=.15*Math.max(0,-S(t*9))});else{sente({ver:.3});yield pe(1.9,(a,t,k)=>{a.sit=1;a.ox=k<.5?-1.1:.1;a.oy=k<.5?.1:-.5;MM(a,.6,2,2.7);a.sor=.3;a.orl=-.8;a.bra=0})}
yield{d:.6,f:(a,t,k)=>{a.sit=1-sm(k);a.bz+=.2*b(k);MM(a,1.6,1.4,1.6)}}}
const corre=(x,v=4.8)=>({ate:x,v,est:'normal',f:(a,t)=>{a.bz+=.06;MM(a,2.5,5+S(t*11)*.4,.6);a.fel=S(t*2.4)>0?1:0;a.sor=1;a.bo=.55;a.bra=0;molha(.0016)}});
// ---------- cenas ----------
const C={
*c_pinga(){for(const n of['cabeca','nariz']){yield pe(R(.9,1.5),(a,t)=>{a.ox=S(t*1.4)*.4;a.oy=1.1;a.bz-=.17;a.sob=.7;a.sor=.5;so(a,1,1,1.35,4.1+S(t*2)*.1,2.5)});X.pingou=[X.agT||0,n];molha(.05);if(n=='cabeca'){yield{d:.35,f:(a,t,k)=>{pingo(a,k);a.abE=a.abD=k<.6?0:1;a.sur=k}};yield pe(1.2,(a,t)=>{a.oy=1.2;a.bz-=.1;so(a,1,1,.6,5.3+S(t*12)*.1,1.9);a.sob=.8;a.sor=.3});if(J().ale>.4)yield*sacode()}else{yield{d:.4,f:(a,t,k)=>{pingo(a,k);a.ox=0;a.oy=-.4;a.abE=a.abD=k<.4?0:.9;a.sur=.8}};yield*espirra()}}},
*c_corre(){const l=L.x>0?-1:1,n=J().ene>.55?3:2;let d=l;for(let i=0;i<n;i++){const x=i%2?canto(1):-lar()*.34;yield corre(x,4.4+J().emp);molha(.08);if(i==0&&J().ene>.3){yield*escorrega(d)}else yield{d:.8,f:(a,t,k)=>{a.giro=k*2*PI*(d>0?1:-1);a.sor=1;a.fel=1;a.bo=.5;MM(a,2.7,3.8,0)}};d=-d}yield corre(naTela(lar()*.3),4);yield pe(1.3,(a,t)=>{const q=S(t*10.5);a.sq*=.96+q*.025;a.bo=.42+q*.2;a.bw=.8;MM(a,1.2,1.5,1.9);a.bz+=.16;a.sor=.5})},
*c_pega(){for(let i=0;i<2;i++){const x=naTela(L.x+um([-1,1])*R(1,2.2));yield*vaA(x);yield pe(1.6,(a,t)=>{a.oy=1.2;a.ox=S(t*2.2)*.35;a.bz-=.14;MM(a,.55,3.9+S(t*2)*.12,2.9);a.sob=1;a.sor=.4;a.lin=.5});X.pingou=[X.agT||0,'mao'];yield{d:.35,f:(a,t,k)=>{MM(a,.42,3.7-.5*sm(k),2.9);a.oy=mix(1,-.4,sm(k));a.sur=.9;a.bo=.4}};if(i==0){yield pe(1.8,(a,t)=>{MM(a,.36,3.05,2.95);a.oy=-.75;a.bz+=.14;a.sob=.8;a.sor=.9;a.boc=1.1});yield pe(.8,a=>{MM(a,.9,2.6,2.7);a.oy=-1;a.sob=.9;a.sor=-.2})}else yield pe(1.9,(a,t)=>{MM(a,.5,3.35+S(t*3)*.05,3.1);a.ox=0;a.oy=0;a.sor=1;a.fel=t>.9?1:0;a.boc=1.3})}molha(.08);sente({ale:.1,org:.12})},
*c_poca(){const p=B().tem('poca',{t:9});for(let i=0;i<3;i++){yield{d:.24,f:(a,t,k)=>{a.sq=1-.17*sm(k);MM(a,2,1.5,-.6);a.oy=-.5}};yield{pulo:[naTela(L.x+(i%2?-.4:.4)),L.y,L.s],d:.62+i*.05};p.o.t=0;const t0=X.agT||0;yield{d:.5,f:(a,t,k)=>{p.o.t=(X.agT||0)-t0;a.sq=1-.15*Math.exp(-t*7)*Math.cos(t*18);a.fel=1;a.sor=1;a.bo=.7;MM(a,2.6,4.2-k*1.4,.8)}};molha(.05)}B().tira('poca');yield pe(1.1,(a,t)=>{a.oy=-1;a.ox=S(t*5)*.4;a.sor=1;a.bz+=.14;MM(a,1.5,1.7,1.8)})},
// atras dos numeros da hora: o numero fica na frente e ele espia
*c_numeros(){const c=cel();if(c.length<4){yield*C.c_pinga();return}const q=c[3],s=L.s;yield{ate:q.x+q.w/2+s*2.4,v:4.4,est:'normal',f:a=>{a.bz+=.16;MM(a,1,6,1.2);a.sob=.8}};X.local='tela';X.frente?.('hora3');X.frente2=1;yield anda3(q.x+.1,CHAO,s,2.6);const sg=a=>{a.sq*=.93;MM(a,.75,2.4,2.5);a.bx+=S(X.rel*31)*.014};yield pe(1.8,a=>{sg(a);a.oy=.6});
for(const l of[1,-1,1]){yield{desliza:[q.x+l*(q.w/2+s*.35),CHAO,s],d:.8,f:a=>{sg(a);a.sob=.7}};yield pe(1.5,(a,t,k)=>{a.bx+=l*.3;a.ox=l*.6;a.oy=k<.5?1:.1;a.sob=1;a.sor=k>.6?.8:.1;so(a,l,1,1.5,3.5,2.2)});yield{desliza:[q.x,CHAO,s],d:.6,f:sg}}
bateN(3,.3,1);yield{desliza:[q.x+q.w/2+s*2.2,CHAO,s],d:1,f:a=>{a.sob=.8}};X.frente?.('');X.frente2=0;yield*desce();yield pe(1.2,(a,t)=>{a.oy=1;a.sob=.6;a.sor=.7;MM(a,2,1.6,1)})},
// capa, guarda-chuva maior que ele, e o vento
*c_guarda(){const l=L.x>0?1:-1;if(X.roupa!='capa'){yield*sai(l);X.roupa='capa'}else yield*sai(l);const g=B().tem('guarda',{ab:0,vira:0});X.seco=0;const seg=(a,y=2.75)=>{so(a,1,1,.32,y,2.75);so(a,-1,1,.2,y-.45,2.85)};yield*vaA(naTela(l*lar()*.36),a=>seg(a));yield pe(1.2,(a,t,k)=>{const u=S(t*19)*.14;so(a,1,1,.32+u,2.9,2.75);so(a,-1,1,.2-u,2.3,2.85);a.bra=.8;a.inf=.7;a.sor=-.3;g.o.ab=k<.72?.1*Math.abs(S(t*10)):sm((k-.72)/.22);if(k>.85)X.seco=1});
yield pe(1.3,(a,t)=>{seg(a);a.oy=.7;a.sor=1;a.sob=.7;a.ox=S(t*2)*.3});
// andando escondido embaixo dele: so os pezinhos aparecem
const esc=J().med>.3||J().ver>.25||J().ale>.55;if(esc){yield{d:.7,f:(a,t,k)=>{seg(a,mix(2.75,1.6,sm(k)));a.sq*=1-.07*sm(k);g.o.baixo=sm(k)}};for(const x of[naTela(L.x-3),naTela(L.x+1)])yield{ate:x,v:1.7,est:'normal',f:(a,t)=>{seg(a,1.6);a.sq*=.93;a.ox=0;a.yaw*=.08}};yield{d:1.6,f:(a,t,k)=>{seg(a,mix(1.6,2.75,sm(k*1.6)));g.o.baixo=1-sm(k*1.6);a.ox=0;a.oy=.1;a.sor=1;a.sob=.9}}}else yield{ate:naTela(L.x-2.5),v:1.6,est:'passeio',f:a=>seg(a)};
const forte=(X.vento||8)/40+J().tei*.4+(X.raioP?.2:0),leva=forte>.28;const w=X.lv||1;
yield pe(2.4,(a,t,k)=>{const q=sm(k*1.6)*(.7+.3*S(t*13));X.rajada=q;g.o.vira=-w*.5*q;seg(a,2.9+q*.5);a.bx-=w*.22*q;a.bra=.8;a.lin=.6;a.sor=-.5;a.boc=1.4;a.pas=.8*q;a.oy=.5});
if(!leva){X.rajada=0;g.o.vira=0;yield pe(1.8,(a,t)=>{seg(a);a.sor=1;a.fel=t>1?1:0;a.oy=0;a.sob=.7});sente({org:.4});yield*vaA(naTela(lar()*.3),a=>seg(a))}
else{// o vento leva: ele corre atras
const p0=[L.x+.2*L.s,L.y+3.6*L.s],so1=g.o.solto={x:p0[0],y:p0[1],z:1.6,s:L.s,rz:0};X.seco=0;const voa=(x1,y1,d,f)=>{let x0,y0,r0;return{d,i:()=>{x0=so1.x;y0=so1.y;r0=so1.rz},f:(a,t,k)=>{const e=sm(k);so1.x=mix(x0,x1,e)+S(t*2.3)*.25;so1.y=mix(y0,y1,e)+S(t*3.1)*.2;so1.rz=r0+w*-.9*e+S(t*2.6)*.35;f?.(a,t,k)}}};
yield voa(w*lar()*-.02+p0[0]*.4,.2,.9,(a,t,k)=>{a.sur=1.4;a.sob=1.4;a.bo=.8;a.orl=1.5;a.ox=(so1.x-L.x)/4;a.oy=1;MM(a,1.6,5.4,1.8)});X.rajada=.35;sente({ten:.1,emp:.15});
let ok=false;for(let i=0;i<3&&!ok;i++){const x1=i%2?lar()*.3:-lar()*.22,y1=i==2?-1.4:-.2;const T=Math.max(1.1,Math.abs(x1-L.x)/4.6);const x0=L.x,vv=voa(x1,y1,T);yield{...corre(x1,4.6),i:()=>vv.i(),f:(a,t,k)=>{vv.f(a,t,k);a.bz+=.15;so(a,1,1,1.4,6.4,1.6);so(a,-1,1,1.6,6,1.6);a.oy=1;a.bo=.5;a.bra=.2;molha(.002)}};
yield{d:.2,f:(a,t,k)=>{a.sq=1-.16*sm(k);MM(a,2,1.4,-.5);a.oy=1.2}};ok=i==2||(i==1&&J().ene>.6);if(ok&&J().ene<.3)ok=false;const alto=ok?so1.y-6.3*L.s:-1.4;yield{pulo:[L.x,Math.max(CHAO,L.y),L.s],d:.62,f:(a,t,k)=>{MM(a,.6,7.2,1.6);a.oy=1.3;a.bo=.6;if(ok&&k>.45){so1.x=L.x+.2;so1.y=L.y+(6-3*sm((k-.45)*2))*L.s;so1.rz*=.8}else if(!ok&&k>.4){so1.y=mix(so1.y,1.6,.03)}}};
if(!ok&&i==0){yield*escorrega(1)}else if(!ok)yield pe(.7,(a,t)=>{a.oy=1.2;a.ox=(so1.x-L.x)/5;a.bra=.6;a.sor=-.4;MM(a,2,1.6,1)})}
if(ok){g.o.solto=null;g.o.vira=0;X.rajada=0;X.seco=1;trilhaOk();sente({org:.6,emp:.2,fru:-.3});yield pe(2.4,(a,t)=>{seg(a,3+Math.abs(S(t*6))*.3);a.fel=t>.6?1:0;a.sor=1;a.bo=.5;a.y=.12*Math.abs(S(t*6));a.ox=0});yield*vaA(naTela(lar()*.3),a=>seg(a))}
else{sente({fru:.35});yield voa(w*-1*lar()*.7,5.5,1.6,(a,t)=>{a.ox=(so1.x-L.x)/5;a.oy=1.1;a.sor=-.7;a.sob=.4;MM(a,1.9,1.3,1);a.orl=-1});g.o.solto=null;B().tira('guarda');X.seco=0;X.rajada=0;yield ges('suspira');return'molhado'}}
// guarda ele fora da tela
yield pe(.6,(a,t,k)=>{seg(a);g.o.ab=1-sm(k);X.seco=0});const l2=L.x>0?1:-1;yield*sai(l2,a=>seg(a));B().tira('guarda');yield*vaA(naTela(l2*lar()*.3))},
// cabaninha: tenda de pano com luzinhas. ele aparece inteiro na abertura
*c_tenda(){const l=1,s=L.s,x=naTela(lar()*.3);X.seco=0;yield*H.puxa('tenda',l,x,5.6*s,5*s);const K=B().K.tenda.o;K.luz=0;X.tendaX=[x,5*s];
yield{desliza:[x,CHAO+.04,s*.86],d:1.4,f:(a,t,k)=>{a.and=.8*(1-k);a.yaw=l*.8*(1-sm(k));a.sq*=1-.12*b(k);a.sor=.3}};yield pe(.8,(a,t,k)=>{a.oy=1;so(a,1,1,1.6,5.6,1.8);K.luz=sm(k*2)});yield{d:.7,f:(a,t,k)=>{a.sit=sm(k*1.6);MM(a,1.6,1.4,1.8)}};
if((X.molha||0)>.2){B().tem('pano',{l:1});B().K.pano.tam=1.5;yield pe(3.4,(a,t)=>{a.sit=1;const q=t*7;so(a,1,1,Math.cos(q)*.7+.5,4.8+S(q)*.7,2.3);so(a,-1,1,1.2,1.5,2.6);a.abE=a.abD=S(t*2)>0?0:.8;a.tw+=S(q)*.12;a.sor=.7;molha(-.004)});B().tira('pano');X.molha=0}
if(X.roupa=='capa')X.capaMol=0;const T=X.rel+R(26,46)*(1.3-J().ene*.6);sente({ali:.35,cari:.1,med:-.2});
while(X.rel<T&&X.chove!==false){const v=ramo('ch-dentro',[['espia',.5+J().cur*.4],['abraco',.35+J().med*.6],['pinga',.45],['cochila',J().son*.9]]);
if(v=='espia')yield pe(4,(a,t)=>{a.sit=1;a.bz+=.2;a.oy=.95;a.ox=S(t*.8)*.8;a.sob=.7;MM(a,.7,1.8,2.7)});if(v=='abraco')yield pe(4,(a,t)=>{a.sit=1;MM(a,.45,2.4,2.6);a.bx+=S(t*1.4)*.07;a.oy=.4;a.sq*=.96;a.sor=.3});if(v=='pinga')yield pe(3.6,(a,t,k)=>{a.sit=1;so(a,1,1,2.3,3.4+S(t*2)*.1,2.6);a.ox=.9;a.oy=.3;a.sor=.9;if(k>.3&&k<.32)X.pingou=[X.agT||0,'mao']});if(v=='cochila')yield pe(6,(a,t)=>{a.sit=1;const q=Math.max(0,S(t*1.2));a.abE=a.abD=.25*(1-q);a.sono=.8;a.bz+=.14*q;MM(a,.6,1.8,2.6);a.orl=-1.1})}
yield pe(1.6,(a,t,k)=>{AC2.espreguica(a,t,k);a.sit=1-sm((k-.6)*2.4)});yield{desliza:[x-5.6*s,CHAO,BA().s],d:1.5,f:(a,t,k)=>{a.and=.8;a.yaw=-l*.8*b(k)}};X.tendaX=null;K.luz=0;yield*H.devolve('tenda',l,x,5.6*s);yield*vaA(naTela(lar()*.28))}};
const AC2={espreguica:(a,t,k)=>H.AC.espreguica.f(a,t,k,{})},trilhaOk=()=>{};
// ---------- a chuva inteira ----------
return function*chuva(seg){yield*desce();X.molha=0;X.seco=0;const forca=X.forcaC||.6,K=B().tem('chuva',{f:0}).o;let alvoF=forca;const cai=(d,f)=>{const de=K.f||0;return pe(d,(a,t,k)=>{K.f=mix(de,alvoF,sm(k));f(a,t,k)})};
yield cai(2,(a,t,k)=>{a.ox=S(t*1.5)*.3;a.oy=1.1*sm(k*2);a.bz-=.15*sm(k*2);a.sob=.8;a.sur=.4*b(k)});
const c0=ramo('chuva-comeco',[['ch_corre',.5],['ch_curioso',.6],['ch_foge',.15+(X.raioP?.4:0)],['ch_veste',.35]]);let n=0,cena=c0=='ch_corre'?'c_corre':c0=='ch_curioso'?'c_pinga':c0=='ch_veste'?'c_guarda':'';
if(c0=='ch_foge'){yield{d:.6,f:(a,t,k)=>{a.sur=1.2;a.sob=1.3;a.orl=1.5;a.sq*=.93;MM(a,.8,6,1.2);a.duro=1}};cena=ramo('chuva-abrigo',[['c_numeros',cel().length?.6:0],['c_tenda',.6]])}
for(;;){n++;if(X.cenaC?.length)cena=X.cenaC.shift();const r=yield*C[cena]();if(cena=='c_tenda'||X.chove===false&&!X.testaC)break;const cansado=J().ene<.3||(X.molha||0)>.55||n>=2+Math.round(J().ene*2+J().emp*2);
if(r!='molhado'&&(X.molha||0)>.3&&X.roupa!='capa')yield*sacode();if(cansado||r=='molhado'){cena='c_tenda';continue}
cena=ramo('chuva-segue',[['c_pinga',.35],['c_corre',.5],['c_pega',.5],['c_poca',.5],['c_guarda',.45],['c_numeros',cel().length?.35:0],['c_tenda',.1+J().med*.5]])}
alvoF=0;yield cai(2,(a,t,k)=>{a.oy=.9*(1-k);a.sob=.4;a.sor=.8});B().tira('chuva');X.molha=0;X.seco=0;if(X.roupa=='capa')yield*troca('');yield ges(J().org>.4?'joinha':'respira')}}
