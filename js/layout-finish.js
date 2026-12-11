
(function(){
 const $=id=>document.getElementById(id);
 // Back button: close overlays/game mode first; never treat game-mode back as app exit.
 let backGuard=false;
 function closeTopLayer(){
  const layers=[['sx-url-modal','.open'],['sx-sound-modal','.open'],['sx-menu-shade','.open'],['mini','.on'],['game','.on']];
  for(const [id,cls] of layers){const el=$(id);if(el&&el.classList.contains(cls.slice(1))){el.classList.remove(cls.slice(1));return true}}
  return false;
 }
 function armBack(){if(!backGuard){history.pushState({sx:true},'','#studio');backGuard=true}}
 armBack();
 window.addEventListener('popstate',function(){
  if(closeTopLayer()){history.pushState({sx:true},'','#studio');return}
  // Keep browser/app shell in place; only allow exit after explicit second back confirmation.
  if(!window.__sxBackArmed){window.__sxBackArmed=true;history.pushState({sx:true},'','#studio');if(typeof window.toast==='function')window.toast('Press Back again to leave STREAMX');setTimeout(()=>window.__sxBackArmed=false,1800)}
  else{window.__sxBackArmed=false;/* allow the browser/app shell to handle the confirmed second Back */}
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&closeTopLayer())e.stopPropagation()});
 // Game/share mode has a safe in-app return button, not an app exit.
 const game=$('game');
 if(game){const back=document.createElement('button');back.textContent='← Back to Studio';back.style.cssText='position:absolute;left:14px;bottom:14px;z-index:3;background:#a80d2a;color:white;padding:10px 14px;border-radius:10px';back.onclick=()=>{game.classList.remove('on');$('mini').classList.remove('on')};game.appendChild(back)}
 // Web URL overlay: embeds the link in both preview/program render when provider permits iframe.
 const urlModal=$('sx-url-modal');
 const addBtn=$('sx-add-url');
 if(addBtn)addBtn.onclick=()=>{ $('sx-menu-shade').classList.remove('open');urlModal.classList.add('open') };
 $('sx-url-cancel').onclick=()=>urlModal.classList.remove('open');
 $('sx-url-add').onclick=()=>{
  let raw=$('sx-url-value').value.trim(),name=$('sx-url-name').value.trim()||'Web Link Overlay';
  try{let u=new URL(raw);if(u.protocol!=='https:')throw 0;
   if(typeof O==='undefined'||typeof st==='undefined'||typeof screens!=='function'){window.toast('Overlay engine is not ready');return}
   if(O.length>=16){window.toast('Overlay limit reached');return}
   O.push({t:'web',src:u.href,name:name,x:20,y:72,w:60,h:18,op:100,vis:1,show:0,hide:0,locked:false,fit:'contain',ain:'fade',adur:.5,aout:'fade',idle:'none'});
   st.oi=O.length-1;st.tab='ovl';st.sub='adjust';if(typeof screens==='function')screens();if(typeof list==='function')list();if(typeof panel==='function')panel();
   urlModal.classList.remove('open');if(typeof toast==='function')toast('Web link overlay added to Preview / Program')
  }catch(e){window.toast('একটি সঠিক HTTPS URL দিন।')}
 };
 // Show / Program layout selector lets creator combine monitors or focus one.
 const mon=document.querySelector('.mon');
 if(mon&&!$('sx-monitor-mode')){
  const wrap=document.createElement('div');wrap.className='bar';wrap.style.marginBottom='2px';
  wrap.innerHTML='<strong style="font-size:10px;color:#aeb7c5">MONITOR LAYOUT</strong><select id="sx-monitor-mode" style="width:auto"><option value="split">Preview + Program</option><option value="preview">Preview Focus</option><option value="program">Program Focus</option><option value="stack">Stacked Monitors</option></select><button id="sx-share-screen">▣ Share Screen</button>';
  mon.parentNode.insertBefore(wrap,mon);
  $('sx-monitor-mode').onchange=e=>{mon.dataset.mode=e.target.value;mon.style.gridTemplateColumns=e.target.value==='stack'?'1fr':e.target.value==='preview'||e.target.value==='program'?'1fr':'1fr 1fr';mon.querySelector('.pane.p').style.display=e.target.value==='program'?'none':'';mon.querySelector('.pane.g').style.display=e.target.value==='preview'?'none':'';mon.style.gridTemplateColumns=e.target.value==='stack'?'1fr':e.target.value==='split'?'1fr 1fr':'1fr'};
  $('sx-share-screen').onclick=()=>{let b=document.querySelector('[data-t="scene"]');if(b)b.click();if(typeof toast==='function')toast('Select Screen Share source, then allow Android capture permission')};
 }
 // Audio mixer channels: vertical, independent faders with labels and dB-style percentages.
 const mix=$('sx-bottom-mixer');
 if(mix){mix.classList.add('sx-mixer-pro');mix.querySelectorAll('.sx-mix').forEach(el=>{let label=el.querySelector('span');if(label)label.title='Independent audio channel';let range=el.querySelector('input');if(range){range.setAttribute('aria-label',(label?.textContent||'Audio')+' volume');range.title='Volume / level'}})}
 // Light FX / audio visual controls panel inside mixer customize action.
 const customize=$('sx-mixer-edit');
 if(false)customize.addEventListener('click',()=>{
  setTimeout(()=>{
   let panel=$('panel');if(!panel||$('sx-light-controls'))return;
   let card=document.createElement('div');card.className='card';card.id='sx-light-controls';
   card.innerHTML='<div class="t">LIGHT & AUDIO FX <span>LIVE PREVIEW</span></div><div class="sx-light-panel"><div class="sx-light"><label>Key Light <b id="sx-key-val">70%</b></label><input type="range" min="0" max="100" value="70" id="sx-key"></div><div class="sx-light"><label>Fill Light <b id="sx-fill-val">35%</b></label><input type="range" min="0" max="100" value="35" id="sx-fill"></div><div class="sx-light"><label>Glow / RGB <b id="sx-glow-val">45%</b></label><input type="range" min="0" max="100" value="45" id="sx-glow"></div><div class="sx-light"><label>Game FX <b id="sx-gamefx-val">50%</b></label><input type="range" min="0" max="100" value="50" id="sx-gamefx"></div></div><div class="f" style="margin-top:8px"><button id="sx-light-preview">✦ Preview Light FX</button><button id="sx-light-reset">Reset</button></div>';
   panel.prepend(card);
   ['key','fill','glow','gamefx'].forEach(k=>{let el=$('sx-'+k);el.oninput=()=>{$('sx-'+k+'-val').textContent=el.value+'%';localStorage.setItem('sx-light-'+k,el.value)};let v=localStorage.getItem('sx-light-'+k);if(v!==null){el.value=v;$('sx-'+k+'-val').textContent=v+'%'}});
   $('sx-light-preview').onclick=()=>{let v=+$('sx-glow').value;document.documentElement.style.setProperty('--sx-glow-strength',(v/100));document.querySelectorAll('.pane .scr').forEach(e=>{e.style.boxShadow='0 0 '+Math.round(v/4)+'px rgba(255,38,63,'+(v/100)+')'});if(typeof toast==='function')toast('Light FX preview applied')};
   $('sx-light-reset').onclick=()=>{['key','fill','glow','gamefx'].forEach(k=>{localStorage.removeItem('sx-light-'+k);$('sx-'+k).value=k==='key'?70:k==='fill'?35:k==='glow'?45:50;$('sx-'+k+'-val').textContent=$('sx-'+k).value+'%'})};
  },80);
 });
 // Screen share button is explicitly in-app; browser/native chooser is opened only on direct tap.
})();
