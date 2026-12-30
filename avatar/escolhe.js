// que forma ele quer ter agora. nao tem sorteio, nem fila, nem relogio: cada forma combina com um jeito de estar, e ele vira a que mais parece com o que sente.
// a saudade de cada forma cresce devagar enquanto ele fica sem ela, entao todas voltam uma hora
const AFIN={
 calmo:{ali:.7,ale:.35,ten:-.6,fru:-.6,ene:-.1,_:.16},pera:{ale:.55,org:.45,ene:.2,_:.06},pedra:{ted:.55,ene:-.5,son:.35,_:.2},sino:{org:.4,ali:.35,cuid:.5,cur:.2,_:.08},
 animado:{ene:.75,exc:.5,son:-.5,_:-.1},curioso:{cur:.95,ted:-.2,_:-.02},blocotorto:{ted:.8,des:.4,cur:.15,_:.02},fantasma:{ver:.9,med:.25,_:.02},blocoazul:{org:.7,med:-.4,ten:.25,_:.05},
 gota:{sau:.55,ali:.2,ene:-.15,chuva:.55,_:.02},triste:{sau:.7,sol:.7,des:.3,ale:-.3,_:.06},gotaverde:{ali:.75,ale:.3,calor:.4,_:-.02},gomos:{car:.75,sol:.3,com:.3,_:.02},
 sono:{son:1.05,ene:-.35,_:.02},estrelaroxa:{exc:.55,ale:.3,musica:.7,_:-.06},feliz:{ale:.85,sau:-.4,fru:-.4,_:-.04},cone:{emp:.9,exc:.2,_:.02},bolinha:{cur:.5,emp:.35,ene:-.2,_:.06},
 estrela:{cari:1,com:.3,_:.0},chifrinho:{nos:.5,cari:.3,ver:.3,frio:.4,natal:.6,_:.0},cachorro:{ene:.4,ale:.4,cari:.55,car:.2,_:-.12},dino:{med:.75,exc:.2,terror:.8,_:.02},
 foguinho:{tei:.6,exc:.4,fru:.45,gol:1,calor:.3,_:-.06},pintor:{criar:.6,cur:.15,ted:.2,_:-.04}};
// regra da casa: nunca duas formas parecidas, nem duas da mesma cor, uma atras da outra
const FORMATO={calmo:'ovo',pera:'ovo',pedra:'ovo',sino:'ovo',bolinha:'ovo',chifrinho:'ovo',animado:'ponta',cone:'ponta',gota:'ponta',triste:'ponta',gotaverde:'ponta',curioso:'bloco',blocotorto:'bloco',blocoazul:'bloco',fantasma:'bloco',feliz:'estrela',estrela:'estrela',estrelaroxa:'estrela',gomos:'gomos',sono:'cogumelo',cachorro:'cachorro',dino:'dino',foguinho:'fogo',pintor:'pintor'},
COR={calmo:'verde',pera:'verde',pedra:'verde',sino:'verde',chifrinho:'verde',dino:'verde',animado:'laranja',curioso:'laranja',blocotorto:'laranja',fantasma:'laranja',foguinho:'laranja',blocoazul:'azul',gota:'azul',triste:'azul',gotaverde:'azul',gomos:'azul',bolinha:'azul',sono:'roxo',estrelaroxa:'roxo',estrela:'roxo',pintor:'roxo',feliz:'rosa',cone:'rosa',cachorro:'branco'};
export const combina=(a,b)=>a!==b&&FORMATO[a]!==FORMATO[b]&&COR[a]!==COR[b];
const K='moto-forma',lim=(x,a,b)=>Math.max(a,Math.min(b,x));let E={n:'calmo',a:'',em:0,s:{}};try{const q=JSON.parse(localStorage.getItem(K)||'null');if(q&&AFIN[q.n]){E.n=q.n;E.em=+q.em||0;E.a=AFIN[q.a]?q.a:'';for(const k in q.s||{})if(AFIN[k]&&Number.isFinite(q.s[k]))E.s[k]=q.s[k]}}catch{}
const guarda=()=>{try{localStorage.setItem(K,JSON.stringify(E))}catch{}};
export const atual=()=>E.n,FORMAS_ALMA=AFIN;
// ctx: o que esta acontecendo na casa (chuva, calor, frio, musica, gol, terror, natal, criar)
// o que conta e o quanto ele esta diferente do normal dele
const NORMAL={son:.3,ene:.65,ale:.6,pre:.1,ten:.1,car:.3,ted:.3,exc:.2,cur:.5,org:.1,tei:.1,cari:.15,emp:.1};
export const nota=(n,J,ctx={})=>{const a=AFIN[n];let s=(a._||0)*.6;for(const k in a)if(k!=='_')s+=a[k]*(lim(J[k]??ctx[k]??0,0,1.2)-(NORMAL[k]||0)*.9);return s+(E.s[n]||0)};
export const passaTempo=d=>{const h=d/3600;for(const n in AFIN)E.s[n]=n===E.n?Math.max(0,(E.s[n]||0)-h*.05):Math.min(.45,(E.s[n]||0)+h*.012)};
// devolve a forma que ele quer, ou nada. mudou ha pouco, so muda de novo por uma coisa forte
export const quer=(J,ctx,agora=Date.now())=>{let m=-9,q='';for(const n in AFIN){if(!combina(n,E.n))continue;const v=nota(n,J,ctx)-(n===E.a?.3:E.a&&!combina(n,E.a)?.06:0);if(v>m){m=v;q=n}}const dif=m-nota(E.n,J,ctx),min=(agora-E.em)/6e4;return dif>(min<4?9:min<25?.62:min<90?.42:.22)?q:''};
export const virou=(n,agora=Date.now())=>{if(n!==E.n)E.a=E.n;E.n=n;E.em=agora;E.s[n]=0;guarda()};
export const solta=()=>{E.em=0};
