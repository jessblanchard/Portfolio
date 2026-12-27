(()=>{
 const menu=document.querySelector('#menu'),nav=document.querySelector('#nav'),groups=[...nav.querySelectorAll('.group')],wide=matchMedia('(min-width:941px)')
 let timer,pinned=null
 function expand(group=null,pin=false){
  clearTimeout(timer)
  pinned=pin?group:null
  for(const g of groups){
   g.querySelector('button').setAttribute('aria-expanded',String(group===g))
   g.querySelector('.drop').hidden=group!==g
  }
 }
 function close(){
  expand()
  nav.classList.remove('open')
  menu.setAttribute('aria-expanded','false')
  menu.textContent='Menu ☰'
 }
 menu.onclick=()=>{
  if(nav.classList.contains('open'))return close()
  nav.classList.add('open')
  menu.setAttribute('aria-expanded','true')
  menu.textContent='Close ×'
 }
 groups.forEach(g=>{
  const button=g.querySelector('button')
  button.onclick=()=>pinned===g?expand():expand(g,true)
  g.onpointerenter=e=>{
   if(wide.matches&&e.pointerType==='mouse'&&pinned!==g)expand(g)
  }
  g.onpointerleave=()=>{
   if(wide.matches&&!pinned&&!g.contains(document.activeElement))timer=setTimeout(()=>expand(),220)
  }
  button.onkeydown=e=>{
   if(e.key==='ArrowDown'){e.preventDefault();expand(g,true);g.querySelector('.drop a').focus()}
  }
 })
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return
  const g=groups.find(g=>!g.querySelector('.drop').hidden)
  if(g){expand();g.querySelector('button').focus()}
  else if(nav.classList.contains('open')){close();menu.focus()}
 })
 document.addEventListener('focusin',e=>{
  if(!e.target.closest('header'))close()
  else if(!e.target.closest('.group'))expand()
 })
 document.addEventListener('click',e=>{
  if(!e.target.closest('header')||e.target.closest('a'))close()
 })
 wide.addEventListener('change',close)
 window.addEventListener('pageshow',close)
})()
;(()=>{
 const more=document.querySelector('.case-more')
 if(!more)return
 const modal=more.nextElementSibling, img=modal.querySelector('img')
 more.querySelector('.fold').onclick=()=>{
   more.open=false
   more.querySelector('summary').focus({preventScroll:true})
   more.previousElementSibling.scrollIntoView({block:'start'})
 }
 for(const button of more.querySelectorAll('figure button'))button.onclick=()=>{
   const source=button.querySelector('img')
   img.src=source.src
   img.alt=source.alt
   modal.showModal()
   modal.querySelector('div').scrollTo(0,0)
 }
 modal.querySelector('button').onclick=()=>modal.close()
 modal.onclick=e=>{if(e.target===modal)modal.close()}
})()
