// Birthday greeting artwork.
// Greeting.drawScene(ctx, t, {name, day, month}, art)  one moment of the 25 second film, on a 1080 x 1920 stage
// Greeting.drawFlyer(ctx, {name, day, month}, art)     the photo flyer, 1080 x 1680
// who.design picks the world around Krishna: 0 is the lotus sunrise below, the others are in designs.js
{
const TAU=Math.PI*2, W=1080, H=1920, FH=1680, LENGTH=25, SUN=[540,900], SHORE=1250;
const MONTHS='January February March April May June July August September October November December'.split(' ');
const NAVY='#14124a', ROSE='#a80c52', CREAM='#fff6dc', NAME="'Baloo 2','Baloo Tammudu 2',system-ui,sans-serif";
const clamp=x=>x<0?0:x>1?1:x, mix=(a,b,t)=>a+(b-a)*t;
const ease=(t,a,b)=>{const x=clamp((t-a)/(b-a));return x*x*(3-2*x)};
const pop=(t,a,d=.6)=>{const x=clamp((t-a)/d);return x===0?0:x===1?1:1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2)};
const rnd=n=>{const x=Math.sin(n*127.1+3.7)*43758.5453;return x-Math.floor(x)};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), blend=(a,b,t)=>{const p=hex(a),q=hex(b);return`rgb(${p.map((v,i)=>Math.round(mix(v,q[i],t)))})`};
const stops=(g,s)=>{s.forEach((k,i)=>g.addColorStop(i/(s.length-1),k));return g};
const lin=(c,a,b,d,e,...s)=>stops(c.createLinearGradient(a,b,d,e),s), rad=(c,x,y,r,...s)=>stops(c.createRadialGradient(x,y,0,x,y,r),s);
const P=(c,d,fill,stroke,w)=>{const p=typeof d==='string'?new Path2D(d):d;if(fill){c.fillStyle=fill;c.fill(p)}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(p)}return p};
const O=(c,x,y,rx,ry,fill,rot=0)=>{c.fillStyle=fill;c.beginPath();c.ellipse(x,y,rx,ry,rot,0,TAU);c.fill()};
const at=(c,x,y,rot,s,f)=>{c.save();c.translate(x,y);if(rot)c.rotate(rot);if(s!==1)c.scale(s,s);f();c.restore()};
const inside=(c,d,f)=>{c.save();c.clip(typeof d==='string'?new Path2D(d):d);f();c.restore()};
const soft=(c,x,y,rx,ry,k,rot=0)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(1,ry/rx);O(c,0,0,rx,rx,rad(c,0,0,rx,k,k.slice(0,7)+'00'));c.restore()};
const cache={}, sprite=(k,w,h,f)=>{if(!cache[k]){const v=document.createElement('canvas');v.width=w;v.height=h;f(v.getContext('2d'));cache[k]=v}return cache[k]};
const metal=(c,a,b,d,e)=>lin(c,a,b,d,e,'#fff1b0','#f4bd3a','#a9640b','#ffd968','#c07a12','#ffe9a0');
const SKIN=['#2d57b4','#3f73d0','#5a94e6','#7db4f5','#a5d0fc'];

/* ---------- sprites ---------- */
const marigold=()=>sprite('marigold',120,120,c=>{c.translate(60,60);
  [[50,20,'#c94a08','#f07818'],[39,18,'#e0650c','#ff9426'],[28,15,'#f07e14','#ffac38'],[17,12,'#f99a22','#ffc857']].forEach(([r,n,a,b],k)=>{for(let i=0;i<n;i++)at(c,0,0,i/n*TAU+k*.4,1,()=>{c.shadowColor='#7a2a0066';c.shadowBlur=5;P(c,`M0 0C${r*.24} ${-r*.4} ${r*.32} ${-r*.9} ${r*.1} ${-r}Q0 ${-r*.88}${-r*.1} ${-r}C${-r*.32} ${-r*.9}${-r*.24} ${-r*.4} 0 0z`,lin(c,0,0,0,-r,a,b))})});O(c,0,0,9,9,rad(c,0,0,9,'#ffe08a','#f08c1c'))});
const petal=deep=>sprite('petal'+deep,220,520,c=>{const d='M110 512C10 380 4 150 110 8 216 150 210 380 110 512z';
  P(c,d,deep?lin(c,0,512,0,8,'#8d1048','#c93275','#ee7fae','#ffc2d9'):lin(c,0,512,0,8,'#fff0c9','#f7a3c2','#ea5f98','#fbb0cd','#fff0f5'));
  inside(c,d,()=>{c.fillStyle=lin(c,0,0,220,0,'#8d104877','#8d104800','#ffffff44','#8d104800','#8d104866');c.fillRect(0,0,220,520);
    for(let i=-6;i<=6;i++)P(c,`M110 505C${110+i*16} 380 ${110+i*17} 170 ${110+i*2.4} 24`,null,i%2?'#a80c5226':'#ffffff3a',1.6)});
  P(c,d,null,'#ffffff80',2.5)});
const drawPetal=(c,L,w,deep)=>c.drawImage(petal(deep?1:0),-w,-L,w*2,L*1.015);
const plume=()=>sprite('plume',360,560,c=>{c.translate(180,545);
  P(c,'M0 0C8-160 4-300 0-420',null,metal(c,0,-420,0,0),6);
  for(let i=0;i<120;i++){const u=i/119,y=-90-u*350,w=(60+110*Math.sin(u*2.5))*(1-.3*u),k=blend(i%3?'#1f7f4a':'#4fae3c',i%2?'#0f6f78':'#a7c93e',.25+.35*rnd(i));for(const m of[-1,1])P(c,`M0 ${y}Q${m*w*.55} ${y-14} ${m*w} ${y-78-20*rnd(i+m)}`,null,k,2.6)}
  at(c,0,-400,0,2.1,()=>{P(c,'M0 60C-46 40-52-12-31-42-18-58 18-58 31-42 52-12 46 40 0 60z',rad(c,0,0,64,'#c7dd4a','#6fae34','#2f7f3a'));P(c,'M0 47C-36 30-41-8-24-33-13-45 13-45 24-33 41-8 36 30 0 47z',rad(c,0,-4,46,'#ffdf6e','#d8952a','#8d5312'));P(c,'M0 34C-27 22-29-5-17-23-9-32 9-32 17-23 29-5 27 22 0 34z',rad(c,0,0,32,'#5fe6e6','#12a3bd','#0b6f98'));P(c,'M0 24C-18 14-18-4-10-13-5-17-2-13 0-8 2-13 5-17 10-13 18-4 18 14 0 24z',rad(c,-3,2,24,'#3a3fc0','#141b66'));O(c,-5,-4,3,5,'#ffffff55',.4)})});
const glow=(k)=>sprite('glow'+k,128,128,c=>{c.fillStyle=rad(c,64,64,64,k+'ff',k+'77',k+'00');c.fillRect(0,0,128,128)});

/* ---------- the sunrise world of the New Year flyer ---------- */
const sky=()=>sprite('sky',W,H,c=>{c.fillStyle=lin(c,0,0,0,900,'#b5def5','#d8eff9');c.fillRect(0,0,W,H);
  [[880,'#eaf6f4','#dff1f1'],[715,'#fff8e4','#fdf0cf'],[560,'#ffedbc','#ffe19a'],[425,'#ffdc83','#ffcd57'],[295,'#ffd257','#fba921']].forEach(([r,a,b])=>{c.save();c.shadowColor='#9a5a0040';c.shadowBlur=36;c.shadowOffsetY=10;O(c,...SUN,r,r,lin(c,0,SUN[1]-r,0,SUN[1]+r*.6,a,b));c.restore()});
  c.fillStyle=rad(c,...SUN,620,'#fff3c8aa','#ffe9b044','#ffe9b000');c.fillRect(0,0,W,H)});
const land=()=>sprite('land',W,H,c=>{
  const temple=(x,y,s)=>at(c,x,y,0,s,()=>{const tower=(x,w,h)=>{const g=lin(c,x-w,0,x+w,0,'#c8641c','#f7a548','#ffc878','#ee9238','#b9551a');P(c,`M${x-w} 0C${x-w} ${-h*.5} ${x-w*.55} ${-h*.82} ${x} ${-h} ${x+w*.55} ${-h*.82} ${x+w} ${-h*.5} ${x+w} 0z`,g);for(let i=1;i<9;i++){const u=i/9,ww=w*Math.pow(1-u,.42);P(c,`M${x-ww} ${-h*u*.96}Q${x} ${-h*u*.96+9} ${x+ww} ${-h*u*.96}`,null,'#8d3f0f55',3)}for(const k of[-.45,0,.45])P(c,`M${x+w*k} 0Q${x+w*k*.9} ${-h*.6} ${x} ${-h}`,null,'#fff0c444',3);O(c,x,-h-4,13,9,'#f6c04c');P(c,`M${x} ${-h-8}v-34`,null,'#f6c04c',5)};
    tower(-92,40,150);tower(92,40,150);tower(0,64,290);P(c,'M0-332v-52l58 18-58 20','#d3204f');c.fillStyle=lin(c,0,-70,0,20,'#f7b35c','#c8641c');c.fillRect(-150,-62,300,84);for(let i=-3;i<=3;i++){P(c,`M${i*40-13} 22v-44q13-24 26 0v44z`,i?'#8d3f0f88':'#fff1c4')}c.fillStyle='#ffd98a';c.fillRect(-156,-68,312,9)});
  c.globalAlpha=.88;temple(118,1150,1);temple(962,1150,1);c.globalAlpha=1;
  c.fillStyle=lin(c,0,900,0,1180,'#ffe9b000','#ffe9b0aa');c.fillRect(0,900,W,300);
  const hill=(d,a,b)=>{c.save();c.shadowColor='#3a2a0044';c.shadowBlur=24;P(c,d,lin(c,0,1090,0,1270,a,b));c.restore()};
  hill('M0 1150C140 1100 300 1120 470 1200H610C780 1120 940 1100 1080 1150V1300H0z','#a5d25a','#5da83c');
  hill('M0 1204C200 1160 400 1200 540 1226 680 1200 880 1160 1080 1204V1300H0z','#2fb196','#0f7a6b')});
const water=()=>sprite('water',W,H,c=>{c.fillStyle=lin(c,0,SHORE-8,0,H,'#f2b060','#93508c','#262470',NAVY,'#0b0a30');c.fillRect(0,SHORE-8,W,H);
  c.fillStyle=rad(c,540,SHORE,430,'#ffd97acc','#ffb64a55','#ffb64a00');c.fillRect(0,SHORE-8,W,440);
  for(let i=0;i<90;i++){const u=rnd(i),y=SHORE+6+u*u*420,s=(1-u)*.7+.3;O(c,540+(rnd(i+200)-.5)*(260+u*700),y,(18+60*rnd(i+90))*s,1.4+2*u,`rgba(255,${200+40*rnd(i)|0},140,${.5*s})`)}});
const pads=()=>sprite('pads',W,H,c=>{const pad=(x,y,r)=>{O(c,x,y+10,r*1.05,r*.33,'#05042466');c.fillStyle=lin(c,x-r,y,x+r,y,'#1b7d63','#59c08a','#17705c');c.beginPath();c.ellipse(x,y,r,r*.3,0,.3,TAU-.02);c.lineTo(x,y);c.fill();for(let i=1;i<9;i++)P(c,`M${x} ${y}L${x+Math.cos(i*.7+.4)*r*.9} ${y+Math.sin(i*.7+.4)*r*.27}`,null,'#d9ffd533',2)};
  const bloom=(x,y,s)=>at(c,x,y,0,s,()=>{for(const q of[-78,78,-54,54,-28,28,-10,10])at(c,0,0,q*Math.PI/180,1,()=>drawPetal(c,120,30,Math.abs(q)>50))});
  pad(112,1392,124);pad(972,1400,130);pad(292,1500,84);pad(800,1510,84);bloom(112,1392,1);bloom(972,1400,1.05);bloom(292,1500,.62);bloom(800,1510,.62)});

function toran(c,t){const f=marigold(),sw=k=>Math.sin(t*1.1+k)*.035;
  for(let s=0;s<4;s++){const x0=s*270;for(let i=0;i<=9;i++){const u=i/9;c.drawImage(f,x0+u*270-25,-34+Math.sin(u*Math.PI)*(62+Math.sin(t*1.3+s)*3),50,50)}}
  [[26,7],[92,4],[988,4],[1054,7]].forEach(([x,n],k)=>at(c,x,-8,sw(k),1,()=>{for(let i=0;i<n;i++){c.save();c.translate(0,34+i*47);c.rotate(i);c.drawImage(f,-26,-26,52,52);c.restore()}
    at(c,0,34+n*47-6,sw(k+2)*2,.8,()=>{P(c,'M-20 26C-20 0-13-14 0-16 13-14 20 0 20 26L27 34H-27z',metal(c,-24,0,24,0));O(c,0,38,7,7,'#8d4f0a')})}))}

/* ---------- Krishna ---------- */
const TONES=(c,pts,k=1)=>{for(let s=0;s<7;s++){const u=s/6,col=blend(u<.5?SKIN[0]:SKIN[2],u<.5?SKIN[2]:SKIN[4],u<.5?u*2:(u-.5)*1.5);c.fillStyle=col;c.strokeStyle=col;const r=1-u*.72;for(const[x,y,w]of pts){c.beginPath();c.arc(x-w*.26*u*k,y-w*.3*u,w*r,0,TAU);c.fill()}}};
function curve(a,b,h,w0,w1,n=44){const o=[];for(let i=0;i<=n;i++){const u=i/n,v=1-u;o.push([v*v*a[0]+2*u*v*b[0]+u*u*h[0],v*v*a[1]+2*u*v*b[1]+u*u*h[1],mix(w0,w1,u)+(u>.35&&u<.6?1.5:0)])}return o}
function limb(c,a,b,h,w0,w1){const p=curve(a,b,h,w0,w1);TONES(c,p);
  const band=(i,w)=>{const q=p[i],n=p[i+1],an=Math.atan2(n[1]-q[1],n[0]-q[0]),r=q[2]+1.5;at(c,q[0],q[1],an,1,()=>{P(c,`M0 ${-r}Q10 0 0 ${r}`,null,'#7a430a',w+4);P(c,`M0 ${-r}Q10 0 0 ${r}`,null,metal(c,0,-r,0,r),w);for(let k=-2;k<=2;k++)O(c,5-Math.abs(k)*1.6,k*r*.36,2.6,2.6,k?'#fff8e0':'#d3204f')})};band(10,12);band(36,9);band(39,5)}
function hand(c,x,y,rot,open,flip){at(c,x,y,rot,1,()=>{c.scale(flip,1);
  const f=(a,b,d,e,w)=>TONES(c,curve([a,b],[(a+d)/2,(b+e)/2],[d,e],w,w*.86,8));
  if(open){f(17,-12,29,-46,8);f(7,-18,11,-59,8.5);f(-5,-18,-9,-61,8.5);f(-16,-14,-28,-50,8.5);f(-18,8,-45,-9,8.5)}
  TONES(c,[[0,0,29]]);
  if(open){O(c,0,3,19,17,rad(c,0,3,19,'#ff9db4bb','#ff9db400'));for(const[u,v]of[[-28,-50],[-9,-61],[11,-59],[29,-46]])O(c,u,v,6,6,'#ffb0c288');P(c,'M-14-2Q0 8 14-2M-11 9Q0 16 12 7',null,'#2d57b455',2)}
  else for(let i=0;i<4;i++)f(-20+i*13,-13,-21+i*13.500,11,7.4)})}
function flute(c){P(c,'M-222 2H152',null,'#5a2c0855',26);P(c,'M-222 0H152',null,lin(c,0,-11,0,11,'#ffe7a3','#dc962e','#8a4a10'),21);
  for(const x of[-206,-122,62,136]){P(c,`M${x}-9V9`,null,'#7a0a38',15);P(c,`M${x}-9V9`,null,'#d92e67',9);P(c,`M${x-5}-9V9M${x+5}-9V9`,null,'#ffe08a',2)}for(let i=0;i<6;i++)O(c,-98+i*24,-1,5.500,4.500,'#3a1804');
  P(c,'M-212 10C-222 34-204 48-214 66',null,'#d92e67',4);O(c,-214,74,8,8,'#fff8e0');P(c,'M-222 82L-214 80-206 82-203 112H-225z',lin(c,0,80,0,112,'#ffd15a','#c8640f'))}
function gem(c,x,y,r,k,d){O(c,x,y,r+3,r*1.2+3,'#8a540c');O(c,x,y,r+1.5,r*1.2+1.5,'#ffe08a');O(c,x,y,r,r*1.2,rad(c,x-r*.3,y-r*.4,r*1.6,'#ffd0dd',k,d));O(c,x-r*.35,y-r*.5,r*.28,r*.34,'#fffffff0')}
function eye(c,x,open,joy,look){at(c,x,20,0,1,()=>{const s=x<0?-1:1;
  soft(c,0,-10,54,48,'#2d57b444');
  if(joy||open<.14){P(c,joy?'M-35 8Q0-32 35 8Q0-20-35 8z':'M-35 4Q0 24 35 4Q0 30-35 4z','#160d2c','#160d2c',5);P(c,joy?`M${s*33} 6l${s*13}-8M${s*28} 0l${s*11}-12`:`M${s*33} 6l${s*13} 4M${s*27} 12l${s*10} 8`,null,'#160d2c',4);return}
  c.save();c.scale(1,open);const sh='M-38 6C-34-30-14-43 5-43 27-43 39-20 37 4 31 27 17 37 0 37-17 37-32 27-38 6z';
  P(c,sh,lin(c,0,-43,0,37,'#b9c8ee','#ffffff','#ffffff'));
  inside(c,sh,()=>{const u=look*8;O(c,u,1,29,34,'#120a26');O(c,u,1,26.500,31,lin(c,0,-32,0,34,'#1c1145','#43277c','#9a62d6','#e0a4ff'));for(let i=0;i<26;i++){const a=i/26*TAU;P(c,`M${u+Math.cos(a)*13} ${1+Math.sin(a)*15}L${u+Math.cos(a)*24} ${1+Math.sin(a)*28}`,null,i%2?'#ffffff1c':'#12062844',1.6)}
    O(c,u,0,13.500,17,'#0b0618');O(c,u,19,15,8,'#ffd0ff40');O(c,u-9,-14,9.500,11.500,'#ffffff');O(c,u+11,14,5,6,'#ffffffcc');O(c,u+4,-20,3,3,'#ffffffaa');c.fillStyle=lin(c,0,-44,0,-14,'#120a3c99','#120a3c00');c.fillRect(-45,-46,90,40)});
  P(c,'M-41 9C-37-32-16-49 5-49 30-49 43-24 41 0 36-20 24-39 4-39-15-39-32-24-41 9z','#160d2c');
  P(c,`M${s*36}-22Q${s*46}-26 ${s*54}-36Q${s*50}-20 ${s*39}-10zM${s*27}-37Q${s*35}-43 ${s*41}-54Q${s*41}-38 ${s*33}-28zM${s*39}-8Q${s*48}-8 ${s*57}-15Q${s*50}-1 ${s*40} 3z`,'#160d2c');
  P(c,'M-28 31Q0 45 30 27',null,'#2b4a9c77',2.5);c.restore();})}

const CURLS=[[-84,-172,82],[84,-172,82],[0,-186,90],[-148,-122,76],[148,-122,76],[-190,-62,60],[190,-62,60],[-206,2,48],[206,2,48],[-206,58,38],[206,58,38],[-196,104,30],[196,104,30],[-228,34,24],[228,34,24],[-216,-92,34],[216,-92,34],[-222,88,20],[222,88,20]];
const hairBack=()=>sprite('hair',620,760,c=>{c.translate(310,440);O(c,0,-50,196,196,'#160c1e');
  const curl=(x,y,r,i)=>{O(c,x,y,r,r,rad(c,x-r*.3,y-r*.45,r*1.5,'#5b3d5c','#2c1a34','#120918'));const a=Math.atan2(y+30,x);
    inside(c,(()=>{const p=new Path2D();p.arc(x,y,r,0,TAU);return p})(),()=>{for(let k=0;k<7;k++){c.strokeStyle=k%2?'#8a5f7c55':'#0a040f88';c.lineWidth=2.4;c.beginPath();c.arc(x+Math.cos(a+1.3)*r*.3,y+Math.sin(a+1.3)*r*.3,r*(.22+k*.15),a-1.9+k*.07,a+1.5);c.stroke()}});
    c.lineCap='round';c.strokeStyle='#ffbf5ccc';c.lineWidth=4;c.beginPath();c.arc(x,y,r-3,a-.75,a+.75);c.stroke();c.strokeStyle='#ffe9b466';c.lineWidth=9;c.beginPath();c.arc(x,y,r-7,a-.5,a+.5);c.stroke()};
  [...CURLS].reverse().forEach(([x,y,r],i)=>curl(x,y,r,i));curl(0,-280,70,3);curl(-42,-256,34,4);curl(42,-256,34,5)});
const FRINGE='M-182 6C-206-130-112-212 0-212 112-212 206-130 182 6 176-22 168-42 152-58 156-40 154-28 146-16 142-46 128-72 104-88 110-72 110-60 104-46 90-78 62-100 26-108 34-96 36-86 32-72 8-98-26-108-60-104-50-96-46-88-46-78-74-92-98-88-118-72-108-72-100-68-94-60-124-64-146-48-154-22-160-32-162-42-160-54-174-40-180-20-182 6z';
const fringe=()=>sprite('fringe',440,280,c=>{c.translate(220,230);P(c,FRINGE,rad(c,-30,-190,260,'#5b3d5c','#2c1a34','#160c1e'));inside(c,FRINGE,()=>{for(let i=-22;i<=22;i++){const x=i*8.5;P(c,`M${x*.15-20}-214C${x*.5-10}-196 ${x*1.12}-150 ${x*.92+Math.sin(i*1.7)*9}-44`,null,i%3?'#0b0412aa':'#9a6f8a66',2.4)}P(c,'M-130-150C-80-196 80-196 130-150',null,'#ffdca044',16)})});
const FACE='M-164-40C-166-178 166-178 164-40 206 40 150 168 0 170-150 168-206 40-164-40z';

let DR=null; // clothes of the design being drawn
const DRESS={shawl:['#e2447c','#b0114f','#6f0838'],edge:'#ff8fb055',dhoti:['#fff0a0','#ffc52e','#ee9a12','#a95c06'],fold:'#9c540466',hem:['#8f0d45','#c4205a'],sash:['#e2447c','#8a0a40']};
function krishna(c,t,p){
  const br=Math.sin(t*2.1), tilt=.04*Math.sin(t*1.6)+p.play*.07*Math.sin(t*2.1)-p.wave*.05, hy=br*2.5, q=Math.sin(t*1.7)*8;
  // silk shawl flowing behind
  for(const m of[-1,1]){c.save();c.globalAlpha*=p.silk;c.scale(m,1);const s=m*q;P(c,`M60 178C150 190 232 236 268 312 ${300+s} 372 ${344+s} 372 ${372+s} 340 ${366+s} 420 ${318+s} 452 250 430 196 408 160 330 96 262z`,lin(c,60,180,350,430,...DR.shawl));P(c,`M60 178C150 190 232 236 268 312 ${300+s} 372 ${344+s} 372 ${372+s} 340`,null,'#ffd05a',5);P(c,`M110 236C190 280 232 350 ${290+s} 392M96 262C170 320 200 380 ${262+s} 420`,null,DR.edge,4);c.restore()}
  // body
  const TORSO='M-108 184C-126 232-116 300-98 376H98C116 300 126 232 108 184 60 150-60 150-108 184z';
  P(c,TORSO,rad(c,-30,220,230,SKIN[4],SKIN[2],SKIN[0]));
  inside(c,TORSO,()=>{c.fillStyle=lin(c,0,150,0,226,'#16307acc','#16307a00');c.fillRect(-140,140,280,90);soft(c,-46,248,46,40,'#ffffff30');soft(c,46,248,46,40,'#ffffff20');P(c,'M0 230V340',null,'#2d57b433',7);O(c,0,346,5,7,'#1f3f92aa');c.globalCompositeOperation='lighter';P(c,TORSO,null,'#6a4a1c',9)});
  // crossed legs in silk
  const DH='M-104 340C-190 334-272 372-268 424-260 470-150 480 0 474 150 480 260 470 268 424 272 372 190 334 104 340 60 358-60 358-104 340z';
  P(c,DH,lin(c,0,330,0,480,...DR.dhoti));
  inside(c,DH,()=>{for(let i=-13;i<=13;i++){const x=i*18;P(c,`M${x*.45} 350C${x*.9} 380 ${x*1.3} 410 ${x*1.45} 480`,null,i%2?DR.fold:'#fff6c466',i%2?5:3.500)}soft(c,-150,392,80,30,'#fffbd888',-.3);soft(c,150,392,80,30,'#fffbd877',.3);P(c,'M-262 440C-190 482-70 484 0 472 70 484 190 482 262 440',null,DR.hem[0],24);P(c,'M-262 440C-190 482-70 484 0 472 70 484 190 482 262 440',null,'#ffd45e',15);P(c,'M-262 440C-190 482-70 484 0 472 70 484 190 482 262 440',null,DR.hem[1],6);P(c,DH,null,'#fff0b088',6)});
  for(const m of[-1,1]){c.save();c.scale(m,1);at(c,72,452,-.12,1,()=>{TONES(c,[[22,0,20],[8,1,20],[-8,2,19],[-22,3,17],[-34,-8,7],[-37,0,7],[-37,8,7],[-34,15,6.500]]);P(c,'M29-21Q39 0 29 21',null,'#7a430a',11);P(c,'M29-21Q39 0 29 21',null,metal(c,0,-20,0,20),7)});c.restore()}
  P(c,'M-104 338C-60 362 60 362 104 338L101 372C60 390-60 390-101 372z',lin(c,0,340,0,388,...DR.sash));P(c,'M-102 344C-60 367 60 367 102 344M-100 367C-60 386 60 386 100 367',null,metal(c,-100,0,100,0),4);
  for(let i=-4;i<=4;i++)O(c,i*22,372-i*i*.7,4,4,'#ffe08a');gem(c,0,370,13,'#1fa58a','#0b5548');
  c.drawImage(pot(),86,218,222,222);
  // necklaces and garland
  P(c,'M-64 172C-46 236 46 236 64 172',null,'#7a430a',9);P(c,'M-64 172C-46 236 46 236 64 172',null,metal(c,-60,170,60,230),6);for(let i=0;i<=12;i++){const u=i/12-.5;O(c,u*108,231-u*u*212,4.500,5.500,'#fffaf0')}gem(c,0,240,10,'#d3204f','#7d0b34');
  const fl=marigold();for(let i=0;i<=22;i++){const u=i/22,v=1-u,x=v*v*v*-90+3*v*v*u*-84+3*v*u*u*84+u*u*u*90,y=v*v*v*180+3*v*v*u*396+3*v*u*u*396+u*u*u*180;if(i%3===1){for(let j=0;j<6;j++){const a=j/6*TAU+i;O(c,x+Math.cos(a)*8,y+Math.sin(a)*8,7,7,lin(c,x,y-14,x,y+14,'#ffffff','#f7c9da'))}O(c,x,y,5,5,'#f6b22e')}else{c.save();c.translate(x,y);c.rotate(i);c.drawImage(fl,-15,-15,30,30);c.restore()}}
  // head
  at(c,0,hy+20,tilt,1,()=>{c.translate(0,-20);
    at(c,40,-262,.24+.07*Math.sin(t*2.4)+p.wave*.05*Math.sin(t*6),.35,()=>c.drawImage(plume(),-180,-545));
    c.drawImage(hairBack(),-310,-440);
    for(const m of[-1,1]){TONES(c,[[m*172,30,30],[m*172,44,27]]);O(c,m*174,38,13,20,'#2d57b477');const sw=Math.sin(t*3)*2;gem(c,m*181,82,8,'#d3204f','#7d0b34');P(c,`M${m*181} 94l${sw} 8`,null,'#ffd45e',3);P(c,`M${m*181-13+sw} 118Q${m*181+sw} 92 ${m*181+13+sw} 118z`,metal(c,m*181-13,0,m*181+13,0));for(let i=-1;i<=1;i++)O(c,m*181+sw+i*9,122,3.500,3.500,'#fffaf0')}
    P(c,FACE,rad(c,-24,-6,235,'#c3e1ff',SKIN[4],SKIN[3],SKIN[2],SKIN[1]));
    inside(c,FACE,()=>{c.fillStyle=lin(c,0,-150,0,-34,'#152a72dd','#152a7200');c.fillRect(-190,-190,380,160);soft(c,0,176,130,44,'#1f3f9277');
      for(const m of[-1,1]){soft(c,m*116,84,60,46,'#ff7f9fb0')}
      soft(c,-3,34,13,42,'#ffffff3c');soft(c,-2,57,15,11,'#ffffff80');c.globalCompositeOperation='lighter';P(c,FACE,null,'#6a4a1c',9)});
    P(c,'M-13 68Q-8 74-3 70M13 68Q8 74 3 70',null,'#2347a0',3.500);
    // tilak
    P(c,'M-12-104C-13-60-8-44 0-40 8-44 13-60 12-104',null,'#fffaf0',6.500);P(c,'M0-39C-10-28-8-15 0-6 8-15 10-28 0-39z','#fffaf0');
    c.save();c.shadowColor='#0a0a3088';c.shadowBlur=14;c.shadowOffsetY=7;c.drawImage(fringe(),-220,-230);c.restore();
    // crown
    const BAND='M-154-150C-92-222 92-222 154-150';c.save();c.shadowColor='#0a042088';c.shadowBlur=10;c.shadowOffsetY=5;P(c,BAND,null,'#7a430a',30);c.restore();P(c,BAND,null,metal(c,-150,-200,150,-150),25);P(c,'M-153-160C-92-232 92-232 153-160M-153-140C-92-211 92-211 153-140',null,'#fff3bd',2.500);
    const peak=(x,y,s,r)=>at(c,x,y,r,s,()=>{P(c,'M-40 14C-46-18-22-30 0-76 22-30 46-18 40 14 16 4-16 4-40 14z',metal(c,-36,-60,36,14),'#7a430a',2.500);P(c,'M-24 2C-26-16-12-26 0-54 12-26 26-16 24 2',null,'#fff3bd',2.500);gem(c,0,-12,9.500,'#d3204f','#7d0b34');O(c,0,-79,5,5,'#fffaf0')});
    peak(-84,-196,.68,-.36);peak(84,-196,.68,.36);peak(0,-208,1.12,0);for(const[x,y]of[[-122,-172],[122,-172]])gem(c,x,y,6,'#1fa58a','#0b5548');
    for(let i=0;i<=20;i++){const u=i/20-.5,x=u*300,y=-134-50*(1-4*u*u);O(c,x,y,4.500,5,rad(c,x-1,y-2,6,'#ffffff','#e9dcc4'))}
    // brows, eyes, mouth
    const l=p.lift*9;for(const m of[-1,1])P(c,`M${m*42} ${-46-l}Q${m*74} ${-72-l} ${m*108} ${-44-l}Q${m*74} ${-60-l} ${m*42} ${-46-l}z`,'#24142c','#24142c',4.500);
    eye(c,-74,p.open,p.joy,p.look);eye(c,74,p.open,p.joy,p.look);
    if(p.play>.5){O(c,0,105,14,10,'#d9527a');O(c,0,104,7,4,'#6b1230')}
    else{const o=p.talk,M=`M-38 95Q-14 ${101+o} 0 ${104+o}Q14 ${101+o} 38 95Q30 ${121+o*22} 0 ${125+o*24}Q-30 ${121+o*22}-38 95z`;P(c,M,lin(c,0,95,0,148,'#5e0f2c','#a32048'));inside(c,M,()=>{O(c,0,133+o*18,23,15,'#f4799a');P(c,'M-34 92Q0 108 34 92L30 104Q0 116-30 104z','#ffffff')});P(c,`M-38 95Q-14 ${101+o} 0 ${104+o}Q14 ${101+o} 38 95`,null,'#c9486f',4.500);P(c,`M-33 ${108+o*8}Q-24 ${123+o*22} 0 ${126+o*24}Q24 ${123+o*22} 33 ${108+o*8}`,null,'#e76c92',5.500);O(c,-5,127+o*24,10,2.200,'#ffffff88');for(const m of[-1,1])P(c,`M${m*44} 90Q${m*41} 96 ${m*36} 97`,null,'#2347a0',3.500)}
  });
  // arms
  const k=p.play, wv=Math.sin(t*8)*p.wave;
  const hl=[mix(-128,-150,k),mix(356,142+hy,k)], el=[mix(-206,-236,k),mix(300,292,k)], ra=[mix(150,266+wv*16,p.wave),mix(306,92-Math.abs(wv)*4,p.wave)];
  const hr=[mix(ra[0],-40,k),mix(ra[1],152+hy,k)], er=[mix(mix(200,234,p.wave),190,k),mix(mix(304,284,p.wave),334,k)];
  soft(c,-84,238,46,60,'#16307a66');soft(c,84,238,46,60,'#16307a66');limb(c,[-100,206],el,hl,33,23);limb(c,[100,206],er,hr,33,23);
  at(c,mix(-120,-92,k),mix(350,122+hy,k),mix(.42,-.04,k),1,()=>flute(c));
  hand(c,hl[0],hl[1]-(k>.5?6:0),mix(.3,-.1,k),0,1);hand(c,hr[0],hr[1]-(k>.5?8:0),k>.3?-.12:wv*.32+.12*p.wave,p.wave>.5&&k<.5?1:0,-1);
}
const pot=()=>sprite('pot',300,300,c=>{c.translate(150,150);const B='M-62-52C-122-20-118 78-52 104-24 114 24 114 52 104 118 78 122-20 62-52z';
  P(c,B,rad(c,-40,-6,170,'#ffb070','#d9682c','#9c3c14','#5a1c08'));inside(c,B,()=>{for(const[y,k]of[[4,'#ffd98a'],[62,'#ffd98a']])P(c,`M-120 ${y}Q0 ${y+34} 120 ${y}`,null,k,5);for(let i=-5;i<=5;i++){const y=40+16*(1-i*i/25);O(c,i*21,y,8,8,'#fff6dc');O(c,i*21,y,4,4,ROSE)}soft(c,-52,6,26,46,'#ffffff66',.3)});
  O(c,0,-54,74,20,lin(c,-74,0,74,0,'#7a2c0e','#f0965a','#8f3712'));O(c,0,-57,62,14,'#4a1606');
  P(c,'M-60-58C-64-84-40-90-30-102-14-122 16-124 28-104 48-104 64-82 60-58 40-46-40-46-60-58z',rad(c,-14,-96,90,'#ffffff','#fff7dc','#f3dca4'));P(c,'M-34-82C-16-98 6-98 20-84M-8-104C2-112 14-110 20-102',null,'#e6c98866',5);P(c,'M34-56C38-36 32-18 38-6 46-2 50-10 48-20 47-34 54-44 54-58z','#fff7dc');soft(c,-20,-98,18,10,'#ffffff')});
function lotusBack(c,o){for(const[a,L]of[[-76,300],[76,300],[-54,335],[54,335],[-29,335],[29,335],[0,325]])at(c,0,0,a*o*Math.PI/180,1,()=>drawPetal(c,mix(470,L,o),mix(92,70,o),1))}
function lotusFront(c,o){for(const[a,L,w]of[[-87,310,48],[87,310,48],[-70,262,58],[70,262,58],[-49,192,62],[49,192,62],[-24,142,60],[24,142,60],[0,122,58]])at(c,a*o*1.2,0,a*(.12+.88*o)*Math.PI/180,1,()=>drawPetal(c,mix(455,L,o),mix(86,w,o)));
  if(o>.6){c.globalAlpha=(o-.6)*2.5;for(let i=0;i<15;i++)c.drawImage(marigold(),-196+i*26,-8+Math.sin(i/14*Math.PI)*13,34,34);c.globalAlpha=1}}
const mood=(t,o)=>({silk:1,play:0,wave:1,open:1,joy:0,talk:.35,lift:.2,look:0,...o});

/* ---------- words ---------- */
function fit(c,text,max,big,small,font){if(/[\u0900-\u0C7F]/.test(text)){big*=.74;small*=.8}const w=text.split(' '),opts=[[text]];for(let i=1;i<w.length;i++)opts.push([w.slice(0,i).join(' '),w.slice(i).join(' ')]);
  let best={size:0};for(const lines of opts){c.font=`800 100px ${font}`;const m=Math.max(...lines.map(l=>c.measureText(l).width)),raw=max/m*100,s=Math.min(raw,lines.length>1?small:big);if(s>best.size||s===best.size&&lines.length>1&&raw>best.raw)best={size:s,lines,raw}}return best}
const line=(c,s,y,font,k,x=540)=>{c.font=font;c.fillStyle=k;c.textAlign='center';c.textBaseline='alphabetic';c.fillText(s,x,y)};
const lit=(c,s,y,font,k,w=12)=>{c.save();c.font=font;c.textAlign='center';c.textBaseline='alphabetic';c.lineJoin='round';c.lineWidth=w;c.strokeStyle=DK?'#14124a':'#fffaf0';c.shadowColor=DK?'#05042499':'#7a3a0066';c.shadowBlur=16;c.shadowOffsetY=6;c.strokeText(s,540,y);c.shadowColor='transparent';c.fillStyle=k;c.fillText(s,540,y);c.restore()};
const roseInk=(c,y,s)=>lin(c,0,y-s*.75,0,y+s*.2,'#d81b6a',ROSE,'#7d0840'), navyInk=(c,y,s)=>lin(c,0,y-s*.75,0,y+s*.1,'#2c2a86',NAVY);
function pill(c,s,y,size=44){c.font=`800 ${size}px 'Baloo 2'`;const w=c.measureText(s).width+size*2,h=size*1.64;c.save();c.shadowColor='#3a001a66';c.shadowBlur=14;c.shadowOffsetY=6;c.fillStyle=metal(c,540-w/2,y-h/2,540+w/2,y+h/2);c.beginPath();c.roundRect(540-w/2-5,y-h/2-5,w+10,h+10,h);c.fill();c.restore();c.fillStyle=lin(c,0,y-h/2,0,y+h/2,'#cf1c66','#8d0a45');c.beginPath();c.roundRect(540-w/2,y-h/2,w,h,h);c.fill();line(c,s,y+size*.35,`800 ${size}px 'Baloo 2'`,'#fff')}
const face=(c,im,x,y,r)=>{c.save();c.shadowColor='#00000066';c.shadowBlur=18;c.shadowOffsetY=6;O(c,x,y,r+11,r+11,metal(c,x-r,y-r,x+r,y+r));c.restore();O(c,x,y,r+6,r+6,'#fff');inside(c,(()=>{const p=new Path2D();p.arc(x,y,r,0,TAU);return p})(),()=>c.drawImage(im,x-r,y-r,r*2,r*2))};
function bubble(c,s,a,h,draw){if(s<=0)return;const top=440-h,d=`M152 ${top}H928a54 54 0 0 1 54 54V386a54 54 0 0 1-54 54H474C472 464 486 484 514 496 468 496 426 474 412 440H152a54 54 0 0 1-54-54V${top+54}a54 54 0 0 1 54-54z`;
  c.globalAlpha=a;at(c,480,480,0,s,()=>{c.translate(-480,-480);c.save();c.shadowColor='#5a2c0066';c.shadowBlur=30;c.shadowOffsetY=12;P(c,d,'#fffaf0');c.restore();P(c,d,lin(c,0,top,0,440,'#ffffff','#fff3d6'),metal(c,98,top,982,440),6);draw(440-h/2)});c.globalAlpha=1}

let DK=false; // night designs use light letters with a dark edge
const inkA=(c,y,s)=>DK?lin(c,0,y-s*.75,0,y+s*.2,'#fff3bd','#ffd166','#f2a33a'):roseInk(c,y,s), inkB=(c,y,s)=>DK?lin(c,0,y-s*.75,0,y+s*.1,'#ffffff','#fff0c9'):navyInk(c,y,s);
function title(c,who,y,k=1){ // wish, name and date; y is the first baseline
  lit(c,'Happy Krishna Conscious',y,"700 76px 'Oleo Script'",inkA(c,y,76));lit(c,'Birthday',y+98,"700 108px 'Oleo Script'",inkA(c,y+98,108));
  const q=fit(c,who.name,k*900,142,78,NAME),lh=q.size*.9,m=y+(q.lines.length>1?198:192),y0=m-(q.lines.length-1)*lh/2+q.size*.31;q.lines.forEach((l,i)=>lit(c,l,y0+i*lh,`800 ${q.size}px ${NAME}`,inkB(c,y0+i*lh,q.size),14))}
function twinkle(c,x,y,s,a){c.save();c.globalAlpha*=a;c.translate(x,y);c.scale(s,s);c.drawImage(glow('#ffe9a0'),-46,-46,92,92);P(c,'M0-34Q3-3 34 0 3 3 0 34-3 3-34 0-3-3 0-34z','#fffdf0');c.restore()}

/* ---------- the first design: lotus sunrise ---------- */
const DESIGNS=[{id:'lotus',label:'Lotus sunrise',water:true,sky,land:[[land,.35,.5],[water,.35,.5]],near:[[pads,.6,.8]],
  rays:.13,ember:'#ffd06a',
  shine(c,t){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<26;i++){const a=.5+.5*Math.sin(t*(1.6+rnd(i))+i*2);c.globalAlpha=a*.7;O(c,540+(rnd(i+40)-.5)*620,SHORE+20+rnd(i+70)*230,14+30*rnd(i),1.8,'#ffd98a')}c.restore()}}];
let shown=null;
const pick=who=>{const n=DESIGNS.length,g=DESIGNS[((who.design|0)%n+n)%n];
  if(shown!==g){shown=g;for(const q in cache)if(cache[q].width===W){cache[q].width=0;delete cache[q]}} // only one design's big pictures are kept in memory
  DR={...DRESS,...g.dress};DK=!!g.dark;return g};
const seatBack=(g,c,t)=>g.seatBack?g.seatBack(c,t):lotusBack(c,1), seatFront=(g,c,t)=>g.seatFront?g.seatFront(c,t):lotusFront(c,1);

// The Roots & Wings logo at the top centre, the same card as on the flyer
const badge=(c,art)=>at(c,540,8,0,.7,()=>{c.save();c.shadowColor='#2a103055';c.shadowBlur=26;c.shadowOffsetY=8;c.fillStyle='#fffdf6';c.beginPath();c.roundRect(-172,0,344,266,34);c.fill();c.restore();c.imageSmoothingQuality='high';c.drawImage(art.mark,-68,8,136,143);line(c,'Gaurangadham',168,"400 19px 'Antic Slab'",NAVY,0,0);c.drawImage(art.word,-150,152,300,102)});

/* ---------- film ---------- */
function drawScene(c,t,who,art,tap=-9){
  const g=pick(who);if(g.scene)return g.scene(c,t,who,art,H);
  // 0-3 wave and wish, 3-9.7 flute, 9.9-13.6 birthday wish, 13.7-17.5 blessing, 17.7-25 petals, flute and a last wave. The name is always on screen.
  const push=1+.05*ease(t,3,8)-.05*ease(t,9.4,10.4), bx=Math.sin(t*.45)*7, layer=(img,z,m)=>{c.save();c.translate(540+bx*m,960);c.scale(z,z);c.drawImage(img,-540,-960,W,H);c.restore()};
  const Z=d=>1.02+(push-1)*d;
  c.drawImage(g.sky(),0,0);
  if(g.rays){c.save();c.globalCompositeOperation='lighter';c.translate(...SUN);c.rotate(t*.05);c.globalAlpha=g.rays;for(let i=0;i<18;i++){c.rotate(TAU/18);c.fillStyle=lin(c,0,0,0,-900,'#ffe9a0','#ffd06a55','#ffd06a00');c.beginPath();c.moveTo(0,0);c.lineTo(i%2?-34:-66,-950);c.lineTo(i%2?34:66,-950);c.fill()}c.restore()}
  g.air?.(c,t);
  for(const[f,z,m]of g.land)layer(f(),Z(z),m);
  g.shine?.(c,t);
  for(const[f,z,m]of g.near||[])layer(f(),Z(z),m);
  c.save();c.translate(540,960);c.scale(push,push);c.translate(-540+bx,-960);
  g.world?.(c,t);
  if(g.water)for(let i=0;i<3;i++){const u=(t*.3+i/3)%1;c.strokeStyle=`rgba(255,222,150,${.55*(1-u)})`;c.lineWidth=4;c.beginPath();c.ellipse(540,1502,260+u*260,40+u*44,0,0,TAU);c.stroke()}
  const bob=g.still?0:Math.sin(t*1.5)*6,ty=t-tap,gig=ty>=0&&ty<1.6?1:0;if(!g.air2)O(c,540,1524+bob*.4,390,62,rad(c,540,1524,390,'#050424cc','#05042466','#05042400'));if(g.water)O(c,540,1570,260,60,rad(c,540,1570,260,'#ff7fae55','#ff7fae00'));
  at(c,540,1496+bob,g.still?0:Math.sin(t*1.1)*.008,.94,()=>{
    g.sway?.(c,t);seatBack(g,c,t);
    const play=ease(t,2.7,3.2)*(1-ease(t,9.4,9.9))+ease(t,18,18.5)*(1-ease(t,21.6,22.1)),wave=Math.max(1-ease(t,2.3,2.8),ease(t,22,22.5)),b=t%3.1,says=(t>10.1&&t<13)||(t>13.9&&t<16.9);
    const joy=gig||(t>.9&&t<2)||(t>4&&t<5.6)||(t>7&&t<8.6)||(t>19.4&&t<21)||(t>22.8&&t<24.3)?1:0,hop=gig?-Math.abs(Math.sin(ty*9))*16*(1-ty/1.6):t>22.4?-Math.abs(Math.sin((t-22.4)*4.5))*9*(1-ease(t,24,24.8)):0;
    c.save();c.translate(0,-22+hop);c.translate(0,-452);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.22;c.drawImage(glow('#ffc070'),-400,-470,800,800);c.restore();
    krishna(c,t,{silk:1,play,wave:gig&&play<.1?1:wave,open:b>2.9?Math.abs((b-3)/.1):1,joy,talk:says?.5+.5*Math.sin(t*15):gig?1:.4,lift:says?.6:.15,look:.5*Math.sin(t*.9)});c.restore();
    seatFront(g,c,t)});
  g.front?.(c,t);
  for(let i=0;i<31;i++){const b0=3.1+i*.58,u=(t-b0)/2.1;if(u<0||u>1||(b0>8&&b0<18.3)||b0>20.6)continue;const x=290-u*140+Math.sin(u*7+i)*24,y=1110-u*360;c.globalAlpha=Math.sin(u*Math.PI);c.drawImage(glow('#ffe08a'),x-55,y-85,120,120);at(c,x,y,Math.sin(u*5)*.25,1.1,()=>{O(c,0,0,17,13,ROSE,-.35);P(c,i%2?'M15-4V-66C30-52 44-48 40-26':'M15-4V-62',null,ROSE,7);O(c,-3,-3,6,4,'#ffffff88',-.35)});c.globalAlpha=1}
  c.restore();
  (g.top||toran)(c,t);
  c.save();c.globalCompositeOperation='lighter';for(let i=0;i<34;i++){const y=1950-((t*(26+50*rnd(i))+rnd(i+9)*2000)%2000),r=8+26*rnd(i+30)*rnd(i+4);c.globalAlpha=(.25+.45*Math.abs(Math.sin(t*1.4+i)));c.drawImage(glow(g.ember),rnd(i+60)*W+Math.sin(t*.7+i)*30-r,y-r,r*2,r*2)}c.restore();
  g.weather?.(c,t);
  // petals fall from the first moment, and shower at the end
  const leaf=(i,y)=>{const big=i%9===0?2:1;at(c,rnd(i+20)*W+Math.sin(t*1.4+i)*50,y,t*(1+rnd(i))+i,big,()=>{c.scale(1,.35+.6*Math.abs(Math.sin(t*2.2+i)));c.globalAlpha=big>1?.55:.95;c.drawImage(petal(i%3?0:1),-9,-24,18,46)})};
  for(let i=0;i<20;i++)leaf(i,(t*(130+rnd(i)*160)+rnd(i+3)*2100)%2100-90);
  if(t>17.7)for(let i=20;i<100;i++){const y=(t-17.7-rnd(i+80)*4.6)*(260+rnd(i)*300)-90;if(y>-80&&y<2000)leaf(i,y)}
  c.globalAlpha=1;
  c.fillStyle=cache.vig||(cache.vig=(()=>{const g=c.createRadialGradient(540,900,620,540,960,1250);g.addColorStop(0,'#5a1c2000');g.addColorStop(1,'#5a1c2050');return g})());c.fillRect(0,0,W,H);
  // the wish with the child's name
  const a=Math.max(1-ease(t,9.6,9.9),ease(t,17.7,18)),z=(t<5?1+.03*Math.sin(clamp(t/.7)*Math.PI):t>17?.7+.3*pop(t,17.7,.6):1);
  if(a>0){c.globalAlpha=a;at(c,540,388,0,z*.86,()=>{c.translate(-540,-320);title(c,who,178);pill(c,`${who.day} ${MONTHS[who.month-1]}`,496,40)});
    for(let i=0;i<7;i++){const v=(t*.55+rnd(i))%1;twinkle(c,110+rnd(i+12)*860,215+rnd(i+33)*310,.5+.6*rnd(i+5),a*Math.max(0,Math.sin(v*TAU)))}c.globalAlpha=1}
  const b=pop(t,9.85,.5)*(1-ease(t,13.45,13.65)), b2=pop(t,13.7,.5)*(1-ease(t,17.4,17.6));
  c.save();c.translate(540,402);c.scale(.86,.86);c.translate(-540,-326);
  bubble(c,b,clamp(b*2),326,y=>{line(c,'Happy Krishna Conscious',y-62,"700 68px 'Oleo Script'",roseInk(c,y-62,68));line(c,'Birthday to you,',y+18,"700 68px 'Oleo Script'",roseInk(c,y+18,68));const f=fit(c,who.name+'!',790,104,0,NAME);line(c,who.name+'!',y+116,`800 ${f.size}px ${NAME}`,NAVY)});
  bubble(c,b2,clamp(b2*2),326,y=>{line(c,'May Krishna bless you,',y-62,"700 68px 'Oleo Script'",roseInk(c,y-62,68));const f=fit(c,who.name+'!',790,104,0,NAME);line(c,who.name+'!',y+42,`800 ${f.size}px ${NAME}`,NAVY);line(c,g.bless||'with a hundred joyful years',y+118,"700 54px 'Oleo Script'",roseInk(c,y+118,54))});
  c.restore();
  badge(c,art);
  c.fillStyle=lin(c,0,1540,0,1690,'#0b0a3000','#0b0a30ee');c.fillRect(0,1540,W,H-1540);
  face(c,art.prabhupada,128,1772,78);face(c,art.mahaprabhu,W-128,1772,78);
  line(c,'With love from the Gaurangadham',1722,"600 36px 'Baloo 2'",'#fff');line(c,'Roots & Wings family',1786,"800 56px 'Baloo 2'",'#ffd166');line(c,'HARE KRISHNA',1846,"800 38px 'Baloo 2'",'#fff');
}

/* ---------- photo flyer ---------- */
function drawFlyer(c,who,art){
  const g=pick(who);if(g.scene)return g.scene(c,6,who,art,FH);
  const D=-150; // lift the world so the navy ground sits lower on the page
  c.save();c.translate(0,D+60);c.drawImage(g.sky(),0,0);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=g.rays?.10:0;c.translate(...SUN);for(let i=0;i<18;i++){c.rotate(TAU/18);c.fillStyle=lin(c,0,0,0,-900,'#ffe9a0','#ffd06a00');c.beginPath();c.moveTo(0,0);c.lineTo(-50,-950);c.lineTo(50,-950);c.fill()}c.restore();c.restore();
  c.fillStyle='#b5def5';
  c.save();c.translate(0,D+90);g.air?.(c,.35);for(const[f]of g.land)c.drawImage(f(),0,0);if(g.still2)g.shine(c,.35);for(const[f]of g.near||[])c.drawImage(f(),0,-10);c.restore();
  c.fillStyle=lin(c,0,1290,0,1400,'#14124a00',NAVY);c.fillRect(0,1290,W,400);
  at(c,540,1300,0,.72,()=>{c.translate(-540,-1496);g.world?.(c,.35)});
  if(!g.air2)O(c,540,1306,300,40,rad(c,540,1306,300,'#050424aa','#05042400'));
  at(c,540,1300,0,.605,()=>{c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.22;c.drawImage(glow('#ffc070'),-520,-1020,1040,1040);c.restore();seatBack(g,c,.35);c.save();c.translate(0,-22-452);krishna(c,.35,mood(0,{wave:1,talk:.6}));c.restore();seatFront(g,c,.35)});
  at(c,540,1300,0,.72,()=>{c.translate(-540,-1496);g.front?.(c,.35,true)});
  c.save();c.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const r=6+20*rnd(i);c.globalAlpha=.2+.5*rnd(i+5);c.drawImage(glow(g.ember),rnd(i+60)*W-r,560+rnd(i+9)*800-r,r*2,r*2)}c.restore();
  for(let i=0;i<22;i++){const x=i%2?60+rnd(i)*220:800+rnd(i)*230,y=430+rnd(i+31)*760;at(c,x,y,rnd(i+7)*6,1,()=>{c.scale(1,.5+.5*rnd(i+2));c.drawImage(petal(i%3?0:1),-9,-24,18,46)})}
  if(g.haze){c.fillStyle=lin(c,0,0,0,420,g.haze+'f2',g.haze+'d0',g.haze+'00');c.fillRect(0,0,W,420)}
  face(c,art.prabhupada,142,142,86);face(c,art.mahaprabhu,W-142,142,86);
  line(c,'Gauranga Dham Seva Foundation',64,"800 34px 'Baloo 2'",g.dark?'#fff':NAVY);line(c,'in association with Harmonix',98,"700 24px 'Baloo 2'",g.dark?'#fff':NAVY);line(c,'(Under the aegis of ISKCON Secunderabad)',128,"600 21px 'Baloo 2'",g.dark?'#fff':NAVY);
  if(g.dark||g.haze){c.save();c.shadowColor='#05042444';c.shadowBlur=18;c.fillStyle='#fffaf0';c.beginPath();c.roundRect(370,136,340,264,34);c.fill();c.restore()}
  c.imageSmoothingQuality='high';c.drawImage(art.mark,464,136,152,160);line(c,'Gaurangadham',310,"400 19px 'Antic Slab'",NAVY);c.drawImage(art.word,390,293,300,102);
  title(c,who,486,1.02);
  pill(c,`${who.day} ${MONTHS[who.month-1]}`,1376,42);
  line(c,'May Lord Krishna bless you with wisdom,',1462,"600 33px 'Baloo 2'",'#fff');line(c,g.wish||'joy and a heart full of devotion.',1506,"600 33px 'Baloo 2'",'#fff');
  c.drawImage(art.harmonix,50,1546,126,100);line(c,'With love from the Gaurangadham Roots & Wings family',1588,"700 31px 'Baloo 2'",'#ffd166',615);line(c,'HARE KRISHNA',1638,"800 36px 'Baloo 2'",'#fff',615);
}
window.Greeting={drawScene,drawFlyer,LENGTH,W,H,FH,MONTHS,DESIGNS,kit:{TAU,W,H,SUN,SHORE,NAVY,ROSE,mix,rnd,blend,lin,rad,P,O,at,inside,soft,sprite,metal,glow,marigold,petal,drawPetal,plume,gem,toran,pot,lotusBack,lotusFront,krishna,mood,fit,line,pill,face,ease,pop,clamp,NAME}};
}
