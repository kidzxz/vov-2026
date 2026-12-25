const $=s=>document.querySelector(s), modal=$('dialog'), story=$('#story'), links=[...document.querySelectorAll('article a')]
for(const b of document.querySelectorAll('.bar button')) b.onclick=()=>{
 $('#cards').classList.toggle('rows',b.id==='list')
 for(const el of document.querySelectorAll('.bar button')) el.setAttribute('aria-pressed',el===b)
}
let index
function show(){
 index=links.findIndex(a=>a.hash===location.hash)
 if(index<0)return modal.close()
 const a=links[index]
 story.innerHTML='<small>'+a.querySelector('.number').textContent+' / 10 · '+a.querySelector('small').textContent+'</small><h2 id="headline">'+a.querySelector('h3').innerHTML+'</h2>'+a.querySelector('.art').outerHTML+a.nextElementSibling.innerHTML
 $('.move span').textContent=(index+1)+' / 10'
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function move(n){
 history.replaceState(history.state,'',links[(index+n+10)%10].hash)
 show()
}
links.forEach(a=>a.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return
 e.preventDefault()
 history.pushState({reader:true},'',a.hash)
 show()
})
window.onhashchange=show
$('#prev').onclick=()=>move(-1)
$('#next').onclick=()=>move(1)
$('#size').onclick=e=>e.target.textContent=story.classList.toggle('big')?'A−':'A+'
$('#exit').onclick=()=>{
 if(history.state?.reader)return history.back()
 history.replaceState(null,'',location.pathname+location.search)
 modal.close()
}
modal.oncancel=e=>{e.preventDefault();$('#exit').click()}
modal.onkeydown=e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)}
document.querySelectorAll('.share').forEach(b=>b.onclick=async()=>{
 const url=location.href,title=modal.open?$('#headline').textContent:document.title
 try{
 if(navigator.share)return await navigator.share({url,title})
 await navigator.clipboard.writeText(url)
 const old=b.innerHTML
 b.disabled=true;b.textContent=modal.open?'Đã sao chép':'✓'
 setTimeout(()=>{b.innerHTML=old;b.disabled=false},1700)
 }catch(e){if(e.name!=='AbortError')prompt('Sao chép liên kết',url)}
})
show()
