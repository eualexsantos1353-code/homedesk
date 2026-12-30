// as conquistas dele: a corujinha vem na terca as 18h e, depois dela, todo sabado as 18h chega uma coisa nova.
// ele guarda tudo o que ja ganhou, e quem escolhe qual usar e o que ele esta sentindo
import * as T from 'three';
const TER=new Date(2027,0,5,18),SAB=[2027,0,9,18],CH='moto-ganhou';
export const COISAS=[['violao','um violão azul',{'#d9853b':'#4fa3ff','#6b3415':'#1f3f8f'}],['livro','um livro roxo',{'#3a78d8':'#a24fd8'}],['skate','um skate laranja',{'#2ec4b6':'#ff7a3d'}],['xicara','uma caneca verde',{'#ff8a5c':'#4fd1a5'}],['balao','um balão amarelo',{'#ff4d5e':'#ffc93f','#d93247':'#e0a21a'}],['regador','um regador rosa',{'#4fb8ff':'#ff8fc4','#2f8fd0':'#e0609f'}],['fone','um fone verde',{'#ff5d8a':'#3fd68f'}],['halter','um halter dourado',{'#ff5d6c':'#ffc93f','#3a3f63':'#6b4fd8'}],['controle','um controle roxo',{'#2b2f4a':'#7a4fd8'}],['corda','uma corda azul',{'#ff5d8a':'#4fb8ff'}],['cama','uma cama nova',{'#a583cf':'#5aa9e6','#c7aee6':'#a9d8f7','#8d7fe0':'#3f7fd0'}],['capa','uma capa de chuva azul',{am:'#4fa3ff',de:'#1f5fd0'}],['quadro','uma moldura para os desenhos',{}],['camisa','uma camisa nova',{}]];
export const ganho=i=>{if(i==0)return{i,em:+TER,n:'coruja',nome:'uma corujinha'};const k=(i-1)%COISAS.length,volta=Math.floor((i-1)/COISAS.length),[n,nome,cor]=COISAS[k];return{i,em:+new Date(SAB[0],SAB[1],SAB[2]+(i-1)*7,SAB[3]),n,nome:volta?nome.replace(/ \S+$/,' de outra cor'):nome,cor,volta}};
const le=()=>{try{return JSON.parse(localStorage.getItem(CH)||'[]')}catch{return[]}},poe=l=>{try{localStorage.setItem(CH,JSON.stringify(l))}catch{}};let L=le();
export const dele=()=>L.map(ganho),tem=n=>L.some(i=>ganho(i).n==n);
// o que ja passou da hora e ele ainda nao abriu. depois de 4 dias sem ninguem ver, ele abriu sozinho
export const naHora=(a=Date.now())=>{for(let i=0;i<400;i++){const g=ganho(i);if(g.em>a)return null;if(L.includes(i))continue;if(a-g.em>4*864e5){L.push(i);poe(L);continue}return g}return null};
export const abriu=g=>{if(!L.includes(g.i)){L.push(g.i);poe(L)}};
// de 0 a 1 na ultima hora antes do presente
export const ansia=(a=Date.now())=>{for(let i=0;i<400;i++){const g=ganho(i);if(g.em>a){const f=(g.em-a)/36e5;return f<1?1-f:0}}return 0};
// troca a cor da coisa na hora em que ele pega: feliz e orgulhoso usa a mais nova, com saudade pega a primeira
export const veste=(n,k,J)=>{const l=dele().filter(g=>g.n==n);if(!l.length&&!k.pele)return;const s=(J.org||0)+(J.emp||0)*.6+(J.ale||0)*.3-(J.sau||0)*1.3,g=k.forca||(s<.1?null:l[Math.min(l.length-1,Math.floor(l.length*Math.min(.999,s)))])||null;k.forca=null;if(k.pele===(g?.i??-1))return;k.pele=g?.i??-1;const cm=new T.Color();k.g.traverse(o=>{const m=o.material;if(!m?.color)return;m.userData.c0??='#'+m.color.getHexString();const nv=g?.cor[m.userData.c0];m.color.set(nv||m.userData.c0);if(nv&&g.volta){m.color.getHSL(cm);m.color.setHSL((cm.h+.27*g.volta)%1,cm.s,cm.l)}})};
// o desenho colado no vidro fica ate o dia virar. com a moldura, fica uma semana
const CO='moto-colado';export const cola=oq=>{try{localStorage.setItem(CO,JSON.stringify([oq,Date.now()]))}catch{}},colado=()=>{try{const[o,em]=JSON.parse(localStorage.getItem(CO)||'[]');if(!o)return'';const d=new Date(em);d.setHours(29,0,0,0);return Date.now()<(tem('quadro')?em+7*864e5:+d)?o:''}catch{return''}};
// o nome da corujinha: quem escolhe e ele, pelo que sente quando ganha
const NO='moto-coruja-nome';export const nomeCoruja=J=>{let n='';try{n=localStorage.getItem(NO)||''}catch{}if(!n&&J){const l=J.sau>.35?['Lua','Estrela']:J.cari>.4?['Bolota','Nina']:J.emp>.45?['Pipoca','Faísca']:['Pena','Cacau'];n=l[Math.floor(Math.random()*l.length)];try{localStorage.setItem(NO,n)}catch{}}return n};
// a plantinha cresce de verdade, um pouco a cada rega, e murcha se ficar esquecida
const PL='moto-planta';export const planta=()=>{let p;try{p=JSON.parse(localStorage.getItem(PL))}catch{}p||={c:.12,em:0,v:0};const d=p.em?(Date.now()-p.em)/864e5:0;return{...p,seca:Math.max(0,Math.min(1,(d-3)/4))}};
export const regou=()=>{const p=planta(),d=(Date.now()-p.em)/36e5,c=p.c+(d>10?.11:.015);const n=c>=1.12?{c:.12,em:Date.now(),v:p.v+1}:{c,em:Date.now(),v:p.v};try{localStorage.setItem(PL,JSON.stringify(n))}catch{}return Math.min(1,n.c)};
