/* Native disclosures and image links work without this optional viewer. */
(() => {
 'use strict';
 const dialog=document.querySelector('.image-viewer');
 const links=[...document.querySelectorAll('.gallery-image')];
 let index=0,source=null;
 if(dialog && typeof dialog.showModal==='function' && links.length){
  const image=dialog.querySelector('img'),caption=dialog.querySelector('figcaption');
  const show=i=>{index=(i+links.length)%links.length;image.src=links[index].href;image.alt=links[index].dataset.caption;caption.textContent=links[index].dataset.caption;};
  links.forEach((link,i)=>link.addEventListener('click',event=>{if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();source=link;show(i);dialog.showModal();}));
  dialog.querySelector('.viewer-close').addEventListener('click',()=>dialog.close());
  dialog.querySelector('.viewer-prev').addEventListener('click',()=>show(index-1));
  dialog.querySelector('.viewer-next').addEventListener('click',()=>show(index+1));
  dialog.querySelector('.viewer-prev').hidden=links.length<2;dialog.querySelector('.viewer-next').hidden=links.length<2;
  dialog.addEventListener('keydown',e=>{if(e.key==='Tab'){const targets=[...dialog.querySelectorAll('button')].filter(el=>!el.hidden);const at=targets.indexOf(document.activeElement);e.preventDefault();targets[(at+(e.shiftKey?-1:1)+targets.length)%targets.length]?.focus();}if(e.key==='ArrowRight'){e.preventDefault();show(index+1);}if(e.key==='ArrowLeft'){e.preventDefault();show(index-1);}});
  dialog.addEventListener('close',()=>source?.focus({preventScroll:true}));
 }
 const reveal=()=>{let target;try{target=document.getElementById(decodeURIComponent(location.hash.slice(1)));}catch{return;}if(!target)return;let p=target.parentElement,opened=false;while(p){if(p.tagName==='DETAILS'){p.open=true;opened=true;}p=p.parentElement;}if(opened)target.scrollIntoView();};
 addEventListener('hashchange',reveal);reveal();
 const menu=document.querySelector('.product-menu');
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.open){menu.open=false;menu.querySelector('summary').focus();}});
 document.addEventListener('click',e=>{if(menu?.open&&!menu.contains(e.target))menu.open=false;});
 const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
})();
