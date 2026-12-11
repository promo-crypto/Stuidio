/* Draggable floating tool windows (Overlays / Effects / Sound / Audio) */
(function(){
 [['sx-modal','.sx-sheet','.sx-head'],['ap-modal','.sx-editor-card','div'],['sx-sound-modal','.sx-editor-card','h3']].forEach(([id,s,h])=>{
  const m=document.getElementById(id);if(!m)return;const sh=m.querySelector(s),hd=sh.querySelector(h);m.classList.add('sx-float');
  hd.style.cssText+='cursor:grab;touch-action:none';let ox,oy,d=false;
  hd.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;d=true;const r=sh.getBoundingClientRect();ox=e.clientX-r.left;oy=e.clientY-r.top;hd.setPointerCapture(e.pointerId)});
  hd.addEventListener('pointermove',e=>{if(!d)return;sh.style.left=Math.max(0,Math.min(innerWidth-60,e.clientX-ox))+'px';sh.style.top=Math.max(0,Math.min(innerHeight-40,e.clientY-oy))+'px';sh.style.right='auto'});
  hd.addEventListener('pointerup',()=>d=false)});
})();
