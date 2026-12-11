/* STREAMX Audio Studio: camera/mic permission, voice pitch, volume, channel keys */
(function(){
const $=id=>document.getElementById(id),T=m=>window.toast&&window.toast(m);
const K='sx-audio-pro';
let P=Object.assign({pitch:0,boost:100,mon:false,cam:'',mic:'',step:5,act:1},JSON.parse(localStorage.getItem(K)||'{}'));
const save=()=>localStorage.setItem(K,JSON.stringify(P));
const g={},CH=['Master','Mic','Game audio','Music'];let camS=null,scrS=null,micS=null,outD=null;
function AC(){let c=window.getAC();if(!c){window.ensureAC();c=window.getAC()}if(c&&c.state==='suspended')c.resume();return c}
function fail(w,e){T(!window.isSecureContext?'HTTPS বা localhost ছাড়া '+w+' চলবে না':e&&e.name==='NotAllowedError'?w+' পারমিশন বন্ধ — ব্রাউজার/অ্যাপ সেটিংস থেকে Allow করুন':e&&e.name==='NotFoundError'?w+' ডিভাইস পাওয়া যায়নি':w+': '+(e&&e.message||'error'))}
// Pitch shifter (two crossfaded delay taps)
function mkShifter(c){
 const inp=c.createGain(),out=c.createGain(),N=c.sampleRate,nodes=[];
 const ramp=f=>{const b=c.createBuffer(1,N,N),d=b.getChannelData(0);for(let i=0;i<N;i++)d[i]=f(i/N);return b};
 const up=ramp(x=>1-x),down=ramp(x=>x),win=ramp(x=>Math.pow(Math.sin(Math.PI*x),2));
 function set(semi){
  nodes.splice(0).forEach(n=>{try{n.stop()}catch(e){}try{n.disconnect()}catch(e){}});inp.disconnect();
  const r=Math.pow(2,semi/12),x=Math.abs(r-1);if(x<.003)return false;
  const W=.06,rate=x/W;
  [0,.5].forEach(off=>{const d=c.createDelay(1),dg=c.createGain(),fg=c.createGain(),m=c.createBufferSource(),w=c.createBufferSource();
   dg.gain.value=W;fg.gain.value=0;m.buffer=r>1?up:down;w.buffer=win;m.loop=w.loop=true;m.playbackRate.value=w.playbackRate.value=rate;
   m.connect(dg);dg.connect(d.delayTime);w.connect(fg.gain);inp.connect(d);d.connect(fg);fg.connect(out);
   m.start(0,off);w.start(0,off);nodes.push(m,w,d,dg,fg)});
  return true}
 return{inp,out,set}
}
function dest(){const c=AC();return outD||(outD=c.createMediaStreamDestination())}
function setPitch(v){P.pitch=v;save();if(!g.sh)return;const on=g.sh.set(v);g.dry.gain.value=on?0:1;g.sh.out.gain.value=on?1:0}
function apply(){const A=window.aud;if(!A)return;if(g.gg)g.gg.gain.value=(A[2].m?0:A[2].v/100)*(A[0].m?0:A[0].v/100);if(!g.mg)return;const M=A[0].m?0:A[0].v/100,m=A[1].m?0:A[1].v/100;g.mg.gain.value=m*M*P.boost/100;g.mon.gain.value=P.mon?1:0}
let micBusy=false,camBusy=false;
const NA=e=>e&&e.name==='NotAllowedError',OC=e=>e&&/Overconstrained|NotFound/.test(e.name);
function bad(k,e){if(NA(e)){const b=$('ap-'+k);if(b){b.classList.remove('ok');b.classList.add('bad')}}}
async function startMic(silent){
 if(micBusy)return;micBusy=true;
 try{const c=AC();if(!c||!navigator.mediaDevices)throw{name:'Insecure'};
  const mk=id=>navigator.mediaDevices.getUserMedia({audio:{deviceId:id?{exact:id}:undefined,echoCancellation:true,noiseSuppression:true}});
  if(micS)micS.getTracks().forEach(t=>t.stop());
  try{micS=await mk(P.mic)}catch(e){if(P.mic&&OC(e)){P.mic='';save();micS=await mk('')}else throw e}
  if(g.s)try{g.s.disconnect()}catch(e){}
  g.s=c.createMediaStreamSource(micS);
  if(!g.wired){g.dry=c.createGain();g.sh=mkShifter(c);g.mg=c.createGain();g.an=c.createAnalyser();g.an.fftSize=1024;g.mon=c.createGain();
   g.dry.connect(g.mg);g.sh.out.connect(g.mg);g.dry.connect(g.an);g.sh.out.connect(g.an);g.mg.connect(dest());g.mg.connect(g.mon);g.mon.connect(c.destination);g.wired=1}
  g.s.connect(g.dry);g.s.connect(g.sh.inp);setPitch(P.pitch);apply();
  micS.getAudioTracks()[0].onended=()=>{micS=null;g.s=null;window.setMic(null);ui()};
  window.setMicAn(g.an);window.setMic(micS);if(!silent)T('মাইক চালু ✔');devs();ui();return true}
 catch(e){bad('mic',e);if(!silent)fail('মাইক',e);return false}
 finally{micBusy=false}
}
window.sxStartMic=()=>startMic();
window.sxVideoC=()=>P.cam?{deviceId:{ideal:P.cam}}:true;
async function startCam(silent){
 if(camBusy)return;camBusy=true;
 try{if(!navigator.mediaDevices)throw{name:'Insecure'};
  if(camS)camS.getTracks().forEach(t=>t.stop());
  const mk=id=>navigator.mediaDevices.getUserMedia({video:id?{deviceId:{exact:id}}:true});
  try{camS=await mk(P.cam)}catch(e){if(P.cam&&OC(e)){P.cam='';save();camS=await mk('')}else throw e}
  camS.getVideoTracks()[0].onended=()=>{camS=null;window.setCam(null);ui()};
  window.setCam(camS);if(!silent)T('ক্যামেরা চালু ✔');devs();ui()}
 catch(e){bad('cam',e);if(!silent)fail('ক্যামেরা',e)}
 finally{camBusy=false}
}
async function permCam(){try{const s=await navigator.mediaDevices.getUserMedia({video:true});s.getTracks().forEach(t=>t.stop());return true}catch(e){bad('cam',e);return NA(e)?'blocked':false}}
const canScr=!!(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia);
async function startScreen(){
 if(!canScr)return T('ফোনের ব্রাউজারে স্ক্রিন ক্যাপচার নেই (Android Chrome সমর্থন করে না)। ডেস্কটপ ব্রাউজার বা নেটিভ অ্যাপ লাগবে।');
 try{if(scrS)scrS.getTracks().forEach(t=>t.stop());
  scrS=await navigator.mediaDevices.getDisplayMedia({video:true,audio:true});window.setScr(scrS);
  scrS.getVideoTracks()[0].onended=()=>{scrS=null;if(g.gs){try{g.gs.disconnect()}catch(e){}g.gs=null}window.setScr(null);ui();T('স্ক্রিন শেয়ার বন্ধ হয়েছে')};
  const a=scrS.getAudioTracks();
  if(a.length){const c=AC();g.gs=c.createMediaStreamSource(new MediaStream(a));g.gg=g.gg||c.createGain();g.gs.connect(g.gg);g.gg.connect(dest());g.gan=g.gan||c.createAnalyser();g.gg.connect(g.gan);T('স্ক্রিন + গেম সাউন্ড চালু ✔')}
  else T('স্ক্রিন চালু। গেম সাউন্ডের জন্য শেয়ার করার সময় "Share audio" টিক দিন');
  ui()}catch(e){if(NA(e))T('স্ক্রিন শেয়ার বাতিল হয়েছে');else fail('স্ক্রিন',e)}
}
async function devs(){
 try{const d=await navigator.mediaDevices.enumerateDevices(),f=(id,kind,cur)=>{const s=$(id);if(!s)return;const l=d.filter(x=>x.kind===kind);s.innerHTML='<option value="">Default</option>'+l.map((x,i)=>'<option value="'+x.deviceId+'"'+(x.deviceId===cur?' selected':'')+'>'+(x.label||kind+' '+(i+1))+'</option>').join('')};
  f('ap-camsel','videoinput',P.cam);f('ap-micsel','audioinput',P.mic)}catch(e){}
}
async function perm(n,id){try{const r=await navigator.permissions.query({name:n}),u=()=>{const b=$(id);if(b){b.classList.toggle('ok',r.state==='granted');b.classList.toggle('bad',r.state==='denied')}};u();r.onchange=u}catch(e){}}
function bump(d){const A=window.aud,a=A[P.act];a.v=Math.max(0,Math.min(100,a.v+d*P.step));if(d>0)a.m=false;window.gains();window.syncVol();sync();T(CH[P.act]+' '+a.v+'%')}
document.addEventListener('keydown',e=>{const t=e.target.tagName;if((t==='INPUT'&&e.target.type!=='range')||t==='TEXTAREA'||t==='SELECT')return;
 const k=e.key;if(k==='AudioVolumeUp'||k==='VolumeUp'||k==='+'||k==='='){e.preventDefault();bump(1)}else if(k==='AudioVolumeDown'||k==='VolumeDown'||k==='-'){e.preventDefault();bump(-1)}});
// bottom mixer <-> real channels
const BM=[['sx-master-vol','sx-master-val'],['sx-mic-vol','sx-mic-val'],['sx-game-vol','sx-game-val'],['sx-music-vol','sx-music-val']];
BM.forEach((x,i)=>{const el=$(x[0]);window.aud[i].v=+el.value;el.addEventListener('input',()=>{window.aud[i].v=+el.value;window.aud[i].m=false;window.gains();window.syncVol();apply()})});
function sync(){BM.forEach((x,i)=>{const el=$(x[0]),v=window.aud[i].v;if(document.activeElement!==el){el.value=v;$(x[1]).textContent=v+'%'}});
 [['ap-vol',1],['ap-master',0],['ap-game',2],['ap-music',3]].forEach(([id,i])=>{const el=$(id);if(el&&document.activeElement!==el)el.value=window.aud[i].v;const l=$(id+'-v');if(l)l.textContent=window.aud[i].v+'%'})}
function meter(){const m=$('ap-meter');if(!m||!g.an)return;const b=new Uint8Array(g.an.fftSize);g.an.getByteTimeDomainData(b);let s=0;for(const v of b){const x=(v-128)/128;s+=x*x}m.style.width=Math.min(100,Math.sqrt(s/b.length)*300)+'%'}
setInterval(()=>{apply();sync();meter()},200);
// UI page
const M=document.createElement('div');M.className='sx-editor-modal';M.id='ap-modal';
M.innerHTML='<div class="sx-editor-card" style="width:min(640px,100%)"><div style="display:flex;justify-content:space-between;align-items:center"><h3>🎚 Audio Studio & Permissions</h3><button id="ap-close" class="sx-menu-btnx" style="padding:8px 12px;border-radius:8px;background:#242b36;color:#fff;border:1px solid #4a5361">✕</button></div>'
+'<div class="ap-card"><h4>PERMISSIONS</h4><div class="ap-row"><button id="ap-cam">📷 Camera Allow</button><button id="ap-mic">🎤 Mic Allow</button><button id="ap-scr">🖥 Screen + Game sound</button><button id="ap-sto">💾 Storage</button></div><div class="ap-row"><button id="ap-all" style="border-color:var(--sx-red)">✔ Allow Camera + Mic + Storage</button></div>'
+'<div class="ap-row"><label>Camera device<select id="ap-camsel"></select></label><label>Mic device<select id="ap-micsel"></select></label></div><div class="ap-sm">ব্লক হলে ব্রাউজার/অ্যাপের Site settings থেকে Camera ও Microphone Allow করো। HTTPS বা localhost দরকার।</div></div>'
+'<div class="ap-card"><h4>VOICE (MIC)</h4><div class="ap-row"><label>Pitch <b id="ap-pitch-v"></b></label><input type="range" id="ap-pitch" min="-12" max="12" step="1"></div><div class="ap-row"><button data-pp="-5">Deep −5</button><button data-pp="0">Normal</button><button data-pp="4">High +4</button><button data-pp="7">Chipmunk +7</button></div>'
+'<div class="ap-row"><label>Mic volume <b id="ap-vol-v"></b></label><input type="range" id="ap-vol" min="0" max="100"></div><div class="ap-row"><label>Mic boost <b id="ap-boost-v"></b></label><input type="range" id="ap-boost" min="100" max="300" step="10"></div>'
+'<div class="ap-row"><button id="ap-mute">Mute</button><button id="ap-mon">Hear myself: OFF</button></div><div class="ap-meter"><i id="ap-meter"></i></div><div class="ap-sm">Hear myself চালালে হেডফোন লাগাও, নইলে ইকো হবে।</div></div>'
+'<div class="ap-card"><h4>VOLUME UP / DOWN</h4><div class="ap-row"><label>Active channel<select id="ap-act"></select></label><label>Step<select id="ap-step"><option>1</option><option>2</option><option>5</option><option>10</option></select></label></div><div class="ap-row"><button id="ap-dn">🔉 Volume −</button><button id="ap-up">🔊 Volume +</button></div>'
+'<div class="ap-row"><label>Master <b id="ap-master-v"></b></label><input type="range" id="ap-master" min="0" max="100"></div><div class="ap-row"><label>Game <b id="ap-game-v"></b></label><input type="range" id="ap-game" min="0" max="100"></div><div class="ap-row"><label>Music <b id="ap-music-v"></b></label><input type="range" id="ap-music" min="0" max="100"></div>'
+'<div class="ap-sm">কিবোর্ডে + / − (বা মিডিয়া ভলিউম কী) দিয়েও active channel কমানো-বাড়ানো যায়। ফোনের হার্ডওয়্যার Volume বাটন ওয়েবে ধরা যায় না, সেটা Android অ্যাপে হবে।</div></div></div>';
document.body.appendChild(M);
function ui(){const s=(id,on)=>{const b=$(id);if(b)b.classList.toggle('ok',!!on)};s('ap-cam',camS);s('ap-mic',micS);s('ap-scr',scrS);const e=$('ap-mon');if(e)e.textContent='Hear myself: '+(P.mon?'ON':'OFF');const m=$('ap-mute');if(m)m.textContent=window.aud[1].m?'Unmute':'Mute';$('ap-pitch').value=P.pitch;$('ap-pitch-v').textContent=(P.pitch>0?'+':'')+P.pitch+' st';$('ap-boost').value=P.boost;$('ap-boost-v').textContent=P.boost+'%'}
$('ap-act').innerHTML=CH.map((c,i)=>'<option value="'+i+'">'+c+'</option>').join('');$('ap-act').value=P.act;$('ap-step').value=P.step;
$('ap-cam').onclick=()=>startCam();$('ap-mic').onclick=()=>startMic();$('ap-scr').onclick=startScreen;
$('ap-camsel').onchange=e=>{P.cam=e.target.value;save();if(camS)startCam()};$('ap-micsel').onchange=e=>{P.mic=e.target.value;save();if(micS)startMic()};if(!canScr){const b=$('ap-scr');b.textContent='🖥 Screen: ফোনে নেই';b.style.opacity='.55'}
$('ap-pitch').oninput=e=>{setPitch(+e.target.value);ui()};
M.querySelectorAll('[data-pp]').forEach(b=>b.onclick=()=>{setPitch(+b.dataset.pp);ui()});
$('ap-boost').oninput=e=>{P.boost=+e.target.value;save();apply();ui()};
[['ap-vol',1],['ap-master',0],['ap-game',2],['ap-music',3]].forEach(([id,i])=>$(id).oninput=e=>{window.aud[i].v=+e.target.value;window.aud[i].m=false;window.gains();window.syncVol();sync()});
$('ap-mute').onclick=()=>{window.aud[1].m=!window.aud[1].m;apply();ui()};
$('ap-mon').onclick=()=>{P.mon=!P.mon;save();apply();ui()};
$('ap-act').onchange=e=>{P.act=+e.target.value;save()};$('ap-step').onchange=e=>{P.step=+e.target.value;save()};
$('ap-up').onclick=()=>bump(1);$('ap-dn').onclick=()=>bump(-1);
const open=()=>{M.classList.add('open');devs();ui();perm('camera','ap-cam');perm('microphone','ap-mic')};
$('ap-close').onclick=()=>M.classList.remove('open');M.addEventListener('click',e=>{if(e.target===M)M.classList.remove('open')});
async function startStorage(silent){try{const ok=navigator.storage&&navigator.storage.persist?await navigator.storage.persist():false,e=navigator.storage&&navigator.storage.estimate?await navigator.storage.estimate():null;$('ap-sto').classList.toggle('ok',ok);if(!silent)T(ok?'Storage allowed ✔ '+(e?Math.round(e.usage/1048576)+' MB used':''):'Storage: ব্রাউজার নিজে ম্যানেজ করছে (অ্যাপ হিসেবে ইনস্টল করলে স্থায়ী হয়)')}catch(e){fail('স্টোরেজ',e)}}
$('ap-sto').onclick=()=>startStorage();$('ap-all').onclick=async()=>{await startCam();await startMic();await startStorage()};
// entry points
const dock=$('sx-dock');if(dock){const b=document.createElement('button');b.id='sx-audio-open';b.textContent='🎚 Audio';b.onclick=open;dock.insertBefore(b,dock.children[3])}
const grid=document.querySelector('.sx-menu-grid');if(grid){const b=document.createElement('button');b.innerHTML='🎤 Audio Studio<small>Mic, camera, pitch, volume</small>';b.onclick=()=>{$('sx-menu-shade').classList.remove('open');open()};grid.appendChild(b)}
async function boot(){const miss=[];
  await startStorage(true);
  if(!(await startMic(true)))miss.push('মাইক');
  const c=await permCam();if(c==='blocked')miss.push('ক্যামেরা');
  if(miss.length){T(miss.join(' ও ')+' ব্লক করা আছে। Site settings থেকে Allow করুন');open()}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)return;const c=window.getAC&&window.getAC();if(c&&c.state==='suspended')c.resume();if(micS&&micS.getAudioTracks().every(t=>t.readyState==='ended'))startMic(true);if(window.screens)window.screens()});
window.sxOpenAudio=open;window.SXA={g:g,P:P,mon:()=>{P.mon=!P.mon;save();apply();ui()}};document.addEventListener('pointerdown',()=>{const c=window.getAC&&window.getAC();if(c&&c.state==='suspended')c.resume()},{passive:true});setTimeout(boot,1400);if(!localStorage.getItem('sx-setup'))setTimeout(()=>{open();localStorage.setItem('sx-setup','1')},2400);
})();
