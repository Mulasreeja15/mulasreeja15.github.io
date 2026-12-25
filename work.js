const q=s=>document.querySelector(s),qa=s=>document.querySelectorAll(s)
const menu=q('#menu'),links=q('#links')
function toggle(open){links.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close':'Menu'}
menu.addEventListener('click',()=>toggle(menu.getAttribute('aria-expanded')!=='true'))
links.addEventListener('click',()=>toggle(false))
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
qa('.filter').forEach(button=>button.addEventListener('click',()=>{
 const value=button.dataset.filter;
 qa('.filter').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))})
 qa('.project').forEach(card=>card.hidden=value!=='all'&&card.dataset.category!==value)
 q('.project-pair').hidden=Array.from(q('.project-pair').children).every(card=>card.hidden)
}))
const modal=q('#preview'),image=q('#preview img')
qa('[data-preview]').forEach(button=>button.addEventListener('click',()=>{image.src=button.dataset.preview;image.alt=button.querySelector('img').alt;modal.showModal();q('#close').focus()}))
q('#close').addEventListener('click',()=>modal.close())
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()})
q('#copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('mulasreeja0@gmail.com');q('#copy-status').textContent='Copied to clipboard.'}catch{q('#copy-status').textContent='Select and copy the email address above.'}})
