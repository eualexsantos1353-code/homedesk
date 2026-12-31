// o boneco: formas em 3D que dobram, esticam e balancam. 1 unidade = 100 px do desenho do Muse
import * as T from 'three';
export const mix=(a,b,k)=>a+(b-a)*k,lim=(x,a,b)=>Math.max(a,Math.min(b,x)),sm=x=>{x=lim(x,0,1);return x*x*(3-2*x)};
const PR=[[.68,0],[.7,.55],[.78,1.05],[1,1.5],[1.4,1.87],[2.1,2.11],[2.8,2.15],[3.5,2.1],[4.2,2.03],[4.8,1.92],[5.25,1.75],[5.65,1.48],[5.95,1.14],[6.15,.77],[6.26,.4],[6.3,0]];
const cur=new T.CatmullRomCurve3(PR.map(([y,r])=>new T.Vector3(r,y,0)),false,'centripetal'),perfil=cur.getPoints(170);
export const raio=y=>{if(y<=.7)return .5;for(let i=1;i<perfil.length;i++)if(perfil[i].y>=y){const a=perfil[i-1],b=perfil[i];return mix(a.x,b.x,(y-a.y)/Math.max(1e-6,b.y-a.y))}return 0};
// dobra do corpo: a mesma conta na placa de video (malha) e aqui (ombros, antenas e maos)
export const D={uB:{value:new T.Vector2()},uS:{value:1},uT:{value:0},uH:{value:new T.Vector3()},uV:{value:null},uVe:{value:0},uP:{value:new T.Vector4(0,0,0,1)},uQ:{value:new T.Vector4(1,.7,0,0)}};
export const VE={f:null,d:null,push:null};
// cabeca: gira (x), abaixa (y) e tomba (z) por cima do corpo. por fora continua uma peca so, sem pescoco
const PH=2.95;
const GL=`uniform sampler2D uV;uniform float uVe;uniform vec4 uP,uQ;uniform vec2 uB;uniform float uS,uT;uniform vec3 uH;
float alt(float y){return clamp((y-.7)/5.6,0.,1.15);}
void dobra(inout vec3 p,inout vec3 n){if(uVe>.5){vec4 t=texture2D(uV,vec2(atan(p.x,p.z)/6.2831853+.5,clamp(p.y/6.6,0.,1.)));float r=length(p.xz),rn=r>=t.z?t.x+(r-t.z):r/max(t.z,.01)*t.x;p.xz=(r>1e-4?p.xz/r:vec2(0.))*rn;p.y=t.y+max(0.,p.y-6.29);
p*=uQ.y;p.xz*=uQ.x;p.y*=uP.w;float h=clamp(p.y/(4.4*uP.w),0.,1.2),a=uP.z*h,c=cos(a),s=sin(a);p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c);n.xz=vec2(n.x*c+n.z*s,-n.x*s+n.z*c);p.x+=uP.x*h*h;p.z+=uP.y*h*h;p.y+=uQ.z;p/=uQ.y;
c=cos(uQ.w);s=sin(uQ.w);p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c);n.xz=vec2(n.x*c+n.z*s,-n.x*s+n.z*c);return;}
if(uH.x!=0.||uH.y!=0.||uH.z!=0.){float q=smoothstep(2.72,3.3,p.y)*uH.x,r=smoothstep(2.05,3.6,p.y),C=cos(q),E=sin(q);p=vec3(p.x*C+p.z*E,p.y,-p.x*E+p.z*C);n=vec3(n.x*C+n.z*E,n.y,-n.x*E+n.z*C);p.y-=2.95;
q=uH.z*r;C=cos(q);E=sin(q);p.xy=vec2(p.x*C+p.y*E,-p.x*E+p.y*C);n.xy=vec2(n.x*C+n.y*E,-n.x*E+n.y*C);q=uH.y*r;C=cos(q);E=sin(q);p.zy=vec2(p.z*C+p.y*E,-p.z*E+p.y*C);n.zy=vec2(n.z*C+n.y*E,-n.z*E+n.y*C);p.y+=2.95;}
float h=alt(p.y),a=uT*smoothstep(0.,.85,h),c=cos(a),s=sin(a);p=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);n=vec3(n.x*c+n.z*s,n.y,-n.x*s+n.z*c);
float w=1./sqrt(uS);p.xz*=1.+(w-1.)*(1.+.35*sin(h*3.14));p.y=(p.y-.7)*uS;
a=uB.x*h;c=cos(a);s=sin(a);p.xy=vec2(p.x*c+p.y*s,-p.x*s+p.y*c);n.xy=vec2(n.x*c+n.y*s,-n.x*s+n.y*c);
a=uB.y*h;c=cos(a);s=sin(a);p.zy=vec2(p.z*c+p.y*s,-p.z*s+p.y*c);n.zy=vec2(n.z*c+n.y*s,-n.z*s+n.y*c);p.y+=.7;}`;
// giro: quanto o ponto acompanha o giro da cabeca (ombro 0, mao no rosto 1)
export function dobra(v,giro=1){if(VE.f)return VE.f(v);const H=D.uH.value;if(H.x||H.y||H.z){let q=sm((v.y-2.72)/.58)*H.x*giro,C=Math.cos(q),E=Math.sin(q),r=sm((v.y-2.05)/1.55),X=v.x*C+v.z*E,Z=-v.x*E+v.z*C,Y=v.y-PH;q=H.z*r;C=Math.cos(q);E=Math.sin(q);[X,Y]=[X*C+Y*E,-X*E+Y*C];q=H.y*r;C=Math.cos(q);E=Math.sin(q);[Z,Y]=[Z*C+Y*E,-Z*E+Y*C];v.set(X,Y+PH,Z)}const h=lim((v.y-.7)/5.6,0,1.15);let a=D.uT.value*sm(h/.85),c=Math.cos(a),s=Math.sin(a),x=v.x*c+v.z*s,z=-v.x*s+v.z*c,S=D.uS.value,w=1+(1/Math.sqrt(S)-1)*(1+.35*Math.sin(h*3.14));x*=w;z*=w;let y=(v.y-.7)*S;
a=D.uB.value.x*h;c=Math.cos(a);s=Math.sin(a);[x,y]=[x*c+y*s,-x*s+y*c];a=D.uB.value.y*h;c=Math.cos(a);s=Math.sin(a);[z,y]=[z*c+y*s,-z*s+y*c];return v.set(x,y+.7,z)}
export const mole=m=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,D);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+GL).replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nvec3 pD=position;dobra(pD,objectNormal);').replace('#include <begin_vertex>','vec3 pE=position,nE=normal;dobra(pE,nE);vec3 transformed=pE;')};return m};
export const vinil=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.36,envMapIntensity:.55,...o});
// so o Moto: brilho leve de vinil por cima. as coisas dele continuam no material simples
const lustro=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.5,envMapIntensity:.62,clearcoat:.55,clearcoatRoughness:.22,...o});
const CR='#e4d7c2',LI='#a680cb',LE='#8a63b8';
// remendo na frente do corpo (visor e barriga)
function remendo(cy,w,h,n,off,K=20,S=128){const p=[],u=[],ix=[];for(let k=0;k<=K;k++)for(let i=0;i<S;i++){const a=i/S*Math.PI*2,c=Math.cos(a),s=Math.sin(a),t=k/K,x=w*t*Math.sign(c)*Math.abs(c)**(2/n),y=cy+h*t*Math.sign(s)*Math.abs(s)**(2/n),r=raio(y);p.push(x,y,Math.sqrt(Math.max(.02,r*r-x*x))+off*(1-t**7)-.02*t**7);u.push(x/w/2+.5,(y-cy)/h/2+.5)}
for(let k=0;k<K;k++)for(let i=0;i<S;i++){const a=k*S+i,b=k*S+(i+1)%S;ix.push(a,a+S,b,b,a+S,b+S)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();return g}
function aro(cy,w,h,n,r,off){const p=[];for(let i=0;i<128;i++){const a=i/128*Math.PI*2,c=Math.cos(a),s=Math.sin(a),x=w*Math.sign(c)*Math.abs(c)**(2/n),y=cy+h*Math.sign(s)*Math.abs(s)**(2/n),q=raio(y);p.push(new T.Vector3(x,y,Math.sqrt(Math.max(.02,q*q-x*x))+off))}return new T.TubeGeometry(new T.CatmullRomCurve3(p,true),220,r,16,true)}
const brilho=(c)=>{const k=document.createElement('canvas');k.width=k.height=128;const g=k.getContext('2d'),q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,c+'ff');q.addColorStop(.35,c+'55');q.addColorStop(1,c+'00');g.fillStyle=q;g.fillRect(0,0,128,128);const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;return t};
// tubo que muda de forma a cada quadro (bracos e antenas)
export class Tubo{constructor(m,N,S,raios){this.N=N;this.S=S;this.R=raios;const g=this.g=new T.BufferGeometry(),ix=[];this.p=new Float32Array((N+1)*S*3);g.setAttribute('position',new T.BufferAttribute(this.p,3).setUsage(T.DynamicDrawUsage));this.n=new Float32Array((N+1)*S*3);g.setAttribute('normal',new T.BufferAttribute(this.n,3).setUsage(T.DynamicDrawUsage));for(let k=0;k<N;k++)for(let i=0;i<S;i++){const a=k*S+i,b=k*S+(i+1)%S;ix.push(a,b,a+S,b,b+S,a+S)}g.setIndex(ix);this.m=new T.Mesh(g,m);this.m.frustumCulled=false}
faz(P){const{N,S,R}=this,t=new T.Vector3(),u=new T.Vector3(0,0,1),v=new T.Vector3(),q=new T.Vector3();for(let k=0;k<=N;k++){t.subVectors(P[Math.min(N,k+1)],P[Math.max(0,k-1)]);if(t.lengthSq()<1e-9)t.set(0,1,0);t.normalize();u.addScaledVector(t,-u.dot(t));if(u.lengthSq()<1e-6)u.set(1,0,0);u.normalize();v.crossVectors(t,u);const dr=(R[Math.min(N,k+1)]-R[Math.max(0,k-1)])/Math.max(.02,P[Math.min(N,k+1)].distanceTo(P[Math.max(0,k-1)]));for(let i=0;i<S;i++){const a=i/S*Math.PI*2,c=Math.cos(a),s=Math.sin(a),j=(k*S+i)*3;q.set(0,0,0).addScaledVector(u,c).addScaledVector(v,s);this.p[j]=P[k].x+q.x*R[k];this.p[j+1]=P[k].y+q.y*R[k];this.p[j+2]=P[k].z+q.z*R[k];q.addScaledVector(t,-lim(dr,-6,6)).normalize();this.n[j]=q.x;this.n[j+1]=q.y;this.n[j+2]=q.z}}this.g.attributes.position.needsUpdate=this.g.attributes.normal.needsUpdate=true}}
export const V3=(x,y,z)=>new T.Vector3(x,y,z);
export function monta(cv){
const re=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'high-performance'});re.setClearColor(0,0);re.debug.checkShaderErrors=false;re.toneMapping=T.NeutralToneMapping;re.toneMappingExposure=1;re.shadowMap.enabled=true;re.shadowMap.type=T.PCFSoftShadowMap;
const ce=new T.Scene(),cam=new T.PerspectiveCamera(16,2,1,80),pm=new T.PMREMGenerator(re);// estudio de foto: caixas de luz macias em volta
{const es=new T.Scene();es.background=new T.Color('#9a969f');const cx=(c,i,w,h,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)};cx('#fff4e6',7,7,5,-4,8,5);cx('#ffffff',4,2.2,8,-8,2,3);cx('#c9b8ff',5,2.4,8,8,2,-3);cx('#9fd2ff',2.6,8,3,0,3,-9);cx('#fff6ee',2.1,12,9,0,1,11);cx('#d8c6d6',.95,14,14,0,-6,0);ce.environment=pm.fromScene(es,.02).texture}

const L=(c,i,x,y,z)=>{const l=new T.DirectionalLight(c,i);l.position.set(x,y,z);ce.add(l);return l};const luz=[L('#fff8ee',1.85,-4.5,8.5,8),L('#b9a6ff',1.2,8,4,-5),L('#8fd0ff',.9,-8,2,-6)];
const raiz=new T.Group(),G=new T.Group();ce.add(raiz);raiz.add(G);
// corpo, com a parte de baixo mais escura para dar peso
const gB=new T.LatheGeometry(perfil.map(p=>new T.Vector2(p.x,p.y)),64);{const p=gB.attributes.position,c=[];for(let i=0;i<p.count;i++){const k=mix(.6,1,sm((p.getY(i)-.7)/2));c.push(k,k*mix(.93,1,k),k*mix(.88,1,k))}gB.setAttribute('color',new T.Float32BufferAttribute(c,3))}
const cre=mole(lustro(CR,{vertexColors:true})),add=(g,m)=>{const x=new T.Mesh(g,m);x.frustumCulled=false;G.add(x);return x};add(gB,cre);add(aro(4.47,1.56,1.2,3.1,.1,.0),mole(lustro('#eadfcb')));
const rk=document.createElement('canvas');rk.width=1056;rk.height=804;const rt=new T.CanvasTexture(rk);rt.colorSpace=T.SRGBColorSpace;rt.generateMipmaps=true;rt.minFilter=T.LinearMipmapLinearFilter;rt.anisotropy=8;
add(remendo(4.47,1.57,1.21,3.1,.05),mole(new T.MeshBasicMaterial({map:rt,color:new T.Color(1.22,1.22,1.22)})));
add(remendo(1.86,1.1,1.05,2.9,.07),mole(lustro(LI)));
const cor=new T.Shape();cor.moveTo(0,-.24);cor.bezierCurveTo(-.1,-.14,-.29,-.02,-.29,.12);cor.bezierCurveTo(-.29,.26,-.08,.3,0,.14);cor.bezierCurveTo(.08,.3,.29,.26,.29,.12);cor.bezierCurveTo(.29,-.02,.1,-.14,0,-.24);const gC=new T.ExtrudeGeometry(cor,{depth:.05,bevelSize:.03,bevelThickness:.03,bevelSegments:3,curveSegments:14});gC.translate(0,1.92,raio(1.92)+.06);
const mC=mole(new T.MeshStandardMaterial({color:'#2ab8d8',emissive:'#4fe3ff',emissiveIntensity:1,roughness:.4}));const cor1=add(gC,mC);const hC=new T.Sprite(new T.SpriteMaterial({map:brilho('#58dcff'),blending:T.AdditiveBlending,depthWrite:false,transparent:true}));G.add(hC);
// antenas
const mA=lustro('#e6d8c2'),mL=lustro(LI),bolas=[],ant=[-1,1].map(l=>{const t=new Tubo(mA,10,10,[...Array(11)].map((_,i)=>mix(.12,.075,i/10)));G.add(t.m);const b=new T.Mesh(new T.SphereGeometry(.235,28,20),mL);G.add(b);bolas.push(b);return{l,t,b,p:V3(l*1.1,6.95,0),v:V3(0,0,0)}});
// bracos: macios, com dedao
const RB=[.2,.33,.39,.41,.41,.4,.385,.375,.378,.4,.425,.437,.42,.357,.26,.137,.001],mB=lustro(CR),br=[-1,1].map(l=>{const t=new Tubo(mB,16,18,RB);G.add(t.m);const d=new T.Mesh(new T.SphereGeometry(.19,18,14),mB);d.scale.set(1,1.45,1);G.add(d);return{l,t,d}});
// pes
const gP=new T.SphereGeometry(1,40,28);{const p=gP.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const f=z>0?1:.82;x*=.64*(1+.08*z);z*=.86;y=y<0?Math.max(y*.3,-.13):y*mix(.5,.6,sm((-z+.5)));p.setXYZ(i,x,y+.17,z)}gP.computeVertexNormals()}
const gS=new T.CylinderGeometry(1,1.02,.12,44,1);gS.scale(.67,1,.89);const mS=lustro(LE),pes=[-1,1].map(l=>{const g=new T.Group(),a=new T.Mesh(gP,mL),b=new T.Mesh(gS,mS);b.position.y=.06;g.add(a,b);raiz.add(g);const tb=new Tubo(lustro('#cdbda3'),10,20,[...Array(11)].map((_,i)=>mix(.46,.4,i/10))),per=tb.m;raiz.add(per);per.tb=tb;return{l,g,per}});
// pipoca
const pip=new T.Group();{const n=14,g=new T.CylinderGeometry(.82,.6,1.25,n*3,1,true),c=[],p=g.attributes.position;const q=g.toNonIndexed();for(let i=0;i<q.attributes.position.count;i++){const f=Math.floor(i/6),k=Math.floor(f/3)%2;c.push(...(k?[.75,.03,.05]:[1,.96,.9]))}q.setAttribute('color',new T.Float32BufferAttribute(c,3));pip.add(new T.Mesh(q,new T.MeshStandardMaterial({vertexColors:true,roughness:.7,side:T.DoubleSide})));const m=new T.MeshStandardMaterial({color:'#ffe3a0',roughness:.85}),s=new T.IcosahedronGeometry(.2,2);let sd=5;const rn=()=>(sd=sd*16807%2147483647)/2147483647;for(let i=0;i<26;i++){const x=new T.Mesh(s,m),a=rn()*6.28,r=Math.sqrt(rn())*.68;x.position.set(Math.cos(a)*r,.6+(.7-r)*.32+rn()*.08,Math.sin(a)*r);x.scale.set(.8+rn()*.5,.7+rn()*.5,.8+rn()*.5);pip.add(x)}pip.visible=false;G.add(pip)}
const grao=new T.Mesh(new T.IcosahedronGeometry(.15,2),new T.MeshStandardMaterial({color:'#ffe3a0',roughness:.85}));grao.visible=false;G.add(grao);
const som=new T.Mesh(new T.PlaneGeometry(4.4,1.5),new T.MeshBasicMaterial({map:brilho('#8f86c8'),transparent:true,opacity:.35,depthWrite:false}));som.rotation.x=-Math.PI/2;som.position.y=.0;raiz.add(som);
// sombra de verdade so nas partes dele. a luz anda junto, e o corpo que dobra faz sombra dobrado
const sol=luz[0],pr=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking}),prD=mole(new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking}));sol.castShadow=true;sol.shadow.mapSize.set(1024,1024);sol.shadow.radius=4;sol.shadow.intensity=.5;sol.shadow.bias=-.0006;Object.assign(sol.shadow.camera,{near:2,far:30});ce.add(sol.target);
raiz.traverse(o=>{if(o.isMesh&&o.material.isMeshPhysicalMaterial){o.castShadow=o.receiveShadow=true;o.customDepthMaterial=o.material.onBeforeCompile===T.Material.prototype.onBeforeCompile?pr:prD}});
let sE=0;const sombra=()=>{const s=raiz.scale.x,q=raiz.position;sol.target.position.set(q.x,q.y+3.2*s,q.z);sol.position.copy(sol.target.position).add(V3(-4.5,8.5,8));if(Math.abs(s-sE)>.002){sE=s;const k=sol.shadow.camera;k.left=k.bottom=-5.2*s;k.right=k.top=5.2*s;k.updateProjectionMatrix();sol.shadow.normalBias=.09*s}},semSombra=()=>{re.shadowMap.autoUpdate=false;sol.shadow.intensity=0};
return{sombra,semSombra,re,ce,cam,raiz,G,rk,rt,mC,cor1,hC,ant,br,pes,pip,grao,som,luz}}
