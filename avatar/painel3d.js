// liga o Moto ao painel: decide onde ele fica, o que esta acontecendo na casa e quanto ele pode gastar
import {inicia,passo,desenha,mente as X,cena,roteiro,falar,toque,vai,poe,faz,para,larga,compoe,jeito,sente,corpoJ,caminho,levaNaMao,favorito,feito,numeros,estadoNum,pose} from './vida.js';
import FALAS from './falas.json';
const um=l=>l[Math.floor(Math.random()*l.length)],lim=(x,a,b)=>Math.max(a,Math.min(b,x)),CHAO=-3.52;
let cv=null,ok=false,falhou=false,el=null,onde='',lug='',est='',W=1,H=1,digs=[],chDig='',previa=false,visto=0,tocou=Date.now(),dados=null,palco=null,ger=0,golAte=0,pedido=0,comecou=Date.now();
// o relogio aparece primeiro e ele entra depois. se o 3D travou o painel duas vezes seguidas, desiste e o relogio normal volta
let t0=0,marca=null;try{marca=localStorage}catch{}const trava=()=>+(marca?.getItem('moto3d')||0);
function comeca(){if(ok||falhou)return ok;if(!t0){t0=Date.now();if(!previa&&trava()>=2){falhou=true;marca.setItem('moto3d','1')}return false}if(Date.now()-t0<900)return false;
try{if(!previa)marca?.setItem('moto3d',trava()+1);cv=document.createElement('canvas');cv.className='avc';cv.setAttribute('aria-hidden','true');X.qual=Math.min(2.5,devicePixelRatio||1);inicia(cv);passo(0,1/180);ok=true;X.quieto=true;setTimeout(()=>{if(ok&&!previa)marca?.setItem('moto3d','0')},8000);cv.addEventListener('webglcontextlost',e=>{e.preventDefault();falhou=true;ok=false;cv.remove()});requestAnimationFrame(anda)}catch(e){falhou=true;console.error(e)}return ok}
const r=()=>8*W/H;
// ---------- numeros do relogio: ele pisa, empurra e limpa ----------
let LM=0;function larguraMax(){if(LM&&LMf===document.fonts.check('800 100px Onest'))return LM;LMf=document.fonts.check('800 100px Onest');const q=document.createElement('canvas').getContext('2d');q.font='800 100px Onest';const w=Math.max(...'0123456789'.split('').map(c=>q.measureText(c).width));return LM=(2*(w-3)+12)/100}let LMf=false;
function mede(cx){digs=cx?[...cx.querySelectorAll('.dg b')]:[];if(digs.length<4)return;const p=cx.closest('.t')||cx,ch=[digs.map(b=>b.textContent).join(''),W,H,cx._n||(cx._n=Math.random()),larguraMax()].join();if(ch===chDig&&digs[0]._ok)return;chDig=ch;
const g=[...cx.querySelectorAll('.dg')];g.forEach(x=>x.style.fontSize='100px');const m=larguraMax(),al=cx.dataset.a,fs=Math.min(H*(al?+al:.72),W*(al?.405:.37)/m);g.forEach(x=>x.style.fontSize=fs+'px');
const L=digs.map(b=>{let x=0,y=0,e=b;while(e&&e!==p){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}return{x,y,w:b.offsetWidth,h:b.offsetHeight}}),x0=L[0].x,T=L[3].x+L[3].w-x0;digs.forEach((b,i)=>{b.style.backgroundSize=T+'px 100%';b.style.backgroundPosition=(x0-L[i].x)+'px 0';b._ok=1});
const q=document.createElement('canvas').getContext('2d');q.font=`800 ${fs}px Onest`;const cap=q.measureText('0').actualBoundingBoxAscent,k=document.createElement('i');k.style.cssText='display:inline-block;width:0;height:0';digs[0].append(k);const bl=k.offsetTop+k.offsetHeight-(k.offsetParent===digs[0].offsetParent?digs[0].offsetTop:0);k.remove();
numeros(L.map((l,i)=>({i,x:((l.x+l.w/2)/W-.5)*r(),y:(.5-(l.y+bl-cap)/H)*8,w:l.w/W*r()})),r())}
function balanca(){const N=estadoNum();digs.forEach((b,i)=>{const n=N[i],p=Math.abs(n.y)+Math.abs(n.x)+n.l+Math.abs(n.r)>.003,t=p?`translate(${n.x*.12*H}px,${Math.max(0,n.y)*.05*H}px) rotate(${n.x*7+n.r}deg) scale(${1+n.y*.09},${1-n.y*.2})`:'';if(b._t!==t){b._t=t;b.style.transform=t}const f=n.l>.02?`brightness(${(1+n.l*.75).toFixed(2)})`:'';if(b._f!==f){b._f=f;b.style.filter=f}});
const l=el?.querySelector('.t[data-t=rel] .l');if(l){const o=onde==='rel'&&(pose().lugar.y>-1.6||pose().lugar.s>.8)?'.12':'';if(l._o!==o){l._o=o;l.style.transition='opacity .4s';l.style.opacity=o}}}
// ---------- o painel chama a cada segundo ----------
// d: dados da casa. op: { m (modo), l (telas), w, h, al, off, previa }
export function liga(alvo,d,op){dados=d;previa=!!op.previa;W=op.w;H=op.h;const m=op.m;let o=palco?'palco':Date.now()<golAte?'gol':op.al>=2?'al':op.off?'':m==='on'?(d.cfg.avtv===false?'':'tv'):m==='jo'?'hora':'rel';
const tr=alvo.querySelector('.tr'),i=o==='tv'?op.l.indexOf('tv'):o==='hora'?op.l.indexOf('hora'):op.l.indexOf('rel');
if(d.cfg.av&&!falhou){if(o==='rel'||o==='hora')mede(tr.children[i]?.querySelector('.duo'));else if(o==='al')mede(alvo.querySelector('.al0 .duo'));else if(!op.off)digs=[]}
if(!d.cfg.av||falhou){if(cv?.isConnected&&el===alvo)cv.remove();if(!d.cfg.av)onde='';return}if(!comeca())return;visto=Date.now();el=alvo;
const noite=m==='no';X.hora=noite?2:null;X.noite=0;
if(o==='al'||o==='gol'||o==='palco'){if(cv.parentNode!==alvo)alvo.append(cv);cv.style.left='0';cv.style.zIndex=11}else if(o&&i>=0){if(cv.parentNode!==tr||tr.lastChild!==cv)tr.append(cv);cv.style.left=i*W+'px';cv.style.zIndex=2}else{o='';cv.remove()}
const muda=o!==onde;onde=o;cv.dataset.i=i;casa(d,o);if(!o){if(muda){larga();clearTimeout(tm);marc=0}return}
// o alarme, o gol e a apresentacao tem lugar certo; no resto a tela e dele
const PR={al:[0,.4,-1.98],gol:[-r()*.25,.74,CHAO],palco:[-r()*.25,.98,CHAO]}[o],area=o==='tv'?'canto':PR?'':'livre';
const traz=muda&&levaNaMao();if(muda){para();X.fica='';const trocou=area!==X.area;if(PR){X.local='chao';(lug===''||o==='al')?poeEm(...PR):vaiEm(...PR)}else if(trocou||lug==='gol'||lug==='palco'||lug==='al'||!lug){X.local='chao';const P=area==='canto'?[r()*.4,.31,-3.72]:[lim(pose().lugar.x,-r()*.4,r()*.4),.42,CHAO];if((lug==='tv'||o==='tv')&&lug&&lug!=='al'&&est==='ok'&&!previa){X.area=area;compoe([{a:'muda',x:P[0],sc:P[1],y:P[2],traz}],()=>viver())}else(!lug||lug==='tv'||o==='tv'||lug==='al')?poeEm(...P):vaiEm(...P)}X.area=area;lug=o}
X.preso=!!PR;const e=o==='palco'?'palco':o==='gol'?'gol':o==='al'?'acorda':noite?'noite':'ok';
if(e!==est||muda&&e!=='palco'&&!(X.hist&&e==='ok'&&est==='ok')){const an=est;est=e;if(e==='palco')return;cena(e==='noite'?'ok':e);X.quieto=true;if(e==='noite')noiteToda();if(e==='ok'&&an!=='ok')pensaEm(an==='gol'?'saiu um gol e a tela inteira comemorou':an==='acorda'?'o alarme da casa tocou e acordou todo mundo':an==='noite'?'a noite acabou, a tela acendeu':an==='palco'?'alguém pediu e eu me apresentei':cabeca?'a tela acendeu':'acordei',1500)}
X.graus=d.tempo?d.tempo.agora:null;X.tvClima=climaTv(d);if(est==='ok'&&!previa)vigia();
if(d.avp&&d.avp.id!==pedido){const novo=d.avp.id>comecou-2000&&d.agora-d.avp.id<25000;pedido=d.avp.id;if(novo&&!previa&&d.avp.n==='apresenta')apresenta()}}
// de noite ele dorme na caminha ate a casa acordar
const noiteToda=()=>{if(est==='noite')compoe([{a:'dormir',como:'cama',tom:'sonolento',s:3*3600}],noiteToda);adianta()};
// a tela estava apagada: quando acendem ele ja esta na cama dormindo, e nao indo buscar a cama
const adianta=()=>{if(est!=='noite'||ant)return;for(let i=0;i<13000&&!X.naCama;i++){T0+=1/180;passo(T0,1/180)}for(let i=0;i<700;i++){T0+=1/180;passo(T0,1/180)}};
const poeEm=(x,s,y)=>{poe(x,s);const l=pose().lugar;l.y=l.Y=y},vaiEm=(x,s,y)=>vai(x,s,y);
// ---------- a cabeca fica no servidor: aqui ele conta o que aconteceu e faz o que decidiu ----------
let nVez=0,cabeca=null,tm=0,proxP=0,pensando=false,filaEv='',tentou=0,lugAnt='',lugEm=0,ant1=null,seg=0;
export const ligaCabeca=f=>{cabeca=f};
let marc=0,desde=0;let marcEv='';const NADA='nada de especial, o tempo passou';
// um acontecimento esperando a vez nunca e apagado por "o tempo passou"
const pensaEm=(ev,ms)=>{if(previa||ev===NADA&&marc&&marcEv&&marcEv!==NADA)return;clearTimeout(tm);marc=Date.now()+ms;marcEv=ev;tm=setTimeout(()=>{marc=0;marcEv='';pensa(ev)},ms)};
// de segundo em segundo: se ninguem marcou o proximo pensamento, ou se uma resposta se perdeu, recomeca
const vigia=()=>{const n=Date.now();if(pensando&&n-desde>50000)pensando=false;if(palco)return;if(!X.hist&&!X.ac&&!X.fila.length)viver();if(cabeca&&!pensando&&(!marc||n>marc+5000))pensaEm(filaEv||NADA,4000)};
// entre um pensamento e outro, e sem cabeca nenhuma, ele continua vivendo
const viver=()=>{if(previa||est!=='ok'||!onde)return;const s=X.fica==='senta';compoe([{a:'vive'}],()=>{});X.senta=s};
const estou=()=>{const L=X.local||'chao',x=pose().lugar.x/(r()*.42),t={chao:X.area==='canto'?'no canto da tela':'no chão',indo:'no chão',numero:'em cima de um número do relógio',perto:'colado no vidro',longe:'lá no fundo',borda:'meio escondido na beira',fora:'fora da tela, ninguém vê ele'}[L];if(L!==lugAnt){lugAnt=L;lugEm=Date.now()}return(X.naCama?'dormindo, ':X.fica==='senta'?'sentado, ':'')+t+(L==='fora'||X.area==='canto'?'':`, na posição x=${x.toFixed(1)}`)+`, há ${Math.round((Date.now()-lugEm)/6e4)} min nesse lugar`};
let J1={ted:0};async function pensa(ev){if(!cabeca||!ok||previa)return;clearTimeout(tm);if(pensando){filaEv=ev;return}if(est!=='ok'||!onde){return}const f=proxP-Date.now();if(f>0){filaEv='';pensaEm(ev,f);return}pensando=true;desde=Date.now();const vez=++nVez;proxP=Date.now()+12000;const a0=X.area;let R0=null;try{J1=corpoJ();const J=J1;R0=await cabeca({evento:ev,corpo:{energia:J.ene,tedio:J.ted,saudade:J.car,alegria:J.ale,curiosidade:J.cur},tenso:J.ten,como:caminho(),fez:feito.splice(0).slice(-6),favorito:favorito(),onde:estou(),area:X.area,toque:/tocou/.test(ev)})}catch{}if(vez!==nVez)return;pensando=false;
if(!R0?.passos){pensaEm(ev==='x'?'':ev,R0?.st==='indo'?6000:R0?.st==='fora'||!R0?.st?50000:120000);return}if(est!=='ok'||!onde||X.area!==a0){if(est==='ok'&&onde)pensaEm('a tela mudou',2000);return}
Object.assign(X.vont,{ene:R0.corpo.energia,son:R0.corpo.sono,ted:R0.corpo.tedio,sau:R0.corpo.saudade});X.humor.ale=R0.corpo.alegria;X.humor.ene=R0.corpo.energia;
jeito({son:R0.corpo.sono,ene:R0.corpo.energia,ale:R0.corpo.alegria,car:R0.corpo.saudade,ted:R0.corpo.tedio,cur:R0.corpo.curiosidade});const cl=R0.passos.find(q=>q.a==='assiste');if(cl&&dados?.tv.toca)climaDe=[dados.tv.toca.titulo,cl.como];
// a cabeca pode pedir calma. se ele ja esta inquieto, a vontade do corpo vence
const calma=R0.passos.every(q=>['fica','senta','olha'].includes(q.a)),fim=()=>{if(filaEv){const e=filaEv;filaEv='';pensaEm(e,100)}else pensaEm(NADA,R0.volto*1000)};
let esp=0;const segue=()=>{if(est!=='ok'||!onde||X.area!==a0)return;if(calma&&X.vivo){sente({exc:-.1});fim();return}if(X.ac||X.fila.length||X.grande&&esp++<400)return setTimeout(segue,250);fim();compoe(R0.passos,viver)};segue()}
// sem a cabeca dizer nada, o clima da TV vem so do que da para saber
let climaDe=['',''];const climaTv=d=>{const t=d.tv.toca;if(!d.tv.acesa)return'';if(!t)return/^(Lumen|Vibe|YouTube)$/.test(d.tv.app)?'escolhe':'';if(!t.toca)return'espera';if(climaDe[0]===t.titulo)return climaDe[1];return t.tipo==='musica'?'danca':t.tipo==='audio'?'escuta':'curioso'};
// o corpo responde na hora, e a cabeca fica sabendo em seguida
const reflexo=(l,ev,ms=1800)=>{if(est!=='ok'||!onde){return}larga();X.fica='';if(l.length)roteiro(l);pensaEm(ev,ms)};
function casa(d,o){if(previa)return;const t=d.tv.toca,n={tv:!!d.tv.acesa,app:d.tv.acesa?d.tv.app||'':'',tit:t?.titulo||'',tp:t?(t.tipo||'')+t.app+(t.dur?t.titulo:''):'',toca:!!t?.toca,carga:d.bat?!!d.bat.carga:null,fraca:d.bat?d.bat.p<=20&&!d.bat.carga:false,quente:(d.bat?.t||0)>=42,chove:d.tempo?[51,53,55,56,57,61,63,65,66,67,80,81,82].includes(d.tempo.cod):null,raio:d.tempo?[95,96,99].includes(d.tempo.cod):null},a=ant1;ant1=n;if(a){if(n.tv!==a.tv)sente(n.tv?{exc:.3,ten:.08,ted:-.2}:{ted:.15,exc:-.2});if(n.raio&&!a.raio)sente({ten:.6,car:.2,exc:.4});if(n.chove&&!a.chove)sente({car:.15,son:.1});if(!n.chove&&a.chove)sente({ale:.1});if(n.fraca&&!a.fraca)sente({ene:-.25,ten:.15});if(n.carga&&a.carga===false)sente({ene:.2,ale:.08});if(n.tit!==a.tit)sente({exc:.2,ted:-.25});if(n.tit===a.tit&&n.tit&&n.toca!==a.toca)sente(n.toca?{exc:.15}:{ted:.15,exc:-.15});if(n.quente&&!a.quente)sente({ene:-.15,ten:.1})}
if(!a||!o||X.naCama&&n.tv===a.tv&&!n.raio)return;
if(n.tv!==a.tv){const h=new Date().getHours();if(n.tv&&h>=1&&h<6)return reflexo(['susto','inclina'],'a TV ligou de madrugada',6000);return pensaEm(n.tv?'a TV ligou':'a TV desligou',9000)}
if(n.carga!==null&&a.carga!==null&&n.carga!==a.carga)return n.carga?reflexo(['calcanhar'],'colocaram o celular na tomada'):pensaEm('tiraram o celular da tomada',1500);
if(n.fraca&&!a.fraca)return reflexo(['suspira'],'a bateria está acabando');
if(n.raio&&!a.raio){X.raio=1;setTimeout(()=>X.raio=0,420);return reflexo(['susto','treme'],'começou uma tempestade com trovão')}
if(n.chove&&!a.chove)return reflexo(['ceu'],'começou a chover lá fora');
if(n.tit&&!a.tit){tvEm=Date.now();return pensaEm(`começou a tocar ${n.tit} na TV, em ${t.app||n.app}`,3000)}
if(!n.tit&&a.tit)return pensaEm(`${a.tit} parou de tocar e a TV ficou em ${n.app||'outra tela'}`,3000);
if(n.tit!==a.tit){if(n.tp===a.tp&&Date.now()-tvEm<4*6e4)return;tvEm=Date.now();return pensaEm(`na TV agora toca ${n.tit}`,3000)}
if(n.tit&&n.toca!==a.toca)return pensaEm(n.toca?`${n.tit} voltou a tocar`:`alguém pausou ${n.tit}`,n.toca?2500:4000);
if(n.app&&n.app!==a.app)return pensaEm('abriram '+n.app+' na TV',5000)}
let tvEm=0;
export const gol=(alvo,ms)=>{if(!ok||!dados?.cfg.av||falhou)return;golAte=Date.now()+ms-500};
export const reage=t=>{sente(t==='tristinho'?{ale:-.35,ten:.2}:{ale:.25,exc:.5});if(!ok||!onde||est!=='ok')return;t==='tristinho'?reflexo([t],'o time da casa levou um gol'):reflexo([t],'aconteceu alguma coisa no jogo')};
// ---------- toque ----------
const rel=(x,y)=>{const l=pose().lugar;return[((x/W-.5)*r()-l.x)/l.s,((.5-y/H)*8-l.y)/l.s]};
const vejo=()=>ok&&onde&&cv.isConnected&&(onde==='al'||onde==='gol'||el?._i===+cv.dataset.i);
export const olha=(x,y)=>{if(!vejo())return;tocou=Date.now();const[u,v]=rel(x,y);X.dedo={x:lim(u/3.2,-1.3,1.3),y:lim((v-4.4)/3,-1.1,1.3),t:1.3}};
export const acerta=(x,y)=>{if(!vejo()||onde==='gol')return false;const[u,v]=rel(x,y);return Math.abs(u)<2.7&&v>-.4&&v<7.6};
export const toca=(x,y)=>{tocou=Date.now();const v=rel(x,y)[1];if(est==='palco')return;if(X.naCama){toque('barriga');return}const z=v>3.6?'cabeca':v>.9?'barriga':'pe',dorm=X.fica==='dorme'||X.hist?.p?.dm;seg=Date.now()-ultT<6000?seg+1:1;ultT=Date.now();toque(z);if(est==='ok')pensaEm((dorm?'eu estava dormindo e ':'')+'alguém tocou '+(z==='cabeca'?'na minha cabeça':z==='barriga'?'na minha barriga':'nos meus pés')+(seg>2?`, já são ${seg} toques seguidos`:''),2600)};
let ultT=0;export const tocaFora=(x,y)=>{if(!vejo()||est!=='ok')return;tocou=Date.now();if(X.naCama)return;if(X.hist?.p?.ate==null)pensaEm(`alguém tocou na tela em x=${(x/W*2-1).toFixed(1)}, longe de mim`+(X.local==='fora'?', e eu estou fora da tela':''),1800)};
// ---------- voz e apresentacao ----------
let som=null,med=null,voz=null,no=null;const boca=new Uint8Array(1024);
const diz=async(t,fim)=>{const g=++ger,i=FALAS.indexOf(t);let b=null;if(dados.cfg.voz!==false&&i>=0)try{som??=new AudioContext();som.resume();if(!med){med=som.createAnalyser();med.fftSize=1024;const g=som.createGain(),k=som.createDynamicsCompressor();g.gain.value=2.4;k.threshold.value=-9;k.knee.value=6;k.ratio.value=16;k.attack.value=.003;k.release.value=.12;med.connect(g);g.connect(k);k.connect(som.destination)}voz??=fetch('/voz.json').then(x=>x.json());const l=await voz;b=await som.decodeAudioData(Uint8Array.from(atob(l[i]),c=>c.charCodeAt(0)).buffer)}catch{voz=null}if(g!==ger||!palco)return;
const D=b?b.duration*1000-160:t.length*62,c=D/t.length,z=palco.lastChild;[...t].forEach((l,n)=>setTimeout(()=>{if(g===ger&&palco){z.textContent=t.slice(0,n+1);X.letra=l}},40+n*c));if(b){no=som.createBufferSource();no.buffer=b;no.connect(med);no.start()}setTimeout(()=>{if(g!==ger)return;X.letra='';X.amp=null;no=null;fim()},D+330)};
setInterval(()=>{if(!no||!med)return;med.getByteTimeDomainData(boca);let q=0;for(const b of boca)q+=(b-128)**2;X.amp=Math.min(1.1,Math.sqrt(q/1024)/128*4.6)},33);
const AP=[[[18,19],['acena','acenaDuas']],[[20],['continencia','timido']],[[21],['mostra'],'pipoca'],[[22],['marcha','joinha']],[[23],['espreguica']],[[24],['comemora','danca']],[[25],['boceja']],[[26,27],['pirueta','joinha','pulinho']]];
export function calado(){ger++;try{no?.stop()}catch{}no=null;X.amp=null;falar(null);if(palco){palco.remove();palco=null;est='';onde='?'}}
export function apresenta(){if(!ok||!el||palco||Date.now()<golAte||onde==='al')return;const alvo=el;palco=document.createElement('div');palco.className='avf';palco.append(document.createElement('p'));alvo.append(palco);para();clearTimeout(tm);X.fica='';cena('ok');X.quieto=true;est='palco';liga(alvo,dados,ultOp);
const vai1=n=>{if(!palco)return;if(n===AP.length){falar(null);roteiro([.2,um(['acena','acenaDuas']),.5,calado]);return}const[t,g,c]=AP[n];cena(c||'ok');X.quieto=true;palco.lastChild.textContent='';falar({ale:.9});if(!c)setTimeout(()=>palco&&faz(um(g)),n?260:80);diz(FALAS[um(t)],()=>{falar(null);setTimeout(()=>vai1(n+1),420)})};setTimeout(()=>vai1(0),1000)}
let ultOp={};export const guardaOp=o=>{ultOp=o};
export const falando=()=>!!palco,vivo=()=>!falhou;
// ---------- laco: gasta o minimo. escuro nao desenha; sozinho, 30 por segundo; dormindo ou vendo serie, menos ----------
let ant=0,so=0,T0=0,custo=8,len=0,tot=0;
function alvoFps(){const b=dados?.bat,g=Date.now()-tocou<60000;let f=onde==='gol'||onde==='palco'||onde==='al'||g?60:est==='noite'||X.naCama?15:onde==='tv'?24:30;if(b&&b.t>=42)f=Math.min(f,20);if(b&&b.p<=20&&!b.carga)f=Math.min(f,15);return Math.max(3,Math.min(f,700/custo))}
function anda(ag){if(falhou)return;requestAnimationFrame(anda);const vis=onde&&cv.isConnected&&!document.hidden&&Date.now()-visto<30000&&(onde==='al'||onde==='gol'||onde==='palco'||el._i===+cv.dataset.i||el.querySelector('.tr.ar'));if(!vis){ant=0;return}
const f=alvoFps();if(ant&&ag-ant<1000/f-3)return;const cru=ant?ag-ant:16,dt=Math.min(.12,cru/1000);ant=ag;const c0=performance.now();so+=dt;while(so>=1/180){T0+=1/180;passo(T0,1/180);so-=1/180}desenha(T0,W,H);balanca();custo+=(performance.now()-c0-custo)*.05;
if(f>=55&&cru<200){tot++;if(cru>27)len++;if(tot>=150){if(len>tot*.55&&X.qual>1.6)X.qual=Math.max(1.6,X.qual-.3);len=tot=0}}}
