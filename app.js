const T=THREE,$=id=>document.getElementById(id),cv=$("c");
const LS=[
{n:"Orqa qator mati",f:"6k1/5ppp/8/8/8/8/5PPP/4R1K1",m:"e1e8",s:"Re8#",d:"Qora shoh oʻz piyodalari orqasida qolgan. Oq yurib, bir yurishda mat qiling.",e:"Shoh oʻz piyodalariga tiralib qoldi, ruxning shohi esa 8-qatorda — qochish joyi yoʻq."},
{n:"Skolyar mati",f:"r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR",m:"h5f7",s:"Qxf7#",d:"Eng mashhur boshlangʻich tuzoq: f7 nuqtasi faqat shoh bilan himoyalangan.",e:"Farzin f7 ni oladi, fil uni himoya qiladi — shoh qaytarib ola olmaydi."},
{n:"Boʻgʻilgan mat",f:"6rk/p5pp/8/4N3/8/8/P7/6K1",m:"e5f7",s:"Nf7#",d:"Qora shohning atrofi oʻz donalari bilan toʻla. Ot bilan mat qiling.",e:"Ot shoh beradi, shoh esa oʻz donalari tufayli yura olmaydi — u “boʻgʻilgan”."},
{n:"Farzin va shoh mati",f:"7k/8/5K2/8/8/8/8/6Q1",m:"g1g7",s:"Qg7#",d:"Farzin shohning yordamisiz mat qila olmaydi. Himoyalangan kvadratni toping.",e:"Farzin g7 da oq shoh bilan himoyalangan, qora shoh esa g8 va h7 ga chiqa olmaydi."},
{n:"Arab mati",f:"7k/R7/5N2/8/8/8/8/1K6",m:"a7h7",s:"Rh7#",d:"Rux va ot birga ishlaydi. Ot qaysi kvadratlarni nazorat qilayotganini koʻring.",e:"Rux h7 da, uni ot himoya qiladi; ot g8 ni ham yopadi, rux esa 7-qatorni."},
{n:"Ikki rux zinapoyasi",f:"6k1/R7/1R6/8/8/8/8/K7",m:"b6b8",s:"Rb8#",d:"Bir rux 7-qatorni yopib turibdi. Ikkinchisi bilan oxirgi zarbani bering.",e:"Birinchi rux shohni 7-qatordan uzoqlashtiradi, ikkinchisi 8-qatorda mat beradi."}];
const NM={k:"shoh",q:"farzin",r:"rux",b:"fil",n:"ot",p:"piyoda"};
const R=new T.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1;R.outputEncoding=T.sRGBEncoding;
const S=new T.Scene();S.background=new T.Color(0x070504);S.fog=new T.FogExp2(0x0b0705,.014);
const cam=new T.PerspectiveCamera(40,1,.1,200);
// yorugʻlik
S.add(new T.HemisphereLight(0x8899bb,0x221108,.4));
const rim=new T.DirectionalLight(0x6f8cff,.6);rim.position.set(-8,6,-12);S.add(rim);
const LP=new T.Vector3(3,16,6),sp=new T.SpotLight(0xffe0b0,1.35,0,.5,.9,1);sp.position.copy(LP);sp.castShadow=true;
sp.shadow.mapSize.set(2048,2048);sp.shadow.camera.near=6;sp.shadow.camera.far=40;sp.shadow.bias=-.0004;sp.shadow.normalBias=.02;S.add(sp);
{const L=LP.length(),g=new T.ConeGeometry(Math.tan(.5)*L,L,48,1,true);g.translate(0,-L/2,0);
const c=new T.Mesh(g,new T.MeshBasicMaterial({color:0xffd9a0,transparent:true,opacity:.04,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));
c.position.copy(LP);c.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),LP.clone().negate().normalize());S.add(c)}
// xona
function tex(base,line,n,rep){const c=document.createElement("canvas");c.width=c.height=512;const x=c.getContext("2d");x.fillStyle=base;x.fillRect(0,0,512,512);
for(let i=0;i<260;i++){x.strokeStyle="rgba(0,0,0,"+Math.random()*.12+")";x.beginPath();const p=Math.random()*512;x.moveTo(p,0);x.lineTo(p+Math.random()*8-4,512);x.stroke()}
x.strokeStyle=line;x.lineWidth=3;for(let i=0;i<n;i++){x.beginPath();x.moveTo(i*512/n,0);x.lineTo(i*512/n,512);x.stroke()}
const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep,rep);t.encoding=T.sRGBEncoding;return t}
const mesh=(g,m,x,y,z,sh)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.receiveShadow=true;o.castShadow=!!sh;S.add(o);return o};
mesh(new T.BoxGeometry(70,40,70),new T.MeshStandardMaterial({color:0x1a120d,roughness:.9,side:T.BackSide}),0,12,0);
const fl=mesh(new T.PlaneGeometry(80,80),new T.MeshStandardMaterial({map:tex("#3a2616","#1a0f08",8,8),roughness:.5}),0,-5.5,0);fl.rotation.x=-Math.PI/2;
mesh(new T.CylinderGeometry(7.5,7.5,.4,64),new T.MeshStandardMaterial({map:tex("#5a3a20","#3a2412",0,2),roughness:.4}),0,-.44,0,1);
mesh(new T.CylinderGeometry(.9,1.1,5.3,24),new T.MeshStandardMaterial({color:0x2a1a0f,roughness:.5}),0,-2.9,0,1);
mesh(new T.CylinderGeometry(2.4,2.6,.3,32),new T.MeshStandardMaterial({color:0x2a1a0f,roughness:.5}),0,-5.35,0,1);
mesh(new T.BoxGeometry(9,.24,9),new T.MeshStandardMaterial({color:0x2e1b0e,roughness:.35}),0,-.12,0,1);
for(let i=0;i<14;i++){const b=new T.Mesh(new T.SphereGeometry(.12+Math.random()*.2,8,8),new T.MeshBasicMaterial({color:0xffb866,fog:false}));
const a=Math.random()*6.28;b.position.set(Math.cos(a)*26,Math.random()*9-1,Math.sin(a)*26);S.add(b)}
// chang zarralari
const N=260,dp=new Float32Array(N*3);for(let i=0;i<N;i++){const a=Math.random()*6.28,r=Math.random()*5.5;dp.set([Math.cos(a)*r,Math.random()*14,Math.sin(a)*r],i*3)}
const dg=new T.BufferGeometry();dg.setAttribute("position",new T.BufferAttribute(dp,3));
S.add(new T.Points(dg,new T.PointsMaterial({size:.07,color:0xffe6b0,transparent:true,opacity:.55,blending:T.AdditiveBlending,depthWrite:false})));
// doska
const sqm={},sqs=[];let pk=[];
for(let f=0;f<8;f++)for(let r=0;r<8;r++){const m=new T.MeshStandardMaterial({color:(f+r)%2?0xa8916b:0x57381f,roughness:.45}),o=mesh(new T.BoxGeometry(1,.24,1),m,f-3.5,-.1,3.5-r);
o.userData.sq=[f,r];sqm[f+","+r]=m;sqs.push(o)}
function lab(t,x,z){const c=document.createElement("canvas");c.width=c.height=64;const x2=c.getContext("2d");x2.fillStyle="#e8b25a";x2.font="bold 44px Georgia";x2.textAlign="center";x2.fillText(t,32,46);
const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),transparent:true,opacity:.8}));s.scale.set(.5,.5,1);s.position.set(x,.1,z);S.add(s)}
for(let i=0;i<8;i++){lab("abcdefgh"[i],i-3.5,4.25);lab(""+(i+1),-4.25,3.5-i)}
// donalar
const PM={w:new T.MeshStandardMaterial({color:0xf0e6d0,roughness:.32,metalness:.08}),b:new T.MeshStandardMaterial({color:0x1e1816,roughness:.3,metalness:.25})};
const PR={p:[[0,0],[.34,0],[.36,.05],[.3,.1],[.2,.16],[.12,.3],[.16,.38],[.1,.42],[0,.42]],
r:[[0,0],[.38,0],[.4,.06],[.32,.12],[.22,.2],[.2,.55],[.3,.62],[.3,.85],[0,.85]],
b:[[0,0],[.34,0],[.36,.05],[.3,.1],[.2,.18],[.12,.5],[.2,.6],[.12,.68],[0,.68]],
q:[[0,0],[.38,0],[.4,.06],[.32,.12],[.2,.22],[.13,.65],[.25,.85],[.31,1],[.2,1.05],[0,1.05]],
k:[[0,0],[.38,0],[.4,.06],[.32,.12],[.21,.22],[.14,.7],[.26,.92],[.29,1.08],[0,1.08]],
n:[[0,0],[.36,0],[.38,.05],[.32,.1],[.26,.16],[.24,.2],[0,.2]]};
function mk(t,c){const g=new T.Group(),m=PM[c];
const add=(geo,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;o.userData.root=g;g.add(o);return o};
add(new T.LatheGeometry(PR[t].map(v=>new T.Vector2(v[0],v[1])),24));
const Sp=(r,y,sy=1)=>add(new T.SphereGeometry(r,20,16),0,y,0).scale.y=sy,Bx=(w,h,d,x,y,z)=>add(new T.BoxGeometry(w,h,d),x,y,z);
if(t=="p")Sp(.19,.54);
if(t=="r")for(let i=0;i<6;i++){const a=i*1.047;Bx(.1,.14,.1,Math.cos(a)*.22,.92,Math.sin(a)*.22)}
if(t=="b"){Sp(.18,.88,1.5);Sp(.06,1.17)}
if(t=="q")Sp(.1,1.17);
if(t=="k"){Bx(.09,.34,.09,0,1.3,0);Bx(.26,.09,.09,0,1.34,0)}
if(t=="n"){Bx(.3,.7,.34,0,.55,.04).rotation.x=-.2;Bx(.26,.3,.34,0,.95,-.12);Bx(.22,.18,.3,0,.84,-.4);
for(const x of[-.07,.07])add(new T.ConeGeometry(.05,.14,8),x,1.17,-.02)}
if(c=="b")g.rotation.y=Math.PI;g.userData={t,c};return g}
const pcs={},mg=new T.Group();S.add(mg);let sel=null,tg=[],busy=false,li=0,hl={},anim=null,hn=0;
const key=(f,r)=>f+","+r,pos=(f,r)=>[f-3.5,3.5-r],mv=s=>[s.charCodeAt(0)-97,+s[1]-1,s.charCodeAt(2)-97,+s[3]-1];
function unhl(k){delete hl[k];sqm[k].emissive.set(0)}
function clr(){for(const k in hl)unhl(k)}
function clm(){while(mg.children.length)mg.remove(mg.children[0])}
function desel(){if(sel){const g=pcs[key(sel[0],sel[1])];if(g)g.position.y=0}sel=null;tg=[];clm();clr();lmHl()}
function mrk(g,col,x,y){const o=new T.Mesh(g,new T.MeshBasicMaterial({color:col,transparent:true,opacity:.9,side:T.DoubleSide,toneMapped:false}));o.rotation.x=-Math.PI/2;o.position.set(x,.04,y);mg.add(o);return o}
const on=(x,y)=>x>=0&&x<8&&y>=0&&y<8,DG=[[1,1],[1,-1],[-1,1],[-1,-1]],OR=[[1,0],[-1,0],[0,1],[0,-1]];
function bd(){const b=Array.from({length:8},()=>Array(8).fill(null));for(const k in pcs){const u=pcs[k].userData;b[u.sq[0]][u.sq[1]]={t:u.t,c:u.c}}return b}
function pm(b,f,r){const p=b[f][r],o=[],c=p.c,en=c=="w"?"b":"w";
const add=(x,y)=>{if(on(x,y)&&(!b[x][y]||b[x][y].c!=c))o.push([x,y])};
const ray=ds=>{for(const[d,e]of ds){let x=f+d,y=r+e;while(on(x,y)){if(!b[x][y])o.push([x,y]);else{if(b[x][y].c!=c)o.push([x,y]);break}x+=d;y+=e}}};
if(p.t=="n")for(const[d,e]of[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]])add(f+d,r+e);
if(p.t=="k")for(const[d,e]of DG.concat(OR))add(f+d,r+e);
if(p.t=="b")ray(DG);if(p.t=="r")ray(OR);if(p.t=="q")ray(DG.concat(OR));
if(p.t=="p"){const s=c=="w"?1:-1;if(on(f,r+s)&&!b[f][r+s]){o.push([f,r+s]);if(r==(c=="w"?1:6)&&!b[f][r+2*s])o.push([f,r+2*s])}
for(const d of[-1,1])if(on(f+d,r+s)&&b[f+d][r+s]&&b[f+d][r+s].c==en)o.push([f+d,r+s])}
return o}
function inCk(b,c){let kf,kr;for(let x=0;x<8;x++)for(let y=0;y<8;y++){const p=b[x][y];if(p&&p.t=="k"&&p.c==c){kf=x;kr=y}}
for(let x=0;x<8;x++)for(let y=0;y<8;y++){const p=b[x][y];if(!p||p.c==c)continue;
if(p.t=="p"){const s=p.c=="w"?1:-1;if(y+s==kr&&Math.abs(x-kf)==1)return true}else if(pm(b,x,y).some(a=>a[0]==kf&&a[1]==kr))return true}return false}
function lm(f,r){if(gm)return glm(f,r);const b=bd(),c=b[f][r].c;return pm(b,f,r).filter(a=>{const q=b.map(col=>col.slice());q[a[0]][a[1]]=q[f][r];q[f][r]=null;return!inCk(q,c)})}
function say(t,c){const m=$("msg");m.textContent=t;m.className=c||"";$("tx").scrollTop=0}
function load(i){li=(i+LS.length)%LS.length;const L=LS[li];for(const k in pcs){S.remove(pcs[k]);delete pcs[k]}
pk=sqs.slice();sel=null;tg=[];clm();clr();busy=false;anim=null;hn=0;
L.f.split("/").forEach((row,i)=>{let f=0;for(const ch of row){if(+ch)f+=+ch;else{const c=ch<"a"?"w":"b",g=mk(ch.toLowerCase(),c),r=7-i,p=pos(f,r);g.position.set(p[0],0,p[1]);g.userData.sq=[f,r];
g.traverse(o=>{if(o.isMesh)pk.push(o)});S.add(g);pcs[key(f,r)]=g;f++}}});
$("ttl").textContent=L.n;$("cnt").textContent=(li+1)+"/"+LS.length;$("desc").textContent=L.d;say("Oq yurish qiladi — bir yurishda mat!")}
function click(f,r){if(busy)return;const k=key(f,r),g=pcs[k],w=g&&g.userData.c=="w";
if(sel){if(sel[0]==f&&sel[1]==r){desel();say("Tanlov bekor qilindi");return}
if(w){desel();pick(f,r);return}
if(tg.some(a=>a[0]==f&&a[1]==r))try_(f,r);else say("Bu dona u yerga yura olmaydi. Yashil nuqtalarni tanlang.","bad");return}
if(w)pick(f,r)}
function pick(f,r){sel=[f,r];tg=lm(f,r);clm();clr();lmHl();hl[key(f,r)]=0xffd24a;const t=pcs[key(f,r)].userData.t,p0=pos(f,r);
mrk(new T.RingGeometry(.4,.52,40),0xffd24a,p0[0],p0[1]).userData.p=1;
for(const a of tg){const p=pos(a[0],a[1]);if(pcs[key(a[0],a[1])])mrk(new T.RingGeometry(.38,.48,32),0xff5a4a,p[0],p[1]);else mrk(new T.CircleGeometry(.17,24),0x6cf08a,p[0],p[1])}
say(NM[t][0].toUpperCase()+NM[t].slice(1)+" tanlandi: "+(tg.length?tg.length+" ta yurish bor (yashil — boʻsh, qizil — olish)":"yura olmaydi"))}
function try_(f,r){if(gm){gplay(f,r);return}const L=LS[li],m=mv(L.m),k=key(f,r);
if(sel[0]==m[0]&&sel[1]==m[1]&&f==m[2]&&r==m[3]){win(m,L)}
else{desel();hl[k]=0xff3b30;setTimeout(()=>{if(hl[k]&&!busy)unhl(k)},600);say("Bu mat emas. Shohning qochish yoʻllarini sanab koʻring.","bad")}}
function win(m,L){busy=true;desel();const g=pcs[key(m[0],m[1])],cap=pcs[key(m[2],m[3])],a=pos(m[0],m[1]),b=pos(m[2],m[3]);
delete pcs[key(m[0],m[1])];anim={g,cap,a,b,m,L,t0:performance.now()/1000-(m2?1:0)}}
function done(){const{g,cap,m,L}=anim;if(cap){S.remove(cap);pk=pk.filter(o=>o.userData.root!==cap)}
g.userData.sq=[m[2],m[3]];pcs[key(m[2],m[3])]=g;
for(const k in pcs){const u=pcs[k].userData;if(u.t=="k"&&u.c=="b")hl[k]=0xff2a1a}
say("Mat! "+L.s+" — "+L.e,"ok");anim=null}
$("pv").onclick=()=>gm?gundo():load(li-1);$("nx").onclick=()=>{if(!gm)load(li+1)};$("rs").onclick=()=>gm?gnew():load(li);
$("hn").onclick=()=>{if(gm){ghint();return}if(busy)return;const L=LS[li],m=mv(L.m),k=key(m[0],m[1]);desel();hl[k]=0xffd24a;
if(hn>0){hl[key(m[2],m[3])]=0x5ad1ff;say("Shu dona koʻk kvadratga yurishi kerak.")}else say("Oltin kvadratdagi dona yurishi kerak: "+NM[pcs[k].userData.t]+".");hn++}
// kamera
let baseR=20,tT=0,tP=.95,tR=20,cT=0,cP=.95,cR=20,pi=0;
const PS=[[0,.95,1,"Oq tomondan"],[Math.PI,.95,1,"Qora tomondan"],[0,.3,.85,"Yuqoridan"],[.75,1.2,.8,"Kino burchak"]];
$("cm").onclick=()=>{pi=(pi+1)%PS.length;const p=PS[pi];tT=p[0];tP=p[1];tR=baseR*p[2];say(p[3])};
let PK="",PHm=0;
function fitUI(init){const w=innerWidth,h=innerHeight,a=w/h,pn=document.querySelector(".panel").getBoundingClientRect(),key=document.body.className+"|"+w+"|"+h,ph=(key!==PK?(PK=key,PHm=0):0,PHm=Math.max(PHm,pn.height)),
hb=Math.max($("md").getBoundingClientRect().bottom,$("gmb").getBoundingClientRect().bottom,document.querySelector(".top").getBoundingClientRect().bottom)+6,
fh=Math.max(120,pn.bottom-ph-8-hb),s=Math.max(120,Math.min(w*.96-12,fh-12,620)),b=$("b2");
b.style.setProperty("--s",s+"px");b.style.top=(hb+Math.max(0,(fh-s-12)/2))+"px";
const nb=Math.max(16,5.6/(.364*Math.min(a,1.7)),9.34*h/fh),q=baseR?tR/baseR:1;
tR=nb*q;if(init)cR=nb*q;baseR=nb;
cam.setViewOffset(w,h,0,h/2-(hb+fh/2),w,h);cam.updateProjectionMatrix()}
function rs(){const w=innerWidth,h=innerHeight;R.setSize(w,h);cam.aspect=w/h;fitUI(true)}
addEventListener("resize",rs);baseR=0;rs();
if(window.ResizeObserver)new ResizeObserver(()=>fitUI()).observe(document.querySelector(".panel"));
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),P=new Map();let moved=0,pd=0;
const pdist=()=>{const a=[...P.values()];return Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])};
cv.addEventListener("pointerdown",e=>{cv.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);moved=0;if(P.size==2)pd=pdist()});
cv.addEventListener("pointermove",e=>{const o=P.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];P.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy);
if(P.size==1){tT-=dx*.006;tP=cl(tP-dy*.006,.2,1.45)}else if(P.size==2){const d=pdist();tR=cl(tR*pd/d,7,baseR*1.7);pd=d}});
cv.addEventListener("pointerup",e=>{if(P.has(e.pointerId)&&P.size==1&&moved<8)tap(e.clientX,e.clientY);P.delete(e.pointerId)});
cv.addEventListener("pointercancel",e=>P.delete(e.pointerId));
cv.addEventListener("wheel",e=>{e.preventDefault();tR=cl(tR*(1+e.deltaY*.001),7,baseR*1.7)},{passive:false});
const RC=new T.Raycaster(),V=new T.Vector2();
function tap(x,y){V.set(x/innerWidth*2-1,-(y/innerHeight)*2+1);RC.setFromCamera(V,cam);const h=RC.intersectObjects(pk,false)[0];if(!h)return;
const o=h.object,s=o.userData.sq||o.userData.root.userData.sq;click(s[0],s[1])}
let last=0;
function loop(t){t*=.001;const dt=Math.min(.05,t-last);last=t;const k=Math.min(1,dt*6);
if(menuOn)tT+=dt*.12;cT+=(tT-cT)*k;cP+=(tP-cP)*k;cR+=(tR-cR)*k;
cam.position.set(cR*Math.sin(cP)*Math.sin(cT),cR*Math.cos(cP),cR*Math.sin(cP)*Math.cos(cT));cam.lookAt(0,.3,0);
for(let i=0;i<N;i++){dp[i*3+1]+=dt*.2;dp[i*3]+=Math.sin(t+i)*dt*.05;if(dp[i*3+1]>14)dp[i*3+1]=0}dg.attributes.position.needsUpdate=true;
if(anim){const u=Math.min(1,(t-anim.t0)/.7),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,g=anim.g;
g.position.set(anim.a[0]+(anim.b[0]-anim.a[0])*e,Math.sin(Math.PI*u)*1.1,anim.a[1]+(anim.b[1]-anim.a[1])*e);if(u>=1){g.position.y=0;done()}}
for(const q in hl)sqm[q].emissive.set(hl[q]).multiplyScalar(.45+.35*Math.sin(t*5));
if(sel&&!anim){const g=pcs[key(sel[0],sel[1])];if(g)g.position.y=.22+.05*Math.sin(t*4)}
mg.children.forEach(o=>{if(o.userData.p)o.material.opacity=.55+.4*Math.sin(t*5)});
if(ga){const u=Math.min(1,(t-ga.t0)/.5),e=u*u*(3-2*u);ga.g.position.set(ga.a[0]+(ga.b[0]-ga.a[0])*e,Math.sin(Math.PI*u)*.9,ga.a[1]+(ga.b[1]-ga.a[1])*e);if(u>=1){ga.g.position.y=0;ga=null}}
if(m2)r2();else R.render(S,cam);requestAnimationFrame(loop)}
// 2D rejim
let m2=false,sg="";
const G={k:"♚",q:"♛",r:"♜",b:"♝",n:"♞",p:"♟"},HC={[0xffd24a]:"hs",[0x5ad1ff]:"ht",[0xff3b30]:"hb",[0xff2a1a]:"hm",[0x7a5f1e]:"hl"};
function r2(force){const sig=li+"|"+Object.keys(pcs).map(k=>k+pcs[k].userData.t+pcs[k].userData.c).join()+"|"+(sel||"")+"|"+tg.join(";")+"|"+Object.keys(hl).map(k=>k+hl[k]).join();
if(!force&&sig==sg)return;sg=sig;let h="";
for(let i=0;i<8;i++)for(let f=0;f<8;f++){const r=7-i,k=f+","+r,p=pcs[k],c=["cell",(f+r)%2?"lt":"dk"];
if(hl[k])c.push(HC[hl[k]]);if(tg.some(a=>a[0]==f&&a[1]==r))c.push(p?"cap":"dot");
h+='<div class="'+c.join(" ")+'" data-f="'+f+'" data-r="'+r+'">'+(p?'<span class="pc '+p.userData.c+'">'+G[p.userData.t]+"\uFE0E</span>":"")+(f==0?'<i class="rk">'+(r+1)+"</i>":"")+(i==7?'<i class="fl">'+"abcdefgh"[f]+"</i>":"")+"</div>"}
$("b2").innerHTML=h}
$("b2").addEventListener("click",e=>{const c=e.target.closest(".cell");if(c)click(+c.dataset.f,+c.dataset.r)});
$("md").onclick=()=>{m2=!m2;cv.style.display=m2?"none":"block";$("b2").style.display=m2?"grid":"none";$("cm").style.display=m2?"none":"";$("md").textContent=m2?"3D":"2D";if(m2)r2(true)};
// ===== Haqiqiy oʻyin: toʻliq shaxmat qoidalari + kompyuter raqib + murabbiy =====
let gid=0,menuOn=true,gm=false,E,hist=[],lastM=null,ga=null,lvl=2,thk=false,plN=0,plX=0,plB=false;
const SB=[...'RNBQKBNR',...Array(8).fill('P'),...Array(32).fill(''),...Array(8).fill('p'),...'rnbqkbnr'],KD=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],AL=DG.concat(OR),isW=p=>p>='A'&&p<='Z';
const TIPS=['Maslahat: avval donalarni rivojlantiring va shohni qal’aga oling.','Raqib shohi atrofida nechta qochish yoʻli qolganini sanang.','Farzin va rux birga ishlaganda mat osonlashadi: biri shohni qisadi, ikkinchisi zarba beradi.','Himoyasiz donalarni qidiring — ularni olish mat uchun yoʻl ochadi.','Shoh berishdan oldin raqibning javob yurishlarini oʻylab koʻring.'];
function att(b,q,by){const f=q%8,r=q>>3,w=by=='w',g=(x,y)=>on(x,y)?b[y*8+x]:null,pr=w?r-1:r+1,P=w?'P':'p',N=w?'N':'n',K=w?'K':'k',Bi=w?'B':'b',Ro=w?'R':'r',Q=w?'Q':'q';
if(g(f-1,pr)==P||g(f+1,pr)==P)return true;
for(const[d,e]of KD)if(g(f+d,r+e)==N)return true;
for(const[d,e]of AL)if(g(f+d,r+e)==K)return true;
for(const[d,e]of AL){let x=f+d,y=r+e,p;while((p=g(x,y))==='')x+=d,y+=e;if(p==Q||((d&&e)?p==Bi:p==Ro))return true}
return false}
function pg(s){const b=s.b,w=s.t=='w',o=[];
for(let i=0;i<64;i++){const p=b[i];if(!p||isW(p)!=w)continue;const f=i%8,r=i>>3,u=p.toUpperCase();
const add=(x,y)=>{if(!on(x,y))return;const q=b[y*8+x];if(!q||isW(q)!=w)o.push({f:i,t:y*8+x})};
if(u=='N')for(const[d,e]of KD)add(f+d,r+e);
else if(u=='K'){for(const[d,e]of AL)add(f+d,r+e);const h=w?0:56,en=w?'b':'w';
if(i==h+4&&!att(b,i,en)){if(s.c.includes(w?'K':'k')&&!b[h+5]&&!b[h+6]&&!att(b,h+5,en)&&!att(b,h+6,en))o.push({f:i,t:h+6,x:'c'});
if(s.c.includes(w?'Q':'q')&&!b[h+1]&&!b[h+2]&&!b[h+3]&&!att(b,h+3,en)&&!att(b,h+2,en))o.push({f:i,t:h+2,x:'c'})}}
else if(u=='P'){const dr=w?1:-1,y=r+dr,pr=y==(w?7:0)?'q':null;
if(on(f,y)&&!b[y*8+f]){o.push({f:i,t:y*8+f,p:pr});if(r==(w?1:6)&&!b[(y+dr)*8+f])o.push({f:i,t:(y+dr)*8+f,x:'d'})}
for(const d of[-1,1])if(on(f+d,y)){const q=b[y*8+f+d];if(q&&isW(q)!=w)o.push({f:i,t:y*8+f+d,p:pr});else if(!q&&y*8+f+d==s.e)o.push({f:i,t:s.e,x:'e'})}}
else{for(const[d,e]of(u=='B'?DG:u=='R'?OR:AL)){let x=f+d,y=r+e;while(on(x,y)){const q=b[y*8+x];if(!q)o.push({f:i,t:y*8+x});else{if(isW(q)!=w)o.push({f:i,t:y*8+x});break}x+=d;y+=e}}}}
return o}
function mk2(s,m){const b=s.b.slice(),p=b[m.f],w=isW(p);let c=s.c,e=-1;
b[m.t]=m.p?(w?m.p.toUpperCase():m.p):p;b[m.f]='';
if(m.x=='e')b[m.t+(w?-8:8)]='';if(m.x=='d')e=(m.f+m.t)/2;
if(m.x=='c'){if(m.t>m.f){b[m.t-1]=b[m.t+1];b[m.t+1]=''}else{b[m.t+1]=b[m.t-2];b[m.t-2]=''}}
for(const i of[m.f,m.t]){if(i==4)c=c.replace(/[KQ]/g,'');if(i==60)c=c.replace(/[kq]/g,'');if(i==0)c=c.replace('Q','');if(i==7)c=c.replace('K','');if(i==56)c=c.replace('q','');if(i==63)c=c.replace('k','')}
return{b,t:s.t=='w'?'b':'w',c,e}}
function legal(s){const w=s.t=='w',op=w?'b':'w',kc=w?'K':'k';return pg(s).filter(m=>{const n=mk2(s,m);return!att(n.b,n.b.indexOf(kc),op)})}
const chk=s=>att(s.b,s.b.indexOf(s.t=='w'?'K':'k'),s.t=='w'?'b':'w');
function mate1(s){for(const m of legal(s)){const n=mk2(s,m);if(chk(n)&&!legal(n).length)return m}return null}
function ev(s){const V={p:100,n:320,b:330,r:500,q:900,k:0};let v=0;for(let i=0;i<64;i++){const p=s.b[i];if(!p)continue;const u=p.toLowerCase(),w=isW(p),f=i%8,r=i>>3,c=4-(Math.abs(f-3.5)+Math.abs(r-3.5))/2;
const x=V[u]+(u=='n'||u=='b'?c*8:u=='p'?c*4+(w?r:7-r)*6:0);v+=w?x:-x}return v}
function nm(s,d,a,b){if(!d){if(chk(s)&&!legal(s).length)return -99999;return(s.t=='w'?1:-1)*ev(s)}const ls=legal(s);if(!ls.length)return chk(s)?-99999-d:0;
ls.sort((x,y)=>(s.b[y.t]?1:0)-(s.b[x.t]?1:0));
for(const m of ls){const v=-nm(mk2(s,m),d-1,-b,-a);if(v>=b)return b;if(v>a)a=v}return a}
function best(s,L,rnd){const m1=mate1(s);if(m1)return m1;const ls=legal(s);if(rnd&&L==1&&Math.random()<.35)return ls[Math.random()*ls.length|0];
ls.sort(()=>Math.random()-.5);ls.sort((x,y)=>(s.b[y.t]?1:0)-(s.b[x.t]?1:0));
let bm=ls[0],bv=-1e9;for(const m of ls){const n=mk2(s,m);let v;
if(!legal(n).length)v=chk(n)?99999:0;else v=-nm(n,L-1,-1e9,L<3?1e9:-bv)+(L<3?Math.random()*4:0);
if(v>bv){bv=v;bm=m}}return bm}
function cls(s0,m,s1){const k=s1.b.indexOf(s1.t=='w'?'K':'k'),p=s0.b[m.f].toUpperCase(),kf=k%8,kr=k>>3;let nb=0,oc=0;
for(const[d,e]of AL){const x=kf+d,y=kr+e;if(!on(x,y))continue;nb++;const c=s1.b[y*8+x];if(c&&isW(c)==(s1.t=='w'))oc++}
if(p=='N'&&oc==nb)return 'Boʻgʻilgan mat: shoh oʻz donalari bilan oʻralgan, ot zarba berdi.';
if((p=='R'||p=='Q')&&(kr==0||kr==7)&&(m.t>>3)==kr)return 'Orqa qator mati: shoh chekkada, oʻz piyodalari qochishga yoʻl qoʻymadi.';
if(p=='Q')return 'Farzin mati: shoh qochadigan kvadratlar yopildi.';if(p=='R')return 'Rux mati: rux shohni chekkaga qisib qoʻydi.';return 'Mat!'}
function lmHl(){if(gm&&lastM)for(const q of lastM){const k=key(q%8,q>>3);if(!hl[k])hl[k]=0x7a5f1e}}
function glm(f,r){const fr=r*8+f;return legal(E).filter(m=>m.f==fr).map(m=>[m.t%8,m.t>>3])}
function sync(m){for(const k in pcs){S.remove(pcs[k]);delete pcs[k]}pk=sqs.slice();
for(let i=0;i<64;i++){const p=E.b[i];if(!p)continue;const f=i%8,r=i>>3,g=mk(p.toLowerCase(),isW(p)?'w':'b'),q=pos(f,r);g.position.set(q[0],0,q[1]);g.userData.sq=[f,r];g.traverse(o=>{if(o.isMesh)pk.push(o)});S.add(g);pcs[key(f,r)]=g}
ga=null;if(m&&!m2){const g=pcs[key(m.t%8,m.t>>3)],a=pos(m.f%8,m.f>>3),b=pos(m.t%8,m.t>>3);g.position.set(a[0],0,a[1]);ga={g,a,b,t0:performance.now()/1000}}}
function gnew(){gid++;plX=0;plB=false;E={b:SB.slice(),t:'w',c:'KQkq',e:-1};hist=[];lastM=null;busy=false;thk=false;sel=null;tg=[];clm();clr();hn=0;sync(null);
$('ttl').textContent='Robotga qarshi';$('cnt').textContent='· '+LVN[lvl];$('desc').textContent='Siz oq bilan oʻynaysiz. Maqsad — qora shohga mat qilish. Raqib — kompyuter.';say('Oʻyin boshlandi. Maqsad — qora shohga mat qilish. Birinchi yurish sizniki!')}
function gplay(f,r){const fr=sel[1]*8+sel[0],to=r*8+f,m=legal(E).find(x=>x.f==fr&&x.t==to);if(!m)return;
const s0=E;hist.push({s:E,lm:lastM,m});E=mk2(E,m);lastM=[m.f,m.t];desel();hn=0;sync(m);planUpd(m);after(m,true,s0)}
function eng(){busy=thk=true;say('Raqib oʻylamoqda…');const gi=gid;setTimeout(()=>{if(gi!=gid||!gm)return;const s0=E,m=best(E,lvl,true);hist.push({s:E,lm:lastM,m});E=mk2(E,m);lastM=[m.f,m.t];thk=false;clr();lmHl();sync(m);after(m,false,s0)},90)}
function after(m,u,s0){if(!legal(E).length){busy=true;if(chk(E)){const k=E.b.indexOf(E.t=='w'?'K':'k');hl[key(k%8,k>>3)]=0xff2a1a;say((u?'MAT! Gʻalaba. ':'Siz mat boʻldingiz. ')+cls(s0,m,E),u?'ok':'bad')}else say('Pat — durang. Raqibga yurish qoldirmaslik pat beradi.','bad');return}
if(u)eng();else{busy=false;coach()}}
function coach(){let t,c='';if(mate1(E)){t='⚡ Sizda mat bor! Topa olasizmi? («Maslahat» yordam beradi)';c='ok'}else if(chk(E)){t='Shoh! Shohingizni himoya qiling.';c='bad'}else if(mate1({b:E.b,t:'b',c:'',e:-1})){t='⚠ Ehtiyot boʻling: raqib mat qilishga tayyorlanmoqda!';c='bad'}else{t=planMsg()||TIPS[Math.floor(hist.length/2)%TIPS.length];if(t[0]=='⚠')c='bad'}say(t,c)}
function ghint(){if(busy)return;desel();const m1=mate1(E),m=m1||best(E,2,false);hl[key(m.f%8,m.f>>3)]=0xffd24a;
if(hn>0){hl[key(m.t%8,m.t>>3)]=0x5ad1ff;say('Koʻk kvadratga yuring.'+(m1?' Bu — mat!':''))}else say(m1?'Mat bor! Oltin kvadratdagi dona yursin.':'Maslahat: oltin kvadratdagi donani yurgizib koʻring.');hn++}
function gundo(){if(thk||!hist.length)return;const n=E.t=='w'?2:1;if(hist.length<n)return;let h;for(let i=0;i<n;i++)h=hist.pop();E=h.s;lastM=h.lm;busy=false;desel();hn=0;sync(null);say('Yurish qaytarildi.');coach()}
// ===== Reja: raqib kutilmagan yurish qilsa =====
const PL=[{n:'erkin',m:[],d:''},{n:'Skolyar mati',m:['e2e4','f1c4','d1h5','h5f7'],d:'e4 → fil c4 → farzin h5 → farzin f7 da mat.'},{n:'Italyan debyuti',m:['e2e4','g1f3','f1c4','c2c3','d2d4'],d:'e4 → ot f3 → fil c4 → c3 → d4 (markaz va tezkor hujum).'}];
const pq=s=>({f:(+s[1]-1)*8+s.charCodeAt(0)-97,t:(+s[3]-1)*8+s.charCodeAt(2)-97}),sq=i=>'abcdefgh'[i%8]+((i>>3)+1),cap=s=>s[0].toUpperCase()+s.slice(1);
function scoreAll(s,L){return legal(s).map(m=>({m,v:-nm(mk2(s,m),L-1,-1e9,1e9)}))}
function why(s,m){const o=s.t=='w'?'b':'w',n=mk2(s,m),p=s.b[m.f].toUpperCase();if(chk(n)&&!legal(n).length)return 'bu — mat!';if(chk(n))return 'shoh beradi';if(s.b[m.t])return 'dona oladi';if(m.x=='c')return 'shohni qal’aga oladi, rux ishga tushadi';
if(att(s.b,m.f,o)&&!att(n.b,m.t,o))return 'hujum ostidagi donani qutqaradi';if(p!='P'&&p!='K'&&(m.f>>3)==(s.t=='w'?0:7))return 'donani rivojlantiradi';if(p=='P'&&(m.t%8==3||m.t%8==4))return 'markazni egallaydi';return 'pozitsiyani mustahkamlaydi'}
function planUpd(m){const p=PL[plN];if(!p.m.length||plB||plX>=p.m.length)return;const q=pq(p.m[plX]);if(q.f==m.f&&q.t==m.t)plX++;else plB=true}
function planMsg(){const p=PL[plN];if(!p.m.length||plX>=p.m.length)return '';if(plB)return 'Reja oʻzgargan. «Reja» tugmasi bilan yangi yoʻnalishni soʻrang.';
const q=pq(p.m[plX]),m=legal(E).find(x=>x.f==q.f&&x.t==q.t);
if(!m){const pc=E.b[q.f];return '⚠ Raqib rejangizni buzdi: '+(pc?NM[pc.toLowerCase()]+' '+sq(q.t):'rejadagi yurish')+' endi mumkin emas. «Reja» ni bosing.'}
const sc=scoreAll(E,2),bv=Math.max(...sc.map(x=>x.v)),mv=sc.find(x=>x.m.f==m.f&&x.m.t==m.t).v,st=NM[E.b[q.f].toLowerCase()]+' '+sq(q.t);
return mv<bv-150?'⚠ Rejadagi '+st+' endi xavfli. «Reja» ni bosing.':'Reja: keyingi qadam — '+st+'.'}
function ask(){if(!gm||busy)return;if(!hist.length){say('Raqib hali yurmadi — birinchi yurishni siz qiling.');return}
const pv=hist[hist.length-1].s,f=lastM[0],t=lastM[1],pc=pv.b[f],th=[],hg=[];
if(chk(E))th.push('Shoh berdi — avval shohni himoya qiling.');if(mate1({b:E.b,t:'b',c:'',e:-1}))th.push('Mat tahdidi bor!');
for(let i=0;i<64;i++){const p=E.b[i];if(p&&isW(p)&&p!='K'&&att(E.b,i,'b')&&!att(E.b,i,'w'))hg.push(NM[p.toLowerCase()]+' '+sq(i))}
if(hg.length)th.push('Himoyasiz va hujum ostida: '+hg.join(', ')+'.');
let msg='Raqib: '+cap(NM[pc.toLowerCase()])+' '+sq(f)+'→'+sq(t)+(pv.b[t]?' (dona oldi)':'')+'. '+(th.length?th.join(' '):'Jiddiy tahdid yoʻq.')+' ';
const sc=scoreAll(E,2).sort((a,b)=>b.v-a.v),p=PL[plN];let mm=sc[0].m,kept=false;
if(p.m.length&&!plB&&plX<p.m.length){const q=pq(p.m[plX]),x=sc.find(z=>z.m.f==q.f&&z.m.t==q.t);if(x&&x.v>=sc[0].v-150){mm=x.m;kept=true}}
const d=cap(NM[E.b[mm.f].toLowerCase()])+' '+sq(mm.t)+' — '+why(E,mm)+'.';
if(kept)msg+='Rejangiz oʻz kuchida: '+d;else{msg+=(p.m.length?'Reja buzildi, yangi yoʻl: ':'Tavsiya: ')+d;if(p.m.length)plB=true}
desel();hn=0;hl[key(mm.f%8,mm.f>>3)]=0xffd24a;hl[key(mm.t%8,mm.t>>3)]=0x5ad1ff;say(msg)}
$('bpl').onclick=()=>{plN=(plN+1)%PL.length;plX=0;plB=false;$('bpl').textContent='Debyut: '+PL[plN].n;say(PL[plN].m.length?'Reja: '+PL[plN].d:'Reja tanlanmadi — erkin oʻynaysiz.')};
$('bdo').onclick=ask;
const LVN={1:'Oson',2:'Oʻrta',3:'Qiyin'};
(function(){
// ===== Menyu =====
let mode=null,ch=2;
const OV={menu:$('menu'),lvl:$('lvl'),help:$('help')};
function openMenu(w){menuOn=true;for(const k in OV)OV[k].classList.toggle('on',k==w);
const c=$('mcont');c.style.display=mode?'':'none';
if(mode)c.querySelector('small').textContent=mode=='game'?'Robotga qarshi · '+LVN[lvl]:'Mat taktikalari · '+(li+1)+'/'+LS.length}
function closeMenus(){menuOn=false;for(const k in OV)OV[k].classList.remove('on');
cT=((cT%(2*Math.PI))+2*Math.PI)%(2*Math.PI);if(cT>Math.PI)cT-=2*Math.PI;tT=PS[pi][0]}
function setMode(g){gm=g;desel();document.body.classList.toggle('gmode',g);
$('pv').textContent=g?'↶':'‹';$('nx').style.display=g?'none':'';$('gr').style.display=g?'flex':'none';$('gd').style.display=g?'flex':'none'}
function startLessons(){mode='lessons';gid++;thk=false;setMode(false);closeMenus();load(li)}
function startGame(){mode='game';setMode(true);closeMenus();gnew()}
function pickLvl(l){ch=l;document.querySelectorAll('.lv').forEach(e=>e.classList.toggle('sel',+e.dataset.l==l))}
document.querySelectorAll('.lv').forEach(e=>e.onclick=()=>pickLvl(+e.dataset.l));
$('mles').onclick=startLessons;
$('mgame').onclick=()=>{pickLvl(lvl);openMenu('lvl')};
$('lgo').onclick=()=>{lvl=ch;startGame()};
$('lback').onclick=()=>openMenu('menu');
$('mhelp').onclick=()=>openMenu('help');
$('hback').onclick=()=>openMenu('menu');
$('mcont').onclick=closeMenus;
$('gmb').onclick=()=>openMenu('menu');
addEventListener('keydown',e=>{if(e.key=='Escape'&&menuOn&&mode)closeMenus()});
pickLvl(lvl);

// ===== Partiya tahlili =====
const GR=[['Eng yaxshi','',25],['Yaxshi','',90],['Noaniq','?!',220],['Xato','?',450],['Qoʻpol xato','??',1e9]];
const z2=n=>(n<10?'0':'')+n,asc=t=>t.replace(/[ʻʼ’‘]/g,"'");
function stamp(){const d=new Date(),y=d.getFullYear(),mo=z2(d.getMonth()+1),da=z2(d.getDate()),hh=z2(d.getHours()),mi=z2(d.getMinutes());
return{pgn:y+'.'+mo+'.'+da,txt:y+'-'+mo+'-'+da+' '+hh+':'+mi,file:y+mo+da+'-'+hh+mi}}
function san(s,m){const p=s.b[m.f],u=p.toUpperCase(),n=mk2(s,m);let t;
if(m.x=='c')t=m.t>m.f?'O-O':'O-O-O';
else{const cp=!!s.b[m.t]||m.x=='e';
if(u=='P')t=(cp?'abcdefgh'[m.f%8]+'x':'')+sq(m.t)+(m.p?'='+m.p.toUpperCase():'');
else{let dis='';const o=legal(s).filter(x=>x.t==m.t&&x.f!=m.f&&s.b[x.f]==p);
if(o.length){if(!o.some(x=>x.f%8==m.f%8))dis='abcdefgh'[m.f%8];else if(!o.some(x=>(x.f>>3)==(m.f>>3)))dis=''+((m.f>>3)+1);else dis=sq(m.f)}
t=u+dis+(cp?'x':'')+sq(m.t)}}
if(chk(n))t+=legal(n).length?'+':'#';return t}
function resultOf(F){if(!legal(F).length){if(chk(F))return F.t=='b'?'1-0':'0-1';return '1/2-1/2'}return '*'}
function analyze(H,prog,fin){const out=[];let i=0;prog(0,H.length);
(function step(){const t0=performance.now();
while(i<H.length&&performance.now()-t0<30){const h=H[i++];
if(h.s.t!='w'){out.push(null);continue}
const s=h.s,m=h.m,sc=scoreAll(s,2),bv=Math.max(...sc.map(x=>x.v)),cu=sc.find(x=>x.m.f==m.f&&x.m.t==m.t),pv=cu?cu.v:bv;
let bs=sc.find(x=>x.v==bv).m,loss=Math.max(0,bv-pv),g=GR.findIndex(x=>loss<=x[2]),miss=false;
const mm=mate1(s);
if(mm){const n=mk2(s,m);if(!(chk(n)&&!legal(n).length)){miss=true;g=4;bs=mm;loss=Math.max(loss,1000)}}
out.push({g,loss,bs,miss})}
prog(Math.min(i,H.length),H.length);
if(i<H.length)setTimeout(step,0);else fin(out)})()}
function report(H,res,F){const st=stamp(),rz=resultOf(F),sans=H.map(h=>san(h.s,h.m)),cnt=[0,0,0,0,0];
let um=0,bm=0,acc=0;
H.forEach((h,i)=>{if(h.s.t=='w'){um++;cnt[res[i].g]++;acc+=Math.max(0,100-res[i].loss/4)}else bm++});
const mv=i=>(i>>1)+1,sy=i=>res[i]?GR[res[i].g][1]:'',bsn=i=>san(H[i].s,res[i].bs);
const RT={'1-0':'Gʻalaba — siz mat qildingiz','0-1':'Magʻlubiyat — robot sizga mat qildi','1/2-1/2':'Durang (pat)','*':'Partiya tugallanmagan'};
const o=[];
o.push('3D SHAXMAT — PARTIYA TAHLILI','============================','');
o.push('Sana: '+st.txt,'Raqib: Robot ('+LVN[lvl]+' daraja)','Natija: '+RT[rz],'Yurishlar: siz '+um+' ta, robot '+bm+' ta','');
if(um){o.push('SIZNING YURISHLARINGIZ BAHOSI','-----------------------------');
GR.forEach((x,k)=>o.push(x[0]+(x[1]?' ('+x[1]+')':'')+': '+cnt[k]+' ta'));
o.push('Taxminiy aniqlik: '+Math.round(acc/um)+'%','');
const er=[];H.forEach((h,i)=>{if(res[i]&&res[i].g>=2)er.push(i)});er.sort((a,b)=>res[b].loss-res[a].loss);
o.push('ASOSIY XATOLAR','--------------');
if(!er.length)o.push('Jiddiy xato topilmadi. Barakalla!');
er.slice(0,5).forEach(i=>o.push(mv(i)+'-yurish: '+sans[i]+sy(i)+' — '+GR[res[i].g][0]+(res[i].miss?'. Sizda mat bor edi: ':'. Yaxshiroq: ')+bsn(i)));
o.push('')}
o.push('BARCHA YURISHLAR','----------------');
for(let i=0;i<H.length;i+=2){let t=(i/2+1)+'. '+sans[i];
if(res[i]){t+=sy(i)+'  ['+GR[res[i].g][0]+(res[i].g>=2?'; yaxshiroq: '+bsn(i):'')+']'}
if(H[i+1])t+='   |   robot: '+sans[i+1];o.push(t)}
o.push('','Izoh: tahlil telefoningizdagi oddiy dastur bilan, 2 yurish chuqurligida qilingan — natijalar taxminiy. Aniqroq tahlil uchun PGN ni pastdagi saytga qoʻying.','');
o.push('PGN (lichess.org/paste saytiga nusxalab qoʻying)','-------------------------------------------');
const tg=['[Event "3D Shaxmat - Robotga qarshi"]','[Site "?"]','[Date "'+st.pgn+'"]','[Round "-"]','[White "Siz"]','[Black "Robot ('+asc(LVN[lvl])+')"]','[Result "'+rz+'"]'];
let mt=[];H.forEach((h,i)=>{let t=(i%2?'':(i/2+1)+'. ')+sans[i]+sy(i);
if(res[i]&&res[i].g>=2)t+=' {'+asc(GR[res[i].g][0])+'. '+(res[i].miss?'Mat bor edi: ':'Yaxshiroq: ')+bsn(i)+'}';mt.push(t)});
mt.push(rz);
const pg=mt.join(' ').replace(/(.{1,78})(\s|$)/g,'$1\n').trim();
o.push(tg.join('\n'),'',pg,'');
return asc(o.join('\n'))}
function dlFile(name,txt){const bl=new Blob(['﻿'+txt],{type:'text/plain;charset=utf-8'}),u=URL.createObjectURL(bl),a=document.createElement('a');
a.href=u;a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(u)},1500)}
let anb=false;
$('bdl').onclick=()=>{if(anb)return;
if(thk){say('Raqib yurishini tugatishini kuting…','bad');return}
if(!hist.length){say('Tahlil qilish uchun avval kamida bitta yurish qiling.','bad');return}
const H=hist.slice(),F=E,btn=$('bdl'),t0=btn.textContent;anb=true;btn.disabled=true;
analyze(H,(k,n)=>{btn.textContent='Tahlil qilinmoqda… '+k+'/'+n},res=>{
try{dlFile('shaxmat-tahlil-'+stamp().file+'.txt',report(H,res,F));say('Tahlil fayli yuklab olindi. Yuklab olingan fayllar papkasini tekshiring.','ok')}
catch(err){say('Tahlilni saqlab boʻlmadi: '+err.message,'bad')}
finally{anb=false;btn.disabled=false;btn.textContent=t0}})};
})();
load(0);requestAnimationFrame(t=>{last=t*.001;loop(t)});
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(e=>console.warn('SW:',e)));
