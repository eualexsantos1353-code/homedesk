// o rosto e desenhado na hora na telinha: olho, bochecha e boca mudam de forma sem trocar de imagem
const W=704,H=536;
const halo=(()=>{const k=document.createElement('canvas');k.width=k.height=160;const g=k.getContext('2d'),q=g.createRadialGradient(80,80,0,80,80,80);q.addColorStop(0,'rgba(88,184,255,.62)');q.addColorStop(.5,'rgba(88,184,255,.3)');q.addColorStop(1,'rgba(88,184,255,0)');g.fillStyle=q;g.fillRect(0,0,160,160);return k})();
const risca=g=>{const w=g.lineWidth,c=g.strokeStyle;g.globalAlpha=.16;g.lineWidth=w*2.7;g.stroke();g.globalAlpha=.22;g.lineWidth=w*1.75;g.stroke();g.globalAlpha=1;g.lineWidth=w;g.stroke()};
export function rosto(g,E){g.setTransform(g.canvas.width/W,0,0,g.canvas.height/H,0,0);const esc=g.canvas.width/W;g.globalCompositeOperation='source-over';g.fillStyle='#070a28';g.fillRect(0,0,W,H);const v=g.createRadialGradient(W*.5,H*.4,30,W*.5,H*.5,W*.6);v.addColorStop(0,'#10164a');v.addColorStop(1,'#04061c');g.fillStyle=v;g.fillRect(0,0,W,H);
const cx=W/2+E.ox*34,cy=H*.46-E.oy*30,sp=150+E.perto*6;g.lineCap=g.lineJoin='round';{const b=g.createLinearGradient(W*.62,0,W*.95,H*.35);b.addColorStop(0,'rgba(120,140,220,0)');b.addColorStop(.6,'rgba(130,150,235,.26)');b.addColorStop(1,'rgba(120,140,220,.05)');g.fillStyle=b;g.beginPath();g.ellipse(W*.8,H*.13,150,46,.34,0,7);g.fill()}
for(const l of[-1,1]){const x=cx+l*sp*(1-l*E.ox*.05),y=cy,ab=l<0?E.abE:E.abD,f=E.fel;
// bochecha
const by=y+148-f*10,bx=x+l*(82-E.inf*18)-E.ox*8,q=g.createRadialGradient(bx,by,4,bx,by,64+E.inf*26);q.addColorStop(0,`rgba(255,110,165,${.85*E.boc})`);q.addColorStop(.55,`rgba(240,90,150,${.5*E.boc})`);q.addColorStop(1,'rgba(240,90,150,0)');g.save();g.translate(0,by*.3);g.scale(1,.7);g.fillStyle=q;g.fillRect(bx-95,by-95,190,190);g.restore();
g.save();g.translate(x,y);g.rotate(l*E.tri*.22+(E.bra?-l*E.bra*.25:0));const gr=g.createLinearGradient(0,-105,0,105);gr.addColorStop(0,'#74f0ff');gr.addColorStop(.45,'#7fb2ff');gr.addColorStop(1,'#c08bff');
const h=243*Math.min(1.18,ab)*(1-Math.min(1,f*1.7)),w=154*(1+(1-Math.min(1,ab))*.12)*(1+E.sur*.06);
if(E.esp>.3){g.strokeStyle=gr;g.lineWidth=13;g.beginPath();for(let i=0;i<=46;i++){const a=i*.34+E.gir*l,r=4+i*1.35;g[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}g.stroke()}else if(h>26){g.drawImage(halo,-w*1.05,-h/2-w*.5,w*2.1,h+w);g.fillStyle=gr;const r=Math.min(52,h/2);g.beginPath();g.roundRect(-w/2,-h/2,w,h,r);g.fill();
if(E.tri>.05||E.sono>.05||E.bra>.05){const c=Math.max(E.tri,E.sono,E.bra)*h*.36;g.fillStyle='#080b2c';g.beginPath();g.moveTo(-w,-h);g.lineTo(w,-h);g.lineTo(w,-h/2+c*(1+(E.tri-E.bra)*l*.5));g.lineTo(-w,-h/2+c*(1-(E.tri-E.bra)*l*.5));g.fill()}
g.fillStyle='#fff';const s=Math.min(1,h/150);g.beginPath();g.ellipse(-18+E.ox*13,-h*.24-E.oy*8+Math.max(E.sono,E.tri)*30,19*(1+E.sur*.25),24*s*(1+E.sur*.25),0,0,7);g.fill();g.globalAlpha=.9;g.beginPath();g.ellipse(24+E.ox*13,h*.27-E.oy*8,10,12*s,0,0,7);g.fill();g.globalAlpha=1}
else{const k=f>.45?Math.min(1,(f-.45)/.4):0,b=k?-62*k:22*(E.sono>.3||E.tri>.3?1:.75);g.strokeStyle=gr;g.lineWidth=k?20:15;g.beginPath();g.moveTo(-54,k?26*k:0);g.quadraticCurveTo(0,b*1.35+(k?26*k-10:0),54,k?26*k:0);risca(g)}
g.restore();
if(E.sob>.03){g.save();g.globalAlpha=Math.min(1,E.sob);g.strokeStyle='#a9d9ff';g.lineWidth=11;g.translate(x,y-138-E.sob*14);g.rotate(l*(E.tri*.35-E.bra*.4));g.beginPath();g.moveTo(-34,6);g.quadraticCurveTo(0,-12,34,6);g.stroke();g.restore()}}
// boca
const mx=cx+E.ox*6,my=cy+150-E.oy*4,o=E.bo,mw=(34+16*E.sor)*E.bw;
if(o>.1){const h=o*66;g.fillStyle='#5b7bff';g.strokeStyle='#a9c8ff';g.lineWidth=7;g.beginPath();const r=Math.max(0,E.sor);g.moveTo(-mw+mx,my-4-r*4);g.quadraticCurveTo(mx,my-4+r*7-(1-r)*h*.45,mx+mw,my-4-r*4);g.quadraticCurveTo(mx+mw*.95,my+h,mx,my+h);g.quadraticCurveTo(mx-mw*.95,my+h,mx-mw,my-4-r*4);g.closePath();g.fill();g.stroke();g.save();g.clip();g.fillStyle='#ff8fc0';g.beginPath();g.ellipse(mx,my+h*1.02,mw*.7,h*.42,0,0,7);g.fill();g.restore()}
else{g.strokeStyle='#8fc4ff';g.lineWidth=10;g.beginPath();g.moveTo(mx-mw*.8,my-E.sor*5);g.quadraticCurveTo(mx,my+E.sor*30,mx+mw*.8,my-E.sor*5);risca(g)}if(E.lin>.1){g.fillStyle='#ff7fae';g.beginPath();g.ellipse(mx+E.lin*8,my+18+E.lin*16,17,24*E.lin,.12,0,7);g.fill()}}
