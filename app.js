const packs=[
{ name:"Callouts",type:"COMPETITIVE · TEAM CHAT",color:"#64aaff",desc:"Keep rotations clear, call the shot, and communicate without missing a touch.",example:"I'm third man, go for it.",slots:[
["I've got it","✦",1,["I've got it!","I'll take the next touch.","Mine, I've got this."]],
["Defending","⌂",1,["I'm staying back.","I'll cover net.","I'm third man, go for it."]],
["Need boost","ϟ",1,["Grabbing boost.","Running on fumes.","Zero boost, rotating."]],
["Take the shot","◎",1,["It's all yours!","You've got the shot.","Take it, I'm behind you."]],
["Centering","⌁",1,["Passing mid.","Centering it for you.","Ball coming across!"]],
["Faking","◇",1,["Faking this.","Letting it go past me.","I'm selling the fake."]],
["Rotating back","↻",1,["Rotating back.","Heading back to net.","Resetting defense."]],
["All yours","✓",1,["All yours.","Go ahead, I'll cover.","You take it."]]]},
{name:"Good vibes",type:"SPORTSMANSHIP · ALL CHAT",color:"#6eddb0",desc:"Give credit where it's due. A little positivity goes a long way after a great play.",example:"That pass deserved a replay.",slots:[
["Great shot","✦",0,["That shot was beautiful!","Absolutely cooked that shot.","What a finish!"]],
["What a save","⌂",0,["That save was unreal!","Goalkeeping masterclass.","How did you save that?"]],
["Great pass","◎",0,["That pass deserved a replay.","What a dime!","That setup was perfect."]],
["No worries","♡",0,["No worries, we got this.","All good, keep playing.","Mistakes happen."]],
["My bad","!",0,["That's on me.","My bad, resetting.","I owe you one."]],
["Nice play","◇",0,["That was clean!","Beautiful play.","Respect that play."]],
["Good game","✓",0,["GG, well played!","That was a fun game.","Good game everyone!"]],
["Let's go","ϟ",0,["LET'S GO!","That's the energy!","We're on a roll!"]]]},
{name:"Ranked therapy",type:"BANTER · ALL CHAT",color:"#f0a759",desc:"For the chaotic ranked sessions where the ball has other plans. Lighthearted, not mean.",example:"My car temporarily forgot the laws of physics.",slots:[
["Calculated","✦",0,["Definitely calculated.","Just as I planned it. Probably.","My strategy is classified."]],
["Whiff","⌁",0,["The ball and I have agreed to see other people.","My car temporarily forgot the laws of physics.","That was a tactical miss."]],
["Lag excuse","ϟ",0,["Blaming the Wi-Fi for that one.","My ping gave me trust issues.","The internet has left the chat."]],
["Desk reset","◇",0,["Time for an emotional support freeplay.","Mentally rebooting.","Someone put me in rice."]],
["Boost economy","◎",0,["Inflation hit the boost pads.","My boost budget is in shambles.","Running on positive thoughts."]],
["Rotation?","↻",0,["Our rotation is interpretive dance.","GPS recalculating.","The midfield is a roundabout."]],
["Almost","! ",0,["Didn't miss, just gave it space.","The post is my biggest rival.","One pixel away from greatness."]],
["Good game","✓",0,["GG, that was a journey.","My therapist will hear about this.","What a game. See you next queue."]]]}
];
const wheel = document.getElementById('wheel'), channel=document.getElementById('channel'), msg=document.getElementById('selected-message'), variants=document.getElementById('variant-count'), line=document.getElementById('chat-line'), who=document.querySelector('.chat-who'), tabs=[...document.querySelectorAll('.tab')];
let current=0, selected=0, holding=false, lastVariant=new Map(), sentTimer=0;
const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
const swapIn=(el,dy=5)=>{if(motion)el.animate([{opacity:0,transform:`translateY(${dy}px)`},{opacity:1,transform:'none'}],{duration:280,easing:'cubic-bezier(.2,.75,.2,1)'});};
const chanName=['ALL','TEAM','PARTY'], chanColor=['#ffbe82','#75bcff','#c9a9ff'];
const point=(r,a)=>[50+r*Math.sin(a),50-r*Math.cos(a)];
function sectorClip(i){
 const center=i*Math.PI/4, half=Math.PI/8-.014, a=center-half,b=center+half;
 const outer=Array.from({length:13},(_,j)=>point(49.4,a+(b-a)*j/12));
 const inner=Array.from({length:13},(_,j)=>point(18.8,b-(b-a)*j/12));
 return 'polygon('+[...outer,...inner].map(p=>p.map(x=>x.toFixed(2)+'%').join(' ')).join(',')+')';
}
function selection(i){
 selected=(i+8)%8;
 const slot=packs[current].slots[selected];
 wheel.querySelectorAll('.sector').forEach((button,j)=>{button.classList.toggle('active',j===selected);button.setAttribute('aria-pressed',j===selected?'true':'false');});
 channel.textContent=chanName[slot[2]]+' CHAT';channel.style.color=chanColor[slot[2]];
 msg.textContent=slot[0]+'!'; if(slot[0].endsWith('!')||slot[0].endsWith('?'))msg.textContent=slot[0];
 variants.textContent=slot[3].length+' variants';
 swapIn(msg);swapIn(channel,-4);
}
function setWheel(n){
 current=n;selected=0;
 tabs.forEach((btn,j)=>{btn.classList.toggle('active',n===j);btn.setAttribute('aria-pressed',n===j?'true':'false');});
 wheel.querySelectorAll('.sector').forEach(el=>el.remove());
 packs[n].slots.forEach((slot,i)=>{
  const el=document.createElement('button');el.type='button';el.className='sector';el.title=slot[0];el.setAttribute('aria-label',slot[0]+', '+chanName[slot[2]]+' chat');
  el.style.setProperty('--segment',sectorClip(i));el.style.setProperty('--i',i);
  const [x,y]=point(34.3,i*Math.PI/4);el.style.setProperty('--x',x+'%');el.style.setProperty('--y',y+'%');
  const label=document.createElement('span');label.className='sector-label';
  const icon=document.createElement('i');icon.setAttribute('aria-hidden','true');icon.textContent=slot[1];
  label.append(icon,document.createTextNode(slot[0]));el.append(label);el.addEventListener('click',()=>selection(i));wheel.prepend(el);
 });
 // Preserve clockwise keyboard focus order, while keeping the center above the sectors.
 const nodes=[...wheel.querySelectorAll('.sector')].reverse();nodes.forEach(x=>wheel.insertBefore(x,wheel.querySelector('.center')));
 selection(0);
}
function send(){
 const slot=packs[current].slots[selected], key=current+':'+selected, prev=lastVariant.get(key);
 const choices=slot[3].map((_,i)=>i).filter(i=>i!==prev);const chosen=choices[Math.floor(Math.random()*choices.length)];
 lastVariant.set(key,chosen);who.textContent='['+chanName[slot[2]]+'] You:';who.style.color=chanColor[slot[2]];line.textContent=slot[3][chosen];
 swapIn(line,8);
 const bottom=document.querySelector('.demo-bottom');wheel.classList.add('sent');bottom.classList.add('flash');
 clearTimeout(sentTimer);sentTimer=setTimeout(()=>{wheel.classList.remove('sent');bottom.classList.remove('flash');},450);
}
tabs.forEach(btn=>btn.addEventListener('click',()=>setWheel(Number(btn.dataset.wheel))));
document.getElementById('send').addEventListener('click',send);document.getElementById('clear').addEventListener('click',()=>{who.textContent='[PREVIEW]';who.style.color='#91a5be';line.textContent='Choose a sector to preview a message.';});
const area=document.getElementById('demo');
area.addEventListener('keydown',e=>{
 if(e.code==='Space' && !e.repeat && !['BUTTON','A'].includes(e.target.tagName)){e.preventDefault();holding=true;}
 if(['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].includes(e.key)){e.preventDefault();selection({ArrowUp:0,ArrowRight:2,ArrowDown:4,ArrowLeft:6}[e.key]);}
 if(e.key==='Enter'&&e.target===area){e.preventDefault();send();}
});
area.addEventListener('keyup',e=>{if(e.code==='Space'&&holding){holding=false;send();}});
area.addEventListener('focusout',e=>{if(!area.contains(e.relatedTarget))holding=false;});
area.tabIndex=0;
document.querySelector('.wheel-hint').innerHTML='<kbd>SPACE</kbd> Focus demo, hold + arrow keys, release to send <span>or tap a segment</span>';
const grid=document.getElementById('pack-grid');
packs.forEach((pack,i)=>{
 const card=document.createElement('article');card.className='pack-card';card.style.setProperty('--pack-color',pack.color);
 const type=document.createElement('div');type.className='pack-type';type.textContent=pack.type;
 const h=document.createElement('h3');h.textContent=pack.name;
 const p=document.createElement('p');p.textContent=pack.desc;
 const quote=document.createElement('div');quote.className='pack-example';quote.textContent='“'+pack.example+'”';
 const actions=document.createElement('div');actions.className='pack-actions';
 const a=document.createElement('a');a.className='button';a.textContent='Download pack';a.href='packs/'+['Callouts','GoodVibes','RankedTherapy'][i]+'.chatterpack.json';a.download='';
 const b=document.createElement('button');b.textContent='Try pack';b.addEventListener('click',()=>{setWheel(i);area.scrollIntoView({behavior:'smooth',block:'center'});area.focus({preventScroll:true});});
 actions.append(a,b);card.append(type,h,p,quote,actions);grid.append(card);
});
setWheel(0);
const topbar=document.querySelector('.topbar');
const onScroll=()=>topbar.classList.toggle('scrolled',scrollY>8);
addEventListener('scroll',onScroll,{passive:true});onScroll();
if(motion&&'IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(!e.isIntersecting)return;
  const el=e.target;io.unobserve(el);el.classList.add('in');
  // Drop reveal classes once settled so hover transitions run without the stagger delay.
  const settle=ev=>{if(ev.target!==el||ev.propertyName!=='transform')return;el.removeEventListener('transitionend',settle);el.classList.remove('reveal','in');el.style.removeProperty('--d');};
  el.addEventListener('transitionend',settle);
 }),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
 const groups=['.trust-strip>div','.section-intro','.feature','.pack-card','.pack-note','.steps article','.faq-layout>div:first-child','.faq details','.cta-inner','.footer>*'];
 groups.forEach(sel=>document.querySelectorAll(sel).forEach((el,i)=>{el.classList.add('reveal');el.style.setProperty('--d',(i%6)*.08+'s');io.observe(el);}));
}
