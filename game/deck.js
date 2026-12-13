function text(str,x,y,size,color=cream,align='center',font='Arial'){
 ctx.fillStyle=color;ctx.font='bold '+size+'px '+font;ctx.textAlign=align;ctx.textBaseline='middle'
 ctx.fillText(str,x,y)
}
function panel(x,y,w,h){
 box(x,y,w,h,'#709591',18);box(x+1,y+1,w-2,h-2,'#081e34f7',17)
}
function meter(x,y,w,f,c){
 box(x,y,w,14,'#304964',7);box(x,y,w*max(0,min(1,f)),14,c,7)
}
function header(){
 panel(22,19,1156,62)
 text('GLOAMTIDE',50,52,28,gold,'left','Georgia')
 text(Math.floor(left/60)+':'+String(Math.floor(left%60)).padStart(2,'0'),316,52,28,left<15?'#ff7669':cream)
 text(coins+' / 1800 G',505,52,23,gold)
 text(catches.length+' FISH',707,52,21)
 text('×'+streak+' CHAIN',861,52,21,aqua)
 box(967,29,118,42,'#225164',11)
 text(log?'CLOSE':'LOG  [L]',1026,51,18)
 text(muted?'OFF':'♫  M',1130,51,18)
}
function ledger(){
 box(0,83,1200,637,'#00122288')
 panel(133,109,934,567)
 text('The tide book',600,162,46,gold,'center','Georgia')
 text('THIS SHIFT     '+catches.length+' caught     /     '+coins+' G             PERSONAL BEST     '+record+' G',600,213,19)
 species.forEach(([name,tier,color],id)=>{
  const x=170+293*(id%3),y=245+178*Math.floor(id/3)
  const batch=catches.filter(c=>c.fish===id)
  box(x,y,273,164,'#13354c',16)
  text(tier.toUpperCase(),x+136,y+22,14,color)
  if(!bestiary[id])ctx.globalAlpha=.26
  swimmer(id,x+129,y+65,.78)
  ctx.globalAlpha=1
  text(bestiary[id]?name:'Uncharted',x+136,y+105,22)
  text(batch.length+' fish   /   '+batch.reduce((n,c)=>n+c.last,0)+' G   /   '+(bestiary[id]||'—')+' kg',x+136,y+139,16,aqua)
 })
 text('Weights show your biggest of each species.     [L]  Resume',600,633,18)
}
function dashboard(){
 header()
 if(log)return ledger()
 if(state==='title'||state==='end'){
  panel(210,388,780,298)
  const intro=state==='title',won=coins>=1800
  text(intro?'L A N T E R N    F I S H E R Y':'S H I F T    C L O S E D',600,427,16,aqua)
  text(intro?'Gloamtide':won?'Quota landed!':'Short of quota',600,488,66,gold,'center','Georgia')
  text(intro?'Earn 1,800 gold before the last light fades. You have 2:30.':catches.length+' catches   •   '+coins+' gold   •   Best '+record+' gold',600,548,23)
  text(intro?'Release over the shoal. Tap on BITE. Pulse to reel.':'Open your tide book with L to inspect the haul.',600,584,19,aqua)
  box(383,614,434,48,gold,24)
  text(intro?'HOLD SPACE OR CLICK TO CAST':'SPACE  /  R     NEW SHIFT',600,639,20,ink)
 }else if(state==='fight'){
  panel(179,561,842,137)
  text(species[fish][0]+'   •   '+species[fish][1],209,594,23,species[fish][2],'left')
  text(strain>.73?'RELEASE NOW!':surge()?'SURGE   /   ease off':'HOLD TO REEL',988,594,23,strain>.73?'#ff665f':gold,'right')
  text('LANDED   '+Math.floor(progress*100)+'%',210,637,17,aqua,'left')
  text('TENSION   '+Math.floor(strain*100)+'%',634,637,17,cream,'left')
  meter(210,660,355,progress,aqua);meter(634,660,355,strain,strain>.68?'#ff665f':gold)
 }else if(state==='land'){
  panel(262,400,676,255)
  glow(422,523,116,species[fish][2]+'55');swimmer(fish,416,526,1.66)
  text('CATCH  #'+catches.length+'     /     ×'+streak+' CHAIN',710,454,19,aqua)
  text(species[fish][0],710,505,39,cream,'center','Georgia')
  text(weight+' kg    +'+last+' G',710,561,32,gold)
  text(perfect?'Shoal bonus  +25%':'Catch recorded',710,609,18)
 }else if(state==='ready'||state==='charge'){
  panel(375,554,785,143)
  text(state==='ready'?'Hold Space or mouse to cast':'Release inside the gold zone',766,590,25)
  meter(425,626,685,0,cream)
  box(425+(spots[zone]-.083)*685,618,114,30,gold,9)
  box(421+(state==='ready'?0:power)*685,610,8,47,'white',4)
  text('REEF',425,672,15,aqua,'left');text('SHOAL BONUS  +25%',760,672,16,gold);text('DEEP',1110,672,15,aqua,'right')
 }else{
  const bite=state==='bite'
  panel(320,573,560,102)
  text(bite?'BITE!   TAP NOW':state==='lost'?reason:state==='fly'?'Casting…':perfect?'Perfect cast!   Wait for BITE':'Watch the float…',600,615,31,bite?gold:cream)
  if(bite)meter(385,648,430,1-age/1.38,gold)
 }
}
let previous=performance.now()
function frame(now){
 let elapsed=min(.3,(now-previous)/1000);previous=now
 while(elapsed>0){const step=min(.016,elapsed);update(step);elapsed-=step}
 bay();dashboard();requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
