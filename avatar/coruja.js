// a corujinha: penas de verdade, uma por uma. ela vive por conta propria, guarda a noite e voa entre os numeros
import * as T from 'three';
const S=Math.sin,C=Math.cos,PI=Math.PI,lim=(x,a,b)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,sm=x=>{x=lim(x,0,1);return x*x*(3-2*x)};
export function coruja(ce){const g=new T.Group(),co=new T.Group(),ca=new T.Group();g.add(co);co.add(ca);ca.position.y=1.46;g.visible=false;ce.add(g);
const mat=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.75,envMapIntensity:.5,...o}),me=(ge,m,x,y,z,p)=>{const o=new T.Mesh(ge,typeof m=='string'?mat(m):m);o.position.set(x,y,z);p.add(o);return o};
const LI='#a68fdf',CI='#7fd6e8',CL='#e9e2fa';
me(new T.SphereGeometry(1,30,22),mat('#8f79cc'),0,.74,0,co).scale.set(.76,.76,.68);me(new T.SphereGeometry(1,30,22),mat('#a68fdf'),0,.12,0,ca).scale.set(.6,.5,.52);
// pena: gota chata, encostada na de cima como telha
const pe=new T.SphereGeometry(1,8,6);{const p=pe.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);p.setXYZ(i,p.getX(i)*(.55+.3*y),y,p.getZ(i)*.16)}pe.computeVertexNormals()}
const penas=(l,p)=>{const m=new T.InstancedMesh(pe,mat('#fff',{roughness:.85}),l.length),o=new T.Object3D(),c=new T.Color();l.forEach((q,i)=>{o.position.set(...q.p);o.rotation.set(0,q.a,0);o.rotateX(q.r);o.scale.setScalar(q.s);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,c.set(q.c))});p.add(m);return m};
const mc=(a,b,k)=>'#'+new T.Color(a).lerp(new T.Color(b),lim(k,0,1)).getHexString();
{const l=[];for(let v=0;v<12;v++){const y=1.42-v*.125,q=lim((y-.74)/.76,-.98,.98),r=Math.sqrt(1-q*q),n=Math.max(6,Math.round(23*r));for(let i=0;i<n;i++){const a=(i+(v%2)/2)/n*PI*2,fr=C(a);l.push({p:[S(a)*r*.77,y,C(a)*r*.69],a,r:-.1+q*.85,s:.16,c:fr>.45?mc(CL,CI,(v%3==0?.55:0)+(1-fr)*.3):mc(LI,'#7a63bb',v/16+.12*S(i*3))})}}penas(l,co)}
{const l=[];for(let v=0;v<7;v++){const y=.52-v*.14,q=lim((y-.12)/.5,-.97,.97),r=Math.sqrt(1-q*q),n=Math.max(5,Math.round(20*r));for(let i=0;i<n;i++){const a=(i+(v%2)/2)/n*PI*2;if(C(a)>.62&&q<.62&&q>-.8)continue;l.push({p:[S(a)*r*.6,y,C(a)*r*.52],a,r:-.06+q*.95,s:.135,c:mc(LI,CI,.18+.2*S(i*2+v))})}}penas(l,ca)}
// disco do rosto, olhos grandes, bico
const pal=[],olho=[];for(const l of[-1,1]){const d=[];for(let i=0;i<20;i++){const a=i/20*PI*2;d.push({p:[l*.235+S(a)*.225,.12+C(a)*.235,.46-Math.abs(S(a)*.05)],a:l*.16,r:.12,s:.085,c:mc(CL,CI,i%2*.35)})}penas(d,ca);const o=new T.Group();o.position.set(l*.225,.125,.47);o.rotation.y=l*.15;ca.add(o);me(new T.SphereGeometry(.185,26,20),mat('#0c1230',{roughness:.12,envMapIntensity:1.2}),0,0,0,o).scale.z=.5;const ir=me(new T.RingGeometry(.075,.158,34),new T.MeshBasicMaterial({color:'#7be9ff'}),0,0,.096,o),br=me(new T.CircleGeometry(.036,18),new T.MeshBasicMaterial({color:'#fff'}),.05,.06,.104,o);olho.push({o,ir,br});const p=me(new T.SphereGeometry(.2,22,14,0,PI*2,0,PI*.52),mat(LI,{side:T.DoubleSide}),0,.0,.0,o);p.scale.set(1,1,.66);pal.push(p);
const t=me(new T.ConeGeometry(.1,.34,10),mat('#8f79cc'),l*.34,.56,.08,ca);t.rotation.z=-l*.42;t.scale.z=.5}
{const b=me(new T.ConeGeometry(.066,.17,12),mat('#ffbf5a',{roughness:.4}),0,.03,.56,ca);b.rotation.x=PI*.86;b.scale.z=.8}
// asas com penas compridas
const asa=[-1,1].map(l=>{const a=new T.Group();a.position.set(l*.6,1.18,-.02);co.add(a);const L=[];for(let v=0;v<3;v++)for(let i=0;i<7-v;i++){const k=i/(6-v||1);L.push({k,v,i})}const m=new T.InstancedMesh(pe,mat('#fff',{roughness:.85}),L.length),c=new T.Color();L.forEach((q,i)=>m.setColorAt(i,c.set(mc(q.v==0?'#7a63bb':q.v==1?LI:CI,CL,q.k*.25))));a.add(m);return{l,a,m,L}});
for(const l of[-1,1])for(const z of[-.07,.07])me(new T.SphereGeometry(.075,12,10),mat('#ffbf5a'),l*.2+z,.03,.2,co).scale.set(.7,.6,1.4);
const O=new T.Object3D(),abre=k=>{for(const w of asa){w.L.forEach((q,i)=>{const an=mix(.12+q.k*.1,mix(.25,1.5,q.k),k),c=mix(.72-q.v*.17,.95-q.v*.22,k),r=mix(.36,.62,k);O.position.set(w.l*(S(an)*r+mix(.1+.03*q.v,.1,k)),-C(an)*r*mix(1,.7,k)+.05,.03*q.v-mix((q.k-.45)*.6,0,k));O.rotation.set(0,mix(w.l*1.25,0,k),w.l*(an-0));O.rotateZ(PI);O.scale.set(mix(.17,.2,k),c*.52,.2);O.updateMatrix();w.m.setMatrixAt(i,O.matrix)});w.m.instanceMatrix.needsUpdate=true}};
// a mantinha que ele poe nela
const man=new T.Group();{const pt=[];for(let i=0;i<=12;i++){const q=i/12;pt.push(new T.Vector2(mix(.98,.62,sm(q))+S(q*9)*.015,mix(.02,1.12,q)))}const m=me(new T.LatheGeometry(pt,40),mat('#8f9bff',{roughness:.95,side:T.DoubleSide}),0,0,0,man);me(new T.TorusGeometry(.66,.07,8,36),mat('#ffe0c2',{roughness:.95}),0,1.1,0,man).rotation.x=PI/2}man.visible=false;co.add(man);
const E={manta:0,some:0,on:0,x:0,y:0,s:.72,fase:'fora',t:0,d:1,p:null,vx:0,cy:0,cr:0,ab:1,pis:2,al:0,gira:0,susto:0,pou:0};let ultA=-1;
const voa=(x,y,d,volta=0)=>{E.de=[E.x,E.y];E.pa=[x,y];E.d=d;E.t=0;E.fase='voa';E.volta=volta};
return{E,g,passo(t,dt,q){// q: {tem,noite,cel,lar,moto:{x,y,s},modo,NU,dorme}
E.pis-=dt;if(E.pis<-.16)E.pis=1.4+S(t*7.3)*1.1+1.6;const base=n=>q.cel[n]&&[q.cel[n].x,q.cel[n].y+(q.NU?.[n]?.y||0)*-.05*8,n];
const dia=q.tem&&!q.noite&&!q.chama&&!q.some&&!q.preso&&q.cel.length>3;
// de dia ela dorme no chao, no cantinho da direita
if(dia){const cx=q.lar/2-.85,cy=q.chao;if(E.fase!='dorme'&&E.fase!='ninho'){if(E.fase=='fora'){E.x=q.lar/2+1.6;E.y=-1}voa(cx,cy,1.8,.3);E.p=null;E.fase='ninho'}
if(E.fase=='ninho'){E.t+=dt/E.d;const k=sm(E.t),nx=mix(E.de[0],cx,k);E.vx=mix(E.vx,(nx-E.x)/Math.max(.004,dt),.2);E.x=nx;E.y=mix(E.de[1],cy,k)+S(k*PI)*.6;if(E.t>=1){E.fase='dorme';E.pou=.5;E.vx=0}}else{E.x+=(cx-E.x)*Math.min(1,dt*3);E.y=cy}}
else if(E.fase=='dorme'){E.manta=0;E.fase='pousa';E.p=null;const b=base(3);if(b&&q.tem&&(q.noite||q.chama)){E.p=3;voa(b[0],b[1],1.8)}else{voa(q.lar/2+2,-.5,1.3);E.fase='sai'}}
if(E.fase=='dorme'||E.fase=='ninho'){const dor=E.fase=='dorme',al=dor?Math.min(1,E.pou*2.4):1;E.pou=Math.max(0,E.pou-dt);E.al+=(al-E.al)*Math.min(1,dt*10);if(Math.abs(E.al-ultA)>.002){ultA=E.al;abre(E.al)}const bat=dor?0:S(t*17);for(const w of asa){w.a.rotation.z=w.l*(E.al*(1+bat*.75));w.a.rotation.y=-w.l*E.al*.25}
const r=S(t*1.1);E.susto=Math.max(0,E.susto-dt);if(q.susto)E.susto=1.6;const ac=E.susto>0?1:0;E.cy+=((dor?-.5+(S(t*.13)>.92?.35:0):0)-E.cy)*Math.min(1,dt*2);E.cr+=((dor?.2:0)-E.cr)*Math.min(1,dt*2);ca.rotation.set(dor?.42*(1-ac)+r*.03:-.15,E.cy,E.cr);pal.forEach(p=>p.rotation.x=mix(-1.15,.62,dor?1-ac*.8:.1));co.scale.set(1+r*.018,1-r*.02,1+r*.018);co.rotation.set(0,0,-(q.ven||0)*.12);man.visible=E.manta>.02;man.scale.set(1,Math.max(.02,E.manta),1);g.position.set(E.x,E.y,.4);g.scale.setScalar(E.s*.86);g.visible=true;return}
man.visible=false;
const quer=q.tem&&(q.noite||q.chama)&&q.cel.length>3&&!q.some;if(!quer){if(E.fase!='fora'&&E.fase!='sai'){voa((E.x>0?1:-1)*(q.lar/2+2),4.6,1.5);E.fase='sai'}if(E.fase=='fora'){g.visible=false;return}}
if(quer&&E.fase=='fora'){E.x=-q.lar/2-2;E.y=4.4;const b=base(0);E.p=0;voa(b[0],b[1],2);E.fase='voa'}
if(E.fase=='voa'||E.fase=='sai'){E.t+=dt/E.d;const k=sm(E.t),e=E.volta,b=E.fase=='voa'&&E.p!=null&&base(E.p);if(b){E.pa[0]=b[0];E.pa[1]=b[1]}const ax=S(k*PI*2*e)*(e?2.6:0),ay=S(k*PI)*(e?1.1:.9);const nx=mix(E.de[0],E.pa[0],k)+ax*S(k*PI),ny=Math.min(3.6,mix(E.de[1],E.pa[1],k)+ay);E.vx=mix(E.vx,(nx-E.x)/Math.max(.004,dt),.2);E.x=nx;E.y=ny;if(E.t>=1){if(E.fase=='sai'){E.fase='fora';return}E.fase='pousa';E.pou=.5;E.vx=0;E.esp=14+18*Math.abs(S(t*3.1))}}
else if(E.some){// escondida atras do numero: so a pontinha da cabeca
const z=q.cel[E.some-1];if(z){E.p=E.some-1;E.x+=(z.x+(z.w||2)*.1-E.x)*Math.min(1,dt*4);const al=z.y-1.3+.1*Math.max(0,S(t*2.1));E.y+=(al-E.y)*Math.min(1,dt*3);E.esp=5}}
else{const b=base(E.p??0);if(b){E.x+=(b[0]-E.x)*Math.min(1,dt*9);E.y+=(b[1]-E.y)*Math.min(1,dt*14)}E.esp-=dt;const perto=q.moto.y>-2&&Math.abs(q.moto.x-E.x)<2.6;if(q.festa){q.festa=0;voa(E.pa[0],E.pa[1],3.2,1.5)}else if(q.susto){E.susto=1.6}else if(perto||E.esp<0&&!q.dorme){const l=[0,1,2,3].filter(n=>n!=E.p&&Math.abs(q.cel[n].x-q.moto.x)>(q.moto.y>-2?2.4:0));if(l.length){E.p=l[Math.floor(Math.abs(S(t*13.7))*l.length)%l.length];const c=base(E.p);voa(c[0],c[1],.55+Math.abs(c[0]-E.x)*.13)}else E.esp=6}}
E.susto=Math.max(0,E.susto-dt);E.pou=Math.max(0,E.pou-dt);const voo=E.fase=='voa'||E.fase=='sai',al=voo?1:Math.min(1,E.pou*2.4+(E.susto>0?.35:0));E.al+=(al-E.al)*Math.min(1,dt*10);if(Math.abs(E.al-ultA)>.002){ultA=E.al;abre(E.al)}
const bat=voo?S(t*17):0;for(const w of asa){w.a.rotation.z=w.l*(E.al*(1.0+bat*.75));w.a.rotation.y=-w.l*E.al*.25}
// a cabeca procura o Moto, gira ate as costas de vez em quando
const al2=q.dorme&&!q.noite?0:lim((q.moto.x-E.x)*.2,-1.1,1.1);E.gira=Math.max(0,E.gira-dt/2.6);if(!voo&&!q.dorme&&E.gira<=0&&S(t*.31+1.7)>.997)E.gira=1;const gi=S(sm(1-E.gira)*PI)*(E.gira>0?2.5:0);E.cy+=((voo?lim(E.vx*.1,-.9,.9):al2+gi)-E.cy)*Math.min(1,dt*7);E.cr+=((voo?0:.16*S(t*.53)*(S(t*.21)>.3?1.6:.3))-E.cr)*Math.min(1,dt*4);ca.rotation.set(voo?-.15:lim((q.moto.y+2.6-E.y)*-.06,-.1,.35),E.cy,E.cr);
const fe=E.pis<0?1-Math.abs(E.pis+.08)/.08:0,son=q.dorme&&q.noite?.25:0;pal.forEach(p=>p.rotation.x=mix(-1.15,.62,Math.max(fe,son,E.susto>0?0:0)));for(const o of olho)o.ir.scale.setScalar(E.susto>0?1.12:1);
const re=S(t*2)*.012,su=E.susto>0?1.07:1,ps=E.pou>0?1-.1*S(E.pou*2*PI):1;co.scale.set(su*(1+re),su*(1-re)*ps,su*(1+re));co.rotation.set(voo?.35:0,voo?lim(E.vx*.16,-1,1):0,voo?-lim(E.vx*.06,-.35,.35):.03*S(t*.8)-(q.ven||0)*.18);
g.position.set(E.x,E.y+(voo?S(t*17+1)*-.05:0),.5);g.scale.setScalar(E.s);g.visible=true}}}
