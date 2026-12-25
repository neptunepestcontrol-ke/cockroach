// Festive theme. Self-contained and removable: delete the one <script> line that loads this file.
// Shows from 1 December to 6 January by itself. Add ?festive=1 or ?festive=0 to the page address to force it on or off.
(function(){
var s=document.currentScript,base=s&&s.src?s.src.replace(/festive\.js.*$/,""):"assets/festive/";
var d=new Date(),on=d.getMonth()===11||(d.getMonth()===0&&d.getDate()<=6),q=/[?&]festive=(0|1)/.exec(location.search);
if(q)on=q[1]==="1";
if(window.NEPTUNE&&window.NEPTUNE.festive===false)on=false;
if(!on)return;
var l=document.createElement("link");l.rel="stylesheet";l.href=base+"festive.css";document.head.appendChild(l);
var f=document.createElement("link");f.rel="stylesheet";f.href="https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap";document.head.appendChild(f);
document.documentElement.classList.add("fest");
var SLEIGH='<svg viewBox="0 0 170 50" width="170" height="50" aria-hidden="true"><g fill="#24432d" stroke="#24432d" stroke-linecap="round" stroke-linejoin="round">'
+'<path d="M6 40Q1 39 4 35H38Q46 35 47 27" fill="none" stroke-width="2.5"/><path d="M13 33V38M33 33V38" stroke-width="2"/><path d="M7 21H37L35 33H11Z" stroke-width="1"/>'
+'<path d="M47 27L72 27M72 27L108 27" fill="none" stroke-width="1"/>'
+'<g id="rd"><ellipse cx="86" cy="26" rx="12" ry="6" stroke-width="1"/><path d="M95 22L102 12L106 15L99 28Z" stroke-width="1"/><ellipse cx="106" cy="11" rx="6" ry="3.6" transform="rotate(-15 106 11)" stroke-width="1"/>'
+'<path d="M104 8L101 1M101 1L97 2M102 4L105 0M108 7L112 1M112 1L116 2" fill="none" stroke-width="1.6"/>'
+'<path d="M94 30L99 40L96 42M90 31L93 41L90 43M78 30L73 40L76 42M82 31L81 41L84 43" fill="none" stroke-width="2.4"/><path d="M74 24L70 20" fill="none" stroke-width="2"/></g></g>'
+'<circle cx="111" cy="9.5" r="2" fill="#d6203a"/>'
+'<g fill="#24432d" stroke="#24432d" stroke-linecap="round" stroke-linejoin="round" transform="translate(40 2)"><use href="#rd"/></g>'
+'<g><circle cx="24" cy="15" r="4.5" fill="#d6203a"/><path d="M19 12Q24 3 30 11Z" fill="#d6203a"/><circle cx="30" cy="10" r="1.6" fill="#fff"/><path d="M17 33V23Q24 18 31 23V33Z" fill="#d6203a"/><circle cx="12" cy="24" r="5.5" fill="#8a5a2b"/></g></svg>';
var BADGE='<svg viewBox="0 0 150 124" width="100" aria-hidden="true"><path d="M104 28L84 62H124Z" fill="#1f8f3a"/><path d="M104 46L78 84H130Z" fill="#1a7a31"/><path d="M104 64L72 106H136Z" fill="#176b2c"/><rect x="99" y="104" width="10" height="8" fill="#7a4a22"/><path d="M104 12L106.6 19.6L114.4 19.8L108.2 24.6L110.4 32L104 27.6L97.6 32L99.8 24.6L93.6 19.8L101.4 19.6Z" fill="#f5c542"/><circle cx="96" cy="70" r="3.2" fill="#d6203a"/><circle cx="114" cy="84" r="3.2" fill="#f5c542"/><circle cx="92" cy="94" r="3.2" fill="#f5c542"/><circle cx="118" cy="98" r="3.2" fill="#d6203a"/>'
+'<rect x="20" y="68" width="44" height="34" rx="3" fill="#d6203a"/><rect x="20" y="68" width="44" height="9" fill="#b3122b"/><rect x="38" y="68" width="8" height="34" fill="#f5c542"/><path d="M42 68Q30 52 26 62Q30 70 42 68ZM42 68Q54 52 58 62Q54 70 42 68Z" fill="#f5c542"/>'
+'<path d="M4 98Q75 112 146 98L146 120Q75 134 4 120Z" fill="#c8102e" stroke="#f5c542" stroke-width="2.5" stroke-linejoin="round"/><text x="75" y="118" text-anchor="middle" font-family="Great Vibes,Segoe Script,Brush Script MT,cursive" font-size="19" fill="#fff" transform="rotate(-2 75 116)">Merry Christmas</text></svg>';
var h=document.querySelector("header.hd3");
if(h){var g=document.createElement("div");g.className="fest-strip";g.innerHTML='<div class="fest-sky" aria-hidden="true"><div class="fest-fly">'+SLEIGH+'</div></div><div class="fest-greet"><b>Merry Christmas</b><span>and a happy new year</span></div>';h.insertAdjacentElement("afterend",g)}
var ph=document.querySelector(".hphoto");
if(ph){var b=document.createElement("div");b.className="fest-badge";b.setAttribute("aria-hidden","true");b.innerHTML=BADGE;ph.appendChild(b)}
if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
var c=document.createElement("canvas");c.className="fest-snow";c.setAttribute("aria-hidden","true");document.body.appendChild(c);
var x=c.getContext("2d"),W=0,H=0,F=[],raf=0,N=innerWidth<700?26:50;
function size(){W=c.width=innerWidth;H=c.height=innerHeight}
size();addEventListener("resize",size);
for(var i=0;i<N;i++)F.push({x:Math.random()*W,y:Math.random()*H,r:1.5+Math.random()*2.5,v:.35+Math.random()*.9,p:Math.random()*6.28});
function tick(){x.clearRect(0,0,W,H);x.fillStyle="#fff";x.strokeStyle="rgba(130,160,180,.6)";x.lineWidth=1;
for(var i=0;i<F.length;i++){var f=F[i];f.y+=f.v;f.p+=.02;f.x+=Math.sin(f.p)*.4;if(f.y>H+5){f.y=-5;f.x=Math.random()*W}
x.beginPath();x.arc(f.x,f.y,f.r,0,6.283);x.fill();x.stroke()}
raf=requestAnimationFrame(tick)}
document.addEventListener("visibilitychange",function(){cancelAnimationFrame(raf);if(!document.hidden)tick()});
tick();
})();
