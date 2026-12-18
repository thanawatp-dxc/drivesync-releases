const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)')
let observer
function setupMotion(lang){
 const hero=document.querySelector('article'),art=hero.querySelector('.art'),control=hero.querySelector('.motion')
 function label(){
  const paused=document.documentElement.classList.contains('paused')
  const title=lang==='th'?(paused?'เล่นภาพเคลื่อนไหว':'หยุดภาพเคลื่อนไหว'):(paused?'Play animation':'Pause animation')
  control.title=title
  control.setAttribute('aria-label',title)
 }
 control.onclick=()=>{document.documentElement.classList.toggle('paused');art.removeAttribute('style');label()}
 label()
 art.onpointermove=e=>{
  if(e.pointerType!=='mouse'||reduceMotion.matches||document.documentElement.classList.contains('paused'))return
  const r=art.getBoundingClientRect()
  art.style.setProperty('--rx',((.5-(e.clientY-r.top)/r.height)*14)+'deg')
  art.style.setProperty('--ry',(((e.clientX-r.left)/r.width-.5)*18)+'deg')
 }
 art.onpointerleave=()=>art.removeAttribute('style')
 observer?.disconnect()
 if(!window.IntersectionObserver||reduceMotion.matches)return
 observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(!isIntersecting)return
  observer.unobserve(target)
  if(reduceMotion.matches||document.documentElement.classList.contains('paused'))return
  target.animate([{opacity:0,transform:'translateY(35px) scale(.975)'},{opacity:1,transform:'none'}],{duration:720,delay:target.parentNode.matches('.grid,ol')?[...target.parentNode.children].indexOf(target)*95:0,easing:'cubic-bezier(.18,.8,.2,1)',fill:'backwards'})
 }),{threshold:.04})
 document.querySelectorAll('section h2,.grid>div,#shot,li,details,.choices').forEach(el=>{
  if(el.getBoundingClientRect().top>=innerHeight)observer.observe(el)
 })
}
function swapShot(shot,i){
 if(reduceMotion.matches||document.documentElement.classList.contains('paused'))return
 shot.getAnimations().forEach(a=>a.cancel())
 shot.animate([{opacity:.35,transform:'perspective(1200px) translateX('+(i>selected?34:-34)+'px) rotateY('+(i>selected?-5:5)+'deg) scale(.96)'},{opacity:1,transform:'none'}],{duration:520,easing:'cubic-bezier(.2,.8,.2,1)'})
}
