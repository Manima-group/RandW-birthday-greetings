/* Three simple greetings: a plain page, the logo, the name and one short wish. */
(()=>{
const {TAU,W,NAVY,ROSE,rnd,lin,rad,P,O,at,inside,sprite,petal,plume,marigold,lotusBack,lotusFront,krishna,mood,fit,line,ease,pop,clamp,NAME}=Greeting.kit;
const SCRIPT="'Kaushan Script'";
const logo=(c,art,y,s)=>at(c,540,y,0,s,()=>{c.imageSmoothingQuality='high';c.drawImage(art.mark,-76,0,152,160);line(c,'Gaurangadham',174,"400 19px 'Antic Slab'",NAVY,0);c.drawImage(art.word,-150,157,300,102)});
// words come in softly from the left, one after another
const words=(c,s,y,size,font,k,t,t0)=>{c.font=`${size}px ${font}`;const w=s.split(' '),sp=c.measureText(' ').width,L=w.map(x=>c.measureText(x).width);let x=540-(L.reduce((a,b)=>a+b,0)+sp*(w.length-1))/2;c.textAlign='left';c.textBaseline='alphabetic';c.fillStyle=k;w.forEach((q,i)=>{const e=ease(t,t0+i*.18,t0+i*.18+.6);c.globalAlpha=e;c.fillText(q,x-(1-e)*40,y);x+=L[i]+sp});c.globalAlpha=1};
const WISH=[['May Lord Krishna bless you','with happiness and devotion'],['Keep chanting, keep learning','and keep smiling'],['Wishing you good health,','wisdom and lots of love']];
function text(c,t,who,y,ink,ink2){
  words(c,'Happy Krishna Conscious',y,82,SCRIPT,ink,t,.3);words(c,'Birthday',y+150,150,SCRIPT,ink,t,.8);
  const q=fit(c,'Dear '+who.name,900,112,88,NAME),n=q.lines.length,lh=q.size*.98,z=pop(t,1.4,.6);
  if(z>0)at(c,540,y+285+(n-1)*lh/2,0,z,()=>q.lines.forEach((l,i)=>line(c,l,q.size*.3+(i-(n-1)/2)*lh,`800 ${q.size}px ${NAME}`,ink2,0)));
  const yy=y+390+(n-1)*lh;
  c.globalAlpha=ease(t,1.9,2.4);line(c,`${who.day} ${Greeting.MONTHS[who.month-1]}`,yy,"700 46px 'Baloo 2'",ink);
  WISH.forEach((w,i)=>{const a=i*7.4+2.2,b=i<2?a+7.4:99,o=ease(t,a,a+.6)*(1-ease(t,b-.5,b));if(o>0){c.globalAlpha=o;w.forEach((l,k)=>line(c,l,yy+92+k*60,"600 46px 'Baloo 2'",'#4b4a66'))}});c.globalAlpha=1;return yy+165}
const foot=(c,H,k)=>{line(c,'With love from the Gaurangadham',H-150,"600 34px 'Baloo 2'",'#4b4a66');line(c,'Roots & Wings family',H-94,"800 50px 'Baloo 2'",k);line(c,'HARE KRISHNA',H-44,"800 32px 'Baloo 2'",NAVY)};
const page=(c,H,a,b)=>{c.fillStyle=lin(c,0,0,0,H,a,b);c.fillRect(0,0,W,H)};

/* ---------- balloons and confetti ---------- */
const wash=(c,x,y,r,k,seed)=>{for(let j=0;j<4;j++){c.globalAlpha=.24;c.fillStyle=k;c.beginPath();for(let i=0;i<=60;i++){const a=i/60*TAU,u=i%60,q=r*(.86-.09*j)*(1+.07*Math.sin(a*3+seed+j)+.05*Math.sin(a*7+seed*2+j*2)+.035*(rnd(u+seed*70+j*61)-.5));c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.fill()}c.globalAlpha=1};
const BAL=[['#4a55b8','#24327c','#8f9bf0'],['#ec6f9c','#b92a63','#ffc0d6'],['#ffc14d','#e08a12','#ffe7a8'],['#43b8a8','#14786c','#a5ece0']];
const balloon=(c,x,y,r,k,tie)=>{const[a,b,h]=BAL[k];P(c,`M${x} ${y+r*1.2}Q${(x+tie[0])/2+18} ${(y+tie[1])/2+40} ${tie[0]} ${tie[1]}`,null,'#8b88a8',3);
  const d=new Path2D(`M${x} ${y+r*1.18}C${x-r*.55} ${y+r*1.05} ${x-r} ${y+r*.5} ${x-r} ${y-r*.08}A${r} ${r*1.04} 0 0 1 ${x+r} ${y-r*.08}C${x+r} ${y+r*.5} ${x+r*.55} ${y+r*1.05} ${x} ${y+r*1.18}z`);
  P(c,`M${x} ${y+r*1.13}l-13 22h26z`,b);P(c,d,rad(c,x-r*.3,y-r*.4,r*1.7,h,a,b));
  inside(c,d,()=>{c.globalAlpha=.5;O(c,x-r*.45,y-r*.45,r*.13,r*.3,'#fff',.6);c.globalAlpha=.16;O(c,x+r*.15,y+r*.75,r*.8,r*.35,'#fff');c.globalAlpha=1})};
const bunch=(c,x,y,s,t,k,dir)=>at(c,x,y+Math.sin(t*1.1+k)*12,Math.sin(t*.8+k)*.03,s,()=>{const tie=[0,330];balloon(c,-78,40,82,k,tie);balloon(c,82,28,86,(k+1)%4,tie);balloon(c,4,-78,94,(k+2)%4,tie);
  P(c,'M0 330C-50 292-66 344 0 334 66 344 50 292 0 330M0 332C-8 360-26 372-20 402M0 332C10 358 28 372 18 404',null,'#24327c',8)});
const popper=(c,x,y,rot)=>at(c,x,y,rot,1,()=>{const d=new Path2D('M-88 0L0 250 88 0z');P(c,d,'#24327c');inside(c,d,()=>{for(let i=0;i<4;i++)P(c,`M-120 ${58+i*62}Q0 ${92+i*62} 120 ${30+i*62}`,null,'#ffc14d',20)});O(c,0,0,90,24,'#ffc14d');O(c,0,0,74,15,'#17205a')});
const CK=['#24327c','#e2447f','#ffb52e','#25a08f','#6f7ff0'];
const burst=(c,x,y,ang,t,seed)=>{const T=[1,6.4,11.8,17.2,21.6];for(const s of T){const u=t-s;if(u<0||u>4)continue;c.globalAlpha=1-ease(u,2.6,4);
  for(let i=0;i<34;i++){const a=ang+(rnd(i+seed)-.5)*1.0,v=560+rnd(i+seed+40)*900,k=(1-Math.exp(-u*2.1))/2.1,px=x+Math.cos(a)*v*k,py=y+Math.sin(a)*v*k+95*u*u;at(c,px,py,u*(2+4*rnd(i))+i,1,()=>{c.scale(1,.35+.65*Math.abs(Math.sin(u*4+i)));c.fillStyle=CK[i%5];if(i%3)c.fillRect(-9,-6,18,12);else{c.beginPath();c.arc(0,0,8,0,TAU);c.fill()}})}
  for(let i=0;i<4;i++){const a=ang+(i-1.5)*.24,v=640+i*110,k=(1-Math.exp(-u*2.4))/2.4,px=x+Math.cos(a)*v*k,py=y+Math.sin(a)*v*k+60*u*u;at(c,px,py,a+Math.PI/2+Math.sin(u*2+i)*.4,1,()=>{let d='M0 -70';for(let n=0;n<4;n++)d+=`q${(n%2?-1:1)*34} 20 0 40`;P(c,d,null,CK[(i+1)%5],9)})}c.globalAlpha=1}};
const speck=H=>sprite('speck'+H,W,H,c=>{for(const[x0,y0,w,h,n]of[[20,40,310,H*.21,70],[430,H*.68,630,H*.21,120]])for(let i=0;i<n;i++){const a=rnd(i+x0)*TAU;at(c,x0+rnd(i+x0+300)*w,y0+rnd(i+x0+500)*h,a,1,()=>{const k=CK[i%5];c.globalAlpha=.75;if(i%3===0)P(c,'M0-13q9 6 0 13t0 13',null,k,3.5);else if(i%3===1)O(c,0,0,4,4,k);else{c.fillStyle=k;c.fillRect(-2,-9,4,18)}})}});
const balloons={id:'balloons',tune:'flute',label:'Simple: balloons',scene(c,t,who,art,H){page(c,H,'#ffffff','#fffaf3');
  const e=ease(t,0,.9);wash(c,W+10,-10,390*e+1,'#e98aae',1);wash(c,-10,H+10,430*e+1,'#e98aae',2);
  c.globalAlpha=ease(t,.4,1.4)*(.8+.2*Math.sin(t*1.5));c.drawImage(speck(H),0,0);c.globalAlpha=1;
  const up=1-ease(t,0,1.3);const V=H>1800;bunch(c,V?905:930,(V?190:165)+up*260,V?.74:.6,t,0);bunch(c,V?176:140,H-(V?500:400)+up*300,V?.94:.74,t,2);
  popper(c,W-70,70,-Math.PI*.75);popper(c,70,H-70,Math.PI*.25);burst(c,W-90,90,Math.PI*.75,t,1);burst(c,90,H-90,-Math.PI*.25,t,9);
  logo(c,art,90,1.18);text(c,t,who,H*.31,ROSE,'#24327c');foot(c,H,ROSE)}};

/* ---------- peacock feathers and a small Krishna ---------- */
const feathers=(c,x,y,rot,s,t,f)=>at(c,x,y,rot,s,()=>{for(const[q,z]of[[-.5,.86],[.5,.86],[0,1]])at(c,0,0,q+Math.sin(t*.9+q*4)*.03,z,()=>c.drawImage(plume(),-180,-545))});
const feather={id:'feather',tune:'mantra',label:'Simple: little Krishna',scene(c,t,who,art,H){page(c,H,'#fffdf7','#fdf3e0');
  c.fillStyle=rad(c,540,H-560,560,'#ffd98a88','#ffe9b033','#ffe9b000');c.fillRect(0,0,W,H);
  const e=1-ease(t,0,1.2);feathers(c,-20-e*200,-10,2.36,.92,t);feathers(c,W+20+e*200,-10,-2.36,.92,t+2);
  logo(c,art,64,1.08);const low=text(c,t,who,H*(H>1800?.265:.258),'#0f6f66',NAVY);
  const by=H-(H>1800?250:235),s=Math.min(.64,(by-low-10)/917),b=t%3.1,joy=(t>.9&&t<2)||(t>7&&t<8.6)||(t>19.4&&t<21)?1:0,play=ease(t,8.7,9.2)*(1-ease(t,17,17.5));
  O(c,540,by+16,250*s*1.6,34,rad(c,540,by+16,250*s*1.6,'#7a3a0044','#7a3a0000'));
  at(c,540,by+Math.sin(t*1.5)*4,0,s,()=>{lotusBack(c,1);c.save();c.translate(0,-474);krishna(c,t,{silk:1,play,wave:1-play,open:b>2.9?Math.abs((b-3)/.1):1,joy,talk:.5,lift:.2,look:.5*Math.sin(t*.9)});c.restore();lotusFront(c,1)});
  for(let i=0;i<22;i++){const y=(t*(90+rnd(i)*110)+rnd(i+3)*2100)%(H+180)-90,side=i%2?W-150+rnd(i+20)*150:rnd(i+20)*150;at(c,side+Math.sin(t*1.2+i)*26,y,t*(.6+rnd(i))+i,1.2,()=>{c.scale(1,.35+.6*Math.abs(Math.sin(t*1.8+i)));c.drawImage(petal(i%3?0:1),-9,-24,18,46)})}
  foot(c,H,ROSE)}};

/* ---------- a golden rangoli that draws itself around the name ---------- */
const GOLD='#f3c969';
// one path drawn from 0 to all of its length
const trace=(c,d,L,u,k,w)=>{if(u<=0)return;c.save();if(u<1)c.setLineDash([L*u,L]);P(c,d,null,k,w);c.restore()};
const rangoli={id:'rangoli',tune:'sitar',label:'Simple: golden rangoli',scene(c,t,who,art,H){
  page(c,H,'#0d4f4c','#083634');const y=H*.545,k=H>1800?1:.86;
  c.fillStyle=rad(c,540,y,640*k,'#1d8a8066','#1d8a8000');c.fillRect(0,0,W,H);
  at(c,540,y,0,k,()=>{
    const u=(a,b)=>ease(t,a,b);
    at(c,0,0,t*.055,1,()=>{for(let i=0;i<16;i++)at(c,0,0,i/16*TAU,1,()=>{const lit=u(2.6,3.4)*Math.pow(Math.max(0,Math.cos(t*1.9-i/16*TAU)),4),z=1+.09*lit;c.translate(0,-352);c.scale(z,z);c.translate(0,352);if(lit>.02){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.75*lit;O(c,0,-436,120,120,rad(c,0,-436,120,'#ffcf6acc','#ffb03a44','#ffb03a00'));c.restore()}c.globalAlpha=.9*u(1.4+i*.05,2.2+i*.05);P(c,'M0-352C-74-400-70-466 0-520 70-466 74-400 0-352',i%2?'#7a2348':'#16706a');c.globalAlpha=1;trace(c,'M0-352C-74-400-70-466 0-520 70-466 74-400 0-352',380,u(.2+i*.05,1.5+i*.05),GOLD,5);trace(c,'M0-376C-34-408-32-440 0-470 32-440 34-408 0-376',220,u(.9+i*.05,2+i*.05),'#f08a5d',4);const s=pop(t,1.4+i*.05,.4);if(s>0){O(c,0,-420,9*s,9*s,'#fff3d0')}});
      for(let i=0;i<16;i++)at(c,0,0,(i+.5)/16*TAU,1,()=>{const s=pop(t,1.7+i*.05,.5);if(s>0){O(c,0,-486,11*s,11*s,'#f2799f');O(c,0,-512,6*s,6*s,GOLD)}})});
    at(c,0,0,-t*.09,1,()=>{for(let i=0;i<48;i++){const s=pop(t,.2+i*.025,.3);if(s>0)at(c,0,0,i/48*TAU,1,()=>O(c,0,-340,5*s,5*s,i%3?GOLD:'#fff3d0'))}});
    c.save();c.rotate(-Math.PI/2);const q=u(0,1.6);if(q>0){c.strokeStyle=GOLD;c.lineWidth=4;c.lineCap='round';c.beginPath();c.arc(0,0,322,0,TAU*q);c.stroke()}
    // the point of light that draws the circle, then keeps going round it
    const go=t<1.6?TAU*q:(t-1.6)*1.15;c.globalCompositeOperation='lighter';for(const o of t<1.6?[0]:[0,Math.PI])for(let i=0;i<16;i++){const a=go+o-i*.035,r=(t<1.6?34:26)*(1-i/17);c.globalAlpha=1-i/16;O(c,Math.cos(a)*322,Math.sin(a)*322,r,r,rad(c,Math.cos(a)*322,Math.sin(a)*322,r,'#fff6d0ff','#ffcf6a88','#ffb03a00'))}c.restore()});
  // rings of golden sparks open from behind the rangoli
  c.save();c.globalCompositeOperation='lighter';for(const b of[3,9.6,17,21.6]){const v=(t-b)/2.4;if(v<0||v>1)continue;for(let i=0;i<72;i++){const a=i/72*TAU+rnd(i)*.1,e=1-Math.pow(1-v,3),d=(330+(260+260*rnd(i+7))*e)*k,x=540+Math.cos(a)*d,yy=y+Math.sin(a)*d+90*v*v,q=(5+9*rnd(i+3))*(1-v)+1;c.globalAlpha=(1-v)*(.6+.4*Math.sin(t*22+i));O(c,x,yy,q*2.4,q*2.4,rad(c,x,yy,q*2.4,'#fff3c4ff',i%4?'#ffc24a88':'#f2799f99','#ffb03a00'))}}c.restore();
  // marigold petals drift down, with a shower at the end
  for(let i=0;i<70;i++){const late=i>=18;let yy;if(late){yy=(t-18-rnd(i+80)*4)*(300+rnd(i)*300)-60;if(t<18||yy<-50||yy>H+50)continue}else yy=((t*(80+rnd(i)*110)+rnd(i+3)*2200)%(H+200))-100;at(c,rnd(i+20)*W+Math.sin(t*1.3+i)*40,yy,t*(.8+rnd(i))+i,1,()=>{c.scale(1,.35+.6*Math.abs(Math.sin(t*2+i)));c.globalAlpha=.9;P(c,'M0-20C17-13 15 13 0 21-15 13-17-13 0-20z',i%3?'#f59a23':i%2?'#f2799f':'#ffd05a')})}
  // small lamps in the four corners of the rangoli
  for(const[x,yy]of[[96,y-470*k],[984,y-470*k],[96,y+470*k],[984,y+470*k]]){const s=pop(t,2.2,.5)*k;if(s>0)at(c,x,yy,0,s,()=>{c.save();c.globalCompositeOperation='lighter';const r=88+8*Math.sin(t*7+x);O(c,0,-30,r,r,rad(c,0,-30,r,'#ffb24a99','#ff8a2a33','#ff8a2a00'));c.restore();P(c,`M0-74C${20+4*Math.sin(t*9+x)}-44 18-20 0-14-18-20-20-44 0-74z`,lin(c,0,-74,0,-14,'#fff6c9','#ffc043','#ff7a1f'));P(c,'M-52-14C-44 28 44 28 52-14 20-4-20-4-52-14z',lin(c,0,-14,0,24,'#e0793a','#8d3b14'));O(c,0,-14,50,8,'#ffd98a')})}
  c.save();c.globalCompositeOperation='lighter';if(t>2.6)for(let i=0;i<28;i++){const v=(t*(.22+.18*rnd(i))+rnd(i+5))%1,x=(i%2?984:96)+Math.sin(t*1.6+i)*26,yy=y+(i%4<2?-470:470)*k-60-v*230,q=9*(1-v)+2;c.globalAlpha=Math.sin(v*Math.PI)*.9;O(c,x,yy,q,q,rad(c,x,yy,q,'#fff0bcff','#ff9a3a00'))}c.restore();
  c.save();c.shadowColor='#00000044';c.shadowBlur=24;c.fillStyle='#fffdf6';c.beginPath();const ls=H>1800?1:.84;c.roundRect(540-190*ls,(H>1800?60:36),380*ls,300*ls,36);c.fill();c.restore();logo(c,art,(H>1800?80:54),ls);
  const f=fit(c,who.name,515*k,128*k,92*k,NAME),n=f.lines.length,lh=f.size*.98,beat=[9.6,17,21.6].reduce((m,b)=>m+(t>b&&t<b+.9?Math.sin((t-b)/.9*Math.PI)*.1:0),0),z=pop(t,1.6,.6)*(1+beat+.012*Math.sin(t*2.4)),top=y-(n>1?158:124)*k;
  words(c,'Happy Krishna Conscious',top,47*k,SCRIPT,GOLD,t,.6);words(c,'Birthday',top+82*k,84*k,SCRIPT,GOLD,t,1);
  if(z>0)at(c,540,top+(n>1?160:172)*k+(n-1)*lh/2,0,z,()=>f.lines.forEach((l,i)=>line(c,l,f.size*.3+(i-(n-1)/2)*lh,`800 ${f.size}px ${NAME}`,'#ffffff',0)));
  if(t>2.2)for(let i=0;i<8;i++){const v=(t*.5+rnd(i+2))%1,a=Math.max(0,Math.sin(v*TAU)),x=540+(rnd(i+12)-.5)*520*k,yy=y+(rnd(i+33)-.5)*430*k;c.globalAlpha=a;at(c,x,yy,0,.35+.35*rnd(i+5),()=>P(c,'M0-34Q3-3 34 0 3 3 0 34-3 3-34 0-3-3 0-34z','#fff1b8'))}
  c.globalAlpha=ease(t,2,2.5);line(c,`${who.day} ${Greeting.MONTHS[who.month-1]}`,top+(n>1?160:172)*k+(n-1)*lh+f.size*.5+50*k,`700 ${42*k}px 'Baloo 2'`,'#ffd9a0');c.globalAlpha=1;
  WISH.forEach((w,i)=>{const a=i*7.4+2.4,b=i<2?a+7.4:99,o=ease(t,a,a+.6)*(1-ease(t,b-.5,b));if(o>0){c.globalAlpha=o;line(c,w.join(' '),H-196,"600 38px 'Baloo 2'",'#fff3d0');c.globalAlpha=1}});
  line(c,'With love from the Gaurangadham Roots & Wings family',H-108,"600 34px 'Baloo 2'",GOLD);line(c,'HARE KRISHNA',H-54,"800 34px 'Baloo 2'",'#fff')}};
Greeting.DESIGNS.unshift(balloons,feather,rangoli);
})();
