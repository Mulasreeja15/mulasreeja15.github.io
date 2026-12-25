const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),btn=document.querySelector('#motion')
canvas.width=canvas.height=960
const {sin,cos,PI}=Math,pts=[]
function point(t){return [sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-sin(3*t)]}
for(let j=0;j<340;j++){
 const t=j*2*PI/340,[x,y,z]=point(t),a=cos(t)+4*cos(2*t),b=-sin(t)+4*sin(2*t),c=-3*cos(3*t),h=Math.hypot(a,b),l=Math.hypot(h,c)
 for(let k=0;k<66;k++){
 const u=k*2*PI/66+t*2,r=.65+.08*sin(5*t)
 pts.push([x+r*(b*cos(u)/h+a*c*sin(u)/h/l),y+r*(-a*cos(u)/h+b*c*sin(u)/h/l),z-r*h*sin(u)/l])
 }}
let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,time=0,last=0
function paint(){
 ctx.clearRect(0,0,960,960)
 let a=.44+.36*sin(time),b=-.44+time*.25
 for(const [x,y,z] of pts){
 const v=y*cos(a)-z*sin(a),w=y*sin(a)+z*cos(a),s=118+6*w
 ctx.fillStyle=w>.6?'#492486':w>-.35?'#8151d2':'#aa82e8'
 ctx.globalAlpha=.64+.14*w
 const r=3.5+w*.72
 ctx.fillRect(480+s*(x*cos(b)-v*sin(b)),465+s*(x*sin(b)+v*cos(b)),r,r)
 }}
function tick(t){if(!playing)return;if(t-last>48){time+=.012;last=t;if(canvas.getBoundingClientRect().bottom>0)paint()}requestAnimationFrame(tick)}
function update(){btn.textContent=playing?'Ⅱ':'▷';btn.setAttribute('aria-label',playing?'Pause animation':'Play animation');if(playing)requestAnimationFrame(tick)}
btn.onclick=()=>{playing=!playing;update()};paint();update()
