/* ================= EDIT EVERYTHING HERE ================= */
const CONFIG={
  herName:"Rabeya",          // her name
  nickname:"Alapi",         // your pet name for her
  myName:"Sabbir Ahmed",
  birthday:"14 December",
  anniversary:"",                // "YYYY-MM-DD" e.g. "2023-02-14". Empty = counter hidden
  youtube:"vOidSFKULt4",       // YouTube video id (plays on first Music tap). Set "" to use mp3/built-in tune
  music:"",                      // mp3 path/URL. Empty = built-in music-box tune
  about:[                        // icon, title, text, accent colour
    {i:"😊",t:"Your Smile",x:"It fixes my worst day in a second.",a:"#f0b3ec"},
    {i:"💖",t:"Your Heart",x:"So kind, so pure, so beautifully yours.",a:"#c9b6ff"},
    {i:"😂",t:"Your Laugh",x:"My favourite sound in the world.",a:"#ffd6b8"},
    {i:"🌸",t:"Your Soul",x:"Warm like sunshine, calm like home.",a:"#f0b3ec"},
    {i:"✨",t:"Just You",x:"Exactly as you are. Never change.",a:"#c9b6ff"}],
  timeline:[                     // photo: "" = placeholder, or "photos/first.jpg"
    {d:"The day we met",t:"First hello",x:"Little did I know my life was about to change.",photo:"photos/first.jpg"},
    {d:"Our first date",t:"Nervous & happy",x:"I still remember every little detail.",photo:"photos/second.jpg"},
    {d:"A special trip",t:"Our adventure",x:"Memories I’ll keep forever.",photo:"photos/third.jpg"},
    {d:"Today",t:"Your birthday 🎂",x:"Celebrating the most precious person in my life.",photo:""}],
  gallery:[{photo:"photos/us.jpg",c:"Us 💕"},{photo:"photos/smiles.jpg",c:"Smiles"},{photo:"photos/adventure.jpg",c:"Adventure"},{photo:"photos/cozy.jpg",c:"Cozy day"},{photo:"photos/sweet.jpg",c:"Sweet moment"},{photo:"photos/forever.jpg",c:"Forever"}],
  reasons:["You make me laugh like no one else","You’re my safest place","Your kindness inspires me","You believe in me","Your hugs fix everything","You’re beautiful inside and out","You make ordinary days special","You’re my best friend","Your smile lights up my world","Because you’re simply you"],
  letterTitle:"To the love of my life… ❤️",
  letter:[
    "To the person who has a special place in my heart, and who makes my world a little more beautiful every single day.",
    "Happy Birthday, my love! 🥹❤️",
    "I don’t think words will ever be enough to explain how much you mean to me. You make my ordinary days feel special, my hardest days feel easier, and my world feel warmer just by being in it.",
    "You are my favourite person, my safest place, and one of the most beautiful parts of my life.",
    "I hope life gives you everything your heart wishes for. I hope you achieve every dream, smile a little brighter, laugh a little louder, and never lose the beautiful soul that makes you who you are.",
    "Thank you for being you. Thank you for existing and making my life more beautiful.",
    "If I could make one wish today, it would be to see you happy every single day.",
    "I love you more than words can ever explain. ❤️",
    "Forever my favourite person. ♾️"],
  promise:"I promise to choose you, every single second.",
  secret:"Psst… you found my secret: I fall for you a little more every day. 🤫"
};
/* ================= END CONFIG ================= */
const $=s=>document.querySelector(s),C=CONFIG,rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)],mob=innerWidth<720;
const ph=e=>"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#f3c9f0'/><stop offset='1' stop-color='#c9b6ff'/></linearGradient></defs><rect width='400' height='300' fill='url(#g)'/><text x='200' y='185' font-size='100' text-anchor='middle'>${e}</text></svg>`);
const im=(p,e)=>p||ph(e);

/* ---- content ---- */
$("#eb").textContent=C.birthday+" · a little something for you";$("#hb").textContent=C.herName;
$("#aT").textContent="Meet "+C.herName;$("#me").textContent=C.myName;
$("#aC").innerHTML=C.about.map(a=>`<div class="tilt glass rv" style="--a:${a.a}"><div class="ic">${a.i}</div><h3>${a.t}</h3><p>${a.x}</p><b class="gl"></b></div>`).join("");
const tl=$("#tl");tl.insertAdjacentHTML("beforeend",C.timeline.map((e,i)=>`<div class="ev glass rv ${i%2?"r":"l"}"><small>${e.d}</small><h3>${e.t}</h3><p>${e.x}</p><img src="${im(e.photo,["👀","🥂","✈️","🎂"][i%4])}" alt="" loading="lazy"></div>`).join(""));
$("#rs").innerHTML=C.reasons.map(r=>`<div class="fl rv"><div class="fi"><div class="fa">♥</div><div class="fb">${r}</div></div></div>`).join("");
$("#rt").textContent=C.reasons.length;
document.querySelectorAll(".fl").forEach(f=>f.onclick=()=>{f.classList.toggle("on");$("#rc").textContent=document.querySelectorAll(".fl.on").length});
$("#lt").innerHTML=`<p style="font-size:1.9rem;color:#b83fb0">${C.letterTitle}</p>`+C.letter.map((p,i)=>`<p style="--i:${i+1}">${p}</p>`).join("")+`<p style="--i:${C.letter.length+1};text-align:right;margin:0">– ${C.myName}</p>`;
document.querySelectorAll(".stg").forEach(g=>[...g.children].forEach((c,i)=>c.style.transitionDelay=i*70+"ms"));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".rv").forEach(e=>io.observe(e));

/* ---- live counter ---- */
(function(){const t0=new Date(C.anniversary).getTime(),box=$("#cnt");
  if(!C.anniversary||isNaN(t0)){box.previousElementSibling.style.display="none";return}
  box.innerHTML=["Days","Hours","Mins","Secs"].map(l=>`<div class="glass"><b>0</b><span>${l}</span></div>`).join("");const b=box.querySelectorAll("b");
  const tk=()=>{let s=Math.max(0,Math.floor((Date.now()-t0)/1000));b[0].textContent=Math.floor(s/86400).toLocaleString();b[1].textContent=Math.floor(s%86400/3600);b[2].textContent=Math.floor(s%3600/60);b[3].textContent=s%60};tk();setInterval(tk,1000)})();

/* ---- tilt cards with glare ---- */
document.querySelectorAll(".tilt").forEach(c=>{
  c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    c.style.transform=`rotateY(${(x-.5)*18}deg) rotateX(${(.5-y)*18}deg)`;c.style.setProperty("--mx",x*100+"%");c.style.setProperty("--my",y*100+"%")});
  const rs=()=>c.style.transform="";c.addEventListener("pointerleave",rs);c.addEventListener("pointerup",()=>setTimeout(rs,500))});

/* ---- 3D gallery with inertia ---- */
(function(){const ring=$("#ring"),n=C.gallery.length,R=Math.round(80/Math.tan(Math.PI/n))+70;
  ring.innerHTML=C.gallery.map((g,i)=>`<div class="pol" style="transform:rotateY(${i*360/n}deg) translateZ(${R}px) rotateZ(${i%2?2:-2}deg)"><img src="${im(g.photo,["💕","😊","🌸","☕","🎀","♾️"][i%6])}" alt=""><span>${g.c}</span></div>`).join("");
  let a=0,v=.2,d=false,lx=0;const st=$("#stage");
  st.addEventListener("pointerdown",e=>{d=true;lx=e.clientX;st.setPointerCapture(e.pointerId)});
  st.addEventListener("pointermove",e=>{if(d){v=(e.clientX-lx)*.35;a+=v;lx=e.clientX}});
  st.addEventListener("pointerup",()=>d=false);
  (function f(){if(!d){a+=v;v+=((v>0?.2:-.2)-v)*.02}ring.style.transform=`rotateY(${a}deg)`;requestAnimationFrame(f)})()})();

/* ---- envelope ---- */
$("#env").onclick=function(){if(this.classList.contains("open"))return;this.classList.add("open");setTimeout(()=>$("#letter").classList.add("show"),900)};

/* ---- music ---- */
(function(){let on=false,au,ctx,tm;const m=$("#music");
  const seq=[[0,.75],[0,.25],[2,1],[0,1],[5,1],[4,2],[0,.75],[0,.25],[2,1],[0,1],[7,1],[5,2],[0,.75],[0,.25],[12,1],[9,1],[5,1],[4,1],[2,2],[10,.75],[10,.25],[9,1],[5,1],[7,1],[5,2]];
  let yf;function yt(p){if(yf){yf.remove();yf=null}if(!p)return;const id=C.youtube;yf=document.createElement("iframe");yf.allow="autoplay";yf.setAttribute("aria-hidden","true");yf.style.cssText="position:fixed;width:2px;height:2px;opacity:0;pointer-events:none;border:0;bottom:0;left:0";yf.src="https://www.youtube-nocookie.com/embed/"+id+"?autoplay=1&loop=1&playlist="+id+"&playsinline=1";document.body.appendChild(yf)}
  function tune(){let t=ctx.currentTime+.1;seq.forEach(([s,d])=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type="triangle";o.frequency.value=261.63*Math.pow(2,s/12);o.connect(g);g.connect(ctx.destination);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.22,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d*.55);o.start(t);o.stop(t+d*.6);t+=d*.55});return t-ctx.currentTime}
  m.onclick=()=>{on=!on;m.classList.toggle("on",on);$("#mt").textContent=on?"Playing":"Music";if(C.youtube){yt(on);return}
    if(C.music){au=au||Object.assign(new Audio(C.music),{loop:true});on?au.play().catch(()=>{}):au.pause();return}
    if(on){ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();ctx.resume();const L=tune();tm=setInterval(tune,(L+1.5)*1000)}else{clearInterval(tm);ctx&&ctx.suspend()}}})();

/* ---- typewriter ---- */
function type(el,txt,sp=65){let i=0;(function f(){el.textContent=txt.slice(0,i++);if(i<=txt.length)setTimeout(f,sp)})()}

/* ================= HERO 3D SCENE ================= */
(function(){
  const hero=$("#hero"),cv=$("#c"),R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:!mob});
  R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
  R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.15;R.outputEncoding=THREE.sRGBEncoding;
  const S=new THREE.Scene(),Cam=new THREE.PerspectiveCamera(38,1,.1,100);
  S.add(new THREE.HemisphereLight(0xfff1f5,0xd9c8f5,.95));
  const key=new THREE.DirectionalLight(0xfff0e0,1.15);key.position.set(4,8,6);key.castShadow=true;key.shadow.mapSize.set(mob?512:1024,mob?512:1024);
  Object.assign(key.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:1,far:25});key.shadow.bias=-.0006;S.add(key);
  const rim=new THREE.DirectionalLight(0xb9a2f0,.8);rim.position.set(-6,3,-4);S.add(rim);
  const cl=new THREE.PointLight(0xffb45c,1.6,7);cl.position.set(0,1.9,.3);S.add(cl);
  const tex=(w,fn,rep)=>{const c=document.createElement("canvas");c.width=c.height=w;fn(c.getContext("2d"),w);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,1)}return t};
  const sponge=tex(256,(x,w)=>{x.fillStyle="#ffd9b0";x.fillRect(0,0,w,w);for(let i=0;i<3000;i++){x.fillStyle=`rgba(${170+Math.random()*50|0},${110+Math.random()*50|0},60,${Math.random()*.22})`;x.fillRect(Math.random()*w,Math.random()*w,2,2)}},4);
  const bump=tex(128,(x,w)=>{for(let i=0;i<900;i++){const g=Math.random()*255|0;x.fillStyle=`rgb(${g},${g},${g})`;x.fillRect(Math.random()*w,Math.random()*w,3,3)}});
  const glowT=tex(128,(x,w)=>{const g=x.createRadialGradient(w/2,w/2,2,w/2,w/2,w/2);g.addColorStop(0,"rgba(255,255,235,1)");g.addColorStop(.22,"rgba(255,214,110,.95)");g.addColorStop(.55,"rgba(255,140,40,.35)");g.addColorStop(1,"rgba(255,100,20,0)");x.fillStyle=g;x.fillRect(0,0,w,w)});
  const smokeT=tex(64,(x,w)=>{const g=x.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);g.addColorStop(0,"rgba(120,100,120,.4)");g.addColorStop(1,"rgba(120,100,120,0)");x.fillStyle=g;x.fillRect(0,0,w,w)});
  const bokT=tex(64,(x,w)=>{const g=x.createRadialGradient(w/2,w/2,w*.3,w/2,w/2,w/2);g.addColorStop(0,"rgba(255,255,255,.9)");g.addColorStop(.85,"rgba(255,255,255,.6)");g.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=g;x.fillRect(0,0,w,w)});
  const P=(c,r=.5,o={})=>new THREE.MeshPhysicalMaterial(Object.assign({color:c,roughness:r,metalness:0},o));
  const cream=P(0xfff6f0,.5,{bumpMap:bump,bumpScale:.4,clearcoat:.3}),pinkF=P(0xe89be6,.35,{clearcoat:.8,clearcoatRoughness:.2}),spM=new THREE.MeshStandardMaterial({map:sponge,roughness:.85});
  const cake=new THREE.Group();cake.position.y=-1.5;S.add(cake);
  const M=(g,m,x,y,z,sh=true)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=sh;o.receiveShadow=true;cake.add(o);return o};
  M(new THREE.CylinderGeometry(2.6,2.45,.14,64),P(0xffffff,.2,{clearcoat:1}),0,.07,0);
  const seg=mob?28:40;
  function tier(r,H,y0){let y=y0;for(let i=0;i<3;i++){const s=H*.26,f=H*.0733;M(new THREE.CylinderGeometry(r,r,s,seg),spM,0,y+s/2,0);y+=s;M(new THREE.CylinderGeometry(r+.03,r+.03,f,seg),cream,0,y+f/2,0);y+=f}
    M(new THREE.CylinderGeometry(r+.05,r+.05,.08,seg),pinkF,0,y+.04,0);const top=y+.08,n=Math.round(r*10);
    for(let i=0;i<n;i++){const a=i/n*6.283,L=rnd(.18,.55)*(i%2?1:.6);const x=Math.cos(a)*(r+.05),z=Math.sin(a)*(r+.05);
      M(new THREE.CylinderGeometry(.08,.08,L,10),pinkF,x,top-.04-L/2,z,false);M(new THREE.SphereGeometry(.08,12,12),pinkF,x,top-.04-L,z,false)}
    for(let i=0;i<n*2;i++){const a=i/(n*2)*6.283;M(new THREE.SphereGeometry(.075,10,10),cream,Math.cos(a)*(r+.02),top+.04,Math.sin(a)*(r+.02),false)}
    return top+.08}
  const t1=tier(1.9,1,.14),t2=tier(1.2,.85,t1);
  /* berries + sprinkles on lower tier */
  const sp=[0xe58ae0,0xb9a2f0,0xffd34d,0xffffff,0x8fd3ff];
  for(let i=0;i<(mob?30:55);i++){const a=rnd(0,6.283),r=rnd(1.4,1.75),o=M(new THREE.CylinderGeometry(.018,.018,.1,6),P(pick(sp),.5),Math.cos(a)*r,t1+.03,Math.sin(a)*r,false);o.rotation.set(1.57,0,rnd(0,3))}
  [[0,0xd81b4a,.17],[1.4,0xd81b4a,.17],[2.4,0x4a5fc1,.12],[3.4,0xd81b4a,.17],[4.4,0x4a5fc1,.12],[5.3,0xd81b4a,.17]].forEach(([a,c,s])=>{const o=M(new THREE.SphereGeometry(s,16,16),P(c,.3,{clearcoat:1}),Math.cos(a)*1.55,t1+s*.8,Math.sin(a)*1.55);o.scale.y=1.15});
  /* candles */
  const flames=[],cands=[];
  for(let i=0;i<5;i++){const a=i/5*6.283+.3,x=Math.cos(a)*.62,z=Math.sin(a)*.62;
    M(new THREE.CylinderGeometry(.07,.07,.55,14),P(i%2?0xb9a2f0:0xffffff,.4),x,t2+.275,z);
    M(new THREE.CylinderGeometry(.01,.01,.1,6),P(0x333333),x,t2+.6,z,false);
    const f=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));f.scale.set(.5,.78,1);f.position.set(x,t2+.82,z);cake.add(f);flames.push(f);cands.push([x,t2+.7,z])}
  cl.position.set(0,t2+.9,.3);cl.position.y+=cake.position.y;
  const hit=new THREE.Mesh(new THREE.CylinderGeometry(2.6,2.6,3.6,12),new THREE.MeshBasicMaterial({visible:false}));hit.position.y=1.7;cake.add(hit);
  const gnd=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.ShadowMaterial({opacity:.2}));gnd.rotation.x=-1.5708;gnd.position.y=cake.position.y-.01;gnd.receiveShadow=true;S.add(gnd);
  /* bokeh */
  const NB=mob?30:60,bp=new Float32Array(NB*3),bc=new Float32Array(NB*3),bpal=[[1,.6,.75],[.75,.65,.95],[1,.82,.68],[1,.9,.7]];
  for(let i=0;i<NB;i++){bp.set([rnd(-10,10),rnd(-6,6),rnd(-9,-2)],i*3);bc.set(pick(bpal),i*3)}
  const bg=new THREE.BufferGeometry();bg.setAttribute("position",new THREE.BufferAttribute(bp,3));bg.setAttribute("color",new THREE.BufferAttribute(bc,3));
  S.add(new THREE.Points(bg,new THREE.PointsMaterial({size:1.1,map:bokT,vertexColors:true,transparent:true,opacity:.4,depthWrite:false})));
  /* floaters */
  const F=[],hs=new THREE.Shape();
  hs.moveTo(.25,.25);hs.bezierCurveTo(.25,.25,.2,0,0,0);hs.bezierCurveTo(-.3,0,-.3,.35,-.3,.35);hs.bezierCurveTo(-.3,.55,-.15,.77,.25,.95);hs.bezierCurveTo(.6,.77,.8,.55,.8,.35);hs.bezierCurveTo(.8,.35,.8,0,.5,0);hs.bezierCurveTo(.35,0,.25,.25,.25,.25);
  const hg=new THREE.ExtrudeGeometry(hs,{depth:.18,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:3});hg.translate(-.25,-.5,0);
  const pal=[0xe58ae0,0xb9a2f0,0xffc9a8,0xd36bd0,0x9fd0ff,0xffe08a];
  const side=()=>(Math.random()<.5?-1:1)*rnd(mob?1.6:3.2,mob?3.6:8.5);
  const put=(m,vy,sc,wide)=>{m.position.set(wide?rnd(-8,8):side(),rnd(-6,6),rnd(-6,1));m.scale.setScalar(sc);S.add(m);F.push({m,vy,ph:rnd(0,6),rs:rnd(-.02,.02)})};
  const nb=mob?4:7;
  for(let i=0;i<nb;i++){const g=new THREE.Group(),c=pick(pal),mt=P(c,.25,{clearcoat:1,clearcoatRoughness:.1});
    const b=new THREE.Mesh(new THREE.SphereGeometry(.5,32,32),mt);b.scale.y=1.22;g.add(b);
    const k=new THREE.Mesh(new THREE.ConeGeometry(.09,.16,12),mt);k.position.y=-.68;k.rotation.x=Math.PI;g.add(k);
    const cu=new THREE.QuadraticBezierCurve3(new THREE.Vector3(0,-.75,0),new THREE.Vector3(.2,-1.3,0),new THREE.Vector3(-.1,-2,0));
    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(cu.getPoints(10)),new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.7})));put(g,rnd(.006,.013),rnd(.9,1.3))}
  for(let i=0;i<(mob?4:7);i++)put(new THREE.Mesh(hg,P(pick(pal),.3,{clearcoat:1})),rnd(.005,.011),rnd(.55,.95));
  for(let i=0;i<(mob?4:8);i++)put(new THREE.Mesh(new THREE.OctahedronGeometry(.2),new THREE.MeshStandardMaterial({color:0xffd34d,emissive:0xffb300,emissiveIntensity:.5,roughness:.3})),rnd(.004,.01),rnd(.6,1.1));
  const cg=new THREE.PlaneGeometry(.16,.1);
  for(let i=0;i<(mob?16:30);i++)put(new THREE.Mesh(cg,new THREE.MeshStandardMaterial({color:pick(pal),side:THREE.DoubleSide,roughness:.5})),-rnd(.008,.018),1,true);
  /* burst + smoke */
  const B=[],SM=[];let out=false;
  function burst(){const n=mob?90:150;for(let i=0;i<n;i++){const m=new THREE.Mesh(cg,new THREE.MeshStandardMaterial({color:pick(pal.concat(0xffd34d)),side:THREE.DoubleSide,roughness:.5}));
    m.position.set(rnd(-.6,.6),t2+cake.position.y+.8,rnd(-.4,.6));m.scale.setScalar(rnd(.8,1.6));S.add(m);B.push({m,v:new THREE.Vector3(rnd(-.12,.12),rnd(.12,.32),rnd(-.05,.12)),s:new THREE.Vector3(rnd(-.2,.2),rnd(-.2,.2),rnd(-.2,.2)),l:260})}}
  function smoke(){cands.forEach(([x,y,z])=>{for(let i=0;i<3;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:smokeT,transparent:true,depthWrite:false,opacity:.8}));s.position.set(x+rnd(-.03,.03),y+cake.position.y+.2+i*.15,z);s.scale.setScalar(.25);S.add(s);SM.push({s,l:120+i*20,m:120+i*20})}})}
  function blow(){if(out)return;out=true;burst();smoke();$("#hint").style.display="none";type($("#hb"),"Happy Birthday, "+C.herName+"!");
    setTimeout(()=>{const h=$("#hint");h.style.display="inline-block";h.textContent="Wishing you the happiest day, "+C.nickname+" 💖"},3200)}
  const ray=new THREE.Raycaster(),mv=new THREE.Vector2();
  const aim=e=>{const r=cv.getBoundingClientRect();mv.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(mv,Cam);return ray.intersectObject(hit).length>0};
  cv.addEventListener("pointerdown",e=>{if(aim(e))blow()});
  cv.addEventListener("pointermove",e=>{cv.style.cursor=!out&&aim(e)?"pointer":"default";px=e.clientX/innerWidth-.5});
  let px=0,vis=true,bz=10;
  new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(hero);
  function size(){const w=hero.clientWidth,h=hero.clientHeight;R.setSize(w,h,false);Cam.aspect=w/h;bz=Math.max(10,3.1/(Math.tan(.3316)*Cam.aspect));Cam.updateProjectionMatrix()}
  addEventListener("resize",size);size();
  const clock=new THREE.Clock();let t=0;
  (function loop(){requestAnimationFrame(loop);const dt=Math.min(clock.getDelta(),.05)*60;if(!vis||document.hidden)return;t+=.016*dt;
    const sc=Math.min(scrollY/innerHeight,1);
    Cam.position.set(px*1.2,2.6+sc*1.5,bz+sc*5);Cam.lookAt(px*.3,.9,0);
    cake.rotation.y+=.0035*dt+(out?0:0);
    flames.forEach((f,i)=>{const k=out?0:1;f.material.opacity+=(k-f.material.opacity)*.25*dt;const fl=1+Math.sin(t*14+i*2)*.08+Math.sin(t*23+i)*.05;f.scale.set(.5*fl,.78*fl*(1+Math.sin(t*9+i)*.06),1)});
    cl.intensity=out?cl.intensity*Math.pow(.9,dt):1.5+Math.sin(t*12)*.15+Math.sin(t*19)*.1;
    F.forEach(o=>{const m=o.m;m.position.y+=o.vy*dt;m.position.x+=Math.sin(t+o.ph)*.004*dt;m.rotation.y+=o.rs*dt;m.rotation.z+=o.rs*.6*dt;if(o.vy>0&&m.position.y>7)m.position.y=-7;if(o.vy<0&&m.position.y<-7)m.position.y=7});
    const a=bg.attributes.position;for(let i=0;i<NB;i++){let y=a.getY(i)+.003*dt;if(y>6.5)y=-6.5;a.setY(i,y)}a.needsUpdate=true;
    for(let i=B.length-1;i>=0;i--){const b=B[i];b.v.y-=.0045*dt;b.v.multiplyScalar(Math.pow(.992,dt));b.m.position.addScaledVector(b.v,dt);b.m.rotation.x+=b.s.x*dt;b.m.rotation.y+=b.s.y*dt;b.m.rotation.z+=b.s.z*dt;if(--b.l<40)b.m.scale.multiplyScalar(.93);if(b.l<0){S.remove(b.m);b.m.material.dispose();B.splice(i,1)}}
    for(let i=SM.length-1;i>=0;i--){const o=SM[i];o.s.position.y+=.012*dt;o.s.position.x+=Math.sin(t*3+i)*.002;o.s.scale.addScalar(.006*dt);o.s.material.opacity=Math.max(0,o.l/o.m);if(--o.l<0){S.remove(o.s);o.s.material.dispose();SM.splice(i,1)}}
    R.render(S,Cam)})();
})();

/* ================= SURPRISE: fireworks ================= */
const FW=(function(){
  const cv=$("#fw"),x=cv.getContext("2d");let P=[],run=false,end=0,W,H;const dpr=Math.min(devicePixelRatio,2),hues=[310,295,280,325,45,300];
  function rs(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}addEventListener("resize",rs);rs();
  function boom(cx,cy,heart){const h=pick(hues),n=heart?60:46;
    for(let i=0;i<n;i++){let vx,vy;if(heart){const t=i/n*6.283;vx=16*Math.pow(Math.sin(t),3)*.2;vy=-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*.2}else{const a=rnd(0,6.283),s=rnd(1,5.5);vx=Math.cos(a)*s;vy=Math.sin(a)*s}
      P.push({x:cx,y:cy,vx,vy,l:rnd(60,90),m:90,h:h+rnd(-15,15),k:0,f:heart?.965:.975})}start()}
  function petal(){P.push({x:rnd(0,W),y:-20,vx:rnd(-.5,.5),vy:rnd(1,2.5),l:500,m:500,h:pick(hues),k:1,s:rnd(12,26),ph:rnd(0,6)})}
  function start(){if(!run){run=true;loop()}}
  function loop(){if(!run)return;x.globalCompositeOperation="destination-out";x.fillStyle="rgba(0,0,0,.22)";x.fillRect(0,0,W,H);x.globalCompositeOperation="source-over";
    if(Date.now()<end&&Math.random()<.18)petal();
    P=P.filter(p=>p.l>0);for(const p of P){p.l--;if(p.k){p.y+=p.vy;p.x+=p.vx+Math.sin(p.l/30+p.ph)*.8;x.font=p.s+"px serif";x.fillStyle=`hsla(${p.h},90%,62%,.9)`;x.fillText("♥",p.x,p.y)}
      else{p.vx*=p.f;p.vy=p.vy*p.f+.03;p.x+=p.vx;p.y+=p.vy;x.fillStyle=`hsla(${p.h},95%,62%,${Math.min(1,p.l/30)})`;x.beginPath();x.arc(p.x,p.y,2.2,0,6.283);x.fill()}}
    if(!P.length&&Date.now()>=end){run=false;x.clearRect(0,0,W,H);return}requestAnimationFrame(loop)}
  return{boom,start,go(ms){end=Date.now()+ms;start()},fire(){const L=Math.random()<.4;boom(rnd(W*.15,W*.85),rnd(H*.15,H*.5),L)}}})();
$("#sb").onclick=function(){FW.go(10000);FW.boom(innerWidth/2,innerHeight*.35,true);let n=0;const iv=setInterval(()=>{FW.fire();if(++n>14)clearInterval(iv)},650);
  $("#final").innerHTML=`<h3>I love you, ${C.herName} ❤️</h3><p style="font-size:1.15rem;color:#e4d4f5;margin:0">${C.promise}<br><b style="color:#f0b3ec">– ${C.myName}</b></p>`;
  setTimeout(()=>$("#final").classList.add("show"),200);this.textContent="Happy Birthday! 🎂";this.style.animation="none"};
for(let i=0;i<40;i++){const s=document.createElement("span");s.className="st";s.textContent="✦";s.style.cssText=`left:${rnd(0,100)}%;top:${rnd(0,100)}%;font-size:${rnd(6,14)}px;animation-delay:${rnd(0,3)}s;animation-duration:${rnd(2,5)}s`;$("#night").appendChild(s)}

/* ---- footer easter egg ---- */
$("#heart").onclick=()=>{$("#secret").textContent=C.secret;$("#secret").classList.add("show");FW.go(2500);FW.boom(innerWidth/2,innerHeight*.6,true)};

/* ---- scroll progress + timeline fill ---- */
function onS(){const h=document.documentElement.scrollHeight-innerHeight;$("#bar").style.width=(scrollY/h*100)+"%";const r=tl.getBoundingClientRect();tl.style.setProperty("--p",Math.max(0,Math.min(1,(innerHeight*.6-r.top)/r.height)))}
addEventListener("scroll",onS,{passive:true});onS();

/* ---- cursor ring + heart trail (desktop) ---- */
if(matchMedia("(pointer:fine)").matches){const cu=$("#cur");let tx=0,ty=0,cx=0,cy=0,last=0;
  addEventListener("mousemove",e=>{tx=e.clientX;ty=e.clientY;cu.style.opacity=1;const n=Date.now();if(n-last>55){last=n;const h=document.createElement("span");h.className="tr";h.textContent="♥";h.style.left=tx+"px";h.style.top=ty+"px";document.body.appendChild(h);setTimeout(()=>h.remove(),900)}});
  document.addEventListener("mouseover",e=>cu.classList.toggle("h",!!e.target.closest("button,.tilt,.fl,#env,#c")));
  (function f(){cx+=(tx-cx)*.18;cy+=(ty-cy)*.18;cu.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(f)})()}

/* ---- loader ---- */
(function(){let n=0;const lh=$("#lh"),lp=$("#lp"),iv=setInterval(()=>{n+=2;lh.style.backgroundPosition="0 "+Math.min(n,100)+"%";lp.textContent=Math.min(n,100)+"%";
  if(n>=100){clearInterval(iv);setTimeout(()=>{$("#load").classList.add("x");document.body.classList.add("ready")},350)}},38)})();
