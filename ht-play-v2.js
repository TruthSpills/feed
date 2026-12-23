'use strict';
const embedded=parent!==window;
const assets={land:'tb-arrival.webp',market:'thai-boss-market.webp',jet:'tb-safety.webp',job:'tb-work.webp',mum:'tb-postcard.webp',mission:'ht-mission-v2.webp'};
const pic=(key,alt='',attrs='')=>`<img src="/${assets[key]||key}" alt="${alt}" ${attrs}>`;
const shapes={
home:'M3 11 12 3l9 8v10h-6v-7H9v7H3Z',play:'M6 3 21 12 6 21Z',ride:'M3 10l3-6h12l3 6v9H3ZM3 11h18M6 15h2m8 0h2M5 19v2m14-2v2',guide:'M4 6q0-3 3-3h13v15H7a2 2 0 0 0 0 4h13M4 6v14M8 7h8',help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 4 3c-1 1-1 1-1 2m0 3h.01',next:'m9 5 7 7-7 7',back:'m15 5-7 7 7 7',arrow:'M4 12h16m-6-6 6 6-6 6',down:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',sound:'M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8m3-11q7 7 0 14',tick:'m4 12 5 5L20 6',minus:'M5 12h14',plus:'M5 12h14M12 5v14',map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17M15 5v17',lock:'M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3',star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',menu:'M3 6h18M3 12h18M3 18h18',pin:'M12 22S4 14 4 9a8 8 0 0 1 16 0c0 5-8 13-8 13M15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0',close:'m6 6 12 12M6 18 18 6'};
const ic=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${shapes[k]}"/></svg>`;
const btn=(a,t,main=false)=>`<button class="btn ${main?'main':''}" data-a="${a}">${t}</button>`,thumb=(n,y=50)=>!n?'':n[0]=='q'?`<i class="tile ${n}"></i>`:n[0]=='@'?ic(n.slice(1)):n==='market'?`<i class="thumb mini-market"><img src="/ht-market-v2.webp" alt=""><b>Too<br>expensive</b></i>`:pic('ht-'+n+'-v2.webp','',`class="thumb" style="object-position:50% ${y}%" loading="lazy"`),
row=(a,t,s='',n='',y)=>`<button class="row" data-a="${a}">${thumb(n,y)}<span><b>${t}</b>${s?`<small>${s}</small>`:''}</span>${ic(a=='locked'?'lock':'next')}</button>`,
tag=t=>`<span class="cap">${t}</span>`, heading=(a,b)=>`<h1>${a}<em>${b}</em></h1>`,
pin=i=>`<i class="pin" style="background-position:${i%3*50}% ${i<3?0:100}%"></i>`,
tabs=(ar,active)=>`<div class="tabs">${ar.map(([a,t],i)=>`<button data-a="${a}" class="${active==i?'on':''}" aria-pressed="${active==i}">${t}</button>`).join('')}</div>`;
const quests=[['land','Touch down','Cleared to land','land',46],['speak','Speak Thai','Market talker','market',56],['jobs','Remote jobs','Island office','job',58],['ride','Pick a ride','Ride unlocked','face',60],['boss','The jet ski','Kept my passport','jet',54],['mum','Mum','Mum approved','mum',55]];
const nav=['home','play','ride','guide','help'],labels=['Prologue','Level 1','Level 2','Level 3','Boss fight','Final boss'],money=n=>'฿'+n.toLocaleString('en-GB'), dateNow=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Bangkok'}).format(new Date());
const progress=()=>`<div class="progress">${quests.map((q,i)=>`<i class="${stamps.has(i)?'done':''}"></i>`).join('')}</div>`;
function trip(){let date=editing?'':currentDate();let d=Math.round((Date.parse(date)-Date.parse(dateNow()))/86400000);return `<section class="ticket"><div class="count">${thumb('q0')}<span>${tag('Your trip')}<b>${!date?'When do you land in Phuket?':d>0?`${d} day${d==1?'':'s'} to Phuket`:d==0?'You land today!':'Day '+(1-d)+' in Phuket'}</b></span></div>${date?`<div class="between">${new Date(date+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}${btn('edit','Edit date')}</div>`:`<form class="between"><input required aria-label="Arrival date" type="date" name="arrival"><button class="btn main">Start countdown</button></form>`}</section>`}
function play(){let next=quests.findIndex((q,i)=>!stamps.has(i));return `<div class="scene"><picture><source srcset="/ht-mission-v2.avif" type="image/avif">${pic('mission','Thai Boss overlooking Phuket')}</picture><div class="overlay">${tag('Thai Boss')+heading('Pick a','mission')}</div></div><div class="pad"><button class="pass" data-a="passport" style="margin:12px 0 0">${pin(stamps.size?[...stamps].at(-1):0)}<span><b>Phuket passport</b><small>${stamps.size} of 6 pins collected</small></span>${ic('next')}</button>${progress()}<div class="stack">${quests.map(([a,t,s,n,y],i)=>`<button data-a="${a}" class="mission ${next==i?'next':''}">${thumb(n,y)}<span>${tag(labels[i])}<b class="mname">${t}</b><small>${stamps.has(i)?'Collected · ':''}${s}</small></span>${stamps.has(i)?pin(i):ic('next')}</button>`).join('')}</div></div>`}
function passport(){return `<div class="hero">${tag('Thai Boss · Travel journal')+heading('Phuket','passport')}<div class="between">${stamps.size} of 6 collected <b class="gold">${['Just landed','Island Rookie','Nearly Local','Ultimate Boss'][Math.floor(stamps.size/2)]}</b></div>${progress()}<div class="passport">${quests.map(([a,t,s],i)=>`<button class="${stamps.has(i)?'earned':''}" data-a="${a}"><div class="${stamps.has(i)?'':'pending'}">${pin(i)}</div>${s}<small>${stamps.has(i)?'Collected':t}</small></button>`).join('')}</div><p style="margin-top:14px">Tap a pin to play. ${savedOK?'Progress stays in this browser.':'Storage is off. Pins last for this visit.'}</p></div>`}
function speak(p){let th=p.ka?'แพงไปค่ะ':'แพงไปครับ',read='phaeng pai '+(p.ka?'kha':'khrap');return `<div class="story market">${pic('market','Thai Boss buying a mango')+heading('Speak','Thai')}<button data-a="listen" aria-label="Hear the Thai phrase" class="sign"><b lang="th">${th}</b><strong>${read}</strong>Too expensive</button></div><div class="stack pad"><div class="paper"><b lang="th">${th}</b><strong>${read}</strong>It’s too expensive</div>${tabs([['krub','Khrap · Men'],['ka','Kha · Women']],+p.ka)+btn('listen',ic('sound')+' Hear it in Thai',true)}<div class="flex">${btn('slow','Slow')+btn('seller','Show the seller')}</div>${btn('quiz',ic('play')+' Play Hear the Price')}</div>`}
const wrap=(t,u,body,k='')=>`<div class="hero stack">${k?tag(k):''}${heading(t,u)+body}</div>`;
const artTitle=(n,a,b,y=22)=>`<div class="story">${pic(n,'',`style="top:-${y}cqw"`)+heading(a,b)}</div>`;

function quiz(p){let [n,th,opts]=prices[p.round];return `<div class="hero stack">${tag('Market talker · Round '+(p.round+1)+' of 6')+heading('Hear the','price')}<div class="paper">${p.answer?`<b lang="th" style="font-size:6cqw">${th}</b>${p.answer==n?'Spot on!':'It was '+money(n)+'.'}`:'Listen first. What did the seller say?'}</div>${btn('hearPrice',ic('sound')+' Listen',true)}<div class="flex">${opts.map(v=>btn('answer'+v,money(v),p.answer==v)).join('')}</div><p>${p.score} correct · Get four out of six to earn the mango pin.</p>${p.answer?btn('advance',p.round==5?'See my result':'Next price',true):''}</div>`}
function ride(p){let {name,n,rate,day,link,poster}=vehicle(p);return `<div class="garage"><div class="hero">${tabs([['car','Cars · '+cars.length],['bike','Bikes · '+bikes.length]],+p.bike)}<div style="margin-top:16px">${heading('Select','your ride')}</div>${tag('Ride '+(p.index+1)+' of '+(p.bike?bikes:cars).length)}</div>${n?pic(n,name,poster?'class="poster"':''):'<div class="empty">Photos pending</div>'}<div class="pad stack"><div class="between" style="margin-top:9px"><button class="round" data-a="prev" aria-label="Previous ride">${ic('back')}</button><div class="display" style="font-size:4.6cqw;text-align:center">${name}</div><button class="round" data-a="next" aria-label="Next ride">${ic('next')}</button></div>${p.bike?`<label>Pick-up date<input type="date" name="bikeDate" min="${dateNow()}" value="${day}"></label>`:''}<div class="card stack"><div><div class="price">${money(rate)}</div><small>per day</small></div><div style="height:7px;border-radius:8px;background:#604364"><div style="height:100%;background:${rate>p.budget?'#ff7076':'var(--gold)'};border-radius:8px;transform-origin:left;transform:scaleX(${Math.min(1,rate/(p.bike?Math.max(...bikes.flatMap(x=>x.prices)):Math.max(...cars.map(x=>x.daily))))})"></div></div><div class="between"><small>Daily budget</small><button class="round" data-a="less" aria-label="Decrease budget">${ic('minus')}</button><b>${money(p.budget)}</b><button class="round" data-a="more" aria-label="Increase budget">${ic('plus')}</button></div></div>${btn('all',p.bike?'See all bikes':'See all cars')+external(link,p.bike?'View this bike':'Check dates for this car',true)+btn('select','Play the budget challenge')}<small>Fit your ride into the daily budget to earn a pin.</small></div></div>`}
const root=document.querySelector('main'),modal=document.querySelector('dialog');
const p={ka:false,bike:false,index:0,budget:1500,month:'',checked:false,opened:false,heard:false};
const list=(first,all)=>[first,...all.filter(v=>v!==first)].filter(Boolean);
const cars=list(HTFleet.fleet.find(v=>v.id==='rr-4'),HTFleet.fleet),bikes=list(HTFleet.bikes.at(-1),HTFleet.bikes);
const key='ht_passport_v1', historyStack=[];
function currentDate(){return date}
let savedOK=true,date='',stamps=new Set(),audio=null,prices=[],jobDates=[],parentOrigin='',editing=false;
try{
 const savedBudget=Number(localStorage.getItem('hackthai.ride.budget'));
 if(Number.isSafeInteger(savedBudget)&&savedBudget>=500&&savedBudget%500===0)p.budget=savedBudget;
 const existing=localStorage.getItem(key);
 if(existing){
   const stored=JSON.parse(existing);
   stamps=new Set(stored.filter(i=>Number.isInteger(i)&&i>=0&&i<quests.length));
 }else{
   const prior=JSON.parse(localStorage.getItem('hackthai.boss.v1'));
   if(prior?.[0]===true)stamps.add(1);
   if(prior?.[1]===true)stamps.add(4);
 }
 if(!embedded)date=localStorage.getItem('hackthai.play.date')||'';
}catch{savedOK=false}
const validDate=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;
if(!validDate(date))date='';
const screens=['play','passport',...quests.map(q=>q[0])];
const entry=location.hash.slice(1);
let view=screens.includes(entry)?entry:entry==='safety'?'boss':'play';
const external=(url,label,primary=false)=>`<a href="${url}" class="btn ${primary?'main':''}" target="_blank" rel="noopener noreferrer">${label} ${ic('arrow')}</a>`;
const shuffle=values=>{
 const a=values.slice();
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a;
};
function startQuiz(){
 prices=shuffle(CONTENT.prices).slice(0,6).map(([n,th,d])=>[n,th,shuffle([n,...d])]);
 Object.assign(p,{score:0,answer:null,round:0});
 go('quiz');
}
function vehicle(){
 const v=(p.bike?bikes:cars)[p.index];
 const day=p.month||(date>=dateNow()?date:dateNow());
 const rate=p.bike?v.prices[HTFleet.season(+day.slice(5,7))]:v.daily;
 const n=p.bike?v.img:v.image?HTFleet.art[v.image]:v.count?v.id+'-0.webp':'';
 const link=p.bike?'/premium-bikes.html?bike='+HTFleet.bikes.indexOf(v)+'&amp;day='+day:'/car-rentals.html?car='+v.id;
 return {name:v.name,rate,n,day,link,poster:!!v.image};
}
const shortDate=d=>new Date(d+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
const board=()=>jobDates.length?`<b>${shortDate(jobDates[0])}</b>${jobDates.length>1?`<small>Previous updates · ${jobDates.slice(1,3).map(shortDate).join(' and ')}</small>`:''}`:'See the board for the latest updates.';
function screen(){
 switch(view){
 case 'play':return play();
 case 'passport':return passport();
 case 'speak':return speak(p);
 case 'quiz':return quiz(p);
 case 'ride':return ride(p);
 case 'all':return wrap('All',p.bike?'bikes':'cars',(p.bike?bikes:cars).map((v,i)=>row('choose-'+i,v.name,money(p.bike?v.prices[HTFleet.season(+vehicle().day.slice(5,7))]:v.daily)+' a day')).join(''));
 case 'land':return artTitle('land','Touch','down',20)+`<div class="pad">${trip()}<div class="stack">
 ${external('https://tdac.immigration.go.th/arrival-card/',(p.opened?'✓ ':'')+'Official arrival card site').replace('<a ','<a data-tdac ')}
 ${btn('check',(p.checked?'☑':'☐')+' I’ve checked my passport expiry')}
 ${date&&!editing&&p.checked&&p.opened?btn('landed','Collect my pin',true):'<p>Set your date, open the official arrival card site and check your passport expiry to collect this pin.</p>'}</div></div>`;
 case 'jobs':return artTitle('job','Remote','jobs',30)+`<div class="pad stack"><div class="card stack">${tag('Job board updates')}<div id="board" class="stack">${board()}</div>${btn('jobboard','Open job board',true)}</div>
 ${row('budget','Could you afford Phuket?','Set a monthly budget to earn the island office pin.','@star')}
 <h3>Explore visa options</h3>
 ${external('https://thaievisa.go.th/visa/dtv-visa','Destination Thailand Visa')+external('https://ltr.boi.go.th/','Long-Term Resident Visa')}
 </div>`;
 case 'budget':return wrap('Your monthly','budget',`<form class="stack"><label>What could you spend in a month? (£)<input name="budget" required type="number" min="1" step="any" inputmode="decimal"></label><button class="btn main">Show my daily budget</button></form>${external('/living-budget.html','Full cost of living calculator')}`);
 case 'boss':return artTitle('jet','Passport for','a jet ski?',22)+`<div class="stack pad"><h3>They want your passport for a jet ski. What’s your move?</h3>${btn('wrong','A　Leave it for an hour')+btn('keep','B　Keep it and ask for another option')+btn('safetyguide','Open Safety Watch')}</div>`;
 case 'mum':return artTitle('mum','Mum, I','made it.',40)+`<div class="pad stack"><div class="card"><b>Mum</b><p>When are you coming home?</p></div>${btn('post','Preview my postcard',true)}<small>Share it yourself or save it for later.</small></div>`;
 }
}
function pause(){if(audio){audio.pause();audio=null}}
async function hear(name,speed=1){
 pause();
 const item=audio=new Audio('/thai/'+name+'.mp3');
 item.playbackRate=speed;
 const fail=()=>{if(item===audio)document.getElementById('status').textContent='Audio unavailable. Check your connection and tap to retry.'};
 item.onerror=fail;
 try{await item.play();if(item===audio&&name.startsWith('too-expensive-'))p.heard=true;if(item===audio)document.getElementById('status').textContent=''}catch{fail()}
}
const offset=()=>root.querySelector('.viewport')?.scrollTop||0;
function render(y=0){
 const bar=embedded?'':`<div class="bar"><button data-a="back">${ic('back')} Back</button><img class="ht-logo" src="https://hackthai.com/img/logo.webp" width="175" height="180" alt="Hack Thai Phuket"><button data-a="home">Home ${ic('home')}</button></div>`;
 root.innerHTML=bar+`<div class="viewport"><div class="page">${screen()}<div role="status" id="status"></div></div></div><nav aria-label="Sections">${nav.map(n=>`<button data-a="${n}" class="${(view==='ride'?'ride':'play')===n?'on':''}">${ic(n)}${n[0].toUpperCase()+n.slice(1)}</button>`).join('')}</nav>`;
 root.querySelector('.viewport').scrollTop=y;
}
function go(to){
 if(view!==to){historyStack.push([view,offset()]);view=to}
 pause();render();
}
function send(action){
 if(embedded)parent.postMessage(action,parentOrigin||'*');
 else location.assign('/#'+({'ht-menu-help':'sos','ht-menu-guide':'guide','ht-menu-jobs':'jobs','ht-jet-guide':'safetywatch'}[action]||'home'));
}
function back(){
 if(modal.open){modal.close();return}
 pause();
 if(historyStack.length){const [prev,y]=historyStack.pop();view=prev;render(y)}
 else if(!embedded&&view!=='play'){view='play';render()}
 else send('ht-boss-close');
}
function show(title,body){
 modal.innerHTML=`<div class="stack"><div class="between"><h2 id="notice">${title}</h2><button class="round" data-a="close" aria-label="Close">${ic('close')}</button></div>${body}</div>`;
 if(!modal.open)modal.showModal();
}
function win(i,extra=''){
 stamps.add(i);
 try{localStorage.setItem(key,JSON.stringify([...stamps]))}catch{savedOK=false}
 show(quests[i][2],pin(i)+extra+tag(stamps.size+' / 6 pins collected')+btn('passport','My Phuket passport',true)+btn('play','Pick a mission'));
}
function choose(){
 const v=vehicle(),link=external(v.link,'View '+(p.bike?'bike':'car')+' rental');
 if(v.rate>p.budget){
  const fleet=p.bike?bikes:cars,idx=HTFleet.season(+v.day.slice(5,7)),rate=x=>p.bike?x.prices[idx]:x.daily;
  const fit=fleet.filter(x=>rate(x)<=p.budget).sort((a,b)=>rate(b)-rate(a))[0];
  p.fit=fleet.indexOf(fit||fleet.slice().sort((a,b)=>rate(a)-rate(b))[0]);
  show('Insufficient funds',`<div class="shortfall">${money(v.rate)} / day<p>Your budget · ${money(p.budget)} + 1 banana</p></div>${fit?btn('fit','Try '+fit.name+' · '+money(rate(fit)),true):btn('fit','Show me the cheapest',true)}${link}`);
 }else win(3,`<p>${v.name} · ${money(v.rate)} a day. ${money(p.budget-v.rate)} left in your daily budget.</p>${link}`);
}
async function postcard(){
 try{
  const resp=await fetch('/tb-postcard.webp');
  if(!resp.ok)throw Error();
  const files=[new File([await resp.blob()],'Phuket.webp',{type:'image/webp'})];
  if(!navigator.canShare?.({files}))throw Error();
  await navigator.share({files,title:'Mum, I made it.'});
  if(modal.open&&modal.querySelector('#postcard'))win(5);
 }catch(e){
  if(e.name!=='AbortError'&&modal.querySelector('#postcard'))modal.querySelector('small').textContent='Save the postcard to share it from your phone.';
 }
}


document.addEventListener('click',e=>{
 if(e.target.closest('[data-tdac]')){
  p.opened=true;setTimeout(()=>{if(view==='land')render(offset())},0);return
 }
 const a=e.target.closest('[data-a]')?.dataset.a;
 if(!a)return;
 if(a==='share'){postcard();return}
 if(a==='download'){setTimeout(()=>win(5),0);return}
 if(modal.open&&a!=='listen')modal.close();
 if(a==='close')return;
 if(a==='back'){back();return}
 if(a==='home'){send('ht-boss-home');return}
 if(a==='guide'||a==='help'||a==='jobboard'||a==='safetyguide'){
  send(a==='safetyguide'?'ht-jet-guide':'ht-menu-'+(a==='jobboard'?'jobs':a));return
 }
 if(screens.includes(a)||a==='budget'){go(a);return}
 if(a==='edit'){editing=true;render(offset());return}
 if(a==='check'){p.checked=!p.checked;render(offset());return}
 if(a==='landed'){win(0);return}
 if(a==='ka'||a==='krub'){pause();p.ka=a==='ka';render(offset());return}
 if(a==='seller'){show('Too expensive',root.querySelector('.paper').outerHTML+btn('listen','Hear it in Thai'));return}
 if(a==='listen'||a==='slow'){hear('too-expensive-'+(p.ka?'ka':'krub'),a==='slow'?.72:1);return}
 if(a==='quiz'){
  if(!p.heard){show('Hear it first',"<p>Tap the sign or listen here before you play.</p>"+btn('listen',ic('sound')+' Too expensive',true)+btn('ready','Play Hear the Price'));return}
  startQuiz();return
 }
 if(a==='ready'){if(p.heard)startQuiz();else show('Tap the sign first',btn('close','Back to the market',true));return}
 if(a==='hearPrice'){hear('price-'+prices[p.round][0]);return}
 if(a.startsWith('answer')&&!p.answer){p.answer=+a.slice(6);p.score+=Number(p.answer===prices[p.round][0]);render(offset());return}
 if(a==='advance'&&p.answer){
   pause();
   if(p.round===5){
    if(p.score>=4)win(1,'<p>'+p.score+' out of 6. You’re ready for the market.</p>');
    else show(p.score+' out of 6',btn('quiz','Try again',true)+btn('speak','Back to the market'));
   }else{p.round++;p.answer=null;render()}
   return;
 }
 if(a==='wrong'){show('Keep your passport','<p>Ask for another option or walk away.</p>'+btn('close','Try again',true));return}
 if(a==='keep'){win(4,'<p>Ask for another option or walk away.</p>'+btn('safetyguide','Open Safety Watch'));return}
 if(a==='all'){go('all');return}
 if(a.startsWith('choose-')){p.index=+a.split('-')[1];back();return}
 if(a==='post'){
  show('Mum, I made it.',pic('mum','Thai Boss checking his phone on the beach','id="postcard"')+'<small>“I’ll let you know when I find my return ticket.”</small>'+(navigator.share?btn('share','Share postcard',true):'')+'<a href="/tb-postcard.webp" class="btn" data-a="download" download="Phuket.webp">Save postcard</a>');return
 }
 if(a==='select'){choose();return}
 if(a==='bike'||a==='car'){p.bike=a==='bike';p.index=0}
 if(a==='less'||a==='more'){
  p.budget=Math.max(500,p.budget+(a==='less'?-500:500));
  try{localStorage.setItem('hackthai.ride.budget',String(p.budget))}catch{}
 }
 if(a==='prev'||a==='next'){
  const n=(p.bike?bikes:cars).length;
  p.index=(p.index+n+(a==='prev'?-1:1))%n;
 }
 if(a==='fit')p.index=p.fit;
 if(view==='ride')render(offset());
});
document.addEventListener('change',e=>{
 if(e.target.name==='bikeDate'&&e.target.validity.valid&&validDate(e.target.value)){p.month=e.target.value;render(offset())}
});
document.addEventListener('submit',e=>{
 e.preventDefault();
 const data=new FormData(e.target);
 if(view==='land'&&validDate(data.get('arrival'))){
  date=data.get('arrival');editing=false;
  if(embedded&&parentOrigin&&parentOrigin!=='null')parent.postMessage({kind:'ht-date',date},parentOrigin);
  else if(!embedded)try{localStorage.setItem('hackthai.play.date',date)}catch{}
  render(offset());
 }
 if(view==='budget'&&Number(data.get('budget'))>0){
  const perDay=Number(data.get('budget'))/30;
  win(2,`<div class="card stack">${tag('Job board updates')+board()}</div><p>£${perDay.toFixed(2)} a day on a 30-day month, before rent and bills.</p>${external('/living-budget.html','Plan my monthly costs')}`);
 }
});
addEventListener('message',e=>{
 if(!embedded||e.source!==parent)return;
 if(e.data==='ht-boss-prev')back();
 if(e.data?.kind==='ht-trip'&&(e.origin===location.origin||/^https:\/\/(?:[\w-]+\.)*(?:wixsite\.com|wixstatic\.com|filesusr\.com|wix\.com|truth-spills\.com|hackthai\.com)$/.test(e.origin))){
   parentOrigin=e.origin;
   if(!editing&&(validDate(e.data.date)||e.data.date==='')&&date!==e.data.date){
    date=e.data.date;
    if(view==='land'||view==='ride')render(offset());
   }
 }
});
let start;
document.addEventListener('touchstart',e=>{
 start=null;
 if(e.touches.length!==1||e.target.closest('input,textarea,select,video,audio,[data-no-swipe]')||window.visualViewport?.scale>1.01)return;
 const t=e.touches[0];start={x:t.clientX,y:t.clientY,id:t.identifier,time:e.timeStamp};
},{passive:true});
document.addEventListener('touchmove',e=>{
 if(start&&(e.touches.length!==1||Math.abs(e.touches[0].clientY-start.y)>54))start=null;
},{passive:true});
document.addEventListener('touchcancel',()=>start=null,{passive:true});
document.addEventListener('touchend',e=>{
 const p=start,t=e.changedTouches[0];start=null;
 if(!p||!t||t.identifier!==p.id||e.touches.length||e.timeStamp-p.time>1050)return;
 const dx=t.clientX-p.x,dy=t.clientY-p.y;
 if(Math.abs(dx)>Math.max(72,2*Math.abs(dy))&&Math.abs(dy)<56)dx>0?send('ht-boss-home'):back();
},{passive:true});
addEventListener('pagehide',pause);
render();
if(embedded)send('ht-sync');
fetch('/job-updates.json',{cache:'no-cache'}).then(r=>r.json()).then(({dates})=>{
 if(Array.isArray(dates))jobDates=dates.filter(validDate);
 const boardElement=document.querySelector('#board');
 if(boardElement)boardElement.innerHTML=board();
}).catch(()=>{});
