// liga o Moto ao painel: decide onde ele fica, o que esta acontecendo na casa e quanto ele pode gastar
import {inicia,passo,desenha,mente as X,cena,roteiro,falar,toque,vai,poe,faz,vive,para,nomes,numeros,num,estadoNum,olaDeNovo,pose} from './vida.js';
import FALAS from './falas.json';
const um=l=>l[Math.floor(Math.random()*l.length)],lim=(x,a,b)=>Math.max(a,Math.min(b,x)),CHAO=-3.52;
let cv=null,ok=false,falhou=false,el=null,onde='',lug='',est='',W=1,H=1,digs=[],chDig='',previa=false,visto=0,hUlt=new Date().getHours(),tocou=Date.now(),noiteAnt=false,acesaAnt=null,dados=null,palco=null,ger=0,golAte=0,pedido=0,comecou=Date.now();
function comeca(){if(ok||falhou)return ok;try{cv=document.createElement('canvas');cv.className='avc';cv.setAttribute('aria-hidden','true');X.qual=Math.min(2.5,devicePixelRatio||1);inicia(cv);passo(0,1/180);ok=true;cv.addEventListener('webglcontextlost',e=>{e.preventDefault();falhou=true;ok=false;cv.remove()});requestAnimationFrame(anda)}catch(e){falhou=true}return ok}
const r=()=>8*W/H;
// ---------- numeros do relogio: ele pisa, empurra e limpa ----------
function mede(cx){digs=cx?[...cx.querySelectorAll('.dg b')]:[];if(digs.length<4)return;const p=cx.closest('.t')||cx,ch=[digs.map(b=>b.textContent).join(''),W,H,cx._n||(cx._n=Math.random())].join();if(ch===chDig&&digs[0]._ok)return;chDig=ch;
const g=[...cx.querySelectorAll('.dg')];g.forEach(x=>x.style.fontSize='100px');const m=Math.max(...g.map(x=>x.offsetWidth))/100,fs=Math.min(H*(cx.dataset.a?+cx.dataset.a:.8),W*.405/m);g.forEach(x=>x.style.fontSize=fs+'px');
const L=digs.map(b=>{let x=0,y=0,e=b;while(e&&e!==p){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}return{x,y,w:b.offsetWidth,h:b.offsetHeight}}),x0=L[0].x,T=L[3].x+L[3].w-x0;digs.forEach((b,i)=>{b.style.backgroundSize=T+'px 100%';b.style.backgroundPosition=(x0-L[i].x)+'px 0';b._ok=1});
const q=document.createElement('canvas').getContext('2d');q.font=`800 ${fs}px Onest`;const cap=q.measureText('0').actualBoundingBoxAscent,k=document.createElement('i');k.style.cssText='display:inline-block;width:0;height:0';digs[0].append(k);const bl=k.offsetTop+k.offsetHeight-(k.offsetParent===digs[0].offsetParent?digs[0].offsetTop:0);k.remove();
numeros(L.map((l,i)=>({i,x:((l.x+l.w/2)/W-.5)*r(),y:(.5-(l.y+bl-cap)/H)*8,w:l.w/W*r()})),r())}
function balanca(){const N=estadoNum();digs.forEach((b,i)=>{const n=N[i],p=Math.abs(n.y)+Math.abs(n.x)+n.l+Math.abs(n.r)>.003,t=p?`translate(${n.x*.12*H}px,${Math.max(0,n.y)*.05*H}px) rotate(${n.x*7+n.r}deg) scale(${1+n.y*.09},${1-n.y*.2})`:'';if(b._t!==t){b._t=t;b.style.transform=t}const f=n.l>.02?`brightness(${(1+n.l*.75).toFixed(2)})`:'';if(b._f!==f){b._f=f;b.style.filter=f}});
const l=el?.querySelector('.t[data-t=rel] .l');if(l){const o=onde==='rel'&&X.hist&&pose().lugar.y>-1.6?'.12':'';if(l._o!==o){l._o=o;l.style.transition='opacity .4s';l.style.opacity=o}}}
// ---------- o painel chama a cada segundo ----------
// d: dados da casa. op: { m (modo), l (telas), w, h, al, off, previa }
export function liga(alvo,d,op){dados=d;if(!d.cfg.av||falhou){if(cv?.isConnected&&el===alvo)cv.remove();if(!d.cfg.av)onde='';return}if(!comeca())return;visto=Date.now();el=alvo;W=op.w;H=op.h;previa=!!op.previa;
const m=op.m,t=d.tv.toca,vendo=m==='on'&&t&&t.dur>0,noite=m==='no';let o=palco?'palco':Date.now()<golAte?'gol':op.al>=2?'al':op.off?'':m==='on'?(d.cfg.avtv===false?'':'tv'):m==='jo'?'hora':'rel';
X.hora=noite?2:null;X.noite=0;X.ctx={chove:d.tempo?[51,53,55,56,57,61,63,65,66,67,80,81,82,95,96,99].includes(d.tempo.cod):null,frio:d.tempo?d.tempo.agora<=16:null};
const tr=alvo.querySelector('.tr'),i=o==='tv'?op.l.indexOf('tv'):o==='hora'?op.l.indexOf('hora'):op.l.indexOf('rel');if(o==='al'||o==='gol'||o==='palco'){if(cv.parentNode!==alvo)alvo.append(cv);cv.style.left='0';cv.style.zIndex=11}else if(o&&i>=0){if(cv.parentNode!==tr||tr.lastChild!==cv)tr.append(cv);cv.style.left=i*W+'px';cv.style.zIndex=2}else{o='';cv.remove()}
if(o==='rel'||o==='hora')mede(tr.children[i]?.querySelector('.duo'));else if(o==='al')mede(alvo.querySelector('.al0 .duo'));else digs=[];
const muda=o!==onde;onde=o;cv.dataset.i=i;if(!o){if(muda&&X.hist)para();return}
// lugar
const L={rel:[lim(pose().lugar.x,-r()*.4,r()*.4),.5,CHAO],hora:[0,.5,CHAO],tv:[r()*.4,vendo?.31:.34,-3.72],al:[0,.4,-1.98],gol:[-r()*.25,.74,CHAO],palco:[-r()*.25,.98,CHAO]}[o];
if(muda){if(X.hist)para();const de=lug;lug=o;(de===''||o==='tv'||de==='tv'||o==='al'||previa)?poeEm(...L):vaiEm(...L);if(o==='rel')X.depois=null}
X.preso=o==='tv'||o==='hora'||o==='al';
// o que esta acontecendo
const b=d.bat,e=o==='palco'?'palco':o==='gol'?'gol':o==='al'?'acorda':vendo&&t.toca?'pipoca':b&&b.t>=45?'calor':b&&b.p<=20&&!b.carga?'fraco':noite&&o==='rel'?'noite':'ok';
if(e!==est){const an=est;est=e;if(e==='palco')return;X.quieto=false;cena(e==='noite'?'dorme':e);if(e==='ok'&&o==='rel'){X.gest=0;X.prox=1.2}if(an==='gol'&&o==='rel')X.vont.ene=lim(X.vont.ene-.2,0,1)}
if(muda&&e!=='palco'&&X.cena!==(e==='noite'?'dorme':e))cena(e==='noite'?'dorme':e);
if(acesaAnt!==null&&acesaAnt!==!!d.tv.acesa&&o==='rel'&&!d.tv.acesa&&!noite&&!X.hist)roteiro(['acenaDuas']);acesaAnt=!!d.tv.acesa;
const h=new Date().getHours();if(h!==hUlt){hUlt=h;if(o==='rel'&&e==='ok'&&!previa)vive('hora')}
// pedido do celular
if(d.avp&&d.avp.id!==pedido){const novo=d.avp.id>comecou-2000&&d.agora-d.avp.id<25000;pedido=d.avp.id;if(novo&&!previa)pede(d.avp.n)}}
const poeEm=(x,s,y)=>{poe(x,s);const l=pose().lugar;l.y=l.Y=y},vaiEm=(x,s,y)=>vai(x,s,y);
export function pede(n){if(n==='apresenta')return apresenta();if(onde!=='rel'||est!=='ok'){if(onde)faz('acena');return}if(n==='volta')return olaDeNovo();if(nomes().some(x=>x[0]===n))vive(n)}
export const gol=(alvo,ms)=>{if(!ok||!dados?.cfg.av||falhou)return;golAte=Date.now()+ms-500};
export const reage=t=>{if(ok&&onde&&onde!=='gol'&&(est==='ok'||est==='pipoca')&&!X.hist)roteiro([t])};
// ---------- toque ----------
const rel=(x,y)=>{const l=pose().lugar;return[((x/W-.5)*r()-l.x)/l.s,((.5-y/H)*8-l.y)/l.s]};
const vejo=()=>ok&&onde&&cv.isConnected&&(onde==='al'||onde==='gol'||el?._i===+cv.dataset.i);
export const olha=(x,y)=>{if(!vejo())return;if(Date.now()-tocou>3600e3&&onde==='rel'&&est==='ok')olaDeNovo();tocou=Date.now();const[u,v]=rel(x,y);X.dedo={x:lim(u/3.2,-1.3,1.3),y:lim((v-4.4)/3,-1.1,1.3),t:1.3}};
export const acerta=(x,y)=>{if(!vejo()||onde==='gol')return false;const[u,v]=rel(x,y);return Math.abs(u)<2.7&&v>-.4&&v<7.6};
export const toca=(x,y)=>{tocou=Date.now();const v=rel(x,y)[1];if(est==='palco'||est==='pipoca'&&X.ac)return;toque(v>3.6?'cabeca':v>.9?'barriga':'pe')};
// ---------- voz e apresentacao ----------
let som=null,med=null,voz=null,no=null;const boca=new Uint8Array(1024);
const diz=async(t,fim)=>{const g=++ger,i=FALAS.indexOf(t);let b=null;if(dados.cfg.voz!==false&&i>=0)try{som??=new AudioContext();som.resume();if(!med){med=som.createAnalyser();med.fftSize=1024;med.connect(som.destination)}voz??=fetch('/voz.json').then(x=>x.json());const l=await voz;b=await som.decodeAudioData(Uint8Array.from(atob(l[i]),c=>c.charCodeAt(0)).buffer)}catch{voz=null}if(g!==ger||!palco)return;
const D=b?b.duration*1000-160:t.length*62,c=D/t.length,z=palco.lastChild;[...t].forEach((l,n)=>setTimeout(()=>{if(g===ger&&palco){z.textContent=t.slice(0,n+1);X.letra=l}},40+n*c));if(b){no=som.createBufferSource();no.buffer=b;no.connect(med);no.start()}setTimeout(()=>{if(g!==ger)return;X.letra='';X.amp=null;no=null;fim()},D+330)};
setInterval(()=>{if(!no||!med)return;med.getByteTimeDomainData(boca);let q=0;for(const b of boca)q+=(b-128)**2;X.amp=Math.min(1.1,Math.sqrt(q/1024)/128*4.6)},33);
const AP=[[[18,19],['acena','acenaDuas']],[[20],['continencia','timido']],[[21],['mostra'],'pipoca'],[[22],['marcha','joinha']],[[23],['espreguica']],[[24],['comemora','danca']],[[25],['boceja']],[[26,27],['pirueta','joinha','pulinho']]];
export function calado(){ger++;try{no?.stop()}catch{}no=null;X.amp=null;falar(null);if(palco){palco.remove();palco=null;est='';onde='?'}X.quieto=false}
export function apresenta(){if(!ok||!el||palco||Date.now()<golAte||onde==='al')return;const alvo=el;palco=document.createElement('div');palco.className='avf';palco.append(document.createElement('p'));alvo.append(palco);para();cena('ok');X.quieto=true;est='palco';liga(alvo,dados,ultOp);
const vai1=n=>{if(!palco)return;if(n===AP.length){falar(null);roteiro([.2,um(['acena','acenaDuas']),.5,calado]);return}const[t,g,c]=AP[n];cena(c||'ok');X.quieto=true;palco.lastChild.textContent='';falar({ale:.9});if(!c)setTimeout(()=>palco&&faz(um(g)),n?260:80);diz(FALAS[um(t)],()=>{falar(null);setTimeout(()=>vai1(n+1),420)})};setTimeout(()=>vai1(0),1000)}
let ultOp={};export const guardaOp=o=>{ultOp=o};
export const falando=()=>!!palco,lista=()=>ok?nomes():[],vivo=()=>!falhou;
// ---------- laco: gasta o minimo. escuro nao desenha; sozinho, 30 por segundo; dormindo ou vendo serie, menos ----------
let ant=0,so=0,T0=0,custo=8,len=0,tot=0;
function alvoFps(){const b=dados?.bat,g=Date.now()-tocou<60000;let f=onde==='gol'||onde==='palco'||onde==='al'||g?60:est==='noite'?15:est==='pipoca'?24:30;if(b&&b.t>=42)f=Math.min(f,20);if(b&&b.p<=20&&!b.carga)f=Math.min(f,15);return Math.max(3,Math.min(f,700/custo))}
function anda(ag){if(falhou)return;requestAnimationFrame(anda);const vis=onde&&cv.isConnected&&!document.hidden&&Date.now()-visto<30000&&(onde==='al'||onde==='gol'||onde==='palco'||el._i===+cv.dataset.i||el.querySelector('.tr.ar'));if(!vis){ant=0;return}
const f=alvoFps();if(ant&&ag-ant<1000/f-3)return;const cru=ant?ag-ant:16,dt=Math.min(.12,cru/1000);ant=ag;const c0=performance.now();so+=dt;while(so>=1/180){T0+=1/180;passo(T0,1/180);so-=1/180}desenha(T0,W,H);balanca();custo+=(performance.now()-c0-custo)*.05;
if(f>=55&&cru<200){tot++;if(cru>27)len++;if(tot>=150){if(len>tot*.55&&X.qual>1.6)X.qual=Math.max(1.6,X.qual-.3);len=tot=0}}}
