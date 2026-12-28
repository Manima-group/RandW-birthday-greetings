// More worlds for little Krishna. Each design is drawn by code, so it adds only a few KB.
// sky: far backdrop. land / near: still layers. air, world, front, weather: moving parts. seatBack / seatFront: what Krishna sits on.
{
const {TAU,W,H,SUN,SHORE,mix,rnd,blend,lin,rad,P,O,at,inside,soft,sprite,metal,glow,marigold,petal,drawPetal,plume,gem,toran}=Greeting.kit;
const discs=(c,list,sh)=>list.forEach(([r,a,b])=>{c.save();c.shadowColor=sh;c.shadowBlur=36;c.shadowOffsetY=10;O(c,...SUN,r,r,lin(c,0,SUN[1]-r,0,SUN[1]+r*.6,a,b));c.restore()});
const hill=(c,d,a,b)=>{c.save();c.shadowColor='#1a1a0055';c.shadowBlur=24;P(c,d,lin(c,0,1040,0,1420,a,b));c.restore()};
const cloud=(c,x,y,s,a,b)=>at(c,x,y,0,s,()=>{c.save();c.shadowColor=b;c.shadowBlur=24;c.shadowOffsetY=8;c.beginPath();for(const[u,v,r]of[[-105,8,44],[-52,-24,62],[18,-44,74],[86,-12,56],[132,12,38]]){c.moveTo(u+r,v);c.arc(u,v,r,0,TAU)}c.rect(-105,0,237,52);c.fillStyle=lin(c,0,-110,0,60,a,b);c.fill();c.restore()});
// leaves gathered into a round tree top
const canopy=(c,x,y,r,n,seed,...k)=>{for(let i=0;i<n;i++){const u=i/n,a=rnd(i+seed)*TAU,d=Math.sqrt(rnd(i+seed+50))*r*(1-.25*u),px=x+Math.cos(a)*d,py=y+Math.sin(a)*d*.72,q=r*(.17+.1*rnd(i+seed+9));O(c,px,py,q,q*.8,rad(c,px-q*.3,py-q*.5,q*1.5,k[2],k[1],k[0]),a)}};
const trunk=(c,x,y,h,w,k)=>P(c,`M${x-w} ${y}C${x-w*.5} ${y-h*.4} ${x-w*.7} ${y-h*.7} ${x-w*1.5} ${y-h}H${x+w*1.4}C${x+w*.6} ${y-h*.7} ${x+w*.5} ${y-h*.4} ${x+w*1.2} ${y}z`,lin(c,x-w,0,x+w,0,...k));
const flower=(c,x,y,r,a,b)=>{for(let j=0;j<5;j++){const q=j/5*TAU+x;O(c,x+Math.cos(q)*r*.62,y+Math.sin(q)*r*.62,r*.5,r*.5,a)}O(c,x,y,r*.36,r*.36,b)};
const grass=(c,x,y,h,k)=>{for(let j=-3;j<=3;j++)P(c,`M${x+j*5} ${y}Q${x+j*6} ${y-h*.6} ${x+j*11} ${y-h*(1-.08*j*j)}`,null,k[(j+3)%k.length],4)};
const ground=(c,k)=>{c.fillStyle=lin(c,0,1240,0,H,...k);c.fillRect(0,1240,W,H-1240)};
const temple=(c,x,y,s,k,lamp)=>at(c,x,y,0,s,()=>{for(const[u,w,h]of[[-92,40,150],[92,40,150],[0,64,290]]){P(c,`M${u-w} 0C${u-w} ${-h*.5} ${u-w*.55} ${-h*.82} ${u} ${-h} ${u+w*.55} ${-h*.82} ${u+w} ${-h*.5} ${u+w} 0z`,lin(c,u-w,0,u+w,0,...k));for(let i=1;i<8;i++){const v=i/8,ww=w*Math.pow(1-v,.42);P(c,`M${u-ww} ${-h*v*.96}Q${u} ${-h*v*.96+9} ${u+ww} ${-h*v*.96}`,null,'#ffffff1c',3)}O(c,u,-h-4,11,9,'#f6c04c');P(c,`M${u} ${-h-8}v-30`,null,'#f6c04c',4)}c.fillStyle=k[0];c.fillRect(-150,-62,300,84);for(let i=-3;i<=3;i++)P(c,`M${i*40-13} 22v-44q13-24 26 0v44z`,lamp);P(c,'M0-328v-48l54 17-54 19','#e2447c')});

/* ---------- 2. moonlit Vrindavan ---------- */
const nightSky=()=>sprite('nsky',W,H,c=>{c.fillStyle=lin(c,0,0,0,1300,'#0b0d38','#171b5e','#37409a','#7a62b8');c.fillRect(0,0,W,H);
  discs(c,[[860,'#1b2170','#2a3188'],[690,'#262e86','#3a44a0'],[530,'#36429c','#5561b8'],[395,'#5a6ac0','#8b93d8']],'#05042466');
  c.save();c.shadowColor='#fff3c8';c.shadowBlur=90;O(c,...SUN,292,292,rad(c,SUN[0]-60,SUN[1]-70,380,'#fffef4','#fff4cf','#ffe2a0'));c.restore();
  for(const[x,y,r]of[[380,760,44],[690,1010,58],[720,740,30],[345,985,36],[560,680,22]])O(c,x,y,r,r*.9,'#f3cf8a44');
  for(let i=0;i<130;i++){const r=.8+2.4*rnd(i+7);c.globalAlpha=.35+.6*rnd(i+3);O(c,rnd(i)*W,rnd(i+300)*820,r,r,'#fff')}c.globalAlpha=1});
const nightLand=()=>sprite('nland',W,H,c=>{const K=['#1c2263','#3a4597','#5c68b8','#2c3584','#161b55'];
  temple(c,196,1170,.82,K,'#ffd98a');temple(c,884,1170,.82,K,'#ffd98a');
  hill(c,'M0 1130C160 1080 330 1130 470 1196H610C760 1130 920 1080 1080 1130V1330H0z','#2f6f8c','#174a6c');
  hill(c,'M0 1200C200 1150 400 1200 540 1228 680 1200 880 1150 1080 1200V1330H0z','#1c5a72','#0c3350');
  for(const m of[1,-1]){c.save();if(m<0){c.translate(W,0);c.scale(-1,1)}trunk(c,34,1330,720,34,['#1a1238','#4b3568','#1a1238']);canopy(c,20,610,250,90,m>0?5:60,'#0c2a44','#175064','#2f8a86');
    for(let i=0;i<9;i++)O(c,20+rnd(i+80)*200,520+rnd(i+91)*190,15,15,rad(c,16+rnd(i+80)*200,514+rnd(i+91)*190,22,'#fff6c4','#ffc84a','#c97a12'));
    for(let i=0;i<4;i++){const x=70+i*44,y=690-i*14,l=150-i*26;P(c,`M${x} ${y}q8 ${l*.5} 0 ${l}`,null,'#1f6a6c',4);for(let j=1;j<6;j++){O(c,x+8,y+j*l/6,10,5,'#2f8a86',.6);O(c,x-6,y+j*l/6+8,10,5,'#1f6a6c',-.6)}}c.restore()}});
const nightWater=()=>sprite('nwater',W,H,c=>{c.fillStyle=lin(c,0,SHORE-8,0,H,'#5a68b8','#2f3a8a','#171c5c','#0c0f3c','#070825');c.fillRect(0,SHORE-8,W,H);
  c.fillStyle=rad(c,540,SHORE,430,'#fff3c8bb','#ffe9b044','#ffe9b000');c.fillRect(0,SHORE-8,W,440);
  for(let i=0;i<90;i++){const u=rnd(i),s=(1-u)*.7+.3;O(c,540+(rnd(i+200)-.5)*(240+u*560),SHORE+6+u*u*420,(18+60*rnd(i+90))*s,1.4+2*u,`rgba(255,246,214,${.6*s})`)}});
const lotuses=()=>sprite('npads',W,H,c=>{const one=(x,y,r,s)=>{O(c,x,y+10,r*1.05,r*.33,'#04042466');c.fillStyle=lin(c,x-r,y,x+r,y,'#135a5c','#3a9a86','#135a5c');c.beginPath();c.ellipse(x,y,r,r*.3,0,.3,TAU-.02);c.lineTo(x,y);c.fill();at(c,x,y,0,s,()=>{for(const q of[-78,78,-54,54,-28,28,-10,10])at(c,0,0,q*Math.PI/180,1,()=>drawPetal(c,120,30,Math.abs(q)>50))})};
  one(112,1392,124,1);one(972,1400,130,1.05);one(292,1500,84,.62);one(800,1510,84,.62)});
const flies=(c,t)=>{c.save();c.globalCompositeOperation='lighter';for(let i=0;i<30;i++){const x=rnd(i+11)*W+Math.sin(t*(.5+rnd(i))+i)*70,y=640+rnd(i+21)*820+Math.cos(t*(.6+rnd(i+4))+i*2)*50,a=Math.max(0,Math.sin(t*(1.2+rnd(i+8))+i*3)),r=20+16*rnd(i);c.globalAlpha=a;c.drawImage(glow('#d8ff7a'),x-r,y-r,r*2,r*2);O(c,x,y,3.4,3.4,'#fbffd8')}c.restore()};

/* ---------- 3. with the cows ---------- */
const mornSky=()=>sprite('msky',W,H,c=>{c.fillStyle=lin(c,0,0,0,1100,'#8fd3f4','#cdeefc');c.fillRect(0,0,W,H);
  discs(c,[[860,'#d6f2fb','#c4ecf6'],[680,'#eefaf4','#dff5ea'],[500,'#fffbe0','#fff0b4'],[330,'#fff0a8','#ffdb62']],'#2a6a8030');
  cloud(c,170,640,1.05,'#ffffff','#d5ecf8');cloud(c,915,700,.95,'#ffffff','#d5ecf8');cloud(c,900,520,.55,'#ffffff','#dff1fa')});
const meadow=()=>sprite('meadow',W,H,c=>{
  hill(c,'M0 1010C180 900 330 960 470 1080 640 930 860 890 1080 1000V1400H0z','#9fd8c0','#5fb09a');
  hill(c,'M0 1130C170 1040 330 1080 520 1170 700 1070 900 1030 1080 1120V1460H0z','#b8e06c','#6cb544');
  for(const[x,y,r,q]of[[90,1080,92,1],[990,1070,96,30],[232,1108,56,70]]){trunk(c,x,y+100,130,10,['#5b3216','#a06a34','#5b3216']);canopy(c,x,y-30,r,40,q,'#2c7a34','#4fa83e','#a6d85a')}
  ground(c,['#8fcf4e','#5aa63a','#2f7a34','#1b4a3c','#101a44']);
  for(let i=0;i<80;i++){const y=1290+rnd(i)*340;grass(c,rnd(i+40)*W,y,22+(y-1290)*.08,['#4a9434','#7cc24a','#a9dc62'])}
  for(let i=0;i<46;i++){const y=1300+rnd(i+5)*300;flower(c,rnd(i+140)*W,y,9+(y-1300)*.02,['#fff','#ffd1e2','#ffe27a','#f58ab4'][i%4],['#f6b22e','#d3204f'][i%2])}});
function cow(c,t,k){ // k: colours and small differences
  const br=Math.sin(t*1.8+k.s)*3, ear=Math.max(0,Math.sin(t*1.3+k.s*2))**8, bl=(t+k.s*1.7)%3.7>3.55, nod=Math.sin(t*1.1+k.s)*.045;
  O(c,90,176,250,34,'#10281a55');
  const tail=Math.sin(t*2.2+k.s)*26;P(c,`M286 60C350 70 ${340+tail} 130 ${322+tail} 168`,null,k.b,13);O(c,320+tail,178,15,26,k.d,-.1);
  const B='M-70 168C-96 60-40-50 80-56 210-66 306 0 306 98 306 150 290 170 250 172z';P(c,B,lin(c,0,-60,0,176,k.a,k.a,k.b));
  inside(c,B,()=>{for(const[x,y,rx,ry]of k.spots)O(c,x,y,rx,ry,k.d+'cc',.3);soft(c,110,-20,130,50,'#ffffff77');soft(c,120,170,190,46,'#6a3f1a55')});
  for(const[x,w]of[[-24,58],[210,64]]){P(c,`M${x-w} 172C${x-w} 134 ${x+w} 134 ${x+w} 172z`,lin(c,0,140,0,176,k.a,k.b));O(c,x-w+15,165,17,12,'#5b3a22')}
  P(c,'M-96 86C-60 176 50 170 84 70',null,'#7a1f3c',7);for(let i=0;i<=10;i++){const u=i/10,v=1-u,x=v*v*-96+2*u*v*0+u*u*84,y=v*v*86+2*u*v*214+u*u*70;c.drawImage(marigold(),x-17,y-17,34,34)}
  at(c,0,146,Math.sin(t*2.4+k.s)*.14,1,()=>{P(c,'M-20 26C-20 0-13-14 0-16 13-14 20 0 20 26L26 33H-26z',metal(c,-24,0,24,0));O(c,0,37,6,6,'#8d4f0a')});
  at(c,-6,br,nod,1,()=>{ // head
    for(const m of[-1,1]){P(c,`M${m*30}-92C${m*46}-140 ${m*88}-142 ${m*80}-186 ${m*112}-150 ${m*92}-104 ${m*56}-78z`,metal(c,m*30,-180,m*100,-90),'#8a5a1a',2);
      at(c,m*66,-52,m*(.18+ear*.35),1,()=>{c.scale(m,1);P(c,'M0-14C40-44 96-34 112-4 90 26 36 28 0 16z',lin(c,0,-30,0,26,k.a,k.b));P(c,'M18-8C46-24 78-18 94-4 74 12 40 14 18 8z','#f7a9b8')})}
    const F='M-66-62C-74-116 74-116 66-62 72 0 56 34 48 70 30 106-30 106-48 70-56 34-72 0-66-62z';P(c,F,rad(c,-16,-40,170,k.a,k.a,k.b));
    if(k.blaze)inside(c,F,()=>P(c,'M-20-120C-14-50-30 20-40 90H40C30 20 14-50 20-120z','#fffaf0'));
    P(c,'M-34-98C-24-120-10-108 0-122 10-108 24-120 34-98 18-78-18-78-34-98z',k.d);
    P(c,'M-10-66C-10-44-6-36 0-34 6-36 10-44 10-66',null,'#d3204f',6);O(c,0,-72,5,5,'#ffd45e');
    O(c,0,68,54,36,rad(c,-10,56,64,'#ffe0dc','#f7b3b4','#e48f98'));for(const m of[-1,1])O(c,m*20,60,7,10,'#8a3f4e',m*.3);P(c,'M-26 82Q0 100 26 82',null,'#9c4656',4.5);
    for(const m of[-1,1]){soft(c,m*50,30,24,18,'#ff8fa877');if(bl||k.smile&&(t%6)>4.4)P(c,`M${m*36-19}-8Q${m*36} ${bl?6:-28} ${m*36+19}-8`,null,'#1c1022',6);else{O(c,m*36,-12,19,23,'#1c1022');O(c,m*36,-4,12,11,'#6a3f2a');O(c,m*36-5,-20,6.5,7.5,'#fff');O(c,m*36+6,-3,3.4,3.8,'#ffffffcc');P(c,`M${m*52}-26l${m*13}-9M${m*56}-16l${m*13}-3`,null,'#1c1022',4)}}
  })}
const WHITE={a:'#fffdf6',b:'#e3d3bd',d:'#c98f55',s:.4,spots:[[190,20,62,40],[60,110,40,30],[270,110,40,40]]}, BROWN={a:'#e8b27a',b:'#b87740',d:'#8a4f24',s:2.1,blaze:1,smile:1,spots:[[170,30,40,26]]}, TAN={a:'#f7dfb8',b:'#d9ad74',d:'#a8693a',s:3.4,smile:1,spots:[[190,60,50,34]]};
const mound=(c)=>{const d='M-470 96C-430 20-250-14 0-14 250-14 430 20 470 96 340 142-340 142-470 96z';O(c,0,110,480,50,'#10281a66');P(c,d,lin(c,0,-14,0,130,'#c4ea78','#7cc24a','#3f8a36'));inside(c,d,()=>{for(let i=0;i<50;i++)grass(c,-440+rnd(i+9)*880,30+rnd(i+19)*90,26,['#5aa63a','#a9dc62','#e0f59a'])})};

/* ---------- 4. flower swing ---------- */
const duskSky=()=>sprite('dsky',W,H,c=>{c.fillStyle=lin(c,0,0,0,1200,'#ffc2b0','#ffd9b8','#ffe9c4');c.fillRect(0,0,W,H);
  discs(c,[[860,'#ffd4c2','#ffc6b8'],[690,'#ffe4cc','#ffd3bd'],[520,'#fff1d6','#ffe0bd'],[370,'#fffbea','#ffedbf']],'#8a304030');
  cloud(c,150,560,.8,'#fff7ef','#ffc9bd');cloud(c,945,630,.9,'#fff7ef','#ffc9bd')});
const garden=()=>sprite('garden',W,H,c=>{temple(c,150,1160,.72,['#c25a78','#f09aa8','#ffc9c4','#e5839a','#b04a6c'],'#fff0c9');temple(c,930,1160,.72,['#c25a78','#f09aa8','#ffc9c4','#e5839a','#b04a6c'],'#fff0c9');
  hill(c,'M0 1130C200 1050 380 1110 540 1180 700 1110 880 1050 1080 1130V1420H0z','#a8d88a','#5fae6a');
  ground(c,['#7cc47a','#3f9a68','#1f6a5a','#143a50','#101a44']);
  for(const[x,y,r,q]of[[60,1230,150,3],[1020,1230,150,44],[250,1270,84,88],[832,1270,84,110]]){canopy(c,x,y,r,46,q,'#1f6a48','#3a9a58','#8fd07a');for(let i=0;i<r/6;i++)flower(c,x+(rnd(i+q)-.5)*r*1.7,y+(rnd(i+q+20)-.5)*r*1.15,14+6*rnd(i+q),['#ff7fae','#ffffff','#ffb3cf'][i%3],'#ffd45e')}
  for(let i=0;i<60;i++){const y=1390+rnd(i)*230;grass(c,rnd(i+40)*W,y,26,['#2f8a58','#5fb872','#9fdc8a'])}
  for(let i=0;i<30;i++)flower(c,rnd(i+240)*W,1400+rnd(i+15)*190,12,['#ff7fae','#fff','#ffe27a'][i%3],'#f6b22e');
  // the branch that holds the swing
  c.save();c.shadowColor='#5a201844';c.shadowBlur=20;c.shadowOffsetY=8;P(c,'M-20 22C240 78 800 78 1100 22V-20H-20z',lin(c,0,0,0,80,'#6b3a1c','#a86a38','#5b2f16'));c.restore();
  canopy(c,40,30,240,70,9,'#1f6a48','#3a9a58','#8fd07a');canopy(c,1040,30,240,70,29,'#1f6a48','#3a9a58','#8fd07a');canopy(c,540,-34,300,50,59,'#1f6a48','#3a9a58','#8fd07a');
  for(let i=0;i<34;i++){const x=rnd(i+301)*W,e=Math.abs(x-540)/540;flower(c,x,10+rnd(i+331)*(40+170*e*e),17,['#ff7fae','#fff','#ffb3cf'][i%3],'#ffd45e')}});
const heap=c=>{const f=marigold();for(let i=0;i<30;i++){const u=i/29*2-1,x=u*205+(i%2)*8,y=2+(1-u*u)*-26+(i%3)*17,z=36+(i%4)*4;if(i%4===2)flower(c,x,y,21,i%8===2?'#ffffff':'#ff8fb8','#ffd45e');else c.drawImage(f,x-z/2,y-z/2,z,z)}for(let i=-3;i<=3;i++)at(c,i*30,2-Math.abs(i)*3,i*.32,.34,()=>drawPetal(c,120,34,i%2))};
const rope=(c,x,a,b)=>{P(c,`M${x} ${a}V${b}`,null,'#7a430a',13);P(c,`M${x} ${a}V${b}`,null,'#ffd45e',7);const f=marigold();for(let y=b-20,i=0;y>a;y-=62,i++){if(i%2)flower(c,x,y,19,'#ffffff','#f6b22e');else c.drawImage(f,x-25,y-25,50,50)}};
const swingBack=(c)=>{for(const x of[-352,352])rope(c,x,-2300,20);
  const A='M-300 30V-250C-300-520-120-610 0-690 120-610 300-520 300-250V30z';c.save();c.shadowColor='#5a201866';c.shadowBlur=30;c.shadowOffsetY=10;P(c,A,metal(c,-300,-690,300,30));c.restore();
  c.save();c.scale(.9,.94);P(c,A,lin(c,0,-690,0,30,'#e2558a','#b0205c','#7a0d42'));inside(c,A,()=>{for(let i=0;i<7;i++)for(let j=0;j<9;j++){const x=-300+j*75+(i%2)*37,y=-620+i*98;P(c,`M${x}-0z`,null,'#fff0',1);O(c,x,y,7,7,'#ffd45e66');P(c,`M${x} ${y-40}L${x+37} ${y}L${x} ${y+40}L${x-37} ${y}z`,null,'#ffd45e33',3)}});P(c,A,null,'#ffe08a',4);c.restore();
  gem(c,0,-640,17,'#1fa58a','#0b5548')};
const swingFront=(c,t)=>{const f=marigold();heap(c);c.save();c.shadowColor='#3a102066';c.shadowBlur=24;c.shadowOffsetY=12;c.fillStyle=lin(c,0,2,0,66,'#ffe08a','#d98a1c','#8a4a0a');c.beginPath();c.roundRect(-392,8,784,54,27);c.fill();c.restore();
  c.fillStyle=lin(c,0,-14,0,22,'#f27aa4','#b0205c');c.beginPath();c.roundRect(-356,-12,712,34,17);c.fill();P(c,'M-376 34H376',null,'#fff3bd',3);for(let i=-7;i<=7;i++)gem(c,i*49,36,i%2?7:9,i%2?'#1fa58a':'#d3204f',i%2?'#0b5548':'#7d0b34');
  for(let i=0;i<13;i++){const x=-360+i*60,n=i%2?2:3,s=Math.sin(t*2+i*.5)*.1;at(c,x,60,s,1,()=>{for(let j=0;j<n;j++)c.drawImage(f,-19,j*32-6,38,38);O(c,0,n*32+4,7,11,'#fff8e0')})}};

/* ---------- 5. peacock garden after the rain ---------- */
const rainSky=()=>sprite('rsky',W,H,c=>{c.fillStyle=lin(c,0,0,0,1200,'#5fb8c4','#a4dcd8','#dff4e4');c.fillRect(0,0,W,H);
  c.save();c.shadowColor='#0a4a5a40';c.shadowBlur=20;[['#f2647e',860],['#f99a52',800],['#ffd05a',740],['#8fd07a',680],['#5ab8e0',620],['#8a7ad8',560]].forEach(([k,r])=>O(c,SUN[0],SUN[1]+110,r*.86,r*.86,k));c.restore();
  O(c,SUN[0],SUN[1]+110,430,430,rad(c,540,960,430,'#fffef0','#f4fbdc','#cdeedd'));
  cloud(c,110,650,1.15,'#ffffff','#b8dfe4');cloud(c,985,650,1.15,'#ffffff','#b8dfe4');cloud(c,70,440,.7,'#f4fbff','#a8d4dc');cloud(c,1010,400,.75,'#f4fbff','#a8d4dc')});
const grove=()=>sprite('grove',W,H,c=>{
  hill(c,'M0 1090C160 1010 340 1070 540 1170 740 1070 920 1010 1080 1090V1400H0z','#4fb89a','#2a8a7c');
  for(const m of[1,-1]){c.save();if(m<0){c.translate(W,0);c.scale(-1,1)}canopy(c,30,1090,140,50,m>0?15:75,'#12604a','#2a8f5c','#7ccf78');canopy(c,250,1190,80,26,m>0?25:85,'#12604a','#2a8f5c','#7ccf78');c.restore()}
  hill(c,'M0 1200C200 1160 400 1210 540 1228 680 1210 880 1160 1080 1200V1330H0z','#3aa878','#1a7462')});
const pond=()=>sprite('pond',W,H,c=>{c.fillStyle=lin(c,0,SHORE-8,0,H,'#a8e4dc','#4aa8b0','#1f6a88','#143a66','#0d1540');c.fillRect(0,SHORE-8,W,H);c.fillStyle=rad(c,540,SHORE,430,'#ffffffaa','#dff4e455','#dff4e400');c.fillRect(0,SHORE-8,W,440);
  for(let i=0;i<70;i++){const u=rnd(i),s=(1-u)*.7+.3;O(c,540+(rnd(i+200)-.5)*(400+u*700),SHORE+6+u*u*420,(18+60*rnd(i+90))*s,1.4+2*u,`rgba(255,255,255,${.45*s})`)}
  for(const m of[1,-1]){c.save();if(m<0){c.translate(W,0);c.scale(-1,1)}const b='M-20 1392C90 1366 280 1376 330 1440 350 1500 190 1560-20 1560z';c.save();c.shadowColor='#04203066';c.shadowBlur=24;P(c,b,lin(c,0,1370,0,1560,'#9ddc6a','#4fa858','#1a5a52'));c.restore();for(let i=0;i<22;i++)grass(c,rnd(i+60)*280,1412+rnd(i+70)*70,28,['#3f9450','#7cc85e','#c0ec84']);c.restore()}});
const fan=()=>sprite('fan',1180,700,c=>{c.translate(590,640);const p=plume();for(const[n,L,s,o]of[[15,1,96,1],[12,.8,90,1],[9,.58,80,1]])for(let i=0;i<n;i++){const a=(i/(n-1)*2-1)*s*Math.PI/180;at(c,0,0,a,1,()=>c.drawImage(p,-180*L*.92,-545*L*1.06,360*L*.92,560*L*1.06))}
  O(c,0,-30,86,96,rad(c,0,-40,100,'#3f9ad0','#1c6aa8','#0f7a5a'))});
function peacock(c,t,k){const sw=Math.sin(t*1.5+k),look=Math.sin(t*.9+k)*4,bl=(t+k)%3.3>3.15;
  at(c,0,0,sw*.03,.72,()=>{const sh=1+.012*Math.sin(t*7+k);c.scale(sh,1);c.drawImage(fan(),-590,-640)});
  for(const m of[-16,18])P(c,`M${m} 40V84M${m-13} 88L${m} 80 ${m+13} 88`,null,'#b0763a',7);
  P(c,'M-60-26C-70 34-30 58 6 58 48 56 70 14 54-26 40-70 44-96 40-128 34-160-22-160-26-126-30-90-50-70-60-26z',rad(c,-14,-30,130,'#4fb4f0','#1c62c4','#123a94'));
  for(let i=0;i<14;i++)P(c,`M${-38+(i%5)*19} ${-14+(i/5|0)*20}q9 11 18 0`,null,'#8fe0f066',3);
  at(c,8+look,-146,sw*.05,1,()=>{for(let i=-2;i<=2;i++){P(c,`M0-30L${i*13}-68`,null,'#0f4a94',3);O(c,i*13,-71,7,8,'#37c0c8');O(c,i*13,-71,3,3.500,'#ffd45e')}
    O(c,0,0,40,37,rad(c,-10,-12,60,'#5cc0f6','#1f6ad0','#123f9c'));P(c,'M36-6L66 6 34 15z','#f2b23a','#a86a12',2);O(c,14,-6,15,12,'#fff');bl?P(c,'M5-5Q15 3 25-5',null,'#160d2c',5):(O(c,17,-5,8,9,'#160d2c'),O(c,14,-8,3,3,'#fff'));soft(c,2,17,14,10,'#ff9fc088')})}
const rain=(c,t)=>{c.save();c.strokeStyle='#e8fbff';c.lineCap='round';for(let i=0;i<46;i++){const v=620+420*rnd(i),y=(t*v+rnd(i+9)*2100)%2100-90,x=(rnd(i+40)*1240-t*60*rnd(i+2))%1240,l=26+26*rnd(i+3);c.globalAlpha=.22+.3*rnd(i+5);c.lineWidth=2+1.6*rnd(i);c.beginPath();c.moveTo(x,y);c.lineTo(x-l*.12,y+l);c.stroke()}c.restore()};

const drops=(c,t)=>{c.save();c.strokeStyle='#e8fbff';for(let i=0;i<16;i++){const u=(t*.9+rnd(i))%1;c.globalAlpha=.6*(1-u);c.lineWidth=2.5;c.beginPath();c.ellipse(rnd(i+12)*W,SHORE+70+rnd(i+23)*230,8+u*38,2+u*9,0,0,TAU);c.stroke()}c.restore()};

Greeting.DESIGNS.push(
{id:'moon',label:'Moonlit Vrindavan',dark:true,water:true,rays:0,ember:'#ffe9a0',sky:nightSky,land:[[nightLand,.35,.5],[nightWater,.35,.5]],near:[[lotuses,.6,.8]],weather:flies,
  bless:'with peace and sweet dreams',wish:'peace and a heart full of devotion.',
  dress:{shawl:['#35c08a','#0f7a5c','#064434'],edge:'#8ff0c855',hem:['#064a3a','#1a9a72'],sash:['#35c08a','#065a44']}},
{id:'cows',label:'With the cows',rays:.10,ember:'#fff6c4',sky:mornSky,land:[[meadow,.35,.5]],air2:true,still:true,
  bless:'with kindness for everyone',wish:'kindness and a heart full of devotion.',
  dress:{shawl:['#ff9a4a','#e0601c','#8a2c08'],edge:'#ffd09a66',hem:['#8a2c08','#e0601c'],sash:['#ff9a4a','#a83c0a']},
  world(c,t){at(c,142,1262,0,.92,()=>{c.scale(-1,1);cow(c,t,WHITE)});at(c,906,1312,0,.86,()=>cow(c,t,BROWN))},
  front(c,t){at(c,150,1500,0,.6,()=>{c.scale(-1,1);cow(c,t,TAN)});for(let i=0;i<9;i++){const x=700+i*46;flower(c,x,1540+Math.sin(i*2)*22,15,['#fff','#ff9ac0','#ffe27a'][i%3],'#f6b22e')}},
  seatBack:mound,seatFront:heap},
{id:'swing',label:'Flower swing',rays:.08,ember:'#ffd0dc',sky:duskSky,land:[[garden,.2,.4]],air2:true,still:true,top(){},haze:'#fff4ea',
  bless:'with laughter all year long',wish:'laughter and a heart full of devotion.',
  dress:{shawl:['#5a8cf0','#2a4ab8','#142a78'],edge:'#b0ccff66',dhoti:['#fff6c4','#ffd34e','#f0a020','#b06a0a'],hem:['#142a78','#3a62d8'],sash:['#5a8cf0','#1c3a98']},
  sway(c,t){c.translate(0,-1500);c.rotate(Math.sin(t*1.25)*.034);c.translate(0,1500);c.translate(0,-34)},seatBack:swingBack,seatFront:swingFront},
{id:'peacock',label:'Peacock garden',water:true,rays:0,ember:'#ffffff',sky:rainSky,land:[[grove,.35,.5],[pond,.35,.5]],shine:drops,weather:rain,haze:'#f4fff8',
  bless:'and may your heart dance with joy',wish:'joy and a heart full of devotion.',
  dress:{shawl:['#a86ae0','#6a2ca8','#3a1068'],edge:'#dcb8ff55',hem:['#3a1068','#8a3cc8'],sash:['#a86ae0','#4a1880']},
  world(c,t){at(c,150,1418,0,1,()=>peacock(c,t,.3));at(c,930,1418,0,1,()=>{c.scale(-1,1);peacock(c,t,2)})}});
}
