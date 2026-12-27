const $=s=>document.querySelector(s),cv=$('canvas'),menu=$('section'),hud=$('#hud'),tip=$('#tip'),tau=Math.PI*2,R=Math.random,D=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),O={x:0,y:0},boat={x:0,y:357},keys={}
let c=cv.getContext('2d'),w,h,start,drag,joy,playing=false,actors,me,loot,carrier,storm,shots,last=0,clock,seed=5
function resize(){w=cv.width=innerWidth;h=cv.height=innerHeight}
resize();onresize=resize
const rand=()=> (seed=seed*16807%2147483647)/2147483647
function disc(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
function rect(x,y,a,b,col){c.fillStyle=col;c.fillRect(x,y,a,b)}
function line(x,y,X,Y,col,n){c.strokeStyle=col;c.lineWidth=n;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
function label(s,x,y,size=12,col='#fff6d4'){c.font='bold '+size+'px system-ui';c.textAlign='center';c.fillStyle='#062b32a0';c.fillText(s,x+1,y+2);c.fillStyle=col;c.fillText(s,x,y)}
function spot(r=315){let a=R()*tau,d=Math.sqrt(R())*r;return{x:d*Math.cos(a),y:d*Math.sin(a)}}
const land=document.createElement('canvas');land.width=land.height=1000
function terrain(){
seed=61
for(let [r,color] of [[428,'#45c5b4'],[406,'#98e3c8'],[393,'#fff4c7'],[386,'#efbb72'],[347,'#ca9f51'],[339,'#8ba84e'],[312,'#6a9b49']]){
c.beginPath()
for(let a=0;a<=tau+.03;a+=.025){let d=r+9*Math.sin(a*7)+7*Math.cos(a*11)+3*rand();c.lineTo(d*Math.cos(a),d*Math.sin(a))}
c.closePath();c.fillStyle=color;c.fill()
}
for(let i=0;i<1500;i++){let x=rand()*800-400,y=rand()*800-400;if(Math.hypot(x,y)<321)disc(x,y,rand()*8,'#efdb881f')}
for(let [x,y] of [[0,345],[-195,111],[175,-149],[-119,-255],[305,90]]){line(0,0,x,y,'#c7ab63',19);line(0,0,x,y,'#dfc07a',12)}
for(let i=0;i<155;i++){
let x=rand()*660-330,y=rand()*660-330
if(Math.hypot(x,y)>326||Math.hypot(x,y)<85||Math.abs(x)<22)continue
disc(x+7,y+8,19,'#12372c50');disc(x,y,16,'#226947')
for(let j=0;j<7;j++){c.save();c.translate(x,y);c.rotate(j*.9+x);c.beginPath();c.ellipse(9,0,12,4,0,0,tau);c.fillStyle=['#135944','#40884c','#89bf51'][j%3];c.fill();c.restore()}
}
for(let i=0;i<8;i++){let x=-248+i%4*35,y=80+Math.floor(i/4)*36;rect(x+4,y+5,30,25,'#493e36');rect(x,y,30,24,'#a54329');rect(x,y,30,11,'#ff9151');rect(x-1,y+10,32,3,'#ffbd69')}
for(let i=0;i<14;i++){let x=130+rand()*96,y=-190+rand()*68;disc(x,y,22,'#514c46');disc(x-4,y-6,19,'#958577')}
disc(174,-129,18,'#302d2a')
rect(-54,-51,110,109,'#704831');rect(-52,-54,104,104,'#e1ab60');rect(-38,-40,76,76,'#98613e')
for(let x of [-50,50])for(let y of [-50,50]){disc(x,y,19,'#694431');disc(x,y-5,18,'#ffd18b');disc(x,y-5,12,'#bd7548')}
rect(-13,32,26,23,'#956446');rect(-15,317,30,78,'#704831')
for(let i=0;i<10;i++)rect(-15,317+i*8,30,6,'#bd7548')
disc(0,361,17,'#f7ecd0');rect(-16,350,32,22,'#f7ecd0');rect(-11,351,22,17,'#287d85')
label('FORT',0,-17);label('FISHING VILLAGE',-184,70);label('CAVES',171,-99);label('JETTY',0,311);label('PALM BEACH',-108,327);label('GROVE',-104,-233)
}
function reset(){
actors=Array.from({length:20},(_,i)=>({...spot(),hp:100,k:0,cd:R(),goal:spot(),id:i}))
me=actors[0];me.x=0;me.y=170
loot=[...Array.from({length:3},(_,i)=>{let a=i*tau/3+R();return{x:245*Math.cos(a),y:245*Math.sin(a),key:1}}),...Array.from({length:14},()=>({...spot(),heal:1}))]
shots=[];carrier=null;storm=375;clock=600;drag=joy=null
}
reset()
$('button').onclick=()=>{reset();playing=true;menu.hidden=true;hud.hidden=tip.hidden=false}
onkeydown=e=>keys[e.key.toLowerCase()]=1
onkeyup=e=>delete keys[e.key.toLowerCase()]
onblur=()=>{drag=joy=null;for(let k in keys)delete keys[k]}
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag=joy={x:e.clientX,y:e.clientY}}
cv.onpointermove=e=>{if(drag)joy={x:e.clientX,y:e.clientY}}
cv.onpointercancel=cv.onpointerup=()=>drag=joy=null
function end(s){playing=false;menu.hidden=false;hud.hidden=tip.hidden=true;$('p').textContent=s+' • '+me.k+' keys collected • '+actors.filter(a=>a.hp>0).length+' survivors';$('button').textContent='Play again　→'}
function tick(dt){
clock-=dt;storm=Math.max(24,Math.min(375,clock*.69))
for(let a of actors){
if(a.hp<=0)continue
let target=null,d=110
for(let b of actors)if(a!==b&&b.hp>0&&D(a,b)<d){target=b;d=D(a,b)}
let x=0,y=0
if(a===me){x=(keys.d||keys.arrowright||0)-(keys.a||keys.arrowleft||0);y=(keys.s||keys.arrowdown||0)-(keys.w||keys.arrowup||0);if(drag){x=(joy.x-drag.x)/30;y=(joy.y-drag.y)/30}}
else{
if(D(a,a.goal)<6||R()<dt*.1)a.goal=spot(Math.min(315,storm))
let g=carrier===a?boat:carrier|| (a.k===3?O:loot.find(l=>l.gold||l.key&&D(a,l)<130)||a.goal)
if(a.k>0&&!carrier&&a.k<3&&D(a,me)>120)g=me; if(D(a,O)>storm-6&&carrier!==a)g=O
x=g.x-a.x;y=g.y-a.y
}
let m=Math.max(1,Math.hypot(x,y))/(dt*(a===me?82:32))
a.x+=x/m;a.y+=y/m
let edge=Math.max(1,D(a,O)/368);a.x/=edge;a.y/=edge
for(let l of loot)if(D(l,a)<17&&(!l.heal||a.hp<85)){if(l.key)a.k++;if(l.gold)carrier=a;if(l.heal)a.hp=Math.min(100,a.hp+42);loot=loot.filter(v=>v!==l)}
if(a.k===3&&!carrier&&D(a,O)<36)carrier=a
if(carrier===a&&D(a,boat)<23)return end(a===me?'You escaped with the treasure!':'A rival escaped')
a.cd-=dt
if(target&&a.cd<=0){target.hp-=a===me?16:7;a.cd=a===me?.27:.72;shots.push({x:a.x,y:a.y,b:target,t:.095})}
if(D(a,O)>storm)a.hp-=dt*6
}
for(let a of actors)if(a.hp<=0&&!a.dead){a.dead=true;if(carrier===a){loot.push({x:a.x,y:a.y,gold:1});carrier=null}else for(let i=0;i<a.k;i++)loot.push({x:a.x+i*4,y:a.y,key:1})}
let alive=actors.filter(a=>a.hp>0).length
if(me.hp<=0||alive===1||clock<=0)return end(me.hp<=0?'Eliminated':alive===1?'Last survivor!':'Time expired')
hud.textContent='♥ '+Math.ceil(me.hp)+'　🔑 '+me.k+'/3　'+alive+' alive　'+Math.floor(clock/60)+':'+String(Math.floor(clock%60)).padStart(2,'0')
tip.textContent=D(me,O)>storm?'Storm! Move toward the fort':carrier===me?'Escape at the southern jetty':carrier?'Chase the pink carrier':me.k===3?'Enter the central fort':'Collect gold keys • Green crosses heal'
}
function frame(t){
let dt=Math.min(.05,(t-last)/1000);last=t
if(playing)tick(dt)
rect(0,0,w,h,'#117386')
for(let i=0;i<180;i++)rect((i*317+t*.016)%w,i*127%h,9+i%19,2,'#b6f8e52b')
let mobile=w<650,z=playing?Math.min(w/805,h/870):mobile?w/810:Math.min(w/1150,h/810)
c.save();c.translate(playing?w/2:mobile?w*.55:w*.705,playing?h/2:mobile?h*.27:h*.5);c.scale(z,z)
if(!start){let main=c;c=land.getContext('2d');c.translate(500,500);terrain();c=main;start=true}
c.drawImage(land,-500,-500)
if(playing){
c.strokeStyle='#c8a3ff';c.lineWidth=4;c.beginPath();c.arc(0,0,storm,0,tau);c.stroke()
for(let l of loot){disc(l.x,l.y,l.heal?11:15,l.heal?'#116346':l.gold?'#e23b85':'#61390c');label(l.heal?'+':l.gold?'◆':'K',l.x,l.y+6,21,l.heal?'white':'#ffe050')}
for(let a of actors)if(a.hp>0){
if(a.k&&a!==me)disc(a.x,a.y,14,'#ffda35');if(a===carrier)disc(a.x,a.y,21,'#ff4387')
disc(a.x,a.y,a===me?15:10,a===me?'white':'#46282a');disc(a.x,a.y,a===me?11:7,a===me?'#00b8eb':'#ff613e');rect(a.x-11,a.y-18,a.hp*.22,3,a===me?'#47ffcd':'#ffbd77')
}
for(let s of shots){line(s.x,s.y,s.b.x,s.b.y,'#fff194',3);s.t-=dt}
shots=shots.filter(s=>s.t>0)
}
c.restore()
if(drag&&playing){disc(drag.x,drag.y,47,'#06202978');let f=Math.max(1,D(drag,joy)/40);disc(drag.x+(joy.x-drag.x)/f,drag.y+(joy.y-drag.y)/f,17,'#fff9')}
requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
