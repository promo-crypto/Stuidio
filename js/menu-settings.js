
(function(){
 const $=id=>document.getElementById(id), shade=$('sx-menu-shade');
 const saved=JSON.parse(localStorage.getItem('sx-studio-profile')||'{}');
 ['resolution','fps','bitrate','audio-quality'].forEach(k=>{let el=$('sx-'+k);if(el&&saved[k])el.value=saved[k]});
 const volKeys=[['master','sx-master-vol','sx-master-val'],['mic','sx-mic-vol','sx-mic-val'],['game','sx-game-vol','sx-game-val'],['music','sx-music-vol','sx-music-val']];
 volKeys.forEach(([k,id,label])=>{let el=$(id);if(saved[k]!=null)el.value=saved[k];$(label).textContent=el.value+'%';el.oninput=()=>{$(label).textContent=el.value+'%';let p=JSON.parse(localStorage.getItem('sx-studio-profile')||'{}');p[k]=+el.value;localStorage.setItem('sx-studio-profile',JSON.stringify(p))}});
 $('sx-menu-btn').onclick=()=>shade.classList.add('open');$('sx-menu-close').onclick=()=>shade.classList.remove('open');
 shade.addEventListener('click',e=>{if(e.target===shade)shade.classList.remove('open')});
 document.querySelectorAll('[data-sx-tab]').forEach(b=>b.onclick=()=>{let key=b.dataset.sxTab;let tab=document.querySelector('#tabs [data-t="'+key+'"]');if(tab)tab.click();shade.classList.remove('open');document.getElementById('dr').style.display='flex';document.getElementById('main').classList.add('open')});
 document.querySelectorAll('[data-sx-theme]').forEach(b=>b.onclick=()=>{document.body.classList.remove('sx-theme-violet','sx-theme-cyan','sx-theme-gold');if(b.dataset.sxTheme!=='red')document.body.classList.add('sx-theme-'+b.dataset.sxTheme);let p=JSON.parse(localStorage.getItem('sx-studio-profile')||'{}');p.theme=b.dataset.sxTheme;localStorage.setItem('sx-theme',b.dataset.sxTheme);localStorage.setItem('sx-studio-profile',JSON.stringify(p))});
 if(!localStorage.getItem('sx-theme')&&saved.theme&&saved.theme!=='red')document.body.classList.add('sx-theme-'+saved.theme);
 $('sx-save-settings').onclick=()=>{let p=JSON.parse(localStorage.getItem('sx-studio-profile')||'{}');['resolution','fps','bitrate','audio-quality'].forEach(k=>p[k]=$('sx-'+k).value);localStorage.setItem('sx-studio-profile',JSON.stringify(p));if(typeof window.toast==='function')window.toast('Studio profile saved');else window.toast('Studio profile saved')};
 $('sx-mixer-edit').onclick=()=>{let b=document.querySelector('#tabs [data-t="audio"]');if(b)b.click();document.getElementById('dr').style.display='flex';document.getElementById('main').classList.add('open')};
 $('sx-open-sound').onclick=()=>{shade.classList.remove('open');$('sx-sound-modal').classList.add('open')};
 $('sx-sound-close').onclick=()=>$('sx-sound-modal').classList.remove('open');
 $('sx-sound-volume').oninput=e=>$('sx-sound-volume-label').textContent=e.target.value+'%';
 function sound(){
  let C=window.AudioContext||window.webkitAudioContext;if(!C)return;
  let ctx=sound.ctx||(sound.ctx=new C());if(ctx.state==='suspended')ctx.resume();
  let type=$('sx-sound-type').value,volume=(+$('sx-sound-volume').value)/100*.12,dur=+$('sx-sound-duration').value,now=ctx.currentTime;
  let notes=type==='victory'?[523,659,784,1046]:type==='level'?[440,660,880]:type==='subscribe'?[523,784,988]:type==='bell'?[880,1320]:type==='impact'?[90,55]:type==='horn'?[220,330,440]:[920,260,1500];
  notes.forEach((f,i)=>{let o=ctx.createOscillator(),g=ctx.createGain();o.type=(type==='bell'||type==='subscribe'||type==='victory')?'sine':type==='impact'?'triangle':'square';let t=now+i*(dur/notes.length);o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,volume),t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+dur/notes.length);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+dur/notes.length+.02)});
 }
 $('sx-sound-test').onclick=sound;
 {let p=saved.sound;if(p){$('sx-sound-type').value=p.type;$('sx-sound-volume').value=p.volume;$('sx-sound-duration').value=p.duration;$('sx-sound-trigger').value=p.trigger;$('sx-sound-volume-label').textContent=p.volume+'%'}}
 window.sxOnScene=()=>{if($('sx-sound-trigger').value==='On Scene Change')sound()};
 $('sx-sound-save').onclick=()=>{let p=JSON.parse(localStorage.getItem('sx-studio-profile')||'{}');p.sound={type:$('sx-sound-type').value,volume:+$('sx-sound-volume').value,duration:$('sx-sound-duration').value,trigger:$('sx-sound-trigger').value};localStorage.setItem('sx-studio-profile',JSON.stringify(p));$('sx-sound-modal').classList.remove('open');window.toast('Sound preset saved on this device')};
 $('sx-bottom-mixer').querySelectorAll('input').forEach(el=>el.addEventListener('change',()=>{let p=JSON.parse(localStorage.getItem('sx-studio-profile')||'{}');p[el.id.replace('sx-','').replace('-vol','')]=+el.value;localStorage.setItem('sx-studio-profile',JSON.stringify(p))}));
})();
