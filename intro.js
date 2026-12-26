(function(){
var cv=document.getElementById('bg');if(!cv)return;
var ctx=cv.getContext('2d'),W,H,items=[],mx=-999,my=-999,PI2=Math.PI*2;
var still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- formulas and concepts: edit freely ---------- */
var T=[
'a^(p−1) ≡ 1 (mod p)','a^φ(n) ≡ 1 (mod n)','(p−1)! ≡ −1 (mod p)','φ(n) = n Π (1 − 1/p)','gcd(a,b) · lcm(a,b) = ab','ax + by = gcd(a,b)','π(x) ~ x / ln x','ζ(s) = Π (1 − p^(−s))^(−1)','Σ 1/n² = π²/6','p = x² + y² ⇔ p ≡ 1 (mod 4)','σ(n) = Σ d','a ≡ b (mod n)','√2 ∉ ℚ',
'ŷ = σ(Wx + b)','σ(x) = 1/(1 + e^(−x))','θ ← θ − α ∇L(θ)','L = −Σ yᵢ log ŷᵢ','softmax(z)ᵢ = e^(zᵢ) / Σ e^(zⱼ)','Attention = softmax(QKᵀ/√d) V','MSE = (1/n) Σ (yᵢ − ŷᵢ)²','P(A|B) = P(B|A) P(A) / P(B)','KL(P‖Q) = Σ P log(P/Q)','ReLU(x) = max(0, x)','w = (XᵀX)⁻¹ Xᵀ y','∂L/∂w = ∂L/∂ŷ · ∂ŷ/∂w',
'(a+b)/2 ≥ √(ab)  (AM–GM)','(Σ aᵢbᵢ)² ≤ (Σ aᵢ²)(Σ bᵢ²)','Area = √(s(s−a)(s−b)(s−c))','AC · BD = AB · CD + AD · BC','PA · PB = PC · PD','a / sin A = 2R','Area = rs = abc / 4R','(AF/FB)(BD/DC)(CE/EA) = 1','OG : GH = 1 : 2','V − E + F = 2','x₁ + x₂ = −b/a,  x₁x₂ = c/a','|A ∪ B| = |A| + |B| − |A ∩ B|','C(n+k−1, k)  (stars and bars)','Cₙ = C(2n, n) / (n + 1)','Fₙ = Fₙ₋₁ + Fₙ₋₂','Σ k³ = (n(n+1)/2)²','tan(A+B) = (tan A + tan B)/(1 − tan A tan B)','f(mean x) ≤ mean f(x)  (Jensen)','x² + y² ≥ 2xy'];

/* ---------- geometry helpers (unit coordinates) ---------- */
function pl(p,c){ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);for(var i=1;i<p.length;i++)ctx.lineTo(p[i][0],p[i][1]);if(c)ctx.closePath();ctx.stroke()}
function ci(c,r){ctx.beginPath();ctx.arc(c[0],c[1],r,0,PI2);ctx.stroke()}
function dot(p){ctx.beginPath();ctx.arc(p[0],p[1],.05,0,PI2);ctx.fill()}
function lab(t,p,dx,dy){ctx.fillText(t,p[0]+dx,p[1]+dy)}
function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
function cc(A,B,C){var d=2*(A[0]*(B[1]-C[1])+B[0]*(C[1]-A[1])+C[0]*(A[1]-B[1])),a=A[0]*A[0]+A[1]*A[1],b=B[0]*B[0]+B[1]*B[1],c=C[0]*C[0]+C[1]*C[1];
return [(a*(B[1]-C[1])+b*(C[1]-A[1])+c*(A[1]-B[1]))/d,(a*(C[0]-B[0])+b*(A[0]-C[0])+c*(B[0]-A[0]))/d]}
function X(p,q,r,s){var a=q[0]-p[0],b=q[1]-p[1],c=s[0]-r[0],d=s[1]-r[1],t=((r[0]-p[0])*d-(r[1]-p[1])*c)/(a*d-b*c);return [p[0]+t*a,p[1]+t*b]}
function ang(d,r){var a=d*Math.PI/180;return [r*Math.cos(a),r*Math.sin(a)]}
function curve(fn,a,b){ctx.beginPath();for(var x=a,f=1;x<=b;x+=.04,f=0){var y=fn(x);f?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke()}
function axes(w,h){pl([[-w,0],[w,0]]);pl([[0,-h],[0,h]])}

/* ---------- figures ---------- */
var S=[
{n:'Area = rs',rot:1,f:function(){var A=[0,-1],B=[-1.3,.8],C=[1.1,.8],O=cc(A,B,C),a=dist(B,C),b=dist(C,A),c=dist(A,B),s=a+b+c,
I=[(a*A[0]+b*B[0]+c*C[0])/s,(a*A[1]+b*B[1]+c*C[1])/s],ar=Math.abs((B[0]-A[0])*(C[1]-A[1])-(C[0]-A[0])*(B[1]-A[1]))/2;
pl([A,B,C],1);ci(O,dist(O,A));ci(I,2*ar/s);dot(O);dot(I);lab('A',A,.08,.2);lab('B',B,-.25,-.05);lab('C',C,.1,-.05)}},
{n:'a² + b² = c²',rot:1,f:function(){ctx.save();ctx.scale(.2,.2);ctx.translate(-2,-2);ctx.lineWidth*=5;
pl([[0,0],[4,0],[0,3]],1);pl([[0,0],[4,0],[4,-4],[0,-4]],1);pl([[0,0],[0,3],[-3,3],[-3,0]],1);pl([[4,0],[0,3],[3,7],[7,4]],1);ctx.restore()}},
{n:'y = x²',f:function(){axes(1.4,1);curve(function(x){return .8-x*x},-1.3,1.3)}},
{n:'y = sin x',f:function(){axes(1.5,1);curve(function(x){return -.7*Math.sin(x*3)},-1.45,1.45)}},
{n:'xy = 1',f:function(){axes(1.5,1.2);curve(function(x){return -.5/x},.3,1.45);curve(function(x){return -.5/x},-1.45,-.3)}},
{n:'x² + y² = 1',rot:1,f:function(){var P=ang(-35,1);ci([0,0],1);axes(1.25,1.25);pl([[0,0],P]);ctx.save();ctx.setLineDash([.06,.06]);pl([P,[P[0],0]]);ctx.restore();dot(P);lab('θ',[0,0],.25,-.08)}},
{n:'φ = (1+√5)/2',rot:1,f:function(){var V=[0,1,2,3,4].map(function(k){return ang(-90+72*k,1)});pl(V,1);pl([V[0],V[2],V[4],V[1],V[3]],1)}},
{n:'PF₁ + PF₂ = 2a',rot:1,f:function(){var c=Math.sqrt(1.69-.64),P=[1.3*Math.cos(.9),.8*Math.sin(.9)];ctx.beginPath();ctx.ellipse(0,0,1.3,.8,0,0,PI2);ctx.stroke();
pl([[-c,0],P,[c,0]]);dot([-c,0]);dot([c,0]);dot(P)}},
{n:'PA = PB',rot:1,f:function(){ctx.save();ctx.translate(-.6,0);var d=2.2,y=Math.sqrt(1-1/(d*d)),P=[d,0],A=[1/d,y],B=[1/d,-y],O=[0,0];
ci(O,1);pl([P,A]);pl([P,B]);pl([O,A]);pl([O,B]);dot(A);dot(B);dot(P);dot(O);ctx.restore()}},
{n:'AC·BD = AB·CD + AD·BC',rot:1,f:function(){var V=[200,320,30,120].map(function(d){return ang(d,1)});ci([0,0],1);pl(V,1);pl([V[0],V[2]]);pl([V[1],V[3]])}},
{n:'OG : GH = 1 : 2',rot:1,f:function(){var A=[-1.2,.7],B=[1.3,.7],C=[.5,-1],O=cc(A,B,C),G=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3],H=[A[0]+B[0]+C[0]-2*O[0],A[1]+B[1]+C[1]-2*O[1]];
pl([A,B,C],1);pl([O,H]);dot(O);dot(G);dot(H);lab('O',O,.08,-.08);lab('G',G,.08,.2);lab('H',H,.08,-.08)}},
{n:'PA·PB = PC·PD',rot:1,f:function(){var a=ang(210,1),b=ang(50,1),c=ang(130,1),d=ang(300,1);ci([0,0],1);pl([a,b]);pl([c,d]);dot(X(a,b,c,d))}}
];

/* ---------- scene ---------- */
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function size(){var d=window.devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0)}
function make(){items=[];var txt=shuffle(T.slice()),fig=shuffle(S.slice()),n=Math.min(40,Math.max(12,Math.round(W*H/26000))),k=Math.min(1,Math.max(.6,W/1000)),ti=0,fi=0;
for(var i=0;i<n;i++){var isFig=i%3===2,o={x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5};
if(isFig){var s=fig[fi++%fig.length];o.fig=s;o.u=(45+Math.random()*40)*k;o.a=.18+Math.random()*.22;o.r=s.rot?Math.random()*PI2:0;o.w=s.rot?(Math.random()-.5)*.004:0}
else{o.t=txt[ti++%txt.length];o.s=(16+Math.random()*20)*Math.max(.8,k);o.a=.12+Math.random()*.25;o.r=(Math.random()-.5)*.4;o.w=0}
items.push(o)}}
function draw(){ctx.clearRect(0,0,W,H);
for(var i=0;i<items.length;i++){var o=items[i];
if(!still){var dx=o.x-mx,dy=o.y-my,d=Math.hypot(dx,dy);if(d<160&&d>0){o.x+=dx/d*2.5;o.y+=dy/d*2.5}
o.x+=o.vx;o.y+=o.vy;o.r+=o.w;
if(o.x>W+300)o.x=-300;if(o.x<-300)o.x=W+300;if(o.y>H+120)o.y=-120;if(o.y<-120)o.y=H+120}
var col='rgba(255,255,255,'+(o.a*.7)+')';
ctx.save();ctx.translate(o.x,o.y);ctx.fillStyle=col;ctx.strokeStyle=col;
if(o.fig){ctx.rotate(o.r);ctx.scale(o.u,o.u);ctx.lineWidth=1.5/o.u;ctx.font=(15/o.u)+'px Literata,Georgia,serif';ctx.textAlign='start';o.fig.f();
ctx.rotate(-o.r);ctx.textAlign='center';ctx.font=(15/o.u)+'px Literata,Georgia,serif';ctx.fillText(o.fig.n,0,1.65)}
else{ctx.rotate(o.r);ctx.font=o.s+'px Literata,Georgia,serif';ctx.fillText(o.t,0,0)}
ctx.restore()}
if(!still)requestAnimationFrame(draw)}
addEventListener('resize',function(){size();make();if(still)draw()});
addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY});
size();make();draw();
})();
