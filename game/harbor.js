// Gloamtide • cut-paper headlands above a luminous cross-section of the bay
const ink='#092039',cream='#fff3d1',gold='#ffcb62',aqua='#80f6db'
function box(x,y,w,h,c,r=0){
 ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()
}
function oval(x,y,w,h,c,r=0){
 ctx.beginPath();ctx.ellipse(x,y,w,h,r,0,PI*2);ctx.fillStyle=c;ctx.fill()
}
function shape(d,c,s,w=1){
 const p=new Path2D(d)
 if(c){ctx.fillStyle=c;ctx.fill(p)}
 if(s){ctx.strokeStyle=s;ctx.lineWidth=w;ctx.lineCap='round';ctx.stroke(p)}
}
function ramp(y,h,...colors){
 const g=ctx.createLinearGradient(0,y,0,y+h)
 colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g
}
function glow(x,y,r,c){
 const g=ctx.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,c);g.addColorStop(1,c.slice(0,7)+'00');oval(x,y,r,r,g)
}
function local(x,y,s,angle=0){ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(s,s)}
function hash(n){return (sin(n*71.89+3)*45678%1+1)%1}
function pine(x,y,s,c){
 local(x,y,s)
 shape('M0 -120L-17 -71L-9 -75L-26 -42L-13 -47L-34 -10L-4 -16L-4 0H4V-16L32 -9L12 -46L25 -41L8 -76L16 -71Z',c)
 ctx.restore()
}
function paintHarbor(){
 box(0,0,1200,320,ramp(0,314,'#272455','#99548b','#ff8b73','#ffd385'))
 glow(767,217,250,'#ffbf66aa')
 oval(767,218,85,85,ramp(134,151,'#fffbd3','#ffcb64'))
 for(let i=0;i<70;i++){
  const x=hash(i)*1200,y=hash(i+93)*174
  oval(x,y,1,1,cream)
 }
 for(let i=0;i<34;i++){
  const y=112+hash(i+53)*145,x=hash(i+102)*1200
  oval(x,y,18+hash(i)*114,1+hash(i+2)*3,'#ffcd9f66')
 }
 for(let k=0;k<3;k++){
  let path='M0 320'
  for(let x=0;x<=1220;x+=20){
   const y=270+19*k-abs(750-x)*.13+18*sin(x*.016+k*4)+hash(x+k)*16
   path+='L'+x+' '+y
  }
  shape(path+'V320Z',['#ac6282','#754d79','#423862'][k])
 }
 shape('M0 110 Q110 190 190 200 T405 300L510 320H0Z M890 320 Q970 257 1020 259T1200 190V320Z','#262849')
 for(let i=0;i<60;i++){
  let x=hash(i)*360
  pine(x,160+x*.41,.3+hash(i+22)*.82,'#262849')
  pine(1200-x*.37,215+x*.19,.19+hash(i)*.55,'#262849')
 }
 local(1002,267,.9)
 shape('M-20 0L-11 -77H11L20 0Z','#ffe3af')
 shape('M2 0L0 -77H11L20 0Z','#b45862')
 shape('M-16 -33L14 -54L16 -37L-18 -15Z','#de4d46')
 box(-16,-98,32,24,ink);box(-10,-94,20,16,cream)
 shape('M-22 -98L0 -115L22 -98Z',ink)
 glow(0,-86,60,'#ffdb66cc');ctx.restore()
 box(0,307,1200,413,ramp(307,413,'#ffbc86','#329da5','#156580','#0c3755','#06182f'))
 for(let i=0;i<14;i++){
  const x=hash(i+300)*1380
  shape('M'+x+' 335 l-230 385 h'+(20+hash(i)*150)+' l153 -385Z',ramp(335,380,'#7affdf21','#45f7fa00'))
 }
 for(let i=0;i<380;i++){
  const x=hash(i)*1200,y=308+hash(i+9)*71
  oval(x,y,hash(i+78)*34,hash(i)*1.9,abs(x-767)<65+hash(i)*85?'#ffdf97c9':i%2?'#cbffef65':'#12476955')
 }
 for(let i=0;i<50;i++){
  let x=hash(i+88)*1270,y=690+hash(i)*46
  oval(x,y,50+hash(i)*95,22+hash(i+1)*49,'#071a32')
 }
 for(let i=0;i<95;i++){
  const x=hash(i)*1200,h=(.32+hash(i+120))*(abs(x-580)>420?185:75)
  shape('M'+x+' 720q-36 -50 4 -'+h+'q-14 55 18 '+h+'Z',i%2?'#08213b':'#0a2c44')
 }
 for(const x of [30,180,266]){
  box(x,320,23,263,ramp(320,263,'#261831','#113349','#11334900'))
  box(x,290,23,43,ink,4);box(x,296,23,4,'#bd805d')
 }
 box(0,305,318,23,ink,4);box(0,303,318,6,'#eea268',2)
 for(let x=0;x<310;x+=42)box(x,303,3,10,ink)
 // Dock lamp
 box(89,250,34,53,ink,7);box(94,260,24,31,gold,6)
 glow(106,275,78,'#ffb03999')
}
paintHarbor()
const backdrop=document.createElement('canvas')
backdrop.width=1200;backdrop.height=720;backdrop.getContext('2d').drawImage(canvas,0,0)
function swimmer(id,x,y,size,angle=0,flip=false){
 const [,,a,b]=species[id], t=clock*5+x*.006
 local(x,y,size,angle)
 if(flip)ctx.scale(-1,1)
 ctx.scale(1,id===1?.72:1)
 local(48,0,1,.18*sin(t))
 shape('M-12 0Q15 -8 38 -32Q35 -9 24 0Q42 23 34 31Q6 9 -12 0',b,a,1.6)
 for(let i=-2;i<3;i++)shape('M0 0 L30 '+i*9,null,a,1)
 ctx.restore()
 shape(id===3?'M-29 -8Q-2 -82 58 -58L26 -10L32 11Q40 60 62 64Q-10 70 -32 10Z':'M-24 -14Q4 -58 38 -30L26 -21L44 -16L22 -7L22 14L36 31L-8 18Z',b,a,2)
 shape('M-59 0Q-22 -52 49 -6L55 3Q-19 51 -59 0',ramp(-28,54,b,a,cream),a,2)
 for(let i=0;i<6;i++){
  const u=-18+i*10
  oval(u,-13+abs(i-2)*2,4,8-i*.7,b,-.52)
  oval(u+3,5,2.4,2,cream)
 }
 shape('M-16 -17Q-6 -1 -23 12',null,b,2)
 shape('M-14 3 Q12 2 15 22Q-7 21 -14 3',b,cream,1)
 oval(-34,-6,9,9,cream);oval(-36,-6,6,6,ink);oval(-38,-9,2,2,'white')
 shape('M-57 1L-45 4',null,ink,2)
 if(id===5)shape('M-29 -30L-38 -53L-18 -43L-11 -62L-2 -43L13 -55L6 -31Z',gold,cream,2)
 ctx.restore()
}
function bay(){
 ctx.drawImage(backdrop,0,0)
 for(let i=0;i<6;i++){
  local(488+i*34+23*sin(clock*.25),142+sin(i)*17,.5+hash(i)*.6)
  shape('M-10 -4Q-2 -4 0 1Q4 -6 12 -5',null,ink,2);ctx.restore()
 }
 for(let i=0;i<42;i++)oval(730+sin(i)*80+sin(clock+i)*23,310+i*1.55,15+10*sin(i+clock),1.2,cream)
 for(let i=0;i<90;i++)oval(hash(i)*1200+6*sin(i+clock),690-(hash(i+2)*320+clock*14)%314,1.6,1.6,'#98ffed80')
 for(let i=0;i<15;i++){
  ctx.globalAlpha=.21
  swimmer(i%5,1280-(hash(i)*1350+clock*(11+i))%1360,416+hash(i+32)*210+5*sin(i+clock),.19+hash(i)*.26)
 }
 ctx.globalAlpha=1
 const fight=state==='fight', pull=fight?progress:0
 const tipX=fight?456+strain*52:462, tipY=fight?138+strain*100:156+3*sin(clock*2)
 // Raincoat, boots and bent cane
 shape('M208 301L212 268L251 267L263 292L280 300H242L228 280L231 301Z',ink)
 shape('M188 273Q191 225 215 207L240 210L251 265L261 272Z','#ffac2f',ink,4)
 shape('M190 270L215 222L216 273Z','#c66337')
 oval(222,196,30,29,ink);oval(236,198,18,18,'#f3a36c')
 oval(245,195,2.6,4,ink)
 shape('M176 194L199 165L231 161L243 178L267 182Q247 191 176 194Z',gold,ink,4)
 shape('M207 210Q184 217 157 200L133 211Q161 205 183 229L235 217Z','#ff564a')
 shape('M219 229L241 247L271 229',null,ink,24)
 shape('M219 229L241 244L268 229',null,gold,16)
 shape('M251 249Q405 '+(66+tipY*.15)+' '+tipX+' '+tipY,null,ink,6)
 oval(274,244,11,11,ink);oval(274,244,6,6,gold)
 const hot=425+685*spots[zone]
 if(['ready','charge','title'].includes(state)){
  glow(hot,364,80,'#ffec8388')
  for(let i=0;i<3;i++)oval(hot,363,38+i*18+sin(clock*4)*6,6+i*4,'#fff3a933')
  for(let i=0;i<3;i++)swimmer((zone+i)%5,hot-42+i*40,398+sin(clock*3+i)*9,.36)
  shape('M'+(hot-11)+' 321l11 12 11 -12Z',cream)
 }
 let x=tipX,y=tipY+82
 if(state==='fly'){
  const t=age/.66;x+=(aim-x)*t;y+=(359-y)*t-175*sin(t*PI)
 }else if(['bite','wait','fight'].includes(state)){
  x=aim+(390-aim)*pull;y=355+4*sin(clock*6)+(state==='bite'?23:0)
 }
 const fx=x+41+sin(clock*4)*18,fy=474+sin(clock*4)*21-45*pull
 const ang=.27+.19*sin(clock*4)
 if(fight){
  glow(fx,fy,142,species[fish][2]+'66')
  swimmer(fish,fx,fy,1.68,ang)
  x=fx-98*cos(ang);y=fy-98*sin(ang)
  for(let i=0;i<14;i++)oval(fx+118+hash(i)*78,fy+hash(i+15)*78-36,hash(i)*7,3,'#dcfffb99')
 }
 shape('M'+tipX+' '+tipY+'Q'+(tipX+x)/2+' '+((y+tipY)/2+(fight?0:52))+' '+x+' '+y,null,cream,2.5)
 if(!fight){
  if(state==='wait'||state==='bite'){
   shape('M'+x+' '+y+'v65q12 14 13 -3',null,cream,1.6)
   swimmer(fish,x+70+max(0,wait-age)*55*(state==='wait'?1:0),y+75,.96,.1)
  }
  oval(x,y,10,15,cream);oval(x,y-7,10,9,'#ff4433');box(x-2,y-26,4,13,ink)
 }
}
