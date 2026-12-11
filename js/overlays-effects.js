
(function(){
 const $=id=>document.getElementById(id), modal=$('sx-modal'), content=$('sx-content'), title=$('sx-title');
 function open(name,body){title.textContent=name;content.innerHTML=body;modal.classList.add('open')}
 function close(){modal.classList.remove('open')}
 $('sx-close').onclick=close;modal.addEventListener('click',e=>{if(e.target===modal)close()});
 const presets=[
  ['🔴','LIVE Badge','badge'],['▰','Lower Third','lower'],['➤','Ticker Bar','ticker'],
  ['⭐','Top Donor','donor'],['➕','Follow Alert','follow'],['♥','Subscribe Alert','subscribe'],
  ['🎮','Gaming Frame','frame'],['🏆','Tournament Scoreboard','score'],['⚡','Glitch Banner','glitch'],
  ['🎙','Starting Soon','starting'],['☕','Be Right Back','brb'],['🏁','Ending Soon','ending']
 ];
 $('sx-overlays').onclick=()=>{open('Install Overlay Library','<p class="sx-note">Preset চাপলে সব Scene-এর উপর Overlay যোগ হবে। এই উইন্ডো টেনে সরানো যায়, খোলা রেখেই কাজ করো।</p><div class="sx-grid">'+presets.map((p,i)=>'<button class="sx-tile" data-preset="'+i+'">'+p[0]+' '+p[1]+'<small>＋ Add (all scenes)</small></button>').join('')+'</div>');content.querySelectorAll('[data-preset]').forEach(b=>b.onclick=()=>addPreset(+b.dataset.preset))};
 function addPreset(i){
  if(typeof O==='undefined'||typeof src!=='function'||typeof st==='undefined'){window.toast('Overlay engine is not ready');return}
  if(O.length>=16){if(typeof toast==='function')toast('Overlay limit reached');return}
  st.tab='ovl';openDr(true);
  let p=presets[i], data={
   donor:{txt:'★ TOP DONATOR  ·  PLAYER NAME',name:'Top Donor',x:3,y:82,w:48,h:10,fs:2.2,bgon:1,bgc:'#17120a',rad:12,ain:'left',adur:.6},
   follow:{txt:'＋ NEW FOLLOWER  ·  THANK YOU!',name:'Follow Alert',x:28,y:8,w:44,h:12,fs:2.3,bgon:1,bgc:'#111827',rad:14,ain:'zoom',adur:.5},
   subscribe:{txt:'♥ NEW SUBSCRIBER  ·  WELCOME!',name:'Subscribe Alert',x:25,y:10,w:50,h:12,fs:2.3,bgon:1,bgc:'#300817',rad:14,ain:'bounce',adur:.65},
   frame:{txt:'STREAMX  ·  LIVE BROADCAST',name:'Gaming Frame',x:1,y:2,w:98,h:8,fs:2,bgon:1,bgc:'#111827',rad:8,ain:'fade',adur:.5},
   score:{txt:'TEAM A  00  —  00  TEAM B',name:'Tournament Scoreboard',x:30,y:3,w:40,h:11,fs:2.4,bgon:1,bgc:'#111827',rad:12,ain:'zoom',adur:.5},
   glitch:{txt:'⚡ GLITCH MODE  ·  STREAMX',name:'Glitch Banner',x:28,y:78,w:44,h:11,fs:2.4,bgon:1,bgc:'#250718',rad:8,ain:'glitch',adur:.45},
   starting:{txt:'STREAM STARTING SOON',name:'Starting Soon',x:20,y:38,w:60,h:18,fs:3.1,bgon:1,bgc:'#101827',rad:16,ain:'zoom',adur:.8},
   brb:{txt:'BE RIGHT BACK  ·  STAY TUNED',name:'Be Right Back',x:20,y:40,w:60,h:16,fs:2.7,bgon:1,bgc:'#171717',rad:16,ain:'fade',adur:.7},
   ending:{txt:'THANK YOU FOR WATCHING',name:'Ending Soon',x:20,y:40,w:60,h:16,fs:2.7,bgon:1,bgc:'#171017',rad:16,ain:'up',adur:.7}
  }[p[2]];
  if(p[2]==='badge'||p[2]==='lower'||p[2]==='ticker'){
   if(typeof addTpl==='function'){addTpl(p[2]);if(O[st.oi])O[st.oi].locked=true;if(typeof list==='function')list();if(typeof panel==='function')panel();if(typeof toast==='function')toast(p[1]+' added · locked by default');return}
  }
  if(!data){data={txt:p[1].toUpperCase(),name:p[1],x:25,y:42,w:50,h:12,fs:2.4,bgon:1,bgc:'#171717',rad:12,ain:'fade',adur:.6}}
  data.locked=true;data.hide=0;data.idle=data.idle||'none';data.aout='fade';
  O.push(src('text',data));st.oi=O.length-1;st.sub='adjust';
  if(typeof screens==='function')screens();if(typeof list==='function')list();if(typeof panel==='function')panel();if(typeof toast==='function')toast(p[1]+' added · locked by default')
 }
 const sfx=[
  ['⚡','Glitch Zap','glitch'],['🔔','Alert Bell','bell'],['⭐','Level Up','level'],['♥','Subscribe','sub'],['🏆','Victory','victory'],['🎮','Game Start','start'],['💥','Impact Hit','impact'],['📣','Hype Horn','horn']
 ];
 $('sx-sounds').onclick=()=>{open('Sound FX Library','<p class="sx-note">এগুলো Web Audio দিয়ে তৈরি original preview sound। বাটনে চাপলে শোনা যাবে; copyrighted sample ব্যবহার করা হয়নি।</p><div class="sx-grid">'+sfx.map((x,i)=>'<button class="sx-tile" data-sfx="'+i+'">'+x[0]+' '+x[1]+'<small>▶ Play sound preview</small></button>').join('')+'</div><div class="sx-row"><label>Effect volume <input id="sx-vol" type="range" min="0" max="100" value="70"></label></div>');content.querySelectorAll('[data-sfx]').forEach(b=>b.onclick=()=>playSound(sfx[+b.dataset.sfx][2]))};
 let audioCtx=null;
 function playSound(type){
  try{
   const C=window.AudioContext||window.webkitAudioContext;if(!C){window.toast('Web Audio not supported');return}
   audioCtx=audioCtx||new C();if(audioCtx.state==='suspended')audioCtx.resume();
   const vol=(+$('sx-vol')?.value||70)/100*.14, now=audioCtx.currentTime;
   function tone(f,d,wave='sawtooth',delay=0){let o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=wave;o.frequency.setValueAtTime(f,now+delay);g.gain.setValueAtTime(.0001,now+delay);g.gain.exponentialRampToValueAtTime(Math.max(.0002,vol),now+delay+.015);g.gain.exponentialRampToValueAtTime(.0001,now+delay+d);o.connect(g);g.connect(audioCtx.destination);o.start(now+delay);o.stop(now+delay+d+.03)}
   if(type==='glitch'){tone(900,.07,'square');tone(220,.16,'sawtooth',.08);tone(1400,.05,'square',.17)}
   else if(type==='bell'){tone(880,.35,'sine');tone(1320,.28,'sine',.03)}
   else if(type==='level'){tone(440,.12,'triangle');tone(660,.12,'triangle',.12);tone(880,.2,'triangle',.24)}
   else if(type==='sub'){tone(523,.14,'sine');tone(784,.22,'sine',.13)}
   else if(type==='victory'){tone(523,.13,'triangle');tone(659,.13,'triangle',.13);tone(784,.13,'triangle',.26);tone(1046,.35,'triangle',.39)}
   else if(type==='start'){tone(180,.18,'sawtooth');tone(360,.22,'sawtooth',.2);tone(720,.22,'triangle',.42)}
   else if(type==='impact'){tone(95,.24,'sine');tone(55,.3,'triangle',.02)}
   else {tone(440,.22,'sawtooth');tone(660,.25,'sawtooth',.08)}
  }catch(e){console.warn(e)}
 }
 $('sx-effects').onclick=()=>{open('Visual Effects','<p class="sx-note">Preview canvas-এ effect trigger হবে। Live output-এ ব্যবহার করতে পরের native/video pipeline integration লাগবে।</p><div class="sx-grid"><button class="sx-tile" data-fx="glitch">⚡ Glitch Burst<small>Glitch + Zap sound</small></button><button class="sx-tile" data-fx="shake">📳 Impact Shake<small>Shake + Impact sound</small></button><button class="sx-tile" data-fx="neon">💡 Neon Pulse<small>Neon glow pulse</small></button><button class="sx-tile" data-fx="scan">▤ Scanline Flash<small>Quick scan flash</small></button></div>');content.querySelectorAll('[data-fx]').forEach(b=>b.onclick=()=>{let target=$('pv');if(target){target.classList.remove('sx-glitch');void target.offsetWidth;target.classList.add('sx-glitch');setTimeout(()=>target.classList.remove('sx-glitch'),500)}let k=b.dataset.fx;playSound(k==='glitch'?'glitch':k==='shake'?'impact':'bell');if(k==='neon'&&target){target.style.boxShadow='0 0 28px #ff184e';setTimeout(()=>target.style.boxShadow='',700)}if(typeof toast==='function')toast(k.toUpperCase()+' preview triggered')})};
 $('sx-themes').onclick=()=>{open('Studio Theme','<p class="sx-note">Studio interface-এর accent theme বদলাও।</p><div class="sx-grid"><button data-theme="red">🔴 Cyber Red</button><button data-theme="violet">🟣 Violet Pro</button><button data-theme="cyan">🔵 Neon Cyan</button><button data-theme="gold">🟡 Gold Elite</button></div>');content.querySelectorAll('[data-theme]').forEach(b=>b.onclick=()=>{document.body.classList.remove('sx-theme-violet','sx-theme-cyan','sx-theme-gold');if(b.dataset.theme!=='red')document.body.classList.add('sx-theme-'+b.dataset.theme);localStorage.setItem('sx-theme',b.dataset.theme);if(typeof toast==='function')toast(b.textContent+' theme applied')})};
 $('sx-stream').onclick=()=>{open('Stream Destinations','<p class="sx-note">Platform destination যোগ করে Stream panel-এ RTMP URL ও stream key সেট করো। এখানে platform account authorization/API এখনো যুক্ত নয়।</p><div class="sx-grid">'+[['▶','YouTube'],['f','Facebook'],['♪','TikTok'],['▣','Twitch'],['K','Kick'],['⇧','Custom RTMP']].map(x=>'<button class="sx-tile" data-dest="'+x[1]+'">'+x[0]+' '+x[1]+'<small>＋ Add destination</small></button>').join('')+'</div><div class="sx-note">Go Live button বর্তমান foundation-এ শুধু local preview state চালু করে; public platform-এ broadcast করতে RTMP/native streaming engine এবং server credentials দরকার।</div><button class="sx-hot" id="sx-golive">Open Go Live Controls</button>');content.querySelectorAll('[data-dest]').forEach(b=>b.onclick=()=>{if(typeof addDest==='function'){addDest(b.dataset.dest==='Custom RTMP'?'Custom':b.dataset.dest);if(typeof toast==='function')toast(b.dataset.dest+' destination added')}else window.toast('Open Stream panel to add destination')});$('sx-golive').onclick=()=>{close();if(typeof goLive==='function')goLive()}}
  const saved=localStorage.getItem('sx-theme');if(saved&&saved!=='red')document.body.classList.add('sx-theme-'+saved);
})();
