// Hack Thai touch navigation. No browser history exits to other sites.
(()=>{
'use strict'
const doc=document, one=(s,el=doc)=>el.querySelector(s), mode=doc.currentScript.dataset.htNav
const embedded=parent!==window, origin='https://hackthai.com'
const listen=(event,fn)=>doc.addEventListener(event,fn,{capture:true,passive:true})
function css(s){const el=doc.createElement('style');el.textContent=s;doc.head.append(el)}
function button(label,action){const b=doc.createElement('button');b.type='button';b.textContent=label;b.onclick=action;return b}
function push(a,data){a.push(data);if(a.length>80)a.shift()}
function safeReturn(){
 const url=new URL('/',origin)
 const ref=mode==='day'?'JANELLETHAI':new URLSearchParams(location.search).get('ref')
 if(ref&&/^[a-z0-9_-]{2,40}$/i.test(ref))url.searchParams.set('ref',ref)
 return url.href+'#home'
}
function returnUrl(){
 try{
  const from=new URL(doc.referrer)
  if(from.origin===origin&&from.pathname!==location.pathname&&/^\/(?:index\.html|premium-bikes\.html|car-rentals\.html|thai\/)?$/.test(from.pathname)&&history.length>1)return history.back()
 }catch{}
 location.assign(mode==='thai'?one('#back').href:safeReturn())
}
let previous=returnUrl,home=()=>location.assign(safeReturn()),changed=false
const service=['cars','budget','licence','assessment'].includes(mode)
function allowExit(){
 return !changed||confirm('Leave this page? You may lose unsaved changes.')
}
function move(toHome){
 const d=one('dialog[open]')
 if(d){
  if(d.id==='rr-view')return
  if(!toHome){
   const inner=one('[data-action="try"],[data-action="quick"],[data-action="hub"]',d)
   if(inner)return inner.click()
  }
  if(d.matches('.ht-room')&&changed&&!allowExit())return
  const close=one('[data-action="close"],.pass-close',d)
  if(close)close.click();else d.close()
  if(!toHome)return
 }
 const overlay=one('.inst,.sheet,.shov')
 if(overlay){if(overlay.matches('.inst')&&!toHome&&one('[data-instclose]',overlay))return one('[data-instclose]',overlay).click();overlay.remove();if(!toHome)return}
 if(toHome){if(allowExit())home()}else previous()
}
// Commit once on release, only for intentional, fairly straight, one-finger horizontal swipes.
let start
listen('touchstart',e=>{
 start=null
 if(e.touches.length!==1||window.visualViewport?.scale>1.01)return
 const t=e.touches[0]
 if(e.target.closest('input,select,textarea,[contenteditable],video,audio,canvas,[role=slider],.leaflet-container,.mapboxgl-map,#rr-view,[data-no-swipe],.swiper,.carousel,.board,.ht-map-art-window'))return
 for(let el=e.target;el&&el!==doc.body;el=el.parentElement)
  if(el.scrollWidth>el.clientWidth+3&&/auto|scroll/.test(getComputedStyle(el).overflowX))return
 start={x:t.clientX,y:t.clientY,id:t.identifier,at:e.timeStamp}
})
listen('touchmove',e=>{
 if(!start)return
 const t=e.touches[0]
 if(e.touches.length!==1||t.identifier!==start.id){start=null;return}
 const dx=Math.abs(t.clientX-start.x),dy=Math.abs(t.clientY-start.y)
 if(dy>55||(dy>12&&dy*1.45>dx))start=null
})
listen('touchcancel',()=>{start=null})
listen('touchend',e=>{
 const p=start;start=null
 const t=e.changedTouches[0]
 if(!p||e.touches.length||!t||t.identifier!==p.id||e.timeStamp-p.at>1050)return
 const dx=t.clientX-p.x,dy=Math.abs(t.clientY-p.y)
 if(Math.abs(dx)<Math.min(110,Math.max(58,innerWidth*.18))||dy>55||Math.abs(dx)<dy*2.2)return
 if(window.getSelection()?.isCollapsed===false)return
 move(dx>0)
})
listen('input',e=>{if(service||e.target.closest('.ht-room form'))changed=true})
css('html{overscroll-behavior-x:none}dialog{overscroll-behavior:contain}')
function bar(){
 const el=doc.createElement('div');el.id='ht-route-bar'
 el.append(button('‹ Back',()=>move(false)),button('Home',()=>move(true)))
 doc.body.prepend(el)
 css('#ht-route-bar{display:flex;align-items:center;justify-content:space-between;background:#1b0e21;position:sticky;top:0;z-index:1010;padding:env(safe-area-inset-top,0px) 12px 0;border-bottom:1px solid #ffffff22}#ht-route-bar button{margin:0;padding:0 10px;min-height:44px;color:#ffcd82;font:700 15px system-ui;cursor:pointer;border:none;background:transparent;width:auto}@media print{#ht-route-bar{display:none}}')
}
if(mode==='watch'){
 const trail=[],openPage=go,openDetail=detail,head=one('header')
 let active=page
 function capture(){return {key:active,tab:page,id:current,y:scrollY,q,answers:answers.slice(),answered:!!one('#choices .card')}}
 function rememberTo(k){if(active!==k)push(trail,capture());active=k}
 window.go=k=>{rememberTo(k);openPage(k)}
 window.detail=id=>{rememberTo('tip'+id);openDetail(id)}
 listen('click',e=>{if(page==='game'&&e.target.closest('#choices button,.scoreOffer+button')&&active==='game')push(trail,capture())})
 previous=()=>{
  const p=trail.pop()
  if(!p)return leave()
  active=p.key
  if(active==='game'){
   q=p.q;answers.splice(0,answers.length,...p.answers);score=answers.filter((v,n)=>v===quiz[n][3]).length
  }
  openPage(p.tab)
  if(p.key.startsWith('tip'))openDetail(p.id)
  if(p.answered&&active==='game')answer(answers[q])
  scrollTo(0,p.y)
 }
 home=()=>parent.postMessage('ht-watch-home','*')
 one('.exit').onclick=previous
 head.insertBefore(button('Home',home),one('header img'))
 css('html,body{overscroll-behavior-y:none}main{padding-top:calc(62px + env(safe-area-inset-top,0px))}main>header{position:fixed;inset:0 0 auto;margin:auto;max-width:510px;height:calc(62px + env(safe-area-inset-top,0px));padding:env(safe-area-inset-top,0px) 12px 0;gap:5px;z-index:20;box-shadow:0 1px #ffffff22}main>header button{min-height:44px;padding:6px 11px}header img{width:38px}.pad>.back{display:none}@media(max-width:385px){header small{display:none}main>header{padding-inline:7px}main>header button{padding-inline:9px}}')
 return
}
if(mode==='boss'){
 const trail=[],openPage=go,tab=switchGuide
 const snapshot=()=>({page,visa,result,y:scrollY})
 window.go=i=>{if(i!==page||visa&&i===3)push(trail,snapshot());openPage(i)}
 window.switchGuide=i=>{if(Boolean(i)!==visa)push(trail,snapshot());tab(i)}
 listen('click',e=>{if(e.target.closest('.answer,.s2 .tip[onclick^="result"]'))push(trail,snapshot())})
 function send(action){parent.postMessage('ht-boss-'+action,'*')}
 previous=()=>{
  const p=trail.pop()
  if(!p){if(embedded)return send('close');if(page!==0)return openPage(0);return returnUrl()}
  page=p.page;visa=p.visa;result=p.result;render();scrollTo(0,p.y)
 }
 home=()=>embedded?send('home'):location.assign(safeReturn())
 if(embedded)addEventListener('message',e=>{if(e.source===parent&&e.data==='ht-boss-prev')move(false)})
 else bar()
 css('html,body{overscroll-behavior-y:none}#app{overflow:visible}#app .top button{display:none}#app nav{flex:none;position:sticky;bottom:0}body{display:block}#app{margin:auto}#ht-route-bar{max-width:410px;margin:auto}')
 return
}
if(mode==='free'||mode==='book'){
 const member=mode==='book',watchBox=one('#htWatch'),bossBox=one('#tbGuide')
 css('html,body{overscroll-behavior-y:none}body{overflow-x:clip}html:has(#htWatch[open]),body:has(#htWatch[open]){overflow:hidden}#shell{overflow:clip}body #htWatch,body #tbGuide{box-sizing:border-box;inset:var(--nav-top,0px) 0 var(--nav-bottom,0px);max-height:none;height:calc(100% - var(--nav-top,0px) - var(--nav-bottom,0px));margin:auto;overscroll-behavior:none}#tbGuide>div{gap:2px;padding-inline:5px}#tbGuide>div button{padding:0 6px;min-width:48px}#tbGuide iframe{display:block;min-width:0;height:0}.wrap>header .hback{width:44px;height:44px}@media(max-width:350px){.wrap>header{gap:6px;padding-inline:11px}.wrap>header:has(.hback:not([hidden])) .free{display:none}}')
 if(member){
  // Preserve the path across bottom-tab switches, including deep links.
  const draw=render
  window.render=()=>{draw();if(view!=='home'&&!stack.length){one('#back').innerHTML=ic('back');one('#back').dataset.has='1'}}
  previous=()=>{
   if(view==='ludus'&&one('[data-ledit]'))return one('[data-ledit]').click()
   back()
  }
  home=()=>{stack=[];go('home',{push:false});scrollTo(0,0)}
  listen('click',e=>{
   const b=e.target.closest('#back,nav.tabs [data-go]')
   if(!b)return
   e.stopImmediatePropagation()
   if(b.id==='back')return move(false)
   if(b.dataset.go==='home')return home()
   go(b.dataset.go,{seg:b.dataset.segSet,anchor:b.dataset.anchor})
   if(stack.length>80)stack.shift()
  })
 }else{
  previous=()=>{if(view!=='home')one('#hback').click();else scrollTo(0,0)}
  home=()=>{go('home');scrollTo(0,0)}
 }
 // The parent Wix page may be shorter than its inner app viewport.
 if(embedded&&'IntersectionObserver' in window){
  const probe=doc.createElement('div')
  probe.style.cssText='position:fixed;inset:0;pointer-events:none;visibility:hidden'
  doc.body.append(probe)
  new IntersectionObserver(([e])=>{
   const r=e.intersectionRect,b=e.boundingClientRect
   if(!r.height)return
   doc.documentElement.style.setProperty('--nav-top',Math.max(0,Math.ceil(r.top-b.top))+'px')
   doc.documentElement.style.setProperty('--nav-bottom',Math.max(0,Math.ceil(b.bottom-r.bottom))+'px')
  },{threshold:Array.from({length:101},(_,n)=>n/100)}).observe(probe)
  css('#shell>header.top{top:var(--nav-top,0px)}#shell nav.tabs,body nav.tabs{bottom:var(--nav-bottom,0px)}')
 }
 const backBtn=one('button',bossBox)
 backBtn.textContent='‹ Back'
 backBtn.onclick=()=>one('iframe',bossBox)?.contentWindow.postMessage('ht-boss-prev',origin)
 backBtn.after(button('Home',()=>{bossBox.close();home()}))
 addEventListener('message',e=>{
  if(watchBox.open&&e.source===one('iframe',watchBox)?.contentWindow&&e.data==='ht-watch-home'){watchBox.close();home()}
  if(!bossBox.open||e.origin!==origin||e.source!==one('iframe',bossBox)?.contentWindow)return
  if(e.data==='ht-boss-close')bossBox.close()
  if(e.data==='ht-boss-home'){bossBox.close();home()}
 })
 return
}
if(mode==='map'||mode==='creators'){
 // Use the same signed-in product tabs as a tap, including normal membership checks.
 home=()=>{
  try{const b=one('nav [data-open="book"]',parent.document);if(b){b.click();return}}catch{}
  if(mode==='map'){location.hash='explore';scrollTo(0,0)}
  else{const dir=one('#creator-directory');if(dir){doc.querySelectorAll('main').forEach(m=>m.hidden=m!==dir);scrollTo(0,0)}}
 }
 if(mode==='map'){
  const prev=one('#ht-prev')
  if(prev)prev.onclick=()=>move(false)
  const trail=[]
  let active=location.hash||'#explore',restoring=false
  // Wix routes these links without changing the iframe URL. Replay actual app controls.
  addEventListener('click',e=>{
   const link=e.target.closest('a[href^="#"]')
   if(!link||restoring)return
   const h=link.getAttribute('href')
   if(active!==h){push(trail,{key:active,y:scrollY});active=h}
  },true)
  previous=()=>{
   const p=trail.pop()||(active!=='#explore'?{key:'#explore',y:0}:null)
   if(!p)return home()
   const a=[...doc.querySelectorAll('a[href^="#"]')].find(a=>a.getAttribute('href')===p.key)
   restoring=true;active=p.key
   try{
    if(p.key==='#explore'&&typeof resetFilters==='function')resetFilters()
    if(a)a.click();else one('#ht-map-explore,#tabs a').click()
   }finally{restoring=false}
   requestAnimationFrame(()=>scrollTo(0,p.y))
  }
 }else{
  const visible=()=>one('main:not([hidden])')
  const trail=[]
  listen('click',e=>{
   const main=visible()
   if(!main||!main.contains(e.target)||e.target.closest('[id^="back-"],#creator-days>button:first-child'))return
   const y=scrollY
   setTimeout(()=>{if(main.hidden&&visible()!==main)push(trail,{main,y})},0)
  })
  previous=()=>{
   const main=visible()
   if(!main)return home()
   const card=[...main.querySelectorAll('details.place[open]')].find(d=>d.getBoundingClientRect().bottom>0&&d.getBoundingClientRect().top<innerHeight)
   if(card){card.open=false;card.scrollIntoView({block:'center'});return}
   if(doc.documentElement.dataset.entry==='truth-island'&&main.id==='truth-spills-map'){one('#back-from-truth-spills-map').click();return}
   while(trail.length&&trail[trail.length-1].main===main)trail.pop()
   const p=trail.pop()
   if(p&&p.main!==main){main.hidden=true;p.main.hidden=false;scrollTo(0,p.y);return}
   const backLink=one('[id^="back-"],#creator-days>button:first-child',main)
   if(backLink)backLink.click();else home()
  }
  bar()
 }
 return
}
if(mode==='thai'){
 const trail=[]
 const currentTab=()=>one('.modes [aria-pressed=true]')
 const category=()=>one('#categories [aria-pressed=true]')
 let restoring=false
 listen('click',e=>{
  const b=e.target.closest('.modes button,#categories button')
  if(!restoring&&b&&b.getAttribute('aria-pressed')!=='true')push(trail,{tab:currentTab(),cat:category(),y:scrollY})
 })
 previous=()=>{
  const p=trail.pop()
  if(!p)return returnUrl()
  restoring=true
  try{if(p.tab!==currentTab())p.tab?.click();if(p.cat!==category())p.cat?.click();scrollTo(0,p.y)}finally{restoring=false}
 }
 const a=one('#back');a.textContent='‹ Back';a.onclick=e=>{e.preventDefault();move(false)}
 one('header').append(button('Home',()=>move(true)))
 css('header{position:sticky;top:0;z-index:9}header button{margin-left:auto}')
 return
}
const trail=[]
listen('click',e=>{
 if(mode==='cars'&&e.target.closest('[data-rental],.rr-nav a[href^="#"]'))push(trail,scrollY)
 if(mode==='bikes'&&e.target.closest('nav button[aria-pressed=false]')&&e.isTrusted)push(trail,one('nav button[aria-pressed=true]'))
})
previous=()=>{
 if(mode==='licence'&&one('#review:not([hidden])'))return one('#edit').click()
 if(mode==='assessment'){
  if(one('#summary:not([hidden])'))return one('#edit').click()
  if(one('form:not([hidden])')&&allowExit()){changed=false;screen(one('#intro'));return}
  if(one('form:not([hidden])'))return
 }
 if(mode==='budget'&&one('.guide[open]'))return closeGuide()
 if(trail.length){const p=trail.pop();if(typeof p==='number')scrollTo(0,p);else p?.click();return}
 if(allowExit())returnUrl()
}
if(mode==='budget')css('.panel.balance{top:calc(49px + env(safe-area-inset-top,0px))}')
if(mode==='budget')one('#save')?.addEventListener('click',()=>{if(one('#saved')?.textContent.includes('Saved'))changed=false})
bar()
})()
