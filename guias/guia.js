/* Guías de ejercicios: render de fórmulas, soluciones y animaciones. */
"use strict";
renderMathInElement(document.body,{delimiters:[{left:"$$",right:"$$",display:true},{left:"$",right:"$",display:false}],throwOnError:false,strict:false});

const INK="#1b1d21",MUT="#6b6e75",GR="#d3d6db",AZ="#2459c4",NA="#c8500f",VE="#1f7a5a",MO="#7a3cb8",FE="#c9ced6";
const PI=Math.PI,rad=d=>d*PI/180,deg=r=>r*180/PI,r3=Math.sqrt(3);
const n=(x,d=0)=>{let s=Math.abs(x).toFixed(d);const [a,b]=s.split(".");return (x<0&&+s?"−":"")+(a.length>4?a.replace(/\B(?=(\d{3})+$)/g," "):a)+(b?","+b:"")};

/* Pincel: utilidades de dibujo sobre un canvas, en píxeles CSS */
function pincel(c){
  const P={c,
    line(x1,y1,x2,y2,col=INK,w=1.5,dash){c.save();c.strokeStyle=col;c.lineWidth=w;if(dash)c.setLineDash(dash);c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.restore()},
    arrow(x1,y1,x2,y2,col=INK,w=2.5){const L=Math.hypot(x2-x1,y2-y1);if(L<2)return;const a=Math.atan2(y2-y1,x2-x1),h=Math.min(11,L*.5);P.line(x1,y1,x2-h*.7*Math.cos(a),y2-h*.7*Math.sin(a),col,w);c.fillStyle=col;c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-h*Math.cos(a-.42),y2-h*Math.sin(a-.42));c.lineTo(x2-h*Math.cos(a+.42),y2-h*Math.sin(a+.42));c.fill()},
    text(s,x,y,col=INK,al="left",sz=13,b){ // "V_1" o "V_{ab}" dibuja subíndice
      c.fillStyle=col;const f=z=>`${b?"600 ":""}${z}px system-ui,"Segoe UI",sans-serif`;const T=[];s.replace(/_\{([^}]*)\}|_(.)|([^_]+)/g,(m,a,q,o)=>{T.push(o!==undefined?[o,0]:[a||q,1])});
      let w=0;for(const t of T){c.font=f(t[1]?sz*.75:sz);t[2]=c.measureText(t[0]).width;w+=t[2]}
      let X=al==="center"?x-w/2:al==="right"?x-w:x;c.textAlign="left";for(const t of T){c.font=f(t[1]?sz*.75:sz);c.fillText(t[0],X,y+(t[1]?sz*.28:0));X+=t[2]}},
    dot(x,y,r=5,col=NA){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()},
    circ(x,y,r,col=INK,w=1.5,fill,dash){c.save();c.beginPath();c.arc(x,y,r,0,7);if(fill){c.fillStyle=fill;c.fill()}if(dash)c.setLineDash(dash);c.strokeStyle=col;c.lineWidth=w;c.stroke();c.restore()},
    arc(x,y,r,a1,a2,col=INK,w=1.5){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(x,y,r,-Math.max(a1,a2),-Math.min(a1,a2));c.stroke()},
    rect(x,y,w,h,col,st){c.fillStyle=col;c.fillRect(x,y,w,h);if(st){c.strokeStyle=st;c.lineWidth=1.3;c.strokeRect(x,y,w,h)}},
    curve(f,a,b,sx,sy,col=AZ,w=2.5,dash){c.save();c.strokeStyle=col;c.lineWidth=w;if(dash)c.setLineDash(dash);c.beginPath();for(let i=0;i<=240;i++){const x=a+(b-a)*i/240;i?c.lineTo(sx(x),sy(f(x))):c.moveTo(sx(x),sy(f(x)))}c.stroke();c.restore()}
  };return P}
/* Marco de ejes: devuelve las escalas */
function ejes(g,x0,y0,x1,y1,[xa,xb],[ya,yb],lx,ly,tx=[],ty=[],fx=v=>n(v),fy=v=>n(v)){
  const sx=v=>x0+(v-xa)/(xb-xa)*(x1-x0),sy=v=>y1-(v-ya)/(yb-ya)*(y1-y0);
  for(const v of tx){g.line(sx(v),y0,sx(v),y1,GR,1);g.text(fx(v),sx(v),y1+15,MUT,"center",11.5)}
  for(const v of ty){g.line(x0,sy(v),x1,sy(v),GR,1);g.text(fy(v),x0-5,sy(v)+4,MUT,"right",11.5)}
  const yz=ya<0&&yb>0?sy(0):y1,xz=xa<0&&xb>0?sx(0):x0;g.line(x0,yz,x1,yz,MUT,1.3);g.line(xz,y0,xz,y1,MUT,1.3);
  g.text(ly,x0-34,y0-9,MUT,"left",12);g.text(lx,x1,y1+30,MUT,"right",12);return {sx,sy}}
const S=(k,l,min,max,st,v,u="",d=0)=>({k,l,min,max,st,v,u,d});
const A={};

/* ---------- PEP1 ---------- */
A.entrehierro={h:215,ctl:[S("g","Entrehierro",0,2,.02,1,"mm",2)],draw(g,W,H,p){
  const Rc=117.9,Rg=884.2*p.g,i=.9*(Rc+Rg)/400,i0=.9*Rc/400,x=20,w=Math.min(190,W*.4),y=25,h=150,b=32,gp=2+p.g*11;
  g.c.fillStyle=FE;g.c.beginPath();g.c.rect(x,y,w,h);g.c.rect(x+b,y+b,w-2*b,h-2*b);g.c.fill("evenodd");
  g.rect(x+w-b-2,y+h/2-gp/2,b+4,gp,"#fff");for(let k=0;k<6;k++){g.line(x-4,y+45+k*12,x+b+4,y+41+k*12,NA,4)}
  g.text("g",x+w+6,y+h/2+4,INK);
  const X=x+w+36,L=W-X-12,mx=5,s=v=>v/mx*L;g.text(W<330?"Corriente":"Corriente para B = 1 T",X,y+8,MUT,"left",12.5);
  g.rect(X,y+18,s(i0),22,VE);g.rect(X+s(i0),y+18,s(i-i0),22,NA);g.text(n(i,2)+" A",X,y+58,INK,"left",15,1);
  g.rect(X,y+80,12,12,VE);g.text("núcleo: "+n(i0,2)+" A",X+18,y+91,INK,"left",12.5);g.rect(X,y+102,12,12,NA);g.text("aire: "+n(i-i0,2)+" A",X+18,y+113,INK,"left",12.5);
  return `Con g = ${n(p.g,2)} mm, el aire consume el ${n((i-i0)/i*100)} % de la fuerza magnetomotriz.`}};
const flujoT=t=>t<10?.3*t:t<20?3:t<40?3-.3*(t-20):t<50?-3+.3*(t-40):0;
const voltT=t=>t<10?60:t<20?0:t<40?-60:t<50?60:0;
A.faraday={h:300,ctl:[S("t","Tiempo",0,50,.1,0,"ms",1)],per:9,lin:1,draw(g,W,H,p){
  const x0=44,x1=W-14,a=ejes(g,x0,24,x1,125,[0,55],[-3.6,3.6],"","φ [mWb]",[10,20,30,40,50],[-3,3],()=>""),b=ejes(g,x0,168,x1,268,[0,55],[-75,75],"t [ms]","e [V]",[10,20,30,40,50],[-60,60]);
  g.curve(flujoT,0,55,a.sx,a.sy,AZ);const t=p.t;let u=0;for(const [q,v] of [[10,60],[20,0],[40,-60],[50,60]]){const f=Math.min(t,q);if(f>u)g.line(b.sx(u),b.sy(v),b.sx(f),b.sy(v),NA,3);if(t>q){const z={10:0,20:-60,40:60,50:0}[q];g.line(b.sx(q),b.sy(v),b.sx(q),b.sy(z),NA,3)}u=q;if(t<=q)break}
  const e=voltT(Math.min(t,49.99)),X=a.sx(t),Y=a.sy(flujoT(t)),m=e/200;g.line(X,24,X,268,MUT,1,[4,4]);const d=7;g.line(a.sx(t-d),Y-(a.sy(0)-a.sy(-m*d)),a.sx(t+d),Y-(a.sy(0)-a.sy(m*d)),VE,2);
  g.dot(X,Y,5,AZ);g.dot(X,b.sy(e),5,NA);
  return `t = ${n(t,1)} ms. Pendiente (verde): ${n(m,1)} Wb/s. Voltaje: 200 · ${n(m,1)} = ${n(e)} V.`}};
A.vf={h:250,ctl:[S("V","Voltaje",100,264,1,220,"V"),S("f","Frecuencia",30,60,1,50,"Hz")],time:1,draw(g,W,H,p,t){
  const B=p.V/(4.44*p.f*567*14e-4),q=ejes(g,44,24,W-14,205,[0,40],[-2.2,2.2],"t [ms]","B [T] y v",[10,20,30,40],[-1.6,1.6],undefined,v=>n(v,1)),w=2*PI*p.f/1000,vm=p.V/264*1.9;
  g.rect(44,q.sy(2.2),W-58,q.sy(1.6)-q.sy(2.2),"rgba(200,80,15,.10)");g.rect(44,q.sy(-1.6),W-58,q.sy(-2.2)-q.sy(-1.6),"rgba(200,80,15,.10)");
  g.curve(x=>vm*Math.cos(w*x),0,40,q.sx,q.sy,NA,2);g.curve(x=>B*Math.sin(w*x),0,40,q.sx,q.sy,AZ,3);const x=(t*6)%40;g.line(q.sx(x),24,q.sx(x),205,MUT,1,[4,4]);g.dot(q.sx(x),q.sy(B*Math.sin(w*x)),5,AZ);g.dot(q.sx(x),q.sy(vm*Math.cos(w*x)),5,NA);
  g.text("voltaje",W-18,38,NA,"right",12.5,1);g.text("densidad de flujo B",W-70,38,AZ,"right",12.5,1);
  return `V/f = ${n(p.V/p.f,2)} V/Hz. B máxima = ${n(B,2)} T${B>1.6?", con el núcleo saturado: en la realidad B se achata y la corriente crece mucho.":"."}`}};
A.tres={h:240,ctl:[S("g","Entrehierro",0,2,.02,.8,"mm",2)],time:1,draw(g,W,H,p,t){
  const rc=62.17,rl=149.2,rg=497.36*p.g,ri=rl+rg,Rt=rc+ri*rl/(ri+rl),f=300/Rt,fi=f*rl/(ri+rl),fd=f-fi,w=Math.min(420,W-24),x=(W-w)/2,y=14,h=165,b=34,cx=x+w*.45;
  const c=g.c;c.fillStyle=FE;c.beginPath();c.rect(x,y,w,h);c.rect(x+b,y+b,cx-x-b*1.5,h-2*b);c.rect(cx+b/2,y+b,x+w-b-cx-b/2,h-2*b);c.fill("evenodd");
  const gp=p.g?2+p.g*8:0;if(gp)g.rect(x-1,y+h/2-gp/2,b+2,gp,"#fff");for(let k=0;k<5;k++)g.line(cx-b/2-4,y+58+k*12,cx+b/2+4,y+54+k*12,NA,4);
  const lazo=(xl,fl)=>{const pts=[[cx,y+h-b/2],[cx,y+b/2],[xl,y+b/2],[xl,y+h-b/2],[cx,y+h-b/2]];let L=0;const D=[];for(let i=1;i<5;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);D.push(d);L+=d}
    const N=14,r=1+Math.sqrt(fl)*3.2;for(let j=0;j<N;j++){let s=((j/N)*L+t*22*(0.3+fl))%L,i=0;while(s>D[i]){s-=D[i];i++}const u=s/D[i];g.dot(pts[i][0]+(pts[i+1][0]-pts[i][0])*u,pts[i][1]+(pts[i+1][1]-pts[i][1])*u,r,AZ)}};
  lazo(x+b/2,fi);lazo(x+w-b/2,fd);
  g.text(n(fi,2)+" mWb",x,y+h+22,AZ,"left",13,1);g.text(n(f,2)+" mWb",cx,y+h+22,AZ,"center",13,1);g.text(n(fd,2)+" mWb",x+w,y+h+22,AZ,"right",13,1);g.text("g",x+b+5,y+h/2+4);
  return `Con g = ${n(p.g,2)} mm pasa por la izquierda el ${n(fi/f*100)} % del flujo y por la derecha el ${n(fd/f*100)} %.`}};
const FP=v=>{const a=Math.abs(v);return n(Math.cos(rad(v)),2)+(a<.5?" (unitario)":v<0?" en atraso":" en adelanto")};
A.regfasor={h:260,ctl:[S("a","Ángulo de la corriente",-60,60,1,-37,"°")],draw(g,W,H,p){
  const R=.014336,Xe=.035065,K=5,a=rad(p.a),ox=34,oy=140,U=Math.min((W-90)/1.22,330);const r=[R*Math.cos(a),R*Math.sin(a)],x=[-Xe*Math.sin(a),Xe*Math.cos(a)];
  const V1=Math.hypot(1+r[0]+x[0],r[1]+x[1]),reg=(V1-1)*100;
  g.c.save();g.c.beginPath();g.c.rect(0,0,W,H);g.c.clip();g.c.strokeStyle=GR;g.c.lineWidth=2;g.c.setLineDash([5,5]);g.c.beginPath();g.c.arc(ox,oy,U,-.45,.45);g.c.stroke();g.c.restore();
  const X=ox+U;g.arrow(ox,oy,X,oy,AZ,3);g.text("V_2",ox+U*.55,oy+18,AZ,"center",14,1);g.arrow(ox,oy,ox+90*Math.cos(a),oy-90*Math.sin(a),VE);g.text("I",ox+99*Math.cos(a),oy-99*Math.sin(a)+4,VE,"center",14,1);
  const p1=[X+K*U*r[0],oy-K*U*r[1]],p2=[p1[0]+K*U*x[0],p1[1]-K*U*x[1]];g.arrow(X,oy,...p1,MO);g.arrow(...p1,...p2,MO);g.arrow(ox,oy,...p2,NA,3);g.text("V_1",ox+(p2[0]-ox)*.6,oy+(p2[1]-oy)*.6-8,NA,"center",14,1);
  g.text("caídas R_{eq}I y X_{eq}I ampliadas 5 veces",W-10,H-8,MUT,"right",12);
  return `Factor de potencia ${FP(p.a)}. |V₁| = ${n(V1,4)} pu. Regulación = ${n(reg,2)} %.`}};
A.eficiencia={h:280,ctl:[S("x","Carga",0,1.25,.005,.665,"pu",2)],draw(g,W,H,p){
  const Pf=190,Pc=430.1,x0=48,x1=W-16,ef=x=>x?x*25500/(x*25500+Pf+x*x*Pc)*100:0,a=ejes(g,x0,24,x1,125,[0,1.25],[94,98.2],"","η [%]",[.25,.5,.75,1,1.25],[95,96,97,98],()=>""),b=ejes(g,x0,162,x1,248,[0,1.25],[0,700],"carga [pu]","Pérdidas [W]",[.25,.5,.75,1,1.25],[200,400,600],v=>n(v,2));
  g.c.save();g.c.beginPath();g.c.rect(x0,20,x1-x0,106);g.c.clip();g.curve(ef,.01,1.25,a.sx,a.sy,AZ,3);g.c.restore();g.curve(()=>Pf,0,1.25,b.sx,b.sy,VE);g.curve(x=>x*x*Pc,0,1.25,b.sx,b.sy,NA);const X=a.sx(p.x);g.line(X,24,X,248,MUT,1,[4,4]);if(ef(p.x)>94)g.dot(X,a.sy(ef(p.x)),5.5,AZ);g.dot(X,b.sy(Pf),4.5,VE);g.dot(X,b.sy(p.x*p.x*Pc),4.5,NA);
  g.text("fierro",x0+8,b.sy(Pf)-6,VE,"left",12.5,1);g.text("cobre",b.sx(1.1),b.sy(1.21*Pc)-10,NA,"right",12.5,1);
  return `Carga ${n(p.x,2)} pu: cobre ${n(p.x*p.x*Pc)} W, fierro 190 W, eficiencia ${n(ef(p.x),2)} %.${Math.abs(p.x-.665)<.015?" Este es el máximo.":""}`}};

/* ---------- PEP2 ---------- */
A.reloj={h:270,ctl:[S("h","Hora del grupo",0,11,1,1,"")],saltos:1,draw(g,W,H,p){
  const cx=W/2,cy=H/2,r=105,h=p.h,a=rad(90-30*h);g.circ(cx,cy,r,MUT,1.5,"#fff");for(let k=0;k<12;k++){const q=rad(90-30*k);g.text(k===0?"12":String(k),cx+(r-15)*Math.cos(q),cy-(r-15)*Math.sin(q)+5,k===h?NA:MUT,"center",13,k===h)}
  g.arrow(cx,cy,cx,cy-r+30,AZ,3.5);g.arrow(cx,cy,cx+62*Math.cos(a),cy-62*Math.sin(a),NA,3.5);if(h)g.arc(cx,cy,30,rad(90),a,NA,2);
  g.text("AT",cx+(h===1||h===2?-24:8),cy-r+46,AZ,"left",13,1);g.text("BT",cx+(76*Math.cos(a))+(h===0?-16:0),cy-(h===0?40:76*Math.sin(a))+4,NA,"center",13,1);
  const t=h%2?`Impar: conexión mixta, Yd${h} o Dy${h}`:`Par: conexiones iguales, Yy${h} o Dd${h}`;return `${t}. La baja tensión atrasa ${30*h}° a la alta${h>6?`, lo mismo que adelantar ${360-30*h}°`:""}.`}};
A.campo={h:260,ctl:[S("v","Rapidez",0,1,.05,.4,"",2)],chk:["inv","Intercambiar fases b y c"],time:1,draw(g,W,H,p,t){
  const cx=W<370?W/2:Math.max(118,Math.min(135,W*.3)),cy=128,r=100,w=this.fase=(this.fase||0)+(t-(this.tp??t))*p.v*3;this.tp=t;const s=p.inv?-1:1,B=[Math.cos(w),Math.cos(w-s*2*PI/3),Math.cos(w+s*2*PI/3)],C=[AZ,VE,MO],N=["a","b","c"];
  g.circ(cx,cy,r+14,MUT,10);g.circ(cx,cy,r+9,"#fff",1,"#fff");let x=0,y=0;const esc=62;
  B.forEach((b,i)=>{const q=i*2*PI/3;g.line(cx-95*Math.cos(q),cy+95*Math.sin(q),cx+95*Math.cos(q),cy-95*Math.sin(q),GR,1,[3,4]);const dx=b*esc*Math.cos(q),dy=b*esc*Math.sin(q);g.arrow(cx,cy,cx+dx,cy-dy,C[i],2.5);x+=dx;y+=dy});
  g.circ(cx,cy,1.5*esc,NA,1,null,[4,5]);g.arrow(cx,cy,cx+x,cy-y,NA,4.5);
  const x0=cx+r+50,x1=W-12;if(x1-x0>90){const q=ejes(g,x0,40,x1,215,[0,2*PI],[-1.15,1.15],"un ciclo","i_a, i_b, i_c",[],[]);const u=((w%(2*PI))+2*PI)%(2*PI);[0,-s,s].forEach((k,i)=>{g.curve(z=>Math.cos(z+k*2*PI/3),0,2*PI,q.sx,q.sy,C[i],2);g.dot(q.sx(u),q.sy(Math.cos(u+k*2*PI/3)),4,C[i])});g.line(q.sx(u),40,q.sx(u),215,MUT,1,[4,4])}
  const d=(deg(Math.atan2(y,x))+360)%360;return `Campo neto (naranjo): 1,50 · Bmáx, en ${n(d)}°. Gira en sentido ${p.inv?"horario":"antihorario"}.`}};
function flujoBarras(g,W,y,h,et,P,tot,t,col){ // et: [nombre, pérdida]
  const x0=10,x1=W-10,L=x1-x0,s=v=>v/tot*h;let x=x0,p=tot;const paso=L/(et.length+1);g.c.fillStyle=col[0];
  et.forEach((e,i)=>{const nx=x+paso;g.c.fillStyle=i>=e[2]?col[1]:col[0];g.c.fillRect(x,y,paso,s(p));const q=Math.max(2,s(e[1])),np=p-e[1];g.c.fillStyle=NA;g.c.fillRect(nx-9,y+s(np),9,q+34);g.c.beginPath();g.c.moveTo(nx-15,y+s(np)+q+32);g.c.lineTo(nx+6,y+s(np)+q+32);g.c.lineTo(nx-4.5,y+s(np)+q+44);g.c.fill();g.text(e[0],nx-4,y+h+66+(i%2)*32,NA,"center",12);g.text(e[3],nx-4,y+h+80+(i%2)*32,INK,"center",12);p=np;x=nx});
  g.c.fillStyle=col[1];g.c.fillRect(x,y,x1-x-12,s(p));g.c.beginPath();g.c.moveTo(x1-12,y-8);g.c.lineTo(x1-12,y+s(p)+8);g.c.lineTo(x1,y+s(p)/2);g.c.fill();
  for(let k=0;k<12;k++){const u=((k/12)+t*.07)%1,X=x0+u*(L-16);g.dot(X,y+s(p)*(.2+.6*((k*.37)%1)),2.6,"rgba(255,255,255,.85)")}}
A.flujomi={h:285,ctl:[S("s","Deslizamiento",.5,30,.5,3.5,"%",1)],time:1,draw(g,W,H,p,t){
  const s=p.s/100,E=17500,cr=s*E,cv=E-cr,sal=cv-290;g.text("P_{ent} 18,5 kW",10,18,INK,"left",13,1);g.text(`P_{sal} ${n(sal/1e3,2)} kW`,W-10,18,INK,"right",13,1);
  flujoBarras(g,W,34,95,[["P_{PCE}",620,9,"620 W"],["núcleo",380,9,"380 W"],["P_{PCR}",cr,9,n(cr)+" W"],["mecánicas",290,3,"290 W"]],0,18500,t,[AZ,VE]);
  g.text("eléctrica",Math.max(44,W*.12),84,"#fff","center",12.5,1);if(W>420)g.text("mecánica",W*.72,84-Math.min(30,s*60),"#fff","center",12.5,1);
  return `Del entrehierro (17,5 kW), ${n(p.s,1)} % calienta el rotor y ${n(100-p.s,1)} % se convierte. Eficiencia: ${n(sal/18500*100,1)} %. Se mantienen fijas las demás pérdidas.`}};
const par=(s,V,R2,R1=.45,X=2)=>{if(Math.abs(s)<1e-6)return 0;return 3*V*V*(R2/s)/((R1+R2/s)**2+X*X)/(50*PI)};
const VF=400/r3;
A.parvel={h:285,ctl:[S("v","Voltaje",50,100,1,100,"%"),S("r","R₂",.2,2.2,.02,.4,"Ω",2)],barre:"r",draw(g,W,H,p){
  const q=ejes(g,46,26,W-16,235,[0,1500],[0,270],"velocidad [r/min]","τ [N·m]",[0,300,600,900,1200,1500],[50,100,150,200,250]),f=(V,R)=>x=>par(1-x/1500,V,R),V=VF*p.v/100;
  g.curve(f(VF,.4),0,1500,q.sx,q.sy,GR,3);g.curve(f(V,p.r),0,1500,q.sx,q.sy,AZ,3);const sm=p.r/Math.hypot(.45,2),a=par(1,V,p.r);let sM=Math.min(1,sm);g.dot(q.sx(1500*(1-sM)),q.sy(par(sM,V,p.r)),6,NA);g.dot(q.sx(0),q.sy(a),6,VE);
  g.text("máximo",q.sx(1500*(1-sM))+(sM>.7?8:0),q.sy(par(sM,V,p.r))-9,NA,sM>.7?"left":"center",12.5,1);if(sM<.8)g.text("partida",q.sx(0)+9,q.sy(a)+16,VE,"left",12.5,1);g.text("gris: motor original",W-18,40,MUT,"right",12);
  return `Par de partida: ${n(a,1)} N·m. Par máximo: ${n(par(sM,V,p.r),1)} N·m a ${n(1500*(1-sM))} r/min. Corriente de partida: ${n(V/Math.hypot(.45+p.r,2),1)} A.`}};
A.rotordev={h:285,ctl:[S("r","Resistencia externa",0,2.4,.02,0,"Ω",2)],draw(g,W,H,p){
  const q=ejes(g,46,26,W-16,235,[0,1500],[0,290],"velocidad [r/min]","τ [N·m]",[0,300,600,900,1200,1500],[50,100,150,200,250]),R=.4+p.r,f=r=>x=>par(1-x/1500,VF,r,0),tn=97.94;
  g.curve(f(.4),0,1500,q.sx,q.sy,GR,3);g.line(46,q.sy(tn),W-16,q.sy(tn),MO,1.5,[6,5]);g.text("carga",52,q.sy(tn)-(R<.75?-16:6),MO,"left",12.5,1);g.curve(f(R),0,1500,q.sx,q.sy,AZ,3);const sm=Math.min(1,R/2),so=.04*R/.4;g.dot(q.sx(1500*(1-sm)),q.sy(par(sm,VF,R,0)),6,NA);g.dot(q.sx(1500*(1-so)),q.sy(tn),6,MO);
  return `R₂ total ${n(R,2)} Ω: el máximo ocurre con s = ${n(Math.min(100,R/2*100))} %${R>2?" (o más)":""}. Partida: ${n(par(1,VF,R,0),1)} N·m. Con la carga nominal gira a ${n(1500*(1-so))} r/min y pierde en el rotor el ${n(so*100)} % de P_EH.`}};
A.zonas={h:290,ctl:[S("v","Velocidad",-1500,3000,5,1455,"r/min")],draw(g,W,H,p){
  const q=ejes(g,46,30,W-16,240,[-1500,3000],[-420,300],"velocidad [r/min]","τ [N·m]",[-1500,-750,0,750,1500,2250,3000],[-400,-200,200]),z=[[-1500,0,"rgba(200,80,15,.10)","frenado"],[0,1500,"rgba(36,89,196,.08)","motor"],[1500,3000,"rgba(31,122,90,.10)","generador"]];
  z.forEach(k=>{g.rect(q.sx(k[0]),30,q.sx(k[1])-q.sx(k[0]),210,k[2]);g.text(k[3],(q.sx(k[0])+q.sx(k[1]))/2,46,INK,"center",12.5,1)});const f=x=>par(1-x/1500,VF,.4);g.curve(f,-1500,1499,q.sx,q.sy,AZ,3);g.curve(f,1501,3000,q.sx,q.sy,AZ,3);const T=f(p.v===1500?1500.001:p.v),s=1-p.v/1500;g.line(q.sx(p.v),30,q.sx(p.v),240,MUT,1,[4,4]);g.dot(q.sx(p.v),q.sy(T),6,NA);
  const m=s>1?"Frenado: recibe potencia eléctrica y mecánica, y todo se vuelve calor.":s>1e-9?"Motor: toma potencia de la red y la entrega en el eje.":s<-1e-9?"Generador: el par se opone al giro y la potencia va del eje a la red.":"Velocidad síncrona: par cero.";return `s = ${n(s,2)}, τ = ${n(T,1)} N·m. ${m}`}};

/* ---------- PEP3 ---------- */
A.rotorgs={h:270,ctl:[S("P","Polos",2,12,2,4,""),S("n","Velocidad",250,3000,50,1500,"r/min")],time:1,draw(g,W,H,p,t){
  const cx=W<370?W/2:Math.max(112,Math.min(120,W*.28)),cy=135,r=72,th=this.fase=(this.fase||0)+(t-(this.tp??t))*p.n/3000*2.2;this.tp=t;const f=p.n*p.P/120,m=p.P/2;
  g.circ(cx,cy,102,MUT,9);for(let k=0;k<p.P;k++){const a=th+k*2*PI/p.P,ab=PI/p.P*.72;g.c.fillStyle=k%2?AZ:NA;g.c.beginPath();g.c.arc(cx,cy,r+12,-a-ab,-a+ab);g.c.arc(cx,cy,26,-a+ab*.6,-a-ab*.6,true);g.c.fill();g.text(k%2?"S":"N",cx+(r-6)*Math.cos(a),cy-(r-6)*Math.sin(a)+4,"#fff","center",12,1)}
  g.circ(cx,cy,24,MUT,1,"#fff");g.rect(cx+93,cy-8,18,16,VE);g.text("bobina a",Math.min(cx+88,W-58),cy+128,VE,"center",12,1);
  const x0=cx+150,x1=W-12;if(x1-x0>70){const q=ejes(g,x0,45,x1,215,[0,4*PI],[-1.2,1.2],"tiempo","e_a",[],[]);const K=.5*m*p.n/1500;g.curve(x=>Math.cos(m*th-K*(4*PI-x)),0,4*PI,q.sx,q.sy,VE,2.5);g.dot(q.sx(4*PI),q.sy(Math.cos(m*th)),5,VE)}
  return `f = n·P/120 = ${n(p.n)}·${p.P}/120 = ${n(f,1)} Hz. Cada vuelta produce ${m} ${m>1?"ciclos":"ciclo"}. ${Math.abs(f-50)<.6?"Coincide con la red de 50 Hz.":""}`}};
function fasor(g,W,o){ // Vf, Ia, ang, X, R, etapas
  const a=rad(o.ang),r=[o.R*o.I*Math.cos(a),o.R*o.I*Math.sin(a)],x=[-o.X*o.I*Math.sin(a),o.X*o.I*Math.cos(a)],E=[o.V+r[0]+x[0],r[1]+x[1]],ox=26,U=(W-70)/o.max,oy=o.oy,e=o.et??9;
  const pt=(q,b)=>[ox+U*q,oy-U*b];if(e>0)g.arrow(ox,oy,...pt(o.V,0),AZ,3);if(e>0)g.text("V_φ",ox+U*o.V*.6,oy+19,AZ,"center",14,1);
  if(e>1){const l=Math.min(110,W*.25);g.arrow(ox,oy,ox+l*Math.cos(a),oy-l*Math.sin(a),VE);g.text("I_A",ox+(l+13)*Math.cos(a),oy-(l+13)*Math.sin(a)+4,VE,"center",14,1)}
  if(e>2&&o.R){g.arrow(...pt(o.V,0),...pt(o.V+r[0],r[1]),MO,3)}if(e>3){const m=pt(o.V+r[0]+x[0]/2,r[1]+x[1]/2);g.arrow(...pt(o.V+r[0],r[1]),...pt(...E),MO,2.5);g.text("jX_SI_A",m[0]+9,m[1]+4,MO,"left",13.5,1)}
  if(e>4){g.arrow(ox,oy,...pt(...E),NA,3);g.text("E_A",...pt(E[0]*.6,E[1]*.6+o.max*.035),NA,"center",14,1);g.arc(ox,oy,62,0,Math.atan2(E[1],E[0]),INK);const d=Math.atan2(E[1],E[0])/2;g.text("δ",ox+72*Math.cos(d),oy-72*Math.sin(d)+4)}
  return {E:Math.hypot(...E),d:deg(Math.atan2(E[1],E[0]))}}
A.fasorgs={h:275,ctl:[S("a","Ángulo de la corriente",-60,60,1,-37,"°")],draw(g,W,H,p){
  const z=fasor(g,W,{V:3637.3,I:549.86,ang:p.a,X:4,R:0,max:6200,oy:Math.min(190,95+W*.17)});return `Factor de potencia ${FP(p.a)}. E_A = ${n(z.E)} V, δ = ${n(z.d,1)}°. V_φ = 3637 V.`}};
A.fasorgs12={h:275,ctl:[S("e","Paso",1,5,1,1,"")],saltos:1,draw(g,W,H,p){
  const z=fasor(g,W,{V:6350.9,I:524.9,ang:-31.79,X:9,R:.12,max:10800,oy:200,et:p.e});return ["Paso 1: V_φ, la referencia (6351 V).","Paso 2: I_A atrasa 31,79° (524,9 A).","Paso 3: se suma R_A·I_A, paralelo a I_A. Son solo 63 V.","Paso 4: se suma jX_S·I_A, perpendicular a I_A (4724 V).",`Paso 5: E_A cierra el diagrama: ${n(z.E)} V con δ = ${n(z.d,2)}°.`][p.e-1]}};
const OC=[[0,0],[2,950],[4,1900],[6,2700],[8,3300],[10,3700]];
const ocv=x=>{for(let i=1;i<OC.length;i++)if(x<=OC[i][0]){const [a,b]=[OC[i-1],OC[i]];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}return 3700};
A.occ={h:290,ctl:[S("i","Corriente de campo",.5,10,.1,8,"A",1)],draw(g,W,H,p){
  const x1=W-50,q=ejes(g,52,26,x1,240,[0,10],[0,5000],"I_F [A]","V de línea [V]",[0,2,4,6,8,10],[1000,2000,3000,4000]),sc=v=>240-v/250*214;[50,100,150,200].forEach(v=>g.text(String(v),x1+6,sc(v)+4,VE,"left",11.5));g.text("I_A [A]",W-4,17,VE,"right",12);
  g.curve(x=>475*x,0,10,q.sx,q.sy,GR,2,[6,5]);g.curve(ocv,0,10,q.sx,q.sy,AZ,3);g.curve(x=>18.5*x,0,10,q.sx,sc,VE,3);const V=ocv(p.i),I=18.5*p.i,X=q.sx(p.i);g.line(X,26,X,240,MUT,1,[4,4]);g.dot(X,q.sy(V),6,AZ);g.dot(X,sc(I),6,VE);
  g.text("circuito abierto",q.sx(5.6),q.sy(2300)+22,AZ,"left",12.5,1);g.text("cortocircuito",q.sx(3.4),sc(18.5*3)+26,VE,"left",12.5,1);g.text("sin saturación",q.sx(6.6),q.sy(4100),MUT,"right",12);
  return `I_F = ${n(p.i,1)} A: vacío ${n(V)} V, cortocircuito ${n(I,1)} A. X_S ≈ (${n(V)}/√3)/${n(I,1)} = ${n(V/r3/I,2)} Ω.`}};
A.flujogs={h:285,ctl:[S("x","Potencia entregada",20,100,1,100,"%")],time:1,draw(g,W,H,p,t){
  const x=p.x/100,sal=1700e3*x,cu=29.385e3*x*x,ent=sal+cu+45e3,T=1774.4e3;g.text(`P_{ent} ${n(ent/1e3)} kW`,10,18,INK,"left",13,1);g.text(`P_{sal} ${n(sal/1e3)} kW`,W-10,18,INK,"right",13,1);
  flujoBarras(g,W,34+95*(1-ent/T)/2,95*ent/T,[["misceláneas",5e3,9,"5 kW"],["fricción",22e3,9,"22 kW"],["núcleo",18e3,9,"18 kW"],["cobre",cu,3,n(cu/1e3,1)+" kW"]],0,ent,t,[VE,AZ]);
  g.text("mecánica",Math.max(44,W*.12),86,"#fff","center",12.5,1);g.text("eléctrica",W*.7,86,"#fff","center",12.5,1);return `P_conv = ${n((sal+cu)/1e3)} kW. Eficiencia ${n(sal/ent*100,2)} %. Se supone el mismo factor de potencia; las pérdidas del cobre bajan con el cuadrado de la corriente.`}};
A.pdelta={h:285,ctl:[S("k","E_A",60,150,1,100,"%")],draw(g,W,H,p){
  const q=ejes(g,42,26,W-16,235,[0,180],[0,23],"δ [grados]","P [MW]",[0,30,60,90,120,150,180],[5,10,15,20]),M=14.349*p.k/100,d=deg(Math.asin(4.8/M));g.rect(q.sx(90),26,q.sx(180)-q.sx(90),209,"rgba(200,80,15,.09)");g.text("zona inestable",q.sx(135),42,NA,"center",12.5,1);
  g.curve(x=>14.349*Math.sin(rad(x)),0,180,q.sx,q.sy,GR,3);g.curve(x=>M*Math.sin(rad(x)),0,180,q.sx,q.sy,AZ,3);g.line(42,q.sy(4.8),W-16,q.sy(4.8),VE,1.5,[6,5]);g.text("4,8 MW",W-20,q.sy(4.8)-6,VE,"right",12.5,1);g.dot(q.sx(d),q.sy(4.8),6.5,NA);g.dot(q.sx(90),q.sy(M),5,AZ);
  return `E_A = ${n(52.600*p.k)} V. Pmáx = ${n(M,2)} MW. Para 4,8 MW, δ = ${n(d,1)}°.`}};
A.limites={h:275,ctl:[S("Q","Potencia reactiva",-10.89,5,.05,2,"Mvar",2)],draw(g,W,H,p){
  const V=3810.5,Y=1049.7,xh=V+4*p.Q*1e6/(3*V),E=Math.hypot(xh,Y),d=deg(Math.atan2(Y,xh)),ox=34,oy=190,U=(W-62)/5650,I=Math.hypot(3e6,p.Q*1e6)/(3*V),an=-Math.atan2(p.Q,3);
  g.line(ox-14,oy-U*Y,W-10,oy-U*Y,VE,1.5,[6,5]);g.text("P = 3 MW constante",W-12,oy-U*Y-30,VE,"right",12.5,1);g.line(ox,oy,ox,40,GR,1.5,[4,4]);g.text("δ = 90°",ox+5,50,MUT,"left",12);
  g.arrow(ox,oy,ox+U*V,oy,AZ,3);g.text("V_φ",ox+U*V*.75,oy+19,AZ,"center",14,1);const l=I*.15*Math.min(1,Math.max(.5,W/700));g.arrow(ox,oy,ox+l*Math.cos(an),oy-l*Math.sin(an),VE);g.text("I_A",ox+(l+13)*Math.cos(an),oy-(l+13)*Math.sin(an)+4,VE,"center",13.5,1);
  g.arrow(ox+U*V,oy,ox+U*xh,oy-U*Y,MO,2.5);g.arrow(ox,oy,ox+U*xh,oy-U*Y,NA,3);g.text("E_A",ox+U*xh,oy-U*Y-9,NA,"center",14,1);
  return `${p.Q>.05?"Entrega "+n(p.Q,1)+" Mvar (sobreexcitado)":p.Q<-.05?"Absorbe "+n(-p.Q,1)+" Mvar (subexcitado)":"Factor de potencia unitario"}. E_A = ${n(E)} V, δ = ${n(d,1)}°, I_A = ${n(I)} A.${d>89?" Límite de estabilidad.":""}`}};

/* ---------- Motor de las animaciones ---------- */
const QUIETO=matchMedia("(prefers-reduced-motion:reduce)").matches;
/* Escribe texto y convierte "E_A" en E con subíndice */
const sub=(el,s)=>{el.replaceChildren(...s.split(/(_[A-Za-zφ]+)/).map(z=>{if(z[0]!=="_")return z;const e=document.createElement("sub");e.textContent=z.slice(1);return e}))};
function montar(fig){
  if(fig.api)return fig.api;const id=fig.dataset.anim,a=A[id];if(!a){console.error("Animación desconocida",id);return}
  const cap=fig.querySelector("figcaption"),cv=document.createElement("canvas"),lec=document.createElement("p"),ctl=document.createElement("div");lec.className="lec";ctl.className="ctl";cv.setAttribute("role","img");cv.setAttribute("aria-label",cap.textContent);
  fig.insertBefore(cv,cap);fig.insertBefore(lec,cap);fig.insertBefore(ctl,cap);
  const p={},c=cv.getContext("2d"),g=pincel(c),est={};let W=0,raf=0,t=0,ult=0,on=!QUIETO,ent={};
  const bt=document.createElement("button");bt.type="button";ctl.append(bt);
  for(const s of a.ctl){p[s.k]=s.v;const l=document.createElement("label"),i=document.createElement("input"),o=document.createElement("output");i.type="range";i.min=s.min;i.max=s.max;i.step=s.st;i.value=s.v;const nm=document.createElement("span");sub(nm,s.l);l.append(nm,i,o);ctl.append(l);const set=()=>{o.textContent=n(p[s.k],s.d)+(s.u?" "+s.u:"")};ent[s.k]={i,set};set();
    i.addEventListener("input",()=>{p[s.k]=+i.value;set();if(!a.time)parar();dib()})}
  if(a.chk){const l=document.createElement("label"),i=document.createElement("input");i.type="checkbox";l.append(i,a.chk[1]);ctl.append(l);i.addEventListener("change",()=>{p[a.chk[0]]=i.checked;dib()})}
  const b=a.ctl.find(s=>s.k===(a.barre||a.ctl[0].k));let u=a.lin||a.saltos?0:Math.asin(Math.max(-1,Math.min(1,2*(b.v-b.min)/(b.max-b.min)-1)));
  const dib=()=>{if(!W)return;c.setTransform(devicePixelRatio||1,0,0,devicePixelRatio||1,0,0);c.clearRect(0,0,W,a.h);sub(lec,a.draw.call(est,g,W,a.h,p,t))};
  const medir=()=>{const w=cv.clientWidth;if(!w||w===W)return;W=w;const d=devicePixelRatio||1;cv.width=Math.round(W*d);cv.height=Math.round(a.h*d);cv.style.height=a.h+"px";dib()};
  const paso=T=>{raf=requestAnimationFrame(paso);const dt=Math.min(.05,(T-(ult||T))/1000);ult=T;t+=dt;
    if(!a.time){if(a.saltos){const k=Math.round((b.max-b.min)/b.st)+1;u+=dt;p[b.k]=b.min+b.st*(Math.floor(u/1.8)%k)}else if(a.lin){u+=dt;p[b.k]=b.min+(b.max-b.min)*Math.min(1,(u%(a.per+1.2))/a.per)}else{u+=dt*.55;p[b.k]=b.min+(b.max-b.min)*(1+Math.sin(u))/2;p[b.k]=Math.round(p[b.k]/b.st)*b.st}ent[b.k].i.value=p[b.k];ent[b.k].set()}dib()};
  const rot=()=>{bt.textContent=on?"Pausar":"Animar"};
  function parar(){on=false;cancelAnimationFrame(raf);raf=0;rot()}
  const andar=()=>{on=true;ult=0;if(!raf)raf=requestAnimationFrame(paso);rot()};
  bt.addEventListener("click",()=>on?parar():andar());rot();
  let visible=false;const revisar=v=>{visible=v;if(v){medir();if(on&&!raf){ult=0;raf=requestAnimationFrame(paso)}}else{cancelAnimationFrame(raf);raf=0}};
  new ResizeObserver(medir).observe(cv);new IntersectionObserver(e=>revisar(e[e.length-1].isIntersecting)).observe(cv);
  medir();return fig.api={parar,andar,p,dib,medir,get W(){return W},set(k,v){p[k]=v;ent[k].i.value=v;ent[k].set();parar();dib()}}}
for(const d of document.querySelectorAll("details"))d.addEventListener("toggle",()=>{if(d.open)d.querySelectorAll(".anim").forEach(montar)});
const todo=document.getElementById("todo");
if(todo)todo.addEventListener("click",()=>{const D=[...document.querySelectorAll("details")],ab=D.some(d=>!d.open);D.forEach(d=>d.open=ab);todo.textContent=ab?"Cerrar todas las soluciones":"Abrir todas las soluciones"});
