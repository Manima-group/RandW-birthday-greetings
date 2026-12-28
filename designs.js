// More worlds for little Krishna. Each design is drawn by code, so it adds only a few KB.
// sky: far backdrop. land / near: still layers. air, world, front, weather: moving parts. seatBack / seatFront: what Krishna sits on.
{
const {TAU,W,H,SUN,SHORE,mix,rnd,blend,lin,rad,P,O,at,inside,soft,sprite,metal,glow,marigold,petal,drawPetal,plume,gem,toran,pot,lotusBack,lotusFront}=Greeting.kit;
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

/* ---------- shared pieces for the festival designs ---------- */
const bush=(c,x,y,r,a,b,d)=>{for(const[u,v,q]of[[-.62,.2,.44],[.62,.2,.44],[-.3,-.22,.5],[.34,-.2,.48],[0,.1,.56]])O(c,x+u*r,y+v*r,q*r,q*r*.9,rad(c,x+u*r-q*r*.3,y+v*r-q*r*.5,q*r*1.5,d,b,a))};
const flame=(c,x,y,s,t,i)=>{const f=1+.12*Math.sin(t*11+i*2)+.08*Math.sin(t*17+i),r=70*s;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.75;c.drawImage(glow('#ffb84a'),x-r,y-r*1.25,r*2,r*2);c.restore();at(c,x,y,Math.sin(t*5+i)*.07,s,()=>{c.scale(1,f);P(c,'M0 6C-16 0-15-20 0-46 15-20 16 0 0 6z','#ff9a2a');P(c,'M0 4C-9 0-8-13 0-28 8-13 9 0 0 4z','#fff0a0')})};
const diya=(c,x,y,s,t,i)=>{flame(c,x,y-14*s,s*.8,t,i);at(c,x,y,0,s,()=>{P(c,'M-40-14C-34 18-18 24 0 24 18 24 34 18 40-14z',lin(c,-40,0,40,0,'#8a3a14','#e88a4a','#9c4418'));O(c,0,-14,40,9,'#5a2208');O(c,0,-13,33,6,'#f2b04a');for(let k=-2;k<=2;k++)O(c,k*13,4+(2-Math.abs(k))*2,3.4,3.4,'#ffe08a')})};
const rangoli=(c,x,y,s,ks)=>at(c,x,y,0,s,()=>{c.scale(1,.27);for(let r=0;r<4;r++){const R=440-r*100,n=24-r*4;for(let i=0;i<n;i++)at(c,0,0,i/n*TAU+r*.13,1,()=>{P(c,`M0 ${-R+74}C-52 ${-R+50}-40 ${-R+6} 0 ${-R-14} 40 ${-R+6} 52 ${-R+50} 0 ${-R+74}z`,ks[r%ks.length],'#fffaf0',5);O(c,0,-R+34,10,10,'#fffaf0')})}O(c,0,0,90,90,ks[0]);O(c,0,0,60,60,'#fffaf0')});
const cushion=(c,a,b,d)=>{O(c,0,70,420,46,'#1a0a2055');const D='M-392 34C-400-8-330-22 0-22 330-22 400-8 392 34 398 84 330 98 0 98-330 98-398 84-392 34z';P(c,D,lin(c,0,-22,0,98,a,b,d));inside(c,D,()=>{for(let i=-8;i<=8;i++)P(c,`M${i*40}-20C${i*48} 20 ${i*48} 60 ${i*42} 98`,null,'#ffffff22',4);soft(c,0,0,340,26,'#ffffff55')});P(c,'M-390 38C-300 62 300 62 390 38',null,'#ffd45e',9);for(let i=-9;i<=9;i++)O(c,i*41,57-Math.abs(i)*1.6,6,6,'#fff3bd');for(const m of[-1,1]){O(c,m*394,38,13,13,'#ffd45e');P(c,`M${m*394} 50L${m*394-15} 96H${m*394+15}z`,lin(c,0,50,0,96,'#ffd45e','#c87a12'))}};
const seatOn=(a,b,d)=>({seatBack:c=>cushion(c,a,b,d),seatFront:heap});
const floor=(c,y,...ks)=>{c.fillStyle=lin(c,0,y,0,H,...ks);c.fillRect(0,y,W,H-y)};
const lampStand=(c,x,y,s,t,i)=>{at(c,x,y,0,s,()=>{P(c,'M-62 0C-50-22-16-26-14-44L-10-330H10L14-44C16-26 50-22 62 0z',metal(c,-40,0,40,0));for(const[v,w]of[[-110,52],[-220,40]]){P(c,`M${-w} ${v}C${-w*.6} ${v+24} ${w*.6} ${v+24} ${w} ${v}z`,metal(c,-w,0,w,0))}P(c,'M-66-330C-46-292 46-292 66-330z',metal(c,-66,0,66,0));P(c,'M0-336C-14-366 14-380 0-410',null,metal(c,-10,-410,10,-336),7)});for(let j=-2;j<=2;j++)flame(c,x+j*27*s,y+(-332+Math.abs(j)*3)*s,s*.62,t,i+j);for(const[v,w]of[[-110,46],[-220,34]])for(const m of[-1,1])flame(c,x+m*w*s,y+v*s,s*.5,t,i+v+m)};
const bell=(c,x,y,l,s,t,i)=>at(c,x,y,Math.sin(t*1.6+i)*.05,1,()=>{P(c,`M0 0V${l}`,null,'#a9640b',5);P(c,`M0 0V${l}`,null,'#ffd968',2);at(c,0,l+20,0,s,()=>{P(c,'M-34 44C-34 0-22-24 0-28 22-24 34 0 34 44L46 58H-46z',metal(c,-40,0,40,0),'#8d4f0a',2);O(c,0,64,10,10,'#8d4f0a')})});
const swan=(c,t,k)=>{const n=Math.sin(t*1.2+k)*.05;O(c,20,64,150,20,'#2a206033');P(c,'M150-30C196-60 190 4 160 30z','#e6e0f4');const B='M-96 10C-90 76 60 88 150 40 176 20 180-20 168-46 110-20 40-66-30-40-70-30-98-16-96 10z';P(c,B,lin(c,0,-50,0,80,'#ffffff','#f6f2ff','#cfc6ea'));for(let i=0;i<4;i++)P(c,`M${-20+i*24} ${-24+i*3}C${40+i*24} ${-50+i*8} ${104+i*14} ${-34+i*8} ${150-i*4} ${-20+i*14}C${100+i*8} ${14+i*8} ${20+i*20} ${20+i*6} ${-20+i*24} ${-24+i*3}z`,'#ffffff','#d8d0ee',2);
  at(c,-74,0,n,1,()=>{P(c,'M-12 24C-44-40 40-90-6-146-20-166-54-158-60-136',null,'#ffffff',38);P(c,'M-8 26C-34-34 52-90 6-150',null,'#d8d0ee77',6);O(c,-54,-140,28,25,'#ffffff');P(c,'M-76-146L-120-124-74-122z','#f29a2e');P(c,'M-78-148C-66-150-62-130-74-122z','#2a1a3a');O(c,-56,-146,5.5,6.5,'#1c1022');O(c,-58,-148,2,2,'#fff');soft(c,-52,-128,11,8,'#ff9fc0aa');P(c,'M-66-162L-60-180-52-166-44-182-38-162z',metal(c,-66,-180,-38,-162))})};
const deer=(c,t,k)=>{const bl=(t+k)%3.5>3.35,ear=Math.max(0,Math.sin(t*1.7+k))**8*.3;O(c,70,170,190,26,'#10281a44');const B='M-56 164C-76 70-30-30 70-34 180-36 236 40 232 110 230 150 214 166 180 168z';P(c,B,lin(c,0,-34,0,168,'#e8a860','#d18a42','#b8702e'));inside(c,B,()=>{soft(c,60,172,150,50,'#fff0d4');for(let i=0;i<13;i++)O(c,60+rnd(i+k)*150,0+rnd(i+k+30)*90,8,7,'#fff4dc')});P(c,'M226 70Q262 50 250 96z','#fff4dc');for(const x of[-10,140]){P(c,`M${x-44} 168C${x-44} 138 ${x+44} 138 ${x+44} 168z`,'#c47c38');O(c,x-40,163,13,9,'#5b3216')}
  at(c,-14,-20,Math.sin(t*1.1+k)*.05,1,()=>{P(c,'M-40 90C-44 30-30 0 0 0 30 0 46 40 44 90z',lin(c,-40,0,40,0,'#c47c38','#e8a860'));for(const m of[-1,1]){P(c,`M${m*20}-120C${m*26}-160 ${m*56}-170 ${m*50}-206M${m*30}-154Q${m*8}-172 ${m*12}-192M${m*48}-178Q${m*70}-184 ${m*76}-202`,null,'#8a5a2a',9);at(c,m*46,-96,m*ear,1,()=>{c.scale(m,1);P(c,'M0-12C30-52 74-46 86-30 70 2 26 14 0 10z','#d18a42');P(c,'M14-10C36-34 62-34 72-26 58-6 32 2 14-10z','#f7c0b0')})}
    const F='M-54-84C-58-134 58-134 54-84 52-44 30-6 0 0-30-6-52-44-54-84z';P(c,F,rad(c,-12,-90,110,'#f4bd78','#dc964c','#c47c38'));inside(c,F,()=>soft(c,0,-4,44,40,'#fff4dc'));O(c,0,-14,15,11,'#4a2412');P(c,'M-12 0Q0 8 12 0',null,'#8a4a2a',3.5);O(c,0,-104,6,9,'#d3204f');for(const m of[-1,1]){soft(c,m*36,-40,17,12,'#ff8f9877');bl?P(c,`M${m*28-15}-66Q${m*28}-56 ${m*28+15}-66`,null,'#1c1022',5):(O(c,m*28,-68,16,20,'#1c1022'),O(c,m*28-5,-75,6,7,'#fff'),O(c,m*28+5,-61,3,3,'#ffffffcc'),P(c,`M${m*42}-80l${m*11}-8`,null,'#1c1022',4))}});
  for(let i=0;i<=8;i++){const u=i/8,v=1-u;c.drawImage(marigold(),-64+u*96-12,58+u*v*110-12,26,26)}};
const parrot=(c,t,k)=>{P(c,'M-6 40L-26 130-6 124 6 134 18 46z',lin(c,0,40,0,130,'#2f9a4a','#1a6ab0'));P(c,'M-30-10C-36 40-14 62 8 56 34 46 34 0 20-26 6-48-24-44-30-10z',lin(c,-30,0,34,0,'#7cd85a','#3aa84a'));P(c,'M-4-14C-16 24 0 60 14 72 30 40 30 6 16-14z','#2a8a44');at(c,-4,-38,Math.sin(t*2+k)*.12,1,()=>{O(c,0,0,26,24,rad(c,-6,-8,40,'#a4ec7a','#4ab84e'));P(c,'M-22-4C-46-4-44 18-28 20-20 14-18 6-22-4z','#e8384a');O(c,-6,-4,7,7,'#fff');O(c,-7,-4,4,4.5,'#160d2c');P(c,'M-18 18Q0 30 20 14',null,'#e8384a',4)})};
const balloon=(c,x,y,s,k,d,t,i)=>{const w=Math.sin(t*1.1+i)*10;P(c,`M${x+w} ${y+78*s}Q${x+w*2} ${y+190*s} ${x} ${y+330*s}`,null,'#ffffffaa',2.5);at(c,x+w,y+Math.sin(t*1.4+i*2)*9,w*.006,s,()=>{P(c,'M0 82L-11 96H11z',d);P(c,'M0 84C-46 60-66 14-60-22-52-72 52-72 60-22 66 14 46 60 0 84z',rad(c,-20,-30,120,'#ffffff',k,d));P(c,'M-38-28Q-34-48-18-52',null,'#ffffffcc',9)})};
const gift=(c,x,y,w,h,k,d,r)=>{c.save();c.shadowColor='#3a104055';c.shadowBlur=16;c.shadowOffsetY=8;c.fillStyle=lin(c,x-w/2,0,x+w/2,0,k,d);c.fillRect(x-w/2,y-h,w,h);c.restore();c.fillStyle=r;c.fillRect(x-w*.09,y-h,w*.18,h);c.fillStyle=lin(c,0,y-h-10,0,y-h+24,k,d);c.fillRect(x-w/2-8,y-h-12,w+16,34);c.fillStyle=r;c.fillRect(x-w*.09,y-h-12,w*.18,34);for(const m of[-1,1])P(c,`M${x} ${y-h-12}C${x+m*20} ${y-h-70} ${x+m*78} ${y-h-66} ${x+m*58} ${y-h-26} ${x+m*44} ${y-h-10} ${x+m*16} ${y-h-10} ${x} ${y-h-12}z`,r,'#ffffff66',3)};
const cake=(c,x,y,s,t)=>{at(c,x,y,0,s,()=>{O(c,0,4,170,24,'#3a104044');O(c,0,-4,162,22,metal(c,-160,0,160,0));for(const[w,h,b,a,d]of[[138,96,-6,'#fff4f8','#f2b8d0'],[98,82,-98,'#ffd1e2','#f08ab4'],[60,66,-176,'#fff4f8','#f2b8d0']]){c.fillStyle=lin(c,-w,0,w,0,d,a,a,d);c.fillRect(-w,b-h,w*2,h);O(c,0,b,w,13,d);O(c,0,b-h,w,13,'#fffafc');P(c,`M${-w} ${b-h}${Array.from({length:8},(_,i)=>`q${w/8} ${i%2?30:46} ${w/4} 0`).join('')}`,'#d3204f');for(let i=-3;i<=3;i++)O(c,i*w/3.6,b-20-(9-i*i)*-.6,6,6,i%2?'#ffd45e':'#fff')}
  for(const m of[-1,0,1]){c.fillStyle=lin(c,0,-300,0,-242,'#ffd45e','#f08a2a');c.fillRect(m*32-5,-298,10,56)}});for(const m of[-1,0,1])flame(c,x+m*32*s,y-300*s,s*.55,t,m+4)};

/* ---------- 6. butter pots in Nanda's house ---------- */
const house=()=>sprite('house',W,H,c=>{c.fillStyle=lin(c,0,0,0,1250,'#ffe3a8','#f9c678','#ee9f58');c.fillRect(0,0,W,H);
  const A='M176 1262V900C176 640 380 560 540 500 700 560 904 640 904 900V1262z';c.save();c.shadowColor='#7a340055';c.shadowBlur=34;P(c,A,'#fff6de','#b8602a',22);c.restore();P(c,A,null,'#ffdf9a',8);
  inside(c,A,()=>{c.fillStyle=lin(c,0,500,0,1260,'#bfe6f7','#fff3c8');c.fillRect(150,480,780,800);O(c,...SUN,300,300,rad(c,540,860,300,'#fffbe0','#ffe89a','#ffd76a'));c.beginPath();hill(c,'M100 1130C300 1060 500 1110 640 1150 780 1090 900 1090 1000 1130V1300H100z','#a5d86a','#5aa848');bush(c,220,1080,90,'#2c7a34','#4fa83e','#a6d85a');bush(c,862,1080,90,'#2c7a34','#4fa83e','#a6d85a')});
  for(let i=0;i<9;i++)for(const m of[0,1]){const x=m?1000:80,y=650+i*70;at(c,x,y,i%2?.4:-.4,.24,()=>{for(const q of[-60,60,-30,30,0])at(c,0,0,q*Math.PI/180,1,()=>drawPetal(c,120,34,q%60===0))})}
  floor(c,1254,'#d9834a','#b0562a','#6a2c22','#241238');c.fillStyle='#fff0c9';c.fillRect(0,1246,W,10);rangoli(c,540,1500,1.12,['#d3204f','#f6a52e','#2f9a7a','#fff0c9'])});
const pots=(c,x,y,s,n)=>{O(c,x,y+4,130*s,22*s,'#3a141055');c.drawImage(pot(),x-150*s,y-256*s,300*s,300*s);if(n>1)c.drawImage(pot(),x-105*s,y-410*s,210*s,210*s)};
const matki=(c,x,l,s,t,i)=>at(c,x,-10,Math.sin(t*1.2+i)*.045,1,()=>{for(const m of[-1,0,1])P(c,`M0 ${l-120}L${m*66*s} ${l}`,null,'#a9743a',5);P(c,`M0 0V${l-120}`,null,'#a9743a',7);c.drawImage(pot(),-150*s,l-92*s,300*s,300*s);for(let j=-2;j<=2;j++)c.drawImage(marigold(),j*34*s-16,l+60*s-Math.abs(j)*7-16,32,32)});

/* ---------- 7. festival of lamps ---------- */
const lampSky=()=>sprite('lsky',W,H,c=>{c.fillStyle=lin(c,0,0,0,1300,'#160632','#3a0f5a','#7a2168','#d2603e');c.fillRect(0,0,W,H);
  discs(c,[[860,'#2a0c4a','#451464'],[690,'#451662','#6a2070'],[530,'#6f2470','#9c3a68'],[400,'#b04a62','#e08050']],'#08021866');O(c,...SUN,300,300,rad(c,540,860,300,'#fff0b8','#ffc85e','#f2913a'));
  for(let i=0;i<90;i++){const r=.8+2*rnd(i+7);c.globalAlpha=.3+.6*rnd(i+3);O(c,rnd(i)*W,rnd(i+300)*700,r,r,'#fff')}c.globalAlpha=1});
const lampLand=()=>sprite('lland',W,H,c=>{const K=['#3a1250','#8a3468','#d8705a','#7a2a62','#2c0c42'];temple(c,150,1220,1.35,K,'#ffe08a');temple(c,930,1220,1.35,K,'#ffe08a');for(const x of[150,930])for(let i=0;i<30;i++){const u=rnd(i+x),v=rnd(i+x+40);O(c,x+(u-.5)*230*(1-v*.7),1220-v*350,3.4,3.4,'#ffe9a0')}
  floor(c,1238,'#a8483e','#6a2350','#34124c','#100828');for(let i=0;i<4;i++){c.fillStyle=lin(c,0,1238+i*64,0,1262+i*64,'#e0885a','#8a3450');c.fillRect(0,1238+i*64,W,14)}rangoli(c,540,1500,1.12,['#ffb43a','#d3204f','#2fae98','#8a3cc8'])});
const lamps=(c,t)=>{for(let j=0;j<3;j++)for(let i=0;i<10;i++){const x=54+i*108+(j%2)*30;if(x>300&&x<790&&j)continue;diya(c,x,1240+j*92,.5+j*.17,t,i+j*10)}};
const kandil=(c,x,l,k,d,t,i)=>at(c,x,-10,Math.sin(t*1.1+i)*.05,1,()=>{P(c,`M0 0V${l}`,null,'#ffd968',4);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.6;c.drawImage(glow('#ffb84a'),-130,l-70,260,260);c.restore();P(c,`M0 ${l-8}L56 ${l+30}V${l+92}L0 ${l+130}-56 ${l+92}V${l+30}z`,rad(c,0,l+60,80,'#fff3bd',k,d),'#ffe08a',5);P(c,`M0 ${l-8}V${l+130}M-56 ${l+30}L56 ${l+92}M56 ${l+30}L-56 ${l+92}`,null,'#ffe08a88',3);for(let j=-2;j<=2;j++)P(c,`M${j*15} ${l+124-Math.abs(j)*9}q${Math.sin(t*2+j+i)*9} 42 0 ${84-Math.abs(j)*12}`,null,j%2?'#ffd45e':k,6)});
const skyLamps=(c,t)=>{for(let i=0;i<9;i++){const y=1000-((t*(16+14*rnd(i))+rnd(i+5)*900)%900),x=[80,1000,170,910,60,1020,230,850,140][i]+Math.sin(t*.6+i)*20,s=.35+.3*rnd(i+2);c.save();c.globalAlpha=.85*Math.min(1,(1000-y)/140);at(c,x,y,0,s,()=>{c.drawImage(glow('#ffb84a'),-90,-90,180,180);P(c,'M-34-44Q0-58 34-44L42 34Q0 46-42 34z',lin(c,0,-50,0,40,'#ff9a4a','#ffe9a0'))});c.restore()}};

/* ---------- 8. boat on the Yamuna ---------- */
const dusk=()=>sprite('ysky',W,H,c=>{c.fillStyle=lin(c,0,0,0,1250,'#6a4a9c','#c86a94','#ff9e6e','#ffd58a');c.fillRect(0,0,W,H);discs(c,[[860,'#a868a8','#e08a8e'],[690,'#d8809a','#f8a57c'],[520,'#f7a285','#ffc27c'],[380,'#ffc98a','#ffdf94']],'#4a103030');O(c,...SUN,270,270,rad(c,540,880,270,'#fffbe0','#ffee9c','#ffd15a'));
  cloud(c,150,610,.9,'#ffd9c4','#d8809a');cloud(c,940,560,.8,'#ffd9c4','#d8809a')});
const banks=()=>sprite('banks',W,H,c=>{const K=['#7a3a6a','#c8708a','#f7a88a','#b05a7c','#6a2f60'];temple(c,150,1190,.95,K,'#ffe9a0');temple(c,935,1190,.95,K,'#ffe9a0');hill(c,'M0 1170C140 1130 300 1150 420 1210H660C780 1150 940 1130 1080 1170V1290H0z','#8a6a9c','#4a4a86');for(const[x,r,q]of[[34,96,3],[1046,96,33],[270,46,63],[812,46,93]])bush(c,x,1140,r,'#3a3a72','#5a5a94','#b89ac0');
  c.fillStyle=lin(c,0,1222,0,H,'#ffc07a','#d87a8a','#6a4a94','#2a2a6a','#100c38');c.fillRect(0,1222,W,H);c.fillStyle=rad(c,540,1230,420,'#fff0b0cc','#ffd07a55','#ffd07a00');c.fillRect(0,1222,W,430);for(let i=0;i<80;i++){const u=rnd(i),s=(1-u)*.7+.3;O(c,540+(rnd(i+200)-.5)*(260+u*800),1232+u*u*420,(20+60*rnd(i+90))*s,1.5+2*u,`rgba(255,236,180,${.5*s})`)}});
const birds=(c,t)=>{for(let i=0;i<7;i++){const x=((t*26+i*52+[0,70,140,210,140,70,0][i])%1400)-160,y=690-[0,26,52,78,104,130,156][i]*.5+Math.sin(t+i)*6,w=Math.sin(t*7+i)*9;P(c,`M${x-20} ${y-w}Q${x-9} ${y-10} ${x} ${y}Q${x+9} ${y-10} ${x+20} ${y-w}`,null,'#5a2a5a',4.5)}};
const boatBack=c=>{P(c,'M-430-40C-300 20 300 20 430-40L400 40H-400z','#5a2a14');P(c,'M-430-40C-300 14 300 14 430-40',null,'#8a4a1c',10)};
const boatFront=(c,t)=>{heap(c);const B='M-520-96C-440 6-280 14 0 14 280 14 420 6 500-70 488 60 380 132 0 136-380 132-500 40-520-96z';c.save();c.shadowColor='#1a0a3088';c.shadowBlur=26;c.shadowOffsetY=12;P(c,B,lin(c,0,0,0,136,'#d8843a','#a8501c','#5e2410'));c.restore();inside(c,B,()=>{for(let i=1;i<4;i++)P(c,`M-520 ${-80+i*30}C-400 ${20+i*30} 400 ${20+i*30} 500 ${-60+i*30}`,null,'#5e241077',5);for(let i=-9;i<=9;i++){const x=i*48,y=66-i*i*.55;for(let j=0;j<6;j++)at(c,x,y,j/6*TAU,1,()=>P(c,'M0 0C-7-8-5-17 0-20 5-17 7-8 0 0z',i%2?'#fff0c9':'#ff9ac0'));O(c,x,y,5,5,'#ffd45e')}});P(c,'M-520-96C-440 6-280 14 0 14 280 14 420 6 500-70',null,'#7a430a',19);P(c,'M-520-96C-440 6-280 14 0 14 280 14 420 6 500-70',null,metal(c,-500,-90,500,20),13);
  // peacock prow
  const N='M-470-60C-580-90-540-190-486-210-440-228-430-290-484-300';P(c,N,null,'#123a94',50);P(c,N,null,'#2a78d8',38);P(c,'M-480-70C-566-100-526-184-480-202',null,'#7cc4f8',5);O(c,-486,-300,36,33,rad(c,-496,-312,54,'#5cc0f6','#1f6ad0'));P(c,'M-516-306L-560-290-514-282z','#f2b23a','#a86a12',2);O(c,-498,-306,11,12,'#fff');O(c,-500,-305,6,7,'#160d2c');for(let i=-2;i<=2;i++){P(c,`M-484-328L${-484+i*14}-368`,null,'#0f4a94',3);O(c,-484+i*14,-371,7,7,'#ffd45e')}O(c,-470,-66,34,30,metal(c,-500,-90,-440,-40));for(let i=0;i<5;i++)at(c,452,-52,-.35+i*.3,.36,()=>c.drawImage(plume(),-180,-545));
  const f=marigold();for(let i=0;i<24;i++){const u=i/23,x=-470+u*930,y=10-Math.pow(Math.abs(u*2-1),3)*66+Math.abs(Math.sin(u*Math.PI*6))*26;c.drawImage(f,x-15,y-15,30,30)}
  for(let i=0;i<9;i++)O(c,-440+i*110+Math.sin(t*1.8+i)*18,132+Math.sin(t*2.2+i*1.7)*6,86,9,'#ffe9b066')};

/* ---------- 9. under the kadamba tree ---------- */
const goldSky=()=>sprite('gsky',W,H,c=>{c.fillStyle=lin(c,0,0,0,1200,'#fff0b0','#ffe08a','#f7f0a8');c.fillRect(0,0,W,H);discs(c,[[860,'#fff3c0','#f4e492'],[680,'#fff8d6','#fdeea6'],[500,'#fffbe6','#fff2b4'],[340,'#fffef4','#fff6c8']],'#6a5a0030')});
const kadamba=()=>sprite('kadamba',W,H,c=>{hill(c,'M0 1090C200 1010 380 1070 540 1160 720 1060 900 1010 1080 1090V1400H0z','#c8dc7a','#7cb35a');for(const[x,y,r,q]of[[300,1110,70,13],[800,1110,70,53]])bush(c,x,y,r,'#4a8a3a','#7cb84a','#cfe07a');
  for(const m of[1,-1]){c.save();if(m<0){c.translate(W,0);c.scale(-1,1)}trunk(c,44,1420,900,m>0?64:44,['#4a2a14','#a06a3a','#4a2a14']);P(c,'M60 760C130 700 190 690 260 640',null,'#7a4a24',26);canopy(c,60,600,270,110,m>0?7:77,'#2f6a2c','#5a9a3a','#b4d45a');for(let i=0;i<13;i++){const x=20+rnd(i+m*3+20)*290,y=500+rnd(i+m*3+44)*250;for(let j=0;j<18;j++)P(c,`M${x} ${y}l${Math.cos(j/18*TAU)*25} ${Math.sin(j/18*TAU)*25}`,null,'#fff3bd',3);O(c,x,y,19,19,rad(c,x-6,y-7,26,'#ffe88a','#f7b02a','#d9820f'))}c.restore()}
  ground(c,['#a8cf5a','#6aa83e','#3a7a3a','#1f4a40','#101a44']);for(let i=0;i<70;i++){const y=1300+rnd(i)*330;grass(c,rnd(i+40)*W,y,24,['#5a9a34','#8cc24a','#c4dc62'])}for(let i=0;i<34;i++)flower(c,rnd(i+140)*W,1320+rnd(i+5)*290,11,['#fff','#ffe27a','#ffb3cf'][i%3],'#f6902e')});
const leaves=(c,t)=>{for(let i=0;i<20;i++){const y=(t*(90+70*rnd(i))+rnd(i+3)*2000)%2000-60;at(c,rnd(i+8)*W+Math.sin(t*1.3+i)*60,y,t*1.2+i,1,()=>{c.scale(1,.4+.6*Math.abs(Math.sin(t*2+i)));P(c,'M0-17C12-6 12 8 0 17-12 8-12-6 0-17z',['#f7b02a','#8cc24a','#ffd45e'][i%3])})}};

/* ---------- 10. birthday party ---------- */
const partySky=()=>sprite('psky',W,H,c=>{c.fillStyle=lin(c,0,0,0,1250,'#c9b8ff','#ffc8e6','#ffe4d0');c.fillRect(0,0,W,H);discs(c,[[860,'#e2d2ff','#ffd2ec'],[690,'#f4e2ff','#ffe0ee'],[520,'#fff0fa','#ffeedd'],[370,'#fffdf4','#fff2c4']],'#6a206030');
  for(let i=0;i<70;i++)at(c,rnd(i)*W,rnd(i+80)*1200,rnd(i+9)*6,1,()=>{c.globalAlpha=.55;i%3?(c.fillStyle=['#ff7fae','#ffd45e','#7ac8f0','#a88af0'][i%4],c.fillRect(-9,-4,18,8)):O(c,0,0,6,6,'#ff9a5a')});c.globalAlpha=1;
  floor(c,1262,'#f7a8c8','#c86aa8','#6a3a94','#1a1450');c.fillStyle='#ffffff88';c.fillRect(0,1256,W,7);rangoli(c,540,1500,1.12,['#ffd45e','#ff7fae','#7ac8f0','#fff'])});
const bunting=(c,t)=>{for(let s=0;s<3;s++){const x0=s*360;P(c,`M${x0} -6Q${x0+180} ${104+Math.sin(t*1.3+s)*6} ${x0+360} -6`,null,'#fff',5);for(let i=0;i<6;i++){const u=(i+.5)/6,x=x0+u*360,y=-6+4*u*(1-u)*(55+Math.sin(t*1.3+s)*3);at(c,x,y,(.5-u)*.5+Math.sin(t*2+i+s)*.06,1,()=>P(c,'M-27 0H27L0 58z',['#ff5f94','#ffc53a','#4ab8e8','#8a6af0','#3ac08a','#ff8a4a'][(i+s)%6],'#ffffff88',3))}}};
const balloons=(c,t)=>{[[96,760,1,'#ff7fae','#c8205c'],[200,880,.8,'#ffd45e','#d98a12'],[52,960,.85,'#7ac8f0','#1f7ab8'],[150,1040,.7,'#b89af8','#6a3cc8'],[984,760,1,'#7ac8f0','#1f7ab8'],[884,880,.8,'#ff9a6a','#d8501c'],[1030,960,.85,'#8adf9a','#2a9a58'],[930,1040,.7,'#ff7fae','#c8205c']].forEach(([x,y,s,k,d],i)=>balloon(c,x,y,s,k,d,t,i))};

/* ---------- 11. Govardhan and its waterfalls ---------- */
const blueSky=()=>sprite('bsky',W,H,c=>{c.fillStyle=lin(c,0,0,0,1200,'#7cc4f2','#c4e8fa','#f4fbe8');c.fillRect(0,0,W,H);discs(c,[[860,'#bfe4f8','#d6f0fa'],[690,'#dcf3fb','#ecf9f4'],[520,'#f6fcf0','#fff8d0']],'#1a4a7a28');cloud(c,170,590,.9,'#fff','#c4e2f4');cloud(c,920,570,.8,'#fff','#c4e2f4')});
const govardhan=()=>sprite('gov',W,H,c=>{c.save();c.shadowColor='#0a304055';c.shadowBlur=30;P(c,'M-40 1300C40 1040 120 900 230 810 300 700 420 660 540 600 660 660 780 700 850 810 960 900 1040 1040 1120 1300z',lin(c,0,600,0,1300,'#8ccf6a','#4a9a5a','#2a6a5a'));c.restore();
  P(c,'M60 1300C150 1100 260 980 380 900 460 860 620 860 700 900 820 980 930 1100 1020 1300z',lin(c,0,860,0,1300,'#b4e07a','#6ab85a','#3a8a5a'));for(let i=0;i<26;i++){const a=(i+.5)/26,x=130+a*820,y=1150-Math.sin(a*Math.PI)*(i%2?330:400)+rnd(i+60)*60;bush(c,x,y,44+16*rnd(i),'#1f6a3a','#4aa04a','#a8dc6a')}
  for(const m of[1,-1]){c.save();if(m<0){c.translate(W,0);c.scale(-1,1)}c.save();c.shadowColor='#0a304066';c.shadowBlur=26;P(c,'M-20 1300V840C40 800 90 812 128 846H236C290 846 320 900 330 980 350 1080 372 1200 390 1300z',lin(c,0,820,360,1300,'#b89a78','#8a6e58','#5a4a4c'));c.restore();for(let i=0;i<16;i++){const x=10+rnd(i+90)*320,y=900+rnd(i+70)*350;if(x>100&&x<262)continue;P(c,`M${x-28} ${y}q26-20 56 4q-20 18-56-4z`,'#d8c0a055')}for(const[x,y,q]of[[24,836,64],[94,836,46],[276,858,52],[336,960,46],[20,1010,50],[352,1100,46],[30,1180,54]])bush(c,x,y,q,'#1f6a3a','#4aa04a','#b4e07a');c.restore()}
  c.fillStyle=lin(c,0,SHORE-10,0,H,'#a8e8f0','#48a8d0','#1f6aa8','#14306e','#0c0f3c');c.fillRect(0,SHORE-10,W,H);for(let i=0;i<70;i++){const u=rnd(i),s=(1-u)*.7+.3;O(c,rnd(i+200)*W,SHORE+6+u*u*420,(18+60*rnd(i+90))*s,1.4+2*u,`rgba(255,255,255,${.5*s})`)}});
const falls=(c,t)=>{for(const[x,w,y0]of[[182,42,846],[898,42,846]]){const d=`M${x-w} ${y0+8}Q${x} ${y0-16} ${x+w} ${y0+8}C${x+w*1.1} ${y0+150} ${x+w*1.2} ${SHORE-60} ${x+w*1.7} ${SHORE+6}H${x-w*1.7}C${x-w*1.2} ${SHORE-60} ${x-w*1.1} ${y0+150} ${x-w} ${y0+8}z`;P(c,d,lin(c,x-w,0,x+w,0,'#9adcf4','#ffffff','#d6f2fc','#8ad0ee'));inside(c,d,()=>{for(let i=0;i<16;i++){const y=y0-60+((t*340+rnd(i+x)*420)%420);P(c,`M${x+(rnd(i+3)-.5)*w*1.8} ${y}v${50+50*rnd(i)}`,null,i%2?'#ffffffdd':'#6ac0e888',5)}});for(let i=0;i<9;i++){const u=(t*.8+rnd(i+x))%1;c.globalAlpha=.7*(1-u);O(c,x+(rnd(i+11)-.5)*170,SHORE+6-u*46,16+26*u,12+18*u,'#ffffff')}c.globalAlpha=1}};

/* ---------- 12. Ratha Yatra ---------- */
const road=()=>sprite('road',W,H,c=>{const K=['#c8743a','#f2b06a','#ffd9a0','#e09a52','#b0602c'];temple(c,140,1210,1.2,K,'#fff1c4');temple(c,940,1210,1.2,K,'#fff1c4');hill(c,'M0 1200C260 1160 820 1160 1080 1200V1300H0z','#9ad06a','#5aa04a');floor(c,1262,'#f2cf94','#d9a05e','#8a5a4a','#1c1444');rangoli(c,540,1540,1.2,['#d3204f','#ffb43a','#fff','#2f9a7a']);
  for(let i=0;i<60;i++)O(c,rnd(i)*W,1290+rnd(i+30)*300,9,5,['#ff7fae','#ffd45e','#fff'][i%3])});
const rathBack=(c,t)=>{ // striped canopy on four posts
  for(const x of[-396,396]){P(c,`M${x} 20V-800`,null,'#7a430a',30);P(c,`M${x} 20V-800`,null,metal(c,x-12,0,x+12,0),22);for(let i=0;i<7;i++){P(c,`M${x-14} ${-60-i*110}L${x+14} ${-90-i*110}`,null,'#d3204f',10)}}
  P(c,'M-400 20V-420C-400-640-200-720 0-740 200-720 400-640 400-420V20z','#5a0d2ecc');P(c,'M-370 20V-420C-370-610-190-690 0-708 190-690 370-610 370-420V20z',rad(c,0,-420,520,'#ffd98a','#e8842e','#a8203c'));for(let i=0;i<16;i++)at(c,0,-440,i/16*TAU,1,()=>P(c,'M-14 0L-34-600H34L14 0z','#ffe9a033'));
  const n=9;for(let i=0;i<n;i++){const a=-470+i*940/n,b=a+940/n;P(c,`M${a*.28} -1040C${a*.62}-1000 ${a*.86}-900 ${a}-800H${b}C${b*.86}-900 ${b*.62}-1000 ${b*.28}-1040z`,i%2?'#ffcb3a':'#d81f3c');P(c,`M${a} -804v52q${470/n} 44 ${940/n} 0v-52z`,i%2?'#d81f3c':'#ffcb3a')}
  P(c,'M-470-804H470',null,metal(c,-470,-810,470,-800),15);for(let i=0;i<=18;i++)c.drawImage(marigold(),-486+i*52,-770+(i%2)*14,34,34);for(const m of[-1,1])at(c,m*440,-830,0,1,()=>{P(c,'M0 0V-130',null,'#a9640b',7);const w=Math.sin(t*5+m)*10;P(c,`M0-130C30 ${-146+w} 60 ${-100+w} 100 ${-118+w}L100 ${-72+w}C60 ${-56+w} 30 ${-98+w} 0-82z`,m>0?'#ff7a1a':'#1f9a6a')});
  c.fillStyle=lin(c,0,-20,0,60,'#f27aa4','#b0205c');c.beginPath();c.roundRect(-330,-24,660,60,30);c.fill()};
const wheel=(c,x,y,r,a)=>at(c,x,y,0,1,()=>{O(c,0,0,r,r,'#4a1a10');O(c,0,0,r-6,r-6,metal(c,-r,-r,r,r));O(c,0,0,r-22,r-22,'#8a1230');at(c,0,0,a,1,()=>{for(let i=0;i<12;i++)at(c,0,0,i/12*TAU,1,()=>{P(c,`M0 -14C-14 ${-r*.45}-7 ${-r+24} 0 ${-r+20} 7 ${-r+24} 14 ${-r*.45} 0-14z`,i%2?'#ffd45e':'#ff9ac0')})});O(c,0,0,20,20,metal(c,-20,-20,20,20));O(c,0,0,9,9,'#d3204f')});
const rathFront=(c,t)=>{heap(c);const D='M-440 6H440L410 86H-410z';c.save();c.shadowColor='#3a102066';c.shadowBlur=22;c.shadowOffsetY=10;P(c,D,lin(c,0,6,0,86,'#e8385a','#a8123c','#6a0a2c'));c.restore();P(c,'M-440 6H440',null,metal(c,-440,0,440,12),15);P(c,'M-412 84H412',null,metal(c,-400,80,400,90),9);for(let i=-7;i<=7;i++){if(Math.abs(i)<6)for(let j=0;j<8;j++)at(c,i*56,46,j/8*TAU,1,()=>P(c,'M0 0C-8-8-6-20 0-24 6-20 8-8 0 0z','#ffd45e'));if(Math.abs(i)<6)O(c,i*56,46,6,6,'#fff')}for(const x of[-318,318,-112,112])wheel(c,x,112,64,t*.9)};

/* ---------- 13. temple altar ---------- */
const altarSky=()=>sprite('asky',W,H,c=>{c.fillStyle=lin(c,0,0,0,1300,'#3a0418','#6a0c2e','#8f1a3c');c.fillRect(0,0,W,H);for(let i=0;i<14;i++)for(let j=0;j<18;j++){const x=i*84+(j%2)*42,y=j*78;P(c,`M${x} ${y-15}C${x+13} ${y-4} ${x+13} ${y+8} ${x} ${y+15} ${x-13} ${y+8} ${x-13} ${y-4} ${x} ${y-15}z`,'#ffcf6a1f')}
  O(c,540,930,470,470,rad(c,540,930,470,'#ffe9a0dd','#ffb84a66','#ffb84a00'));
  floor(c,1262,'#f4e2c4','#c8a888','#6a4458','#180a2c');for(let i=-9;i<=9;i++)P(c,`M${540+i*60} 1262L${540+i*190} 1920`,null,'#a87c5a55',4);c.fillStyle='#ffd45e';c.fillRect(0,1254,W,11);rangoli(c,540,1500,1.12,['#d3204f','#ffb43a','#fff','#2f9a7a'])});
const hall=()=>sprite('hall',W,H,c=>{for(const m of[1,-1]){c.save();if(m<0){c.translate(W,0);c.scale(-1,1)}
    P(c,'M-10-10H330C300 180 250 420 150 560 110 640 96 760 100 860L-10 880z',lin(c,0,0,330,0,'#7a0d2e','#d8345c','#a8143c','#e8587c','#8a1034'));for(let i=0;i<5;i++)P(c,`M${60+i*56}-10C${50+i*46} 220 ${30+i*30} 420 ${20+i*17} 640`,null,'#5a061f66',9);P(c,'M330-10C300 180 250 420 150 560 110 640 96 760 100 860',null,metal(c,100,0,330,860),12);
    c.fillStyle=lin(c,30,0,170,0,'#d8c4a4','#fffaf0','#f4e6cc','#b89c78');c.fillRect(44,800,112,450);for(let i=0;i<4;i++)P(c,`M${62+i*25} 830V1220`,null,'#b89c7888',5);for(const[y,h,w]of[[782,34,150],[1212,50,160]]){c.fillStyle=metal(c,20,y,180,y+h);c.beginPath();c.roundRect(100-w/2,y,w,h,9);c.fill()}O(c,98,1000,64,15,'#ffd45e');c.restore()}});
const throneBack=c=>{const A='M-372 60V-330C-372-560-180-640 0-820 180-640 372-560 372-330V60z';c.save();c.shadowColor='#1a020c99';c.shadowBlur=34;P(c,A,metal(c,-372,-820,372,60));c.restore();P(c,A,null,'#fff3bd',5);c.save();c.scale(.87,.9);P(c,A,rad(c,0,-380,560,'#fff0b4','#f29a3a','#b0203c','#6a0a2c'));for(let i=0;i<24;i++)at(c,0,-420,i/24*TAU,1,()=>P(c,'M-7 0L-19-330H19L7 0z','#fff3bd44'));c.restore();for(let i=0;i<=16;i++){const u=i/16*2-1,x=u*350,y=-330-Math.pow(1-Math.abs(u),.7)*430;gem(c,x*(1),y,i%2?8:11,i%2?'#1fa58a':'#d3204f',i%2?'#0b5548':'#7d0b34')}O(c,0,-826,26,26,metal(c,-26,-850,26,-800));cushion(c,'#5ac0a0','#1a7a62','#0a4238')};

/* ---------- 14. Goloka in the clouds ---------- */
const heaven=()=>sprite('hsky',W,H,c=>{c.fillStyle=lin(c,0,0,0,1500,'#8a9af0','#c4b0f8','#f7c8ee','#ffe4d8');c.fillRect(0,0,W,H);discs(c,[[860,'#b4b8f8','#dcc4f8'],[690,'#d0ccfc','#f0d2f6'],[520,'#ece0ff','#fbe2f2'],[370,'#fff6fc','#fff0d0']],'#4a2a8a28');O(c,...SUN,270,270,rad(c,540,860,270,'#ffffff','#fff8dc','#ffe9a8'));for(let i=0;i<70;i++){const r=1+2.6*rnd(i+7);c.globalAlpha=.4+.6*rnd(i+3);O(c,rnd(i)*W,rnd(i+300)*760,r,r,'#fff')}c.globalAlpha=1});
const palace=()=>sprite('palace',W,H,c=>{const K=['#d89ad0','#ffd0ec','#fff0fa','#f4b4e0','#c080c0'];c.globalAlpha=.9;temple(c,150,1150,1.1,K,'#fff6d0');temple(c,930,1150,1.1,K,'#fff6d0');c.globalAlpha=1;for(const[x,y,s]of[[80,1190,1.1],[330,1230,1],[750,1230,1],[1000,1190,1.1]])cloud(c,x,y,s,'#ffffff','#e8c8f0');
  c.fillStyle=lin(c,0,1240,0,H,'#b4c4fa','#8a9cf0','#7a74d8','#4a3a94','#14104a');c.fillRect(0,1240,W,H);for(let i=0;i<50;i++){const u=rnd(i);O(c,rnd(i+20)*W,1254+u*220,20+50*rnd(i+3),1.6+2*u,'#ffffff77')}});
const drift=(c,t)=>{for(const[x,y,s,v]of[[60,650,.75,9],[820,600,.65,-7],[1000,800,.8,-10]])cloud(c,x+Math.sin(t*.25+x)*v*3,y+Math.sin(t*.6+x)*7,s,'#ffffff','#e0c8f4')};
const puffs=(c,t)=>{for(const[x,y,s,i]of[[70,1545,1.1,0],[1010,1548,1.1,1],[330,1560,1,2],[750,1560,1,3],[540,1585,1.1,4]])cloud(c,x+Math.sin(t*.7+i)*12,y+Math.sin(t*.9+i*2)*6,s,'#ffffff','#d8bcec')};

/* ---------- 15. festival of colours ---------- */
const holi=()=>sprite('holi',W,H,c=>{c.fillStyle=lin(c,0,0,0,1250,'#fff6e8','#fff0f4','#fff8e0');c.fillRect(0,0,W,H);[[60,620,340,'#ff5f94'],[1020,640,340,'#3ab8e8'],[190,960,300,'#ffc53a'],[900,980,300,'#5ac85a'],[540,520,330,'#b07af0'],[70,1180,250,'#ff8a3a'],[1010,1190,250,'#f04a9a'],[60,240,280,'#5ad0c0'],[1020,240,280,'#ffb03a']].forEach(([x,y,r,k],q)=>{for(let i=0;i<9;i++)soft(c,x+(rnd(i+q*9)-.5)*r*.9,y+(rnd(i+q*9+4)-.5)*r*.8,r*.62,r*.5,k+'66',rnd(i)*3);for(let i=0;i<34;i++){const a=rnd(i+q*40)*TAU,d=r*(.45+.6*rnd(i+q*40+7)),z=2+9*rnd(i+q)**2;O(c,x+Math.cos(a)*d,y+Math.sin(a)*d*.85,z,z,k+'bb')}});
  O(c,...SUN,360,360,rad(c,540,900,360,'#fffffff0','#fffef0cc','#fffef000'));hill(c,'M0 1190C260 1130 820 1130 1080 1190V1330H0z','#c4e88a','#7cc05a');floor(c,1262,'#fbe0c0','#e8a8b8','#8a5aa0','#1a1450');rangoli(c,540,1500,1.12,['#ff5f94','#ffc53a','#3ab8e8','#5ac85a'])});
const gulal=(c,x,y,s,k,d)=>at(c,x,y,0,s,()=>{O(c,0,24,120,26,'#3a104044');P(c,'M-96 0C-80-86-30-128 0-134 30-128 80-86 96 0z',rad(c,-24,-90,150,'#ffffff',k,d));for(let i=0;i<22;i++)O(c,(rnd(i)-.5)*130,-14-rnd(i+9)*62,3,3,'#ffffff66');P(c,'M-112-4C-100 40-50 48 0 48 50 48 100 40 112-4z',metal(c,-110,0,110,0));O(c,0,-4,112,15,metal(c,-110,-10,110,10));O(c,0,-7,96,10,k)});
const powder=(c,t)=>{const K=['#ff5f94','#ffc53a','#3ab8e8','#5ac85a','#b07af0','#ff8a3a'];for(let i=0;i<8;i++){const u=(t*.22+i/8)%1,x=i%2?70+rnd(i)*190:820+rnd(i)*190,y=1330-u*620;c.globalAlpha=.5*Math.sin(u*Math.PI);for(let j=0;j<4;j++)soft(c,x+(rnd(j+i)-.5)*150*u,y+(rnd(j+i+5)-.5)*110*u,50+130*u,40+100*u,K[i%6]+'cc')}c.globalAlpha=1;for(let i=0;i<50;i++){const u=(t*(.18+.16*rnd(i))+rnd(i+6))%1,x=rnd(i+12)*W+Math.sin(t+i)*30,y=1500-u*1500,r=3+6*rnd(i+3);c.globalAlpha=.85*Math.sin(u*Math.PI);O(c,x,y,r,r,K[i%6])}c.globalAlpha=1};

Greeting.DESIGNS.push(
{id:'butter',label:'Butter pots',rays:.05,ember:'#fff0b0',sky:house,land:[],air2:true,still:true,...seatOn('#5a9af0','#2a56b8','#142c74'),
  bless:'with a heart as soft as butter',wish:'sweetness and a heart full of devotion.',dress:{shawl:['#4ac0b0','#12857a','#06473f'],edge:'#a0f0e055',hem:['#06473f','#1a9a8c'],sash:['#4ac0b0','#0a5a50']},
  shine(c,t){matki(c,118,660,.72,t,0);matki(c,962,660,.72,t,2)},world(c,t){pots(c,128,1400,.92,2);pots(c,952,1400,.92,2);pots(c,250,1452,.52,1)},front(c){pots(c,104,1534,.5,1);pots(c,978,1534,.5,1)}},
{id:'lamps',label:'Festival of lamps',dark:true,rays:.06,ember:'#ffc86a',sky:lampSky,land:[[lampLand,.3,.4]],air2:true,
  bless:'and may your light always shine',wish:'light and a heart full of devotion.',dress:{shawl:['#ff8a3a','#d8481c','#8a1f0c'],edge:'#ffd09a66',hem:['#8a1f0c','#e0601c'],sash:['#ff8a3a','#a83c0a']},
  air:skyLamps,still2:true,shine(c,t){lamps(c,t)},top(c,t){toran(c,t);kandil(c,140,430,'#ff7fae','#b0205c',t,0);kandil(c,940,430,'#5ad0c0','#127a6a',t,2)},front(c,t){for(const[x,y]of[[96,1530],[230,1570],[984,1530],[850,1570]])diya(c,x,y,.95,t,x)}},
{id:'boat',label:'Boat on the Yamuna',water:true,rays:.09,ember:'#ffe0a0',sky:dusk,land:[[banks,.3,.4]],
  bless:'with calm and happy journeys',wish:'calm and a heart full of devotion.',dress:{shawl:['#3ab0c8','#11708c','#083c50'],edge:'#a0ecff55',hem:['#083c50','#1a8aa8'],sash:['#3ab0c8','#0a5068']},
  air:birds,haze:'#fff0e4',sway(c,t){c.rotate(Math.sin(t*1.1)*.018);c.scale(.95,.95)},seatBack:boatBack,seatFront:boatFront},
{id:'kadamba',label:'Under the kadamba tree',rays:.10,ember:'#fff0a0',sky:goldSky,land:[[kadamba,.25,.4]],air2:true,still:true,weather:leaves,seatBack:mound,seatFront:heap,
  bless:'with a song in your heart',wish:'music and a heart full of devotion.',dress:{shawl:['#e2447c','#b0114f','#6f0838'],dhoti:['#fff0a0','#ffb52e','#ea8a12','#a04c06']},
  world(c,t){at(c,178,1310,0,.95,()=>{c.scale(-1,1);deer(c,t,.4)});at(c,908,1322,0,.92,()=>deer(c,t,2.2))},front(c,t,flyer){if(flyer)return;at(c,236,640,0,.9,()=>{c.scale(-1,1);parrot(c,t,0)});at(c,846,640,0,.9,()=>parrot(c,t,2))}},
{id:'party',label:'Birthday celebration',rays:.06,ember:'#ffffff',sky:partySky,land:[],air2:true,still:true,top:bunting,...seatOn('#b89af8','#7a4ad8','#3a1c8a'),
  bless:'with smiles, sweets and blessings',wish:'smiles and a heart full of devotion.',dress:{shawl:['#ff7fae','#d8306c','#8a1040']},
  air:balloons,world(c,t){gift(c,112,1420,150,130,'#7ac8f0','#2a7ab8','#ffd45e');gift(c,214,1440,112,92,'#ff9a6a','#d8501c','#fff0c9');cake(c,922,1440,.98,t)},front(c){gift(c,96,1536,124,86,'#8adf9a','#2a9a58','#ff7fae')}},
{id:'govardhan',label:'Govardhan waterfalls',water:true,rays:.05,ember:'#ffffff',sky:blueSky,land:[[govardhan,.3,.45]],near:[[lotuses,.6,.8]],shine:falls,still2:true,
  bless:'with the strength of Govardhan',wish:'strength and a heart full of devotion.',dress:{shawl:['#ff9a4a','#e0601c','#8a2c08'],edge:'#ffd09a66',hem:['#8a2c08','#e0601c'],sash:['#ff9a4a','#a83c0a']}},
{id:'ratha',label:'Ratha Yatra',rays:.06,ember:'#fff0b0',sky:mornSky,land:[[road,.3,.4]],air2:true,still:true,seatBack:rathBack,seatFront:rathFront,
  bless:'with courage on every path',wish:'courage and a heart full of devotion.',dress:{shawl:['#5a8cf0','#2a4ab8','#142a78'],edge:'#b0ccff66',hem:['#142a78','#3a62d8'],sash:['#5a8cf0','#1c3a98']},
  sway(c,t){c.translate(0,-26);c.rotate(Math.sin(t*2.2)*.008)}},
{id:'altar',label:'Temple altar',dark:true,rays:.05,ember:'#ffd98a',sky:altarSky,land:[[hall,.3,.4]],air2:true,still:true,seatBack:throneBack,seatFront:heap,
  bless:'with devotion that grows daily',wish:'faith and a heart full of devotion.',dress:{shawl:['#4ac07a','#128a4c','#064a28'],edge:'#a0f0c055',hem:['#064a28','#1a9a58'],sash:['#4ac07a','#0a5a34']},
  world(c,t){lampStand(c,122,1436,1.05,t,0);lampStand(c,958,1436,1.05,t,5)},top(c,t){toran(c,t);bell(c,250,-10,560,.9,t,0);bell(c,830,-10,560,.9,t,2)},front(c,t){for(const[x,y]of[[214,1520],[300,1550],[866,1520],[780,1550]])diya(c,x,y,.7,t,x)}},
{id:'goloka',label:'Goloka in the clouds',rays:.10,ember:'#ffffff',sky:heaven,land:[[palace,.3,.45]],air2:true,air:drift,
  bless:'with dreams as high as the sky',wish:'hope and a heart full of devotion.',dress:{shawl:['#a86ae0','#6a2ca8','#3a1068'],edge:'#dcb8ff55',hem:['#3a1068','#8a3cc8'],sash:['#a86ae0','#4a1880']},
  world(c,t){at(c,186,1372+Math.sin(t*1.3)*5,0,.86,()=>swan(c,t,0));at(c,894,1372+Math.sin(t*1.3+2)*5,0,.86,()=>{c.scale(-1,1);swan(c,t,2)})},front:puffs},
{id:'holi',label:'Festival of colours',rays:.04,ember:'#ffffff',sky:holi,land:[],air2:true,still:true,weather:powder,...seatOn('#ffc53a','#f08a1a','#a8480a'),
  bless:'with every colour of joy',wish:'colour and a heart full of devotion.',dress:{shawl:['#3ab8e8','#1478b0','#083c68'],edge:'#b0ecff55',hem:['#083c68','#1a90c8'],sash:['#3ab8e8','#0a5080']},
  world(c){gulal(c,128,1380,1,'#ff5f94','#b0205c');gulal(c,952,1380,1,'#3ab8e8','#126a9c')},front(c){gulal(c,118,1512,.74,'#ffc53a','#d98a12');gulal(c,962,1512,.74,'#5ac85a','#1f8a3a')}});
}
