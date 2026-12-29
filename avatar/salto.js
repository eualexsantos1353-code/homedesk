// pulo com peso: agacha, empurra o chao, voa pela gravidade e amortece na volta. serve para todo pulo dele
import {mix,lim,sm} from './corpo.js';
import * as GE from './gente.js';
const S=Math.sin,PI=Math.PI;export const GR=27,PRE=.26,POS=.42;
export const voo=h=>2*Math.sqrt(2*h/GR);
const so=(a,l,k,x,y,z)=>{const c=l<0?'l':'r';a[c+'x']=mix(a[c+'x'],x*l,k);a[c+'y']=mix(a[c+'y'],y,k);a[c+'z']=mix(a[c+'z'],z,k)},dois=(a,k,x,y,z)=>{so(a,-1,k,x,y,z);so(a,1,k,x,y,z)};
// n vai de 1 (saindo do chao) a -1 (chegando); fo = forca do pulo, 0 a 1; d = lado para onde vai
export const agacha=(a,k,fo,d=0)=>{const e=sm(k/.62),x=sm((k-.74)/.26);a.duro=1;a.ag=(.34+.4*fo)*e*(1-x*1.12);a.sq=mix(1-(.07+.09*fo)*e,1.05+.07*fo,x);a.bz+=.26*e*(1-x)*fo;a.bx+=d*mix(-.08*e,.16,x);dois(a,e*(1-x),2.2,1.5,-1.5);dois(a,x,2.15,4.6,1)};
export const noAr=(a,n,fo,d=0,t=0)=>{a.duro=1;const m=Math.abs(n);a.sq=1+(.05+.09*fo)*m**1.4-.025*(1-m);a.ag=0;a.enc=(1-m)*fo;a.bx+=d*.17*n;a.bz+=n>0?-.08*n:.12*-n;const c=sm((1-n)/2);dois(a,1,mix(2.05,2.95,c),mix(5.7,4.7,c)+S(t*26)*.12*(n<0?m:0),mix(.8,.15,c))};
export const pousa=(a,k,fo,d=0)=>{a.duro=1;const e=S(PI*Math.min(1,k**.5))*(1-k*.25),r=k>.55?S((k-.55)/.45*PI)*.035*fo:0;a.ag=(.2+.52*fo)*e;a.sq=1-(.07+.15*fo)*e+r;a.bz+=.22*e*fo;a.bx+=-d*.06*e;const w=1-sm((k-.45)/.55);dois(a,w,2.65,mix(3.6,1.6,sm(k/.35)),.95)};
// pulo no lugar
export const durS=(h,n=1,Tc=.3)=>n==1?GE.durP(h,GR):PRE+n*voo(h)+(n-1)*Tc+POS;
export function salto(a,t,h,n=1,Tc=.3){if(n==1){const F=GE.pulo(a,t,h,GR),V=voo(h);return{F,k:F=='pre'?t/GE.TP.pre:F=='ar'?(t-GE.TP.pre)/V:lim((t-GE.TP.pre-V)/GE.TP.pos,0,1),i:0}}const V=voo(h),fo=lim(h/1.7,.18,1);if(t<PRE){agacha(a,t/PRE,fo);return{F:'pre',k:t/PRE,i:0}}t-=PRE;const i=Math.min(n-1,Math.floor(t/(V+Tc)));t-=i*(V+Tc);if(t<V){const v=GR*V/2;a.y=v*t-GR*t*t/2;const k=t/V;noAr(a,1-2*k,fo,0,t);return{F:'ar',k,i}}t-=V;if(i<n-1){const k=t/Tc,e=S(PI*k);a.duro=1;a.ag=(.2+.5*fo)*e;a.sq=1-(.06+.13*fo)*e;a.bz+=.14*e;dois(a,1,2.5,mix(4.4,2,e),mix(.5,-.3,e));return{F:'chao',k,i}}const k=lim(t/POS,0,1);pousa(a,k,fo);return{F:'pos',k,i}}
// pulo de um lugar para outro: na horizontal vai reto, na vertical manda a gravidade
export function arco(x0,y0,s0,x1,y1,s1,folga=.9,leve=0){const PRE=leve?.13:.26,POS=leve?.15:.42,g=GR*(leve?1.5:1)*(s0+s1)/2,ap=Math.max(y0,y1)+folga,v=Math.sqrt(2*g*(ap-y0)),tu=v/g,td=Math.sqrt(2*(ap-y1)/g),V=tu+td,vf=g*td,fo=lim(folga/s0/2,.45,1),fi=lim(vf*vf/2/g/s1/2,.45,1),d=lim((x1-x0)/3,-1,1);
return{d:PRE+V+POS,pos:PRE+V,f(a,t,L){if(t<PRE){L.x=x0;L.y=y0;L.s=s0;agacha(a,t/PRE,fo,d);a.ox=d;a.oy=y1>y0?1:.1;return'pre'}t-=PRE;if(t<V){const k=t/V,q=v-g*t;L.x=mix(x0,x1,k);L.s=mix(s0,s1,k);L.y=y0+v*t-g*t*t/2;noAr(a,q>0?q/v:q/vf,q>0?fo:fi,d,t);a.yaw=d*.42*S(PI*k);a.ox=d*.6;a.oy=q>0?.7:-.6;a.sor=1;return'ar'}L.x=x1;L.y=y1;L.s=s1;pousa(a,lim((t-V)/POS,0,1),fi,d);return'pos'}}}
