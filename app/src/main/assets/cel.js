// o Moto no celular: lembrancas so na memoria, para nao tocar na vida dele do painel, e pausa quando ninguem ve
window.MOTO_CHEIO=1;
{const m={};Object.defineProperty(window,'localStorage',{value:{getItem:k=>m[k]??null,setItem:(k,v)=>{m[k]=String(v)},removeItem:k=>{delete m[k]},key:()=>null,length:0}});const q=requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>window.PARADO?setTimeout(()=>window.requestAnimationFrame(f),400):q(f);window.CEL=1}
