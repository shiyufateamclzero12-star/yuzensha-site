const posterDialog=document.querySelector('#poster-dialog');
const posterImage=document.querySelector('#poster-full');
const posterCaption=document.querySelector('#poster-caption');
for(const poster of document.querySelectorAll('.poster')){
  poster.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||typeof posterDialog.showModal!=='function')return;
    event.preventDefault();
    posterImage.src=poster.href;
    posterImage.alt=poster.querySelector('img').alt;
    posterCaption.textContent=poster.dataset.caption;
    posterDialog.showModal();
  });
}
document.querySelector('#poster-close').addEventListener('click',()=>posterDialog.close());
posterDialog.addEventListener('click',event=>{
  if(event.target!==posterDialog)return;
  const box=posterDialog.getBoundingClientRect();
  if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)posterDialog.close();
});
