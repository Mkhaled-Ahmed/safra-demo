gsap.registerPlugin(ScrollTrigger);
const $=s=>document.querySelector(s);
// loader
let n=0;const lc=$('#lc'),bar=$('#load i');
const t=setInterval(()=>{n+=Math.ceil(Math.random()*9);if(n>=100){n=100;clearInterval(t);gsap.to('#load',{yPercent:-100,duration:.9,ease:'power4.inOut',delay:.2,onComplete:()=>{$('#load').remove();intro()}})}lc.textContent=n.toLocaleString('ar-EG');bar.style.width=n+'%'},40);
function intro(){gsap.from('#big span',{yPercent:60,opacity:0,duration:1.6,ease:'expo.out'});gsap.from('#cap1',{opacity:0,y:30,duration:1.2,delay:.7})}
// cursor
const cur=$('#cur');addEventListener('mousemove',e=>gsap.to(cur,{x:e.clientX,y:e.clientY,duration:.25,ease:'power3.out'}));
document.querySelectorAll('a,button,.fr,input').forEach(e=>{e.addEventListener('mouseenter',()=>cur.classList.add('big'));e.addEventListener('mouseleave',()=>cur.classList.remove('big'))});
const pin=(id,end)=>({trigger:id,start:'top top',end:end||'+=140%',scrub:.8,pin:true,anticipatePin:1});
// ch1: camera pushes through the table, title swallows the screen
gsap.timeline({scrollTrigger:pin('#s1 .pin','+=200%')}).to('#mood',{scale:2.6,duration:1,ease:'none'},0).to('#big',{scale:5,opacity:0,duration:.8,ease:'power2.in'},0).to('#cap1',{opacity:0,y:-40,duration:.2},0).to('.hint',{opacity:0,duration:.1},0);
// ch2: camera flies through floating frames (translateZ scrub)
gsap.timeline({scrollTrigger:pin('#s2 .pin','+=260%')}).fromTo('#world',{z:0},{z:3300,ease:'none',duration:1},0).fromTo('#h2a',{xPercent:20,opacity:0},{xPercent:-30,opacity:1,ease:'none',duration:1},0).from('#t2',{opacity:0,y:40,duration:.1},.05);
// ch3: ember glow swells, grill photo irises open, plate spins up
const t3=gsap.timeline({scrollTrigger:pin('#s3 .pin','+=180%')});
t3.fromTo('#glow',{scale:.6,opacity:.6},{scale:1.6,opacity:1,duration:.7,ease:'power2.in'},0).to('#rv',{clipPath:'circle(75% at 50% 55%)',duration:.7,ease:'power1.inOut'},.05)
 .from('#h3',{scale:.5,opacity:0,duration:.2},0).to('#h3',{scale:1.5,duration:1,ease:'none'},.2)
 .from('#pg',{scale:.2,rotate:-200,opacity:0,duration:.5},.15).to('#pg',{rotate:60,scale:1.12,duration:.5},1.1).from('#t3',{opacity:0,y:40,duration:.3},.9);
// ch4: ring of plates orbits with scroll
gsap.timeline({scrollTrigger:pin('#s4 .pin','+=220%')}).fromTo('#ring',{rotationY:0},{rotationY:-300,ease:'none',duration:1},0).from('#ring',{scale:.3,opacity:0,duration:.15},0).from('#h4',{opacity:0,scale:.7,duration:.2},0).to('#h4',{xPercent:-20,duration:1,ease:'none'},0);
// ch5: bill drops in
gsap.timeline({scrollTrigger:{trigger:'#s5 .pin',start:'top 70%',end:'top 10%',scrub:.8}}).from('#bill',{yPercent:-120,rotate:12,opacity:0,duration:1}).from('#h5',{xPercent:-40,opacity:0,duration:1},0);
// chapter rail
const R=[...document.querySelectorAll('#rail a')];['#s1','#s2','#s3','#s4','#s5'].forEach((s,i)=>ScrollTrigger.create({trigger:s,start:'top 55%',end:'bottom 45%',onToggle:x=>x.isActive&&R.forEach((a,k)=>a.classList.toggle('on',k===i))}));
// hover on plates: lift
document.querySelectorAll('.pl').forEach(p=>{p.addEventListener('mousemove',e=>{const r=p.getBoundingClientRect();gsap.to(p.querySelector('img'),{rotateY:((e.clientX-r.left)/r.width-.5)*30,rotateX:-((e.clientY-r.top)/r.height-.5)*30,scale:1.06,duration:.4})});p.addEventListener('mouseleave',()=>gsap.to(p.querySelector('img'),{rotateX:0,rotateY:0,scale:1,duration:.6}))});
$('#form').addEventListener('submit',e=>{e.preventDefault();const bad=[...e.target.querySelectorAll('[required]')].some(i=>!i.value);$('#msg').textContent=bad?'كمّل البيانات من فضلك':'تم (نموذج تجريبي، مفيش إرسال حقيقي)'});

// split-line (word) reveals
document.querySelectorAll('.txt,.cap').forEach(el=>{const w=el.textContent.trim().split(/\s+/);el.innerHTML=w.map(x=>'<span class="wd"><i>'+x+'</i></span>').join(' ');
 gsap.from(el.querySelectorAll('i'),{yPercent:110,opacity:0,duration:.9,stagger:.05,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 92%',toggleActions:'play none none reverse'}})});
// page transition: sweep panel on rail links
const sw=document.createElement('div');sw.id='sw';document.body.appendChild(sw);
document.querySelectorAll('#rail a,.lg').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const to=document.querySelector(a.getAttribute('href'));
 gsap.timeline().set(sw,{xPercent:100,display:'block'}).to(sw,{xPercent:0,duration:.55,ease:'power4.inOut'}).add(()=>{window.scrollTo(0,to.getBoundingClientRect().top+scrollY);ScrollTrigger.update()}).to(sw,{xPercent:-100,duration:.55,ease:'power4.inOut'}).set(sw,{display:'none'})}));
// WebGL candle light + heat haze overlay (quarter-res, paused when hidden)
(function(){const cv=document.getElementById('gl');if(!cv)return;const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true});if(!gl){cv.remove();return}
 const vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
 const fs=`precision mediump float;uniform vec2 r;uniform float t;uniform vec2 m;uniform float s;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){vec2 uv=gl_FragCoord.xy/r;
  float fl=.85+.15*n(vec2(t*6.,1.))+.1*n(vec2(t*13.,5.));
  float d=distance(uv,m);float glow=smoothstep(.55,0.,d)*fl;
  float haze=n(vec2(uv.x*6.,uv.y*3.-t*1.4))*n(vec2(uv.x*14.,uv.y*8.-t*2.2));
  haze*=smoothstep(.2,.9,uv.y)*.25;
  vec3 c=vec3(1.,.42,.08)*(glow*.28+haze*s);
  gl_FragColor=vec4(c,(glow*.28+haze*s));}`;
 const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
 const pr=gl.createProgram();gl.attachShader(pr,mk(gl.VERTEX_SHADER,vs));gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const loc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 const U=k=>gl.getUniformLocation(pr,k);let mx=.5,my=.5,tx=.5,ty=.5;addEventListener('mousemove',e=>{tx=e.clientX/innerWidth;ty=1-e.clientY/innerHeight});
 function rs(){cv.width=innerWidth>>2;cv.height=innerHeight>>2;gl.viewport(0,0,cv.width,cv.height)}rs();addEventListener('resize',rs);
 let on=true;document.addEventListener('visibilitychange',()=>{on=!document.hidden;if(on)f()});
 function f(t0){if(!on)return;const t=(performance.now())/1000;mx+=(tx-mx)*.06;my+=(ty-my)*.06;const sc=scrollY/innerHeight;gl.uniform2f(U('r'),cv.width,cv.height);gl.uniform1f(U('t'),t);gl.uniform2f(U('m'),mx,my);gl.uniform1f(U('s'),1.+Math.min(sc/6,1.2));gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);requestAnimationFrame(f)}f()})();

// candle-light reveal on the hero: the cursor (or an auto candle) lights the table, with a lagging trail
(function(){const L=document.getElementById('lit');if(!L)return;const P=[{x:50,y:60},{x:50,y:60},{x:50,y:60}];let tx=50,ty=60,auto=true;const t0=performance.now();
 addEventListener('mousemove',e=>{auto=false;tx=e.clientX/innerWidth*100;ty=e.clientY/innerHeight*100});
 gsap.ticker.add(()=>{if(scrollY>innerHeight*2)return;const t=(performance.now()-t0)/1000;if(auto){tx=50+36*Math.sin(t*.8);ty=62+12*Math.sin(t*1.5)}
  [.14,.07,.035].forEach((k,i)=>{const p=P[i],s=i?P[i-1]:{x:tx,y:ty};p.x+=(s.x-p.x)*k*2;p.y+=(s.y-p.y)*k*2;L.style.setProperty('--x'+(i+1),p.x+'%');L.style.setProperty('--y'+(i+1),p.y+'%')})})})();
// marquee drifts with scroll velocity
(function(){const mt=document.querySelector('.mt');let x=0,last=scrollY;gsap.ticker.add(()=>{const v=scrollY-last;last=scrollY;x-=1.2+Math.abs(v)*.6;const w=mt.scrollWidth/2;if(x<-w)x+=w;mt.style.transform='translateX('+(-x%w)+'px)'})})();
