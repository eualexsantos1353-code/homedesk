// liga o Moto ao painel: decide onde ele fica, o que esta acontecendo na casa e quanto ele pode gastar
import {inicia,passo,desenha,mente as X,cena,roteiro,falar,toque,vai,poe,faz,para,larga,compoe,jeito,sente,corpoJ,caminho,levaNaMao,favorito,feito,numeros,estadoNum,pose,marca,mantem,passou,gente,guardaJ,voltaJ,forte,sinto,viveu,kits} from './vida.js';
import FALAS from './falas.json';
import {tipoApp} from './apps.js';
import {naHora,nomeCoruja,tem as ganhou} from './ganhos.js';const B0=()=>ganhou('coruja')&&X.cor?X.cor.E:null;
const um=l=>l[Math.floor(Math.random()*l.length)],lim=(x,a,b)=>Math.max(a,Math.min(b,x)),CHAO=-3.52;
let cv=null,ok=false,falhou=false,el=null,onde='',lug='',est='',W=1,H=1,digs=[],chDig='',previa=false,visto=0,tocou=Date.now(),dados=null,palco=null,ger=0,golAte=0,pedido=0,comecou=Date.now();
// o relogio aparece primeiro e ele entra depois. se o 3D travou o painel duas vezes seguidas, desiste e o relogio normal volta
let t0=0,marca0=null;try{marca0=localStorage}catch{}const trava=()=>+(marca0?.getItem('moto3d')||0);
function comeca(){if(ok||falhou)return ok;if(!t0){t0=Date.now();if(!previa&&trava()>=2){falhou=true;marca0.setItem('moto3d','1')}return false}if(Date.now()-t0<900)return false;
try{if(!previa)marca0?.setItem('moto3d',trava()+1);cv=document.createElement('canvas');cv.className='avc';cv.setAttribute('aria-hidden','true');X.qual=Math.min(2.5,devicePixelRatio||1);inicia(cv);passo(0,1/180);ok=true;X.quieto=true;lembraJ();setTimeout(()=>{if(ok&&!previa)marca0?.setItem('moto3d','0')},8000);cv.addEventListener('webglcontextlost',e=>{e.preventDefault();falhou=true;ok=false;cv.remove()});requestAnimationFrame(anda)}catch(e){falhou=true;console.error(e)}return ok}
const r=()=>8*W/H;
// ---------- numeros do relogio: ele pisa, empurra e limpa ----------
let LM=0;function larguraMax(){if(LM&&LMf===document.fonts.check('800 100px Onest'))return LM;LMf=document.fonts.check('800 100px Onest');const q=document.createElement('canvas').getContext('2d');q.font='800 100px Onest';const w=Math.max(...'0123456789'.split('').map(c=>q.measureText(c).width));return LM=(2*(w-3)+12)/100}let LMf=false;
function mede(cx){digs=cx?[...cx.querySelectorAll('.dg b')]:[];if(digs.length<4)return;const p=cx.closest('.t')||cx,ch=[digs.map(b=>b.textContent).join(''),W,H,cx._n||(cx._n=Math.random()),larguraMax()].join();if(ch===chDig&&digs[0]._ok)return;chDig=ch;
const g=[...cx.querySelectorAll('.dg')];g.forEach(x=>x.style.fontSize='100px');const m=larguraMax(),al=cx.dataset.a,fs=Math.min(H*(al?+al:.72),W*(al?.405:cx.closest('.mo')?.272:.37)/m);g.forEach(x=>x.style.fontSize=fs+'px');
const L=digs.map(b=>{let x=0,y=0,e=b;while(e&&e!==p){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}return{x,y,w:b.offsetWidth,h:b.offsetHeight}}),x0=L[0].x,T=L[3].x+L[3].w-x0;digs.forEach((b,i)=>{b.style.backgroundSize=T+'px 100%';b.style.backgroundPosition=(x0-L[i].x)+'px 0';b._ok=1});
const q=document.createElement('canvas').getContext('2d');q.font=`800 ${fs}px Onest`;const cap=q.measureText('0').actualBoundingBoxAscent,k=document.createElement('i');k.style.cssText='display:inline-block;width:0;height:0';digs[0].append(k);const bl=k.offsetTop+k.offsetHeight-(k.offsetParent===digs[0].offsetParent?digs[0].offsetTop:0);k.remove();
// o relogio se ajeita para ele brincar: encolhe um pouco e desce ate o chao da tela
MB={cx,ox:cx.offsetLeft,oy:cx.offsetTop,x0,yb:L[0].y+bl,c:L.map((l,i)=>({i,x:l.x+l.w/2,y:l.y+bl-cap,w:l.w}))};{let e=cx.offsetParent;while(e&&e!==p){MB.ox+=e.offsetLeft;MB.oy+=e.offsetTop;e=e.offsetParent}}miA=-1;encolhe()}
let MB=null,miA=0,mi=0;function encolhe(){if(!MB||!digs.length)return;const alvo=onde==='rel'?X.mini||0:0;mi=alvo;if(Math.abs(mi-miA)<.0005)return;miA=mi;const k=1-.24*mi,yb=MB.yb+(H*(.5+3.52/8)-MB.yb)*mi,fx=x=>MB.x0+(x-MB.x0)*k,fy=y=>yb+(y-MB.yb)*k;if(!MB.wc){MB.wc=1;MB.cx.style.willChange='transform';for(const d of digs)d.style.willChange='transform'}MB.cx.style.transformOrigin='0 0';MB.cx.style.transform=mi>.0005?`translate3d(${(fx(MB.ox)-MB.ox).toFixed(2)}px,${(fy(MB.oy)-MB.oy).toFixed(2)}px,0) scale(${k.toFixed(4)})`:'';
numeros(MB.c.map(c=>({i:c.i,x:(fx(c.x)/W-.5)*r(),y:(.5-fy(c.y)/H)*8,w:c.w*k/W*r(),h:(MB.yb-c.y)*k/H*8})),r())}
function balanca(){const N=estadoNum();digs.forEach((b,i)=>{const n=N[i],p=Math.abs(n.y)+Math.abs(n.x)+n.l+Math.abs(n.r)>.003,t=p?`translate(${n.x*.12*H}px,${Math.max(0,n.y)*.05*H}px) rotate(${n.x*7+n.r}deg) scale(${1+n.y*.09},${1-n.y*.2})`:'';if(b._t!==t){b._t=t;b.style.transform=t}const f=n.l>.02?`brightness(${(1+n.l*.75).toFixed(2)})`:'';if(b._f!==f){b._f=f;b.style.filter=f}});
const l=el?.querySelector('.t[data-t=rel] .l');if(l){const o=onde==='rel'&&!X.faixa&&(pose().lugar.y>-1.6&&!X.faixa||pose().lugar.s>1.15)?'.12':'';if(l._o!==o){l._o=o;l.style.transition='opacity .4s';l.style.opacity=o}}}
// ---------- o painel chama a cada segundo ----------
// d: dados da casa. op: { m (modo), l (telas), w, h, al, off, previa }
// sem capa atras, metade da tela e preto vazio: ali ele cresce
// quem olha de longe precisa ver o que ele faz: ele ocupa quase a altura toda, em todas as telas
const AMPLO={y:-3.56,s:.7,a:.222,b:.415,l:.7,amplo:1},FILME={...AMPLO,filme:1};let espera=0;
export function liga(alvo,d,op){dados=d;previa=!!op.previa;W=op.w;H=op.h;const m=op.m;let o=palco?'palco':Date.now()<golAte?'gol':op.al>=2?'al':op.off?'':m==='on'?(d.cfg.avtv===false?'':'tv'):m==='jo'?'hora':'rel';if((o==='rel'||o==='hora')&&!previa){const k=op.l[alvo._i];if(k==='jogo'||k==='placar')o=k}
const tr=alvo.querySelector('.tr'),i=o==='tv'?op.l.indexOf('tv'):o==='hora'||o==='jogo'||o==='placar'?op.l.indexOf(o):op.l.indexOf('rel');
if(d.cfg.av&&!falhou){if(o==='rel'||o==='hora')mede(tr.children[i]?.querySelector('.duo'));else if(o==='al')mede(alvo.querySelector('.al0 .duo'));else if(!op.off)digs=[]}
if(!d.cfg.av||falhou){if(cv?.isConnected&&el===alvo)cv.remove();if(!d.cfg.av)onde='';return}if(!comeca())return;visto=Date.now();el=alvo;
const noite=m==='no';X.hora=noite?2:null;X.noite=0;
if(o==='al'||o==='gol'||o==='palco'){if(cv.parentNode!==alvo)alvo.append(cv);cv.style.left='0';cv.style.zIndex=11}else if(o&&i>=0){if(cv.parentNode!==tr||tr.lastChild!==cv)tr.append(cv);cv.style.left=i*(W+8)+'px';cv.style.zIndex=2}else{o='';cv.remove()}
const muda=o!==onde;onde=o;cv.dataset.i=i;casa(d,o);if(!o){if(muda){larga();clearTimeout(tm);marc=0}return}
// o alarme, o gol e a apresentacao tem lugar certo; no resto a tela e dele
const PR={al:[0,.4,-1.98],gol:[-r()*.25,.74,CHAO],palco:[-r()*.25,.98,CHAO]}[o],area=o==='tv'||o==='jogo'||o==='placar'?'canto':PR?'':'livre',FX=PR?null:o==='tv'&&d.tv.toca?.dur>0&&d.capa?FILME:AMPLO,pag=x=>x==='jogo'||x==='placar';
const traz=muda&&levaNaMao();if(muda){para();X.faixa=FX;X.alvos=[];chA='';X.fica='';const trocou=area!==X.area;if(PR){X.local='chao';(lug===''||o==='al')?poeEm(...PR):vaiEm(...PR)}else if(trocou||pag(o)||pag(lug)||lug==='gol'||lug==='palco'||lug==='al'||!lug){X.local='chao';const P=area==='canto'?[r()*(FX?(FX.a+FX.b)/2:.4),FX?.s||.31,FX?.y||-3.72]:[r()*(FX.a+FX.b)/2,FX.s,FX.y];if((lug==='tv'||o==='tv'||pag(o)||pag(lug))&&lug&&lug!=='al'&&est==='ok'&&!previa){X.area=area;if(pag(o)||pag(lug))poeEm((pag(o)?-1:1)*(r()/2+2),P[1],P[2]);compoe([{a:'muda',x:P[0],sc:P[1],y:P[2],traz}],()=>viver())}else(!lug||lug==='tv'||o==='tv'||lug==='al')?poeEm(...P):vaiEm(...P)}X.area=area;lug=o}
// o espaco mudou (comecou um filme com capa, ou voltou para o menu): ele vai andando e muda de tamanho no caminho
if(!muda&&FX&&X.faixa&&FX!==X.faixa&&FX.s===X.faixa.s)X.faixa=FX;
if(!muda&&o==='tv'&&FX!==X.faixa&&est==='ok'&&!previa){if(++espera>1){espera=0;const tz=levaNaMao();X.faixa=FX;X.fica='';compoe([{a:'muda',x:r()*(FX?.3:.36),sc:FX?FX.s:.31,y:FX?FX.y:-3.72,traz:tz}],()=>viver())}}else espera=0;
X.preso=!!PR;const e=o==='palco'?'palco':o==='gol'?'gol':o==='al'?'acorda':noite?'noite':'ok';
if(e!==est||muda&&e!=='palco'&&!(X.hist&&e==='ok'&&est==='ok')){const an=est;est=e;if(e==='palco')return;cena(e==='noite'?'ok':e);X.quieto=true;if(e==='noite')noiteToda();if(e==='ok'&&an!=='ok')pensaEm(an==='gol'?'saiu um gol e a tela inteira comemorou':an==='acorda'?'o alarme da casa tocou e acordou todo mundo':an==='noite'?'a noite acabou, a tela acendeu':an==='palco'?'alguém pediu e eu me apresentei':cabeca?'a tela acendeu':'acordei',1500)}
alvos(o,i);X.app=d.tv.acesa?d.tv.app||'':'';X.pegaIcone?.(!X.app?'':window.HDicone?window.HDicone(d.tv.id,X.app):/^(Lumen|Vibe)$/.test(X.app)?'/'+X.app.toLowerCase()+'.png':/^[\w.]{3,120}$/.test(d.tv.id||'')?'/icone/'+d.tv.id:'');X.jogando=(d.jogos||[]).some(j=>j.fase==='jogando');X.chove=!!(ant1?.chove||ant1?.raio);X.raioP=!!ant1?.raio;X.vento=d.tempo?.vento??6;X.forcaC=d.tempo?lim(.35+(d.tempo.mm||0)*.16+([65,67,82,95,96,99].includes(d.tempo.cod)?.35:[63,81].includes(d.tempo.cod)?.15:0),.3,1):.6;X.graus=d.tempo?d.tempo.agora:null;X.tvClima=climaTv(d);{const q=d.tv.toca;X.tvTit=d.tv.acesa&&q?.toca&&q.tipo!=='jogo'?(q.titulo||'')+' '+(q.sub||''):'';X.tvTipo=q?.tipo||''}if(est==='ok'&&!previa)vigia();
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
const vigia=()=>{const n=Date.now();anotaJ();if(pensando&&n-desde>50000)pensando=false;if(palco)return;if(!X.hist&&!X.ac&&!X.fila.length)viver();if(cabeca&&!pensando&&(!marc||n>marc+5000))pensaEm(filaEv||NADA,4000)};
// entre um pensamento e outro, e sem cabeca nenhuma, ele continua vivendo
// ---------- as palavras da tela viram coisas: cada uma tem mola, e volta sozinha para o lugar ----------
const PE={};let chA='';const SEL={tv:[['icone','.lu>:first-child'],['nome','.lu>span']],tvv:[['grande','.f b'],['titulo','.n b']],jogo:[['time1','.b .g:nth-child(1)'],['time2','.b .g:nth-child(2)']],placar:[['time1','.d.ca b span'],['time2','.d.v b span']]};
function alvos(o,i){const t=el?.querySelector('.tr')?.children[i];X.pausado=!!(o==='tv'&&t?.classList.contains('ps'));if(!t||!SEL[o]&&o!=='rel'){X.alvos=[];return}const v=t.classList.contains('vd'),L=o==='rel'?digs.map((b,k)=>['hora'+k,b]):SEL[o==='tv'&&v?'tvv':o].map(([n,s])=>[n,t.querySelector(s)]).filter(x=>x[1]&&x[1].textContent+x[1].tagName);
const ch=o+v+W+L.map(([n,e])=>n+e.textContent+e.offsetWidth).join();const mesma=ch===chA&&L.every(([n,e])=>PE[n]?.e===e);if(mesma&&(Object.values(PE).some(p=>p.viva||p.z)||X.local==='tela'))return;chA=ch;if(!mesma)for(const n in PE)delete PE[n];const R=t.getBoundingClientRect();
X.alvos=L.map(([n,e])=>{const q=getComputedStyle(e).display==='inline';if(q)e.style.display='inline-block';const b=e.getBoundingClientRect(),dg=o==='rel',alt=dg?.26:0,ct=n.startsWith('time')?'.g,span':'',rg=document.createRange();rg.selectNodeContents(e);const c=e.childNodes.length&&!dg?rg.getBoundingClientRect():b,x0=c.width?c:b;if(!PE[n])PE[n]={e,x:0,y:0,r:0,s:0,l:0,vx:0,vy:0,vr:0,tx:0,ty:0,tr:0,te:0,tl:0};const f=x0.height*(dg?.13:n==='icone'?0:.12);
const cel=dg?null:0;return{n:n.startsWith('time')?(e.classList.contains('o')||e.closest('.d')?.querySelector('em')?.classList.contains('o')?'outro':'meu')+n.slice(4):n,k:n,x:((x0.left+x0.width/2-R.left)/W-.5)*r(),w:x0.width/W*r(),y0:(.5-(x0.bottom-f-R.top)/H)*8,y1:(.5-(x0.top+f-R.top)/H)*8,...(n==='grande'&&t.querySelector('.e i')?.style.width&&parseFloat(t.querySelector('.e i').style.width)>1?{barra:(parseFloat(t.querySelector('.e i').style.width)/100-.5)*r()}:{})}}).filter(a=>a.w>.3&&a.y1-a.y0>.4)}
const acha=n=>PE[X.alvos?.find(a=>a.n===n)?.k];
X.mexe=(n,o)=>{const p=acha(n);if(!p)return;p.viva=1;for(const[k,c]of[['vx','vx'],['vy','vy'],['vr','vr']])if(o[k]!=null)p[c]+=o[k];for(const[k,c]of[['x','tx'],['y','ty'],['r','tr'],['e','te'],['luz','tl']])if(o[k]!=null)p[c]=o[k]};
X.frente=n=>{if(MB){const q=/^hora/.test(n||'')?5:'';if(MB.cx._z!==q){MB.cx._z=q;if(q&&getComputedStyle(MB.cx).position==='static')MB.cx.style.position='relative';MB.cx.style.zIndex=q}}for(const k in PE){const e=PE[k].e;if(PE[k].z){e.style.zIndex='';e.style.position='';PE[k].z=0}}const p=n&&acha(n);if(p){if(getComputedStyle(p.e).position==='static')p.e.style.position='relative';p.e.style.zIndex=5;p.z=1}};
X.solta=()=>{for(const k in PE){const p=PE[k];p.tx=p.ty=p.tr=p.te=p.tl=0}X.frente('')};
function molas(dt){for(const k in PE){const p=PE[k];if(!p.viva)continue;const n=Math.min(6,Math.ceil(dt/.008)),h=dt/n;for(let i=0;i<n;i++){p.vx+=((p.tx-p.x)*130-p.vx*11)*h;p.x+=p.vx*h;p.vy+=((p.ty-p.y)*150-p.vy*12)*h;p.y+=p.vy*h;p.vr+=((p.tr-p.r)*120-p.vr*9)*h;p.r+=p.vr*h}p.s+=(p.te-p.s)*Math.min(1,dt*9);p.l+=(p.tl-p.l)*Math.min(1,dt*9);const q=Math.abs(p.x)+Math.abs(p.y)+Math.abs(p.r)*.05+Math.abs(p.s)+Math.abs(p.l)+Math.abs(p.vx)+Math.abs(p.vy)+Math.abs(p.vr)*.05<.004&&!p.tx&&!p.ty&&!p.tr;const u=H/8;p.e.style.transition='none';p.e.style.transform=q?'':`translate(${(p.x*u).toFixed(2)}px,${(-p.y*u).toFixed(2)}px) rotate(${p.r.toFixed(2)}deg) scale(${(1+p.s).toFixed(3)})`;p.e.style.filter=p.l>.03?`brightness(${(1+p.l*.6).toFixed(2)})`:'';if(q){p.viva=0;p.x=p.y=p.r=p.vx=p.vy=p.vr=0}}}
const viver=()=>{if(previa||est!=='ok'||!onde)return;const s=X.fica==='senta';compoe([{a:'vive'}],()=>{});X.senta=s};
const estou=()=>{const L=X.local||'chao',x=pose().lugar.x/(r()*.42),t={chao:X.area==='canto'?'no canto da tela':'no chão',indo:'no chão',numero:'em cima de um número do relógio',perto:'colado no vidro',longe:'lá no fundo',borda:'meio escondido na beira',fora:'fora da tela, ninguém vê ele'}[L];if(L!==lugAnt){lugAnt=L;lugEm=Date.now()}return(X.naCama?'dormindo, ':X.fica==='senta'?'sentado, ':'')+t+(L==='fora'||X.area==='canto'?'':`, na posição x=${x.toFixed(1)}`)+`, há ${Math.round((Date.now()-lugEm)/6e4)} min nesse lugar`};
let J1={ted:0};async function pensa(ev){if(!cabeca||!ok||previa)return;clearTimeout(tm);if(pensando){filaEv=ev;return}if(est!=='ok'||!onde){return}const f=proxP-Date.now();if(f>0){filaEv='';pensaEm(ev,f);return}pensando=true;desde=Date.now();const vez=++nVez;proxP=Date.now()+12000;const a0=X.area;let R0=null;try{J1=corpoJ();const J=J1;R0=await cabeca({evento:ev,corpo:{energia:J.ene,tedio:J.ted,saudade:J.car,alegria:J.ale,curiosidade:J.cur},tenso:J.ten,sente:Object.fromEntries(forte().map(k=>[k,+J[k].toFixed(2)])),como:caminho(),casa:pistas(),fez:feito.splice(0).slice(-6),favorito:favorito(),onde:estou(),area:X.area,toque:/tocou/.test(ev)})}catch{}if(vez!==nVez)return;pensando=false;
if(!R0?.passos){pensaEm(ev==='x'?'':ev,R0?.st==='indo'?6000:R0?.st==='fora'||!R0?.st?50000:120000);return}if(est!=='ok'||!onde||X.area!==a0){if(est==='ok'&&onde)pensaEm('a tela mudou',2000);return}
Object.assign(X.vont,{ene:R0.corpo.energia,son:R0.corpo.sono,ted:R0.corpo.tedio,sau:R0.corpo.saudade});X.humor.ale=R0.corpo.alegria;X.humor.ene=R0.corpo.energia;
// a cabeca muda o que ele sente aos poucos. sono e cansaco sao do corpo: a cabeca nao pode deixar ele largado
{const C=R0.corpo,q=(v,a)=>lim(((v??a)-a)*.4,a<.45?-.02:-.08,.12);sente({ene:q(C.energia,J1.ene),ale:q(C.alegria,J1.ale),car:q(C.saudade,J1.car),ted:q(C.tedio,J1.ted),cur:q(C.curiosidade,J1.cur)})}const cl=R0.passos.find(q=>q.a==='assiste');if(cl&&dados?.tv.toca)climaDe=[dados.tv.toca.titulo,cl.como];
// a cabeca da a ideia, quem vive e o corpo: "fica parado" e "senta" nunca mandam nele, e nada interrompe o que ele esta fazendo
if(X.jogoPs){let ja=0;R0.passos=R0.passos.map(q=>['livro','assiste','game','fone'].includes(q.a)?{a:'ap_jogo'}:q).filter(q=>q.a!=='ap_jogo'||!ja++)}else if(X.temTema?.()&&(X.tVez=!X.tVez)){const i=R0.passos.findIndex(q=>['assiste','livro'].includes(q.a));if(i>=0)R0.passos=R0.passos.map((q,k)=>k===i?{a:'as_tema'}:q)}let leves=0;const ideia=R0.passos.filter(q=>!['fica','senta','olha','vive'].includes(q.a)||leves++<1).map(q=>['fica','senta','olha'].includes(q.a)?{...q,s:Math.min(q.s||3,4)}:q),so1=ideia.every(q=>['fica','senta','olha'].includes(q.a)),fim=()=>{if(filaEv){const e=filaEv;filaEv='';pensaEm(e,100)}else pensaEm(NADA,R0.volto*1000)};
fim();if(so1)return;if(X.vivo&&X.hist)X.pede=ideia;else if(!X.ac&&!X.fila.length)compoe(ideia,viver)}
// sem a cabeca dizer nada, o clima da TV vem so do que da para saber
let climaDe=['',''];const climaTv=d=>{const t=d.tv.toca;if(!d.tv.acesa)return'';if(!t)return/^(Lumen|Vibe|YouTube)$/.test(d.tv.app)?'escolhe':'';if(!t.toca)return'espera';if(t.tipo==='jogo')return'escolhe';if(climaDe[0]===t.titulo)return climaDe[1];return t.tipo==='musica'?'danca':t.tipo==='audio'?'escuta':'curioso'};
// o corpo responde na hora, e a cabeca fica sabendo em seguida
const reflexo=(l,ev,ms=1800)=>{if(est!=='ok'||!onde){return}larga();X.fica='';if(l.length)roteiro(l);pensaEm(ev,ms)};
// quanto cada time mexe com ele: o Corinthians e o time do coracao, os outros ele torce mais leve
const forcaT=x=>String(x.meu?.id)==='874'?1:.45,cenaF=(a,ms=0)=>setTimeout(()=>{if(est==='ok'&&onde&&!palco&&!X.naCama)compoeP([{a}])},ms),depoisGol=a=>cenaF(a,7600);
// so chega aqui o que a narracao do placar contou, ja no tempo da TV
const LAN={penalti(x,f){X.lanceF=f;X.penV=0;sente({ten:.4*f,med:.25*f,exc:.4*f});cenaF('fb_penalti');pensaEm(x.de==='meu'?'pênalti para o time da casa':'pênalti contra o time da casa',3000)},
perdeu(x,f){X.lanceF=f;X.penV=1;if(x.de==='meu'){sente({fru:.4*f,ale:-.15*f});cenaF('fb_perdeu',300);pensaEm('o time da casa perdeu o pênalti',5000)}else{sente({ali:.5*f,emp:.3*f});cenaF('fb_pengol',300);pensaEm('o outro time perdeu o pênalti',5000)}},
trave(x,f){X.lanceF=f;sente(x.de==='meu'?{exc:.4*f,fru:.2*f,emp:.15*f}:{med:.3*f,ali:.25*f});cenaF('fb_trave');pensaEm(x.de==='meu'?'a bola do time da casa bateu na trave':'a bola do outro time bateu na trave',6000)},
perigo(x,f){if(f<1||X.miolo)return;sente({exc:.2,ten:.1});cenaF('fb_perigo')},
var(x,f){X.lanceF=f;X.varV=0;sente({ten:.3*f,exc:.15});cenaF('fb_var')},var_fim(){X.varV=1},
intervalo(x,f){if(!X.naCama&&f>.4)cenaF('fb_intervalo',7000)}};
// o futebol fica nele por horas: gol anima, derrota deixa o resto do dia mais quieto
let ultL=0;function lancesJ(d){const l=(d.lances||[]).filter(x=>!x.teste);if(!ultL){ultL=Math.max(comecou,...l.map(x=>x.id));return}for(const x of l){if(x.id<=ultL)continue;ultL=x.id;
if(x.tipo==='gol'){if(X.cor)X.cor.E.festaP=1;{const f=forcaT(x);X.lanceF=f;X.penV=1;X.varV=1;sente({emp:.65*f,org:.35*f,ale:.3*f,cari:.15,fru:-.3,med:-.2,ten:-.15});marca('ale',.2*f,7);marca('emp',.2*f,3);viveu('gol');depoisGol(x.pen?'fb_pengol':'fb_gol')}}
else if(x.tipo==='contra'){const f=forcaT(x);X.lanceF=f;X.penV=1;X.varV=1;sente({ale:-.3*f,ten:.2*f,fru:.35*f,emp:-.3*f,des:.28*f,inv:.15*f});marca('ale',-.1*f,2);if(x.pen)cenaF('fb_perdeu')}
else if(LAN[x.tipo])LAN[x.tipo](x,forcaT(x))
else if(x.tipo==='fim'&&x.meu&&x.ele){const q=x.meu.gols-x.ele.gols;if(q>0){sente({org:.5,emp:.4,ali:.4,ale:.25});marca('ale',.22,8);marca('org',.2,5);reflexo(['s_joy','s_pride'],'o time da casa ganhou o jogo',2500)}else if(q<0){viveu('derrota');sente({ale:-.3,sau:.12,fru:.25,emp:-.4,org:-.3,com:.2,inv:.2});marca('ale',-.2,7);marca('ene',-.08,4);reflexo(['s_grief'],'o time da casa perdeu o jogo',2500)}else sente({fru:.15,ali:.15})}}}
// o que ele sente fica guardado aqui e no servidor. ao abrir, vale o mais novo
let humor=null,humEm=0,humS=0;const HK='moto-humor';export const ligaHumor=f=>{humor=f};
const lembraJ=()=>{if(previa)return;try{voltaJ(JSON.parse(marca0?.getItem(HK)||'null'))}catch{}humEm=Date.now();humS=humEm-75000;const vai=k=>humor?.(null).then(r=>{if(r?.s)voltaJ(r.s)}).catch(()=>{if(k)setTimeout(()=>vai(k-1),8000)});vai(3)};
const anotaJ=()=>{const n=Date.now();if(previa||n-humEm<20000)return;humEm=n;const o=guardaJ();try{marca0?.setItem(HK,JSON.stringify(o))}catch{}if(n-humS>90000){humS=n;humor?.(o).catch(()=>{})}};
// dia de jogo do time do coracao: das 5 horas antes ate 3 horas depois do apito
let trofV=0;const jogoDele=d=>{const n=Date.now();return[...(d.jogos||[]),d.jogo].some(j=>j&&String(j.meu?.id)==='874'&&n>j.em-5*36e5&&n<j.em+5*36e5)};let ganEm=0;
// chegou a hora da conquista: se ele esta acordado e com espaco, e agora
const conquista=()=>{const n=Date.now();if(n-ganEm<4000||previa||est!=='ok'||!onde||palco||X.naCama||X.area==='canto'||X.ganha)return;ganEm=n;const g=naHora(n);if(!g)return;X.ganha=g;if(n-g.em<9e4)compoeP([{a:'presente'}]);else X.pede=X.pede||null;pensaEm(`ganhei ${g.nome}`,9000)};
function casa(d,o){if(previa)return;X.jogoDele=jogoDele(d);{const j=d.tv.toca?.tipo==='jogo'?d.tv.toca.titulo:'';if(j&&j!==X.jogoPs&&est==='ok'&&onde&&!palco&&!X.naCama){X.jogoPs=j;sente({cur:.35,emp:.3,ted:-.4});compoeP([{a:'ap_jogo'}])}else if(!j||j===X.jogoPs||!onde)X.jogoPs=j}if(d.trofeu&&d.trofeu.id>trofV){trofV=d.trofeu.id;if(d.trofeu.id>comecou&&est==='ok'&&onde&&!palco){X.trofeu=d.trofeu.tipo;sente({org:.6,emp:.5,ale:.4});marca('org',.2,5);compoeP([{a:'trofeu'}]);pensaEm(`ganharam um troféu de ${d.trofeu.tipo} em ${d.trofeu.jogo}`,8000)}}const t=d.tv.toca,n={jogo:apertado(d),tv:!!d.tv.acesa,app:d.tv.acesa?d.tv.app||'':'',tit:t?.titulo||'',tp:t?(t.tipo||'')+t.app+(t.dur?t.titulo:''):'',toca:!!t?.toca,carga:d.bat?!!d.bat.carga:null,fraca:d.bat?d.bat.p<=20&&!d.bat.carga:false,quente:(d.bat?.t||0)>=42,chove:d.tempo?[51,53,55,56,57,61,63,65,66,67,80,81,82].includes(d.tempo.cod):null,raio:d.tempo?[95,96,99].includes(d.tempo.cod):null},a=ant1;ant1=n;lancesJ(d);if(a){if(n.tv!==a.tv){gente();sente(n.tv?{exc:.3,ten:.08,ted:-.2,emp:.12,sau:-.2}:{ted:.15,exc:-.2,sau:.05})}
if(n.raio&&!a.raio){viveu('trovao');sente({ten:.5,med:.55,car:.2,exc:.4,com:X.cor?.E.fase!=='fora'?.25:0});marca('med',.2,3);marca('ten',.25,4)}else if(!n.raio&&a.raio){passou('med',.4);passou('ten',.7);sente({med:-.2,ali:.35})}
if(n.chove&&!a.chove)sente({car:.15,son:.1,ali:.05,nos:.25});if(n.tit!==a.tit&&t?.tipo==='musica')sente({nos:.1});if(n.tit!==a.tit&&t?.tipo==='jogo'){sente({inv:.18});viveu('jogo')}if(!n.chove&&a.chove)sente({ale:.1});
if(n.fraca&&!a.fraca){sente({ene:-.25,ten:.12,med:.12});marca('ene',-.3,2)}if(n.carga&&a.carga===false){gente();passou('ene',n.quente?.8:.1);sente({ene:.2,ale:.08,ali:a.fraca?.5:.15,cari:.1})}
if(n.quente&&!a.quente){sente({ene:-.15,ten:.1,fru:.1});marca('ene',-.28,2)}else if(!n.quente&&a.quente&&!n.fraca){passou('ene',.45);sente({ali:.3})}if(n.quente||n.fraca)mantem('ene');
if(n.tit!==a.tit)sente({exc:.2,ted:-.25});if(n.tit===a.tit&&n.tit&&n.toca!==a.toca){gente();sente(n.toca?{exc:.15}:{ted:.15,exc:-.15})}}
else{if(n.quente||n.fraca)marca('ene',-.28,2);if(n.raio)marca('ten',.2,3)}
junta(d,n,a);rotina(d,n);X.ceuLimpo=d.tempo?d.tempo.cod<=2:false;kits(d.kits||[]);{const q=B0();if(q)q.nome=q.nome||nomeCoruja(corpoJ())}if(a&&percebeApp(d))return;if(!a||!o||X.naCama&&n.tv===a.tv&&!n.raio)return;
if(n.tv!==a.tv){const h=new Date().getHours();if(n.tv&&h>=1&&h<6)return reflexo(['susto','inclina'],'a TV ligou de madrugada',6000);return pensaEm(n.tv?'a TV ligou':'a TV desligou',9000)}
if(n.carga!==null&&a.carga!==null&&n.carga!==a.carga)return n.carga?reflexo(['calcanhar'],'colocaram o celular na tomada'):pensaEm('tiraram o celular da tomada',1500);
if(n.fraca&&!a.fraca)return reflexo(['suspira'],'a bateria está acabando');
if(n.raio&&!a.raio){X.raio=1;setTimeout(()=>X.raio=0,420);return reflexo(['susto','treme'],'começou uma tempestade com trovão')}
if(n.chove&&!a.chove)return reflexo(['ceu'],'começou a chover lá fora');
if(n.tit&&!a.tit){tvEm=Date.now();return pensaEm(t.tipo==='jogo'?`começaram a jogar ${n.tit} no PS4`:`começou a tocar ${n.tit} na TV, em ${t.app||n.app}`,t.tipo==='jogo'?6e4:3000)}
if(!n.tit&&a.tit)return pensaEm(`${a.tit} parou de tocar e a TV ficou em ${n.app||'outra tela'}`,3000);
if(n.tit!==a.tit){if(n.tp===a.tp&&Date.now()-tvEm<4*6e4)return;tvEm=Date.now();return pensaEm(t?.tipo==='jogo'?`trocaram de jogo no PS4, agora é ${n.tit}`:`na TV agora toca ${n.tit}`,t?.tipo==='jogo'?6e4:3000)}
if(n.tit&&n.toca!==a.toca)return pensaEm(n.toca?`${n.tit} voltou a tocar`:`alguém pausou ${n.tit}`,n.toca?2500:4000);
if(n.app&&n.app!==a.app){X.quer='ap_'+tipoApp(n.app);X.querT=X.rel}if(n.app&&n.app!==a.app)return pensaEm('abriram '+n.app+' na TV',5000)}
let tvEm=0;
// ---------- sentidos: a luz da sala, o balanco do movel, a mao que chega, quem chega em casa e o que mudam no aplicativo ----------
const Q={luz:null,luzEm:0,mexeu:0,forte:0,n:0,cansa:{},maoN:[],ultF:0,ultC:0,ultS:0,casa:'',casaEm:0,escEm:0,tocou:0,sac:[]};
export const sala=()=>({luz:Q.luz,escuroEm:Q.escEm,mexeu:Q.mexeu,casa:Q.casa});
const HOJE=()=>new Date().getHours(),tarde=()=>HOJE()>=21||HOJE()<5;
// nada interrompe uma atividade por pouco: se ele esta no meio de alguma coisa, so olha
const sentiu=(q,ev,o={})=>{const n=Date.now();if(previa)return;if(X.naCama){if(o.acorda){X.sol=1}else if(!o.leve)X.olho1=2.4;if(ev)pensaEm('eu estava dormindo e '+ev,3000);return}if(est!=='ok'||!onde||palco)return;const c=Q.cansa[q]||0;Q.cansa[q]=n;if(n-c<(o.cada??45000)){return}
if(X.miolo&&!o.forte||X.hist?.p?.ate!=null&&!o.forte&&X.local==='fora'){X.sorri=X.sorri0=q==='mao'?2.8:1.6;if(ev)pensaEm(ev,3500);return}compoeP([{a:'percebe',q}]);if(ev)pensaEm(ev,o.ms||5000)};
const compoeP=l=>{larga();X.fica='';compoe(l,viver)};
export const percebe=(q,a,b,vira)=>{const n=Date.now();if(!ok||previa)return;
if(q==='dormiram'){if(!X.naCama)compoeP([{a:'acenaDuas'},{a:'acena'}]);return pensaEm('a TV ficou ligada no escuro e ninguém se mexe, acho que dormiram',4000)}
if(q==='luz'){const v=Q.luz;Q.luz=a;if(a<4){if(!Q.escEm)Q.escEm=n}else Q.escEm=0;if(v==null||b<0)return;Q.luzEm=n;
if(a>18&&b<7){gente();sente({med:-.35,exc:.25,son:-.12,ali:.1,ted:-.15});const manha=HOJE()>=5&&HOJE()<11;sentiu('luz',manha?'entrou luz de manhã na sala':'acenderam a luz da sala',{acorda:manha,cada:20000})}
else if(a<5&&b>16){gente();if(tarde())sente({son:.22,med:.08,exc:-.1});else sente({med:.3,ten:.2});sentiu('escuro','apagaram a luz da sala',{leve:1,cada:20000})}return}
if(q==='mexe'){if(n-tocou<1200||onde==='al'||onde==='gol'||palco)return;const l=(vira?-1:1)*Math.sign(b||1);X.lado=l;X.balanco=Math.min(1.2,(X.balanco||0)*.6+a*.16);if(n-Q.mexeu>1500){Q.n=0;Q.forte=0}Q.mexeu=n;Q.n++;Q.forte=Math.max(Q.forte,a);
if(a>6){Q.sac=Q.sac.filter(x=>n-x<2600);Q.sac.push(n);if(Q.sac.length>=5){Q.sac=[];sente({ten:.25,fru:.1,exc:.3});return sentiu('tonto','me sacudiram e eu fiquei tonto',{forte:1,cada:9000})}}
if(Q.forte>2.2&&Q.n>=4){gente();sente({ten:.3,med:.25,exc:.3});return sentiu('mexe','mexeram no lugar onde eu moro',{forte:1,cada:25000,ms:7000})}
if(Q.forte>1&&Q.n>=2)sentiu('tremor','',{leve:1,cada:4*60000});return}
if(q==='bate'){if(n-tocou<1500||onde==='al'||palco)return;gente();sente({exc:.3,ten:.15,cur:.15,ted:-.2});return sentiu('batida',a>=2?'bateram duas vezes no móvel':'bateram no móvel onde eu moro',{cada:12000})}
if(q==='inclina'){const v=lim(a/45,-1,1)*(vira?-1:1);const antes=Math.abs(X.incl||0);X.incl=Math.abs(v)<.1?0:v;if(X.incl&&!antes){gente();sente({ten:.2,exc:.35,med:.1});sentiu('inclina','inclinaram o celular e eu escorreguei',{forte:1,cada:0,ms:9000})}return}
// o ouvido: chamaram pelo nome, perguntaram a hora, ou teve um grito
if(q==='chama'){gente();sente({cari:.15,exc:.25,sol:-.5,ted:-.25,car:-.15});return sentiu('chama','alguém me chamou pelo nome',{forte:1,cada:2500,ms:5000})}
if(q==='horas'){gente();return sentiu('horas','perguntaram a hora para mim',{forte:1,cada:2500,ms:6000})}
if(q==='noite'){sente({son:.3,cari:.15});if(!X.naCama)compoeP([{a:'acena'},{a:'boceja'}]);return}
if(['pausa','continua','liga','desliga'].includes(q)){gente();sente({cari:.08,org:.1});return sentiu('atende','',{forte:1,cada:2000})}
if(q==='grito'){const golzinho=(dados?.lances||[]).some(l=>['gol','penalti'].includes(l.tipo)&&n-l.em<25000);sente(golzinho?{emp:.3,exc:.4}:{exc:.35,ten:.15,med:.15});if(golzinho)return;return sentiu('grito','teve um barulho bem alto na sala',{cada:60000,ms:5000})}
if(q==='perto'){X.maoP=!!a;if(!a)return;Q.maoN=Q.maoN.filter(x=>n-x<60000);Q.maoN.push(n);if(Q.maoN.length>8)return;gente();sente({car:-.1,cari:.08,ted:-.15,exc:.15});setTimeout(()=>{if(X.maoP)sentiu('mao','uma mão chegou perto de mim',{cada:15000})},550)}};
// jogo apertado no fim: ele prende a respiracao
const apertado=d=>{const j=(d.jogos||[]).find(x=>x.fase==='jogando');if(!j)return 0;const m=parseInt(j.min)||0,q=Math.abs((j.meu?.gols??0)-(j.ele?.gols??0));return m>=80&&q<=1?2:1};
// junta as pistas: sozinha nenhuma prova nada, mas juntas contam o que esta acontecendo na casa
function junta(d,n,a){const ag=Date.now(),esc=Q.escEm?ag-Q.escEm:0,quieto=ag-Math.max(Q.mexeu,tocou,Q.luzEm),g=d.gente,t=d.tv.toca;let c='';if(esc>4*6e4&&!n.tv&&tarde()&&quieto>4*6e4)c='dormindo';else if(esc>6e4&&n.tv&&t?.toca&&t.tipo!=='musica'&&t.tipo!=='audio'&&t.dur>18*6e4)c='cinema';else if(g?.sabe&&!g.n&&!n.tv&&quieto>15*6e4)c='vazia';
if(c!==Q.casa){const v=Q.casa;Q.casa=X.casa=c;Q.casaEm=ag;if(a){if(c==='dormindo'){rot('d');sente({son:.4,ali:.1,exc:-.2});pensaEm('a casa apagou tudo e foi dormir',4000)}else if(c==='cinema'){sente({cari:.15,exc:.1,ted:-.2});pensaEm('a sala ficou escura com a TV ligada, virou cinema',5000)}else if(v==='dormindo'){sente({son:-.3,emp:.2,ene:.15});pensaEm('a casa acordou',4000)}}}
if(n.jogo===2&&d.tv.acesa){const J=corpoJ();if(J.ten<.5)sente({ten:.12,exc:.06})}
if(a&&n.jogo===2&&a.jogo!==2)pensaEm('o jogo está no fim e está apertado',2500);
if(g&&a){if(g.chegou>comecou&&g.chegou!==Q.ultC){Q.ultC=g.chegou;if(d.agora-g.chegou<120000){const longe=(g.tempo||0)>3*3600e3;gente();if(longe)viveu('chegou');rot('c');sente(longe?{sol:-.8,sau:-.45,emp:.45,cari:.3,ali:.2}:{sau:-.25,emp:.2,cari:.15});sentiu('chegou',longe?'alguém chegou em casa depois de muitas horas':'alguém chegou em casa',{cada:60000,ms:9000})}}
if(g.saiu>comecou&&g.saiu!==Q.ultS){Q.ultS=g.saiu;if(d.agora-g.saiu<120000){sente({sau:.25,car:.1});marca('sau',.12,3);sentiu('saiu','todo mundo saiu de casa e eu fiquei',{leve:1,ms:9000})}}}}
// a rotina da casa, aprendida sozinha: a hora em que costuma chegar gente e a hora em que apagam tudo. dia de semana e fim de semana separados
const RK='moto-rotina';let RO={};try{RO=JSON.parse(localStorage.getItem(RK)||'{}')||{}}catch{}const minD=(n=new Date())=>(n.getHours()*60+n.getMinutes()+1440-300)%1440,qd=()=>[0,6].includes(new Date(Date.now()-5*36e5).getDay())?'f':'s',
rot=k=>{const q=k+qd(),m=minD(),v=RO[q];RO[q]=v?{m:v.m+(m-v.m)*(v.n<4?1/(v.n+1):.2),n:v.n+1}:{m,n:1};try{localStorage.setItem(RK,JSON.stringify(RO))}catch{}},falta=k=>{const v=RO[k+qd()];return v&&v.n>=3?v.m-minD():null};let rotEm=0;
const rotina=(d,n)=>{const ag=Date.now();if(ag-rotEm<60000)return;rotEm=ag;const c=falta('c'),s=falta('d'),g=d.gente;X.esperaCasa=g?.sabe&&!g.n&&c!=null&&c<20&&c>-45?1:0;if(X.esperaCasa)sente({ten:.05,emp:.04,sau:.03});if(s!=null&&s<40&&s>-60)sente({son:.05,ene:-.02});const j=[...(d.jogos||[]),d.jogo].find(j=>j&&j.fase==='antes'&&String(j.meu?.id)==='874'&&j.em-ag<45*6e4&&j.em>ag-5*6e4);X.antesJogo=j?lim(1-(j.em-ag)/(45*6e4),.1,1):0;if(j)sente({ten:.05,emp:.06});if(climaTv(d)==='chora')sente({com:.12})};
const pistas=()=>[Q.luz==null?'':Q.luz<4?'a sala está escura':Q.luz<40?'a sala está com pouca luz':'a sala está clara',Q.casa==='dormindo'?'parece que a casa foi dormir':Q.casa==='cinema'?'parece cinema, luz apagada e TV ligada':Q.casa==='vazia'?'parece que não tem ninguém em casa':'',dados?.gente?.sabe&&dados.gente.n?'tem gente em casa':'',X.esperaCasa?'costuma chegar gente mais ou menos agora':'',B0()?.nome?`a sua corujinha se chama ${B0().nome}`:''].filter(Boolean).join(', ');
// o que mudaram pelo aplicativo do celular. ele nao sabe quem foi, so sente a mudanca
const REA={brilho:null,num:'relogio',alarme:'relogio',cidade:'casa',times:'casa',pgs:'casa',vira:'vira',som:null,pausa:null,volm:'mudei',boanoite:null,tv:null,abre:null,timer:'relogio'};
function percebeApp(d){const l=(d.feitos||[]).filter(x=>x.id>Q.ultF);if(!l.length)return 0;const pri=!Q.ultF&&Date.now()-comecou<9000;Q.ultF=l.at(-1).id;if(pri)return 0;const x=l.at(-1);gente();sente({cur:.18,ted:-.15,exc:.15});
if(x.k==='brilho'){const claro=/clara/.test(x.t);sentiu(claro?'luz':'escuro',x.t,{cada:5000});return 1}if(x.k==='boanoite'){sente({son:.35,cari:.15,ali:.1});if(!X.naCama&&est==='ok'&&onde&&!X.miolo){compoeP([{a:'acena'},{a:'boceja'}])}pensaEm(x.t,5000);return 1}
if(x.k==='som'||x.k==='pausa'||x.k==='tv'||x.k==='abre'){if(x.k==='som')pensaEm(x.t,5000);return 0}const q=REA[x.k]??'casa';sentiu(q,x.t+', pelo aplicativo',{cada:8000});return 1}
// mudou o corpo dele: versao nova do aplicativo
export const nasceu=v=>{if(!v||previa)return;let a='';try{a=marca0?.getItem('moto-versao')||localStorage.getItem('moto-versao')||'';localStorage.setItem('moto-versao',v)}catch{}if(!a||a===v)return;const vai=k=>{if(est==='ok'&&onde&&ok){sente({cur:.35,org:.2,exc:.3,ten:.05});sentiu('mudei','eu mudei: atualizaram o meu corpo e estou sentindo coisas que eu não sentia, como a luz da sala, o balanço do móvel e a chuva',{forte:1,cada:0,ms:9000})}else if(k)setTimeout(()=>vai(k-1),15000)};setTimeout(()=>vai(40),12000)};
export const gol=(alvo,ms)=>{if(!ok||!dados?.cfg.av||falhou)return;golAte=Date.now()+ms-500};
export const reage=t=>{if(t!=='tristinho')sente({ale:.25,exc:.5});if(!ok||!onde||est!=='ok')return;t==='tristinho'?reflexo([t],'o time da casa levou um gol'):reflexo([t],'aconteceu alguma coisa no jogo')};
// ---------- toque ----------
const rel=(x,y)=>{const l=pose().lugar;return[((x/W-.5)*r()-l.x)/l.s,((.5-y/H)*8-l.y)/l.s]};
const vejo=()=>ok&&onde&&cv.isConnected&&(onde==='al'||onde==='gol'||el?._i===+cv.dataset.i);
// carinho que cresce: a mao passando nele devagar. quanto mais, mais ele se entrega, ate abracar a tela
let AF=null;const afaga=(x,y,u,v)=>{const n=performance.now(),em=v>1&&v<7.4&&Math.abs(u)<2.4;if(!AF||n-AF.t>1500){AF={x,y,t:n,d:0};return}const d=Math.hypot(x-AF.x,y-AF.y),dt=Math.max(8,n-AF.t);AF.x=x;AF.y=y;AF.t=n;if(!em||d<1||d/dt>3.2||est!=='ok'||X.naCama)return;AF.d+=d/W;X.afT=X.rel;X.afX=lim(u/2.2,-1,1);if(AF.d<.1)return;if(!X.afago){X.afago=.01;gente();sente({cari:.15,sol:-.3,ted:-.2});compoeP([{a:'afago'}]);pensaEm('alguém está fazendo carinho em mim',5000)}X.afago=Math.min(4,X.afago+d/W*2.6*(.7+corpoJ().cari*.6))};
export const afagando=()=>!!X.afago;
export const olha=(x,y)=>{if(!vejo())return;tocou=Date.now();const[u,v]=rel(x,y);afaga(x,y,u,v);X.dedo={x:lim(u/3.2,-1.3,1.3),y:lim((v-4.4)/3,-1.1,1.3),t:1.3}};
export const acerta=(x,y)=>{if(!vejo()||onde==='gol')return false;const[u,v]=rel(x,y);return Math.abs(u)<2.7&&v>-.4&&v<7.6};
const TOQ=[];const cansou=(x,y)=>{const n=Date.now();while(TOQ.length&&n-TOQ[0].n>4*6e4)TOQ.shift();let k=0,u=0;for(const q of TOQ)if(Math.hypot(q.x-x,q.y-y)<W*.05&&q.n-u>4000){k++;u=q.n}TOQ.push({x,y,n});return k>=3||TOQ.length>14};
export const toca=(x,y)=>{if(X.afago)return;if(cansou(x,y)&&!X.naCama){X.sorri=1.2;return}tocou=Date.now();const v=rel(x,y)[1];if(est==='palco')return;if(X.naCama){toque('barriga');return}const z=v>3.6?'cabeca':v>.9?'barriga':'pe',dorm=X.fica==='dorme'||X.hist?.p?.dm;seg=Date.now()-ultT<6000?seg+1:1;ultT=Date.now();toque(z);if(est==='ok')pensaEm((dorm?'eu estava dormindo e ':'')+'alguém tocou '+(z==='cabeca'?'na minha cabeça':z==='barriga'?'na minha barriga':'nos meus pés')+(seg>2?`, já são ${seg} toques seguidos`:''),2600)};
let ultT=0;export const tocaFora=(x,y)=>{if(!vejo()||est!=='ok'||cansou(x,y))return;tocou=Date.now();if(X.naCama)return;if(X.hist?.p?.ate==null)pensaEm(`alguém tocou na tela em x=${(x/W*2-1).toFixed(1)}, longe de mim`+(X.local==='fora'?', e eu estou fora da tela':''),1800)};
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
function alvoFps(){const b=dados?.bat,g=Date.now()-tocou<60000;let f=onde==='gol'||onde==='palco'||onde==='al'||g?60:est==='noite'||X.naCama?15:onde==='tv'?26:30;if(b&&b.t>=42)f=Math.min(f,20);if(b&&b.p<=20&&!b.carga)f=Math.min(f,15);return Math.max(3,Math.min(f,700/custo))}
function anda(ag){if(falhou)return;requestAnimationFrame(anda);const vis=onde&&cv.isConnected&&!document.hidden&&Date.now()-visto<30000&&(onde==='al'||onde==='gol'||onde==='palco'||el._i===+cv.dataset.i||el.querySelector('.tr.ar'));if(!vis){ant=0;return}conquista();
const f=alvoFps();if(ant&&ag-ant<1000/f-3)return;const cru=ant?ag-ant:16,dt=Math.min(.12,cru/1000);ant=ag;const c0=performance.now();so+=dt;while(so>=1/180){T0+=1/180;passo(T0,1/180);so-=1/180}desenha(T0,W,H);molas(dt);encolhe();balanca();custo+=(performance.now()-c0-custo)*.05;
if(f>=55&&cru<200){tot++;if(cru>27)len++;if(tot>=150){if(len>tot*.55&&X.qual>1.6)X.qual=Math.max(1.6,X.qual-.3);len=tot=0}}}
