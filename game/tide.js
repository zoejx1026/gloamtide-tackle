// Each shoal rewards a different release point. Drifting off target still gets a bite.
const species = [
 ['Candle bream','Common','#ffba55','#e55d48',72,1],
 ['Mint skipper','Common','#78ffe1','#169ab5',80,.8],
 ['Peony koi','Unusual','#fff2ca','#fc624e',115,1.12],
 ['Vesper ray','Rare','#dcb9ff','#9160ec',170,1.3],
 ['Solar perch','Rare','#ffec79','#f57927',185,1.26],
 ['Crownfin','Mythic','#72ffff','#4563fc',280,1.55]
]
const canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d')
const {sin,cos,PI,random,min,max,abs}=Math
let clock=0, state='title', age=0, left, coins, streak, catches, zone, power, aim, perfect
let fish, weight, progress, strain, held=false, log=false, muted=false, sound, last, wait, reason
let record=0, bestiary={}
try {
 record=Number(localStorage.gloamScore)||0
 bestiary=JSON.parse(localStorage.gloamBook||'{}')
}catch{}
function chime(notes,duration=.14,type='sine'){
 if(!sound||muted)return
 notes.forEach((f,i)=>{
  const osc=sound.createOscillator(), v=sound.createGain(), t=sound.currentTime+i*.085
  osc.frequency.value=f; osc.type=type
  v.gain.setValueAtTime(0,t); v.gain.linearRampToValueAtTime(.085,t+.012)
  v.gain.exponentialRampToValueAtTime(.0001,t+duration)
  osc.connect(v).connect(sound.destination);osc.start(t);osc.stop(t+duration)
 })
}
function enter(s){state=s; age=0;held=false}
function reset(){
 left=150;coins=streak=0;catches=[];zone=1;log=false;enter('ready')
}
reset();enter('title')
function press(){
 if(!sound&&window.AudioContext)sound=new AudioContext()
 sound?.resume()
 if(log){log=false;return}
 if(state==='end'){reset();return}
 if(state==='title')reset()
 if(state==='land'||state==='lost'){
  if(age<.32)return
  enter('ready')
 }
 if(state==='ready'){
  power=0;enter('charge');chime([294])
 }else if(state==='bite'){
  progress=.06;strain=.26;enter('fight');chime([392,587,784],.26,'triangle')
 }else if(state==='wait')lose('Too early')
 held=true
}
const spots=[.24,.56,.87]
function release(){
 held=false
 if(state!=='charge'||log)return
 aim=425+power*685
 perfect=abs(power-spots[zone])<.083
 const pool=perfect?[[0,2,2,4],[1,2,3,3],[2,4,4,5]][zone]:[0,0,1,1,2]
 fish=perfect&&streak>=3&&zone===2?5:pool[Math.floor(random()*pool.length)]
 weight=+(species[fish][5]*(.9+random()*1.8)).toFixed(2)
 wait=1.5+random()*1.8
 enter('fly');chime([660,494,330],.15)
}
function lose(why){reason=why;streak=0;enter('lost');chime([277,207,138],.3)}
function land(){
 streak++
 last=Math.round((species[fish][4]+weight*12)*(1+min(5,streak-1)*.15)*(perfect?1.25:1))
 coins+=last;catches.push({fish,weight,last})
 bestiary[fish]=max(bestiary[fish]||0,weight)
 record=max(record,coins)
 try{localStorage.gloamBook=JSON.stringify(bestiary);localStorage.gloamScore=record}catch{}
 zone=(zone+1)%3
 enter('land');chime([392,494,587,784,988],.48,'triangle')
}
function surge(){return sin(age*2.65+fish*.7)>.53}
function update(dt){
 if(log)return
 clock+=dt;age+=dt
 if(state==='title'||state==='end')return
 left=max(0,left-dt)
 if(!left){enter('end');chime(coins>=1800?[392,587,784,988,1175]:[392,349,294],.7);return}
 if(state==='charge')power=1-abs(1-age*.83%2)
 if(state==='fly'&&age>.66){enter('wait');chime([185,123],.21,'triangle')}
 if(state==='wait'&&age>wait){enter('bite');chime([988,1319,988],.22)}
 if(state==='bite'&&age>1.38)lose('Bite missed')
 if(state==='fight'){
  const run=surge(), difficulty=species[fish][5]
  strain=max(0,strain+dt*(held?(run?.86:.31)*difficulty:(run?-.32:-.61)))
  progress+=dt*(held?(run?.089:.24)/difficulty:run?-.069:-.026)
  if(held&&age%.14<dt)chime([170+strain*360],.055,'triangle')
  if(strain>=1)lose('Line snapped')
  else if(progress<=0)lose('Hook slipped')
  else if(progress>=1)land()
 }
 if((state==='land'||state==='lost')&&age>(state==='land'?3:1.65))enter('ready')
}
function toggleBook(){
 if(state==='charge')enter('ready')
 held=false;log=!log;chime([440,659])
}
onkeydown=e=>{
 if(e.repeat)return
 if(e.code==='KeyM')muted=!muted
 if(e.code==='KeyL'||e.code==='Escape')toggleBook()
 if(e.code==='Space'||e.code==='Enter'){e.preventDefault();press()}
 if(e.code==='KeyR'&&state==='end')reset()
}
onkeyup=e=>{if(['Space','Enter'].includes(e.code))release()}
canvas.onpointerdown=e=>{
 const b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)*1200/b.width,y=(e.clientY-b.top)*720/b.height
 canvas.setPointerCapture(e.pointerId)
 if(y<85&&x>1090)muted=!muted
 else if(y<85&&x>960)toggleBook()
 else press()
}
canvas.onpointerup=canvas.onpointercancel=release
onblur=()=>{if(!log&&!['title','end'].includes(state))toggleBook()}
