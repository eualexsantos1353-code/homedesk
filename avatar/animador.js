// bracos feitos por animador: andar, correr e dancar. Universal Animation Library, Quaternius (CC0)
import A from './animador.json';const V=6;
const pega=(l,u,i)=>{const n=l.length,x=((u%1)+1)%1*n,a=Math.floor(x)%n,b=(a+1)%n,k=x-Math.floor(x),p=l[(a+n-1)%n][i],q=l[a][i],r=l[b][i],s=l[(b+1)%n][i];return .5*(2*q+(r-p)*k+(2*p-5*q+4*r-s)*k*k+(3*q-p-3*r+s)*k*k*k)};
// u: volta de 0 a 1. l: 1 braco do lado direito da tela. devolve cotovelo, punho, direcao dos dedos e da palma
export const braco=(n,u,l)=>{const L=l>0?A[n].L:A[n].R,o=[];for(let i=0;i<12;i++)o.push(pega(L,u,i));return o};
export const corpo=(n,u)=>{const o=[];for(let i=0;i<6;i++)o.push(pega(A[n].c,u,i));return o};
// acerta o passo do animador com o passo dele: o braco vai para a frente quando o pe do outro lado vai
export const acerta=(n,f)=>{let m=-1e9,e=0;for(let k=0;k<48;k++){let s=0;for(let i=0;i<24;i++)s+=pega(A[n].L,i/24+k/48,5)*f(i/24);if(s>m){m=s;e=k/48}}return e};
