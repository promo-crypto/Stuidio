
(function(){
var $=function(i){return document.getElementById(i)};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var PX='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
var G=['#0b0c0e,#3a3f47','#16181b,#8b9199','#1f2328,#c9ced6','#000000,#4b5563','#2a2d33,#9ca3af','#0f1114,#6b7280','#7f1d1d,#ef4444','#0b3d91,#1fa2ff'];
var IC={cam:'📷',screen:'🖥',image:'🖼',video:'🎬',text:'T'};
var PR={full:[0,0,100,100],ctr:[20,15,60,70],tl:[2,3,34,34],tr:[64,3,34,34],bl:[2,63,34,34],br:[64,63,34,34]};
function src(t,o){var s={t:t,name:{cam:'Camera',screen:'Screen capture',image:'Image',video:'Video',text:'Text'}[t],src:'',txt:'Text',fs:5,anim:'fade',x:0,y:0,w:100,h:100,op:100,vis:1,locked:true,show:0,ts:0,te:0,loop:1,fit:'cover'};for(var k in o)s[k]=o[k];return s}
function box(p,o){var a=PR[p];o=o||{};o.x=a[0];o.y=a[1];o.w=a[2];o.h=a[3];return o}
function tx(t,a,o){return src('text',Object.assign({txt:t,anim:a,name:t},o||{}))}
var S=[
{n:'Starting Soon',bg:5,m:[tx('STARTING SOON','zoom',{fs:7})]},
{n:'Intro',bg:0,m:[tx('WELCOME TO THE STREAM','slide',{fs:6})]},
{n:'Gameplay',bg:4,m:[src('screen',{})]},
{n:'Game + Cam',bg:4,m:[src('screen',{}),src('cam',box('br'))]},
{n:'Screen Share',bg:4,m:[src('screen',{})]},
{n:'Match',bg:4,m:[src('screen',{}),tx('LIVE MATCH','fade',box('tl',{fs:3.5}))]},
{n:'Sponsors',bg:6,m:[tx('THANKS TO OUR SPONSORS','slide',{fs:5})]},
{n:'Chat Time',bg:2,m:[tx('CHAT TIME 💬','bounce',{fs:7}),src('cam',box('br'))]},
{n:'Be Right Back',bg:1,m:[tx('BE RIGHT BACK','bounce',{fs:7})]},
{n:'Highlights',bg:7,m:[tx('HIGHLIGHTS','zoom',{fs:7})]},
{n:'Outro',bg:3,m:[tx('SEE YOU NEXT TIME','fade',{fs:6})]},
{n:'Custom',bg:4,m:[]}];
var O=[tx('YOUR NAME · STREAMX STUDIO','fade',{x:2,y:88,w:40,h:10,fs:2.4,name:'Name tag',locked:true})];
try{var savedLocks=JSON.parse(localStorage.getItem('streamx_layer_locks')||'{}');S.forEach(function(sc,si){sc.m.forEach(function(layer,li){if(savedLocks.scenes&&savedLocks.scenes[si]&&savedLocks.scenes[si][li]!==undefined)layer.locked=savedLocks.scenes[si][li]})});O.forEach(function(layer,li){if(savedLocks.global&&savedLocks.global[li]!==undefined)layer.locked=savedLocks.global[li]})}catch(e){var savedLocks={};}
var sh={img:'',txt:'STREAM ON HOLD',sub:'Back in a moment',fit:'cover',dim:50};
var st={sel:0,pg:0,si:0,oi:0,tab:'scene',sub:'layers',ss:'dest',dr:innerWidth>1000,live:false,rec:false,shield:false,sec:0,rsec:0};
var cfg={proto:'RTMP',res:'1080p',fps:'30 fps',enc:'H.264 (hardware)',br:6000,ab:'160 kbps'};
var dest=[{n:'YouTube',url:'rtmp://a.rtmp.youtube.com/live2',k:'',on:true},{n:'Facebook',url:'rtmps://live-api-s.facebook.com:443/rtmp/',k:'',on:false},{n:'Twitch',url:'rtmp://live.twitch.tv/app',k:'',on:false}];
var aud=[{n:'Master',v:80,m:false},{n:'Mic',v:75,m:false},{n:'Game audio',v:70,m:false},{n:'Music deck',v:50,m:true}];
var chat=[['y','Rafi','Hello from Dhaka 👋'],['f2','Sumi','Great overlay!']];
var booting=true;setTimeout(function(){booting=false},1600);var quiet=false,preAnim=false;
var AIN={fade:'fd',left:'xl',right:'sl',up:'xu',down:'xd',zoom:'zm',bounce:'bn',spin:'xs',flip:'xf',wipe:'wp',blur:'xbl',elastic:'xel',swing:'xsw',iris:'xir',curtain:'xcu',glitch:'xgl',rise:'xri'},AOUT={blur:'oxb',iris:'oxi',rise:'oxr',fade:'ofd',left:'ol',right:'or',up:'ou',down:'od',zoom:'oz',spin:'os',flip:'of2'},AID={float:'xif',pulse:'xip',spin:'xis',shake:'xik'};
var FF={sans:'inherit',serif:'Georgia,"Times New Roman",serif',mono:'ui-monospace,Menlo,Consolas,monospace',round:'"Trebuchet MS","Segoe UI",sans-serif',impact:'Impact,"Arial Black",sans-serif'};var cam=null,scr=null,tms={},dropped=0,ovOn=false;

function toast(m){var t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){t.classList.remove('on')},2200)}
function p2(n){return n<10?'0'+n:''+n}function fmt(s){return p2(Math.floor(s/3600))+':'+p2(Math.floor(s/60)%60)+':'+p2(s%60)}

function draw(el,s,fx,dur){
  (tms[el.id]||[]).forEach(clearTimeout);tms[el.id]=[];el.innerHTML='';
  var w=document.createElement('div');w.className='w'+(fx?' fx-'+fx:'');if(dur)w.style.setProperty('--d',dur+'ms');el.appendChild(w);
  var b=document.createElement('div');b.className='l';b.style.background='linear-gradient(135deg,'+G[s.bg%G.length]+')';w.appendChild(b);
  s.m.concat(O).forEach(function(m,li){
    if(!m.vis)return;
    var d=document.createElement('div');d.className='d';d.dataset.li=li;d.style.cssText='left:'+m.x+'%;top:'+m.y+'%;width:'+m.w+'%;height:'+m.h+'%;opacity:'+(m.op/100)+';display:'+(m.show>0?'none':'block');
    if(m.t==='image'){d.innerHTML='<img src="'+m.src+'" style="object-fit:'+m.fit+';object-position:'+(m.cx==null?50:m.cx)+'% '+(m.cy==null?50:m.cy)+'%;transform:scale('+((m.cz||100)/100)+')" alt="">'}
    else if(m.t==='video'){var v=document.createElement('video');v.src=m.src;v.muted=true;v.playsInline=true;v.controls=false;v.disablePictureInPicture=true;v.preload='auto';v._m=m;v.poster=PX;v.setAttribute('controlslist','nodownload nofullscreen noremoteplayback');v.style.objectFit=m.fit;v.style.objectPosition=(m.cx==null?50:m.cx)+'% '+(m.cy==null?50:m.cy)+'%';v.style.transform='scale('+((m.cz||100)/100)+')';v.loop=!!m.loop&&!(m.te>0);
      v.onloadedmetadata=function(){v.currentTime=m.ts||0};v.ontimeupdate=function(){if(m.te>0&&v.currentTime>=m.te){if(m.loop)v.currentTime=m.ts||0;else v.pause()}};
      d.appendChild(v);tms[el.id].push(setTimeout(function(){v.play().catch(function(){v.muted=true;v.play().catch(function(){})})},(m.show||0)*1000))}
    else if(m.t==='web'){var frame=document.createElement('iframe');frame.src=m.src;frame.title=m.name||'Web overlay';frame.loading='lazy';frame.referrerPolicy='no-referrer';frame.sandbox='allow-scripts allow-same-origin allow-forms';frame.style.cssText='width:100%;height:100%;border:0;background:transparent';d.appendChild(frame)}
    else if(m.t==='text'){var t=document.createElement('div');t.className='tx'+(m.anim!=='none'?' a-'+m.anim:'');t.style.setProperty('--f',m.fs);t.textContent=m.txt;t.style.color=m.col||'#ffffff';t.style.fontFamily=FF[m.ff||'sans'];t.style.fontWeight=m.fwn?'400':'800';if(m.bgon)t.style.background=(m.bgc||'#000000')+'d9';d.appendChild(t)}
    else{var stm=m.t==='cam'?cam:scr;if(stm){var v2=document.createElement('video');v2.muted=true;v2.autoplay=true;v2.playsInline=true;v2.controls=false;v2.poster=PX;v2.srcObject=stm;v2.style.objectFit=m.fit;d.appendChild(v2)}else{d.innerHTML='<div class="ph">'+(m.t==='cam'?'CAMERA':'SCREEN')+'</div>'}}
    fxwrap(d,m,el);w.appendChild(d);
    if(m.show>0)tms[el.id].push(setTimeout(function(){d.style.display='block'},m.show*1000));
  });
}
function shInner(){return(sh.img?'<img src="'+sh.img+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:'+sh.fit+'" alt="">':'')+'<div style="position:absolute;inset:0;background:rgba(8,11,16,'+(sh.img?sh.dim/100:0)+')"></div><div style="position:relative;text-align:center;text-shadow:0 2px 10px #000"><div style="font-size:5cqw">🛡</div><div style="font-size:3.4cqw;font-weight:800">'+esc(sh.txt)+'</div><div style="font-size:2.2cqw;color:#cbd5e1">'+esc(sh.sub)+'</div></div>'}
function cover(){var c=$('cov');c.className='cvr'+(st.shield?' on':'');c.innerHTML=st.shield?shInner():'';$('shb').style.display=st.shield?'':'none';var p=$('shp');if(p)p.innerHTML=shInner()}
function names(){$('pn').textContent=S[st.sel].n;$('gn').textContent=S[st.pg].n}
function drawPv(){draw($('pv'),S[st.sel]);hnd();if(st.sel===st.pg)draw($('pg'),S[st.pg])}
function screens(fx,dur){draw($('pv'),S[st.sel]);hnd();draw($('pg'),S[st.pg],fx,dur);cover();names()}
function redraw(){quiet=true;if(st.tab==='ovl')screens();else drawPv();quiet=false}

function list(){
  var h='';S.forEach(function(s,i){var e=i===st.sel,l=i===st.pg;
    h+='<div class="sc'+(e?' ed':'')+(l?' lv':'')+'" data-i="'+i+'" style="--c1:'+G[s.bg%G.length].split(',')[0]+';--c2:'+G[s.bg%G.length].split(',')[1]+(booting?';animation:tile .5s both;animation-delay:'+(i*40)+'ms':'')+'"><div class="tp"><div class="n">'+(i+1)+'</div>'+(l?'<span class="tg lv2">LIVE</span>':e?'<span class="tg e">EDIT</span>':'')+'</div><div class="m"><div class="nm">'+esc(s.n)+'</div><small>'+s.m.length+' layer'+(s.m.length===1?'':'s')+'</small></div>'+'</div>'});
  h+='<div class="sc add2" id="addsc"><div class="n">+</div><div class="m"><div>Add scene</div></div></div>';
  $('sl').innerHTML=h;$('cnt').textContent=S.length;
  [].forEach.call($('sl').querySelectorAll('.sc[data-i]'),function(r){r.onclick=function(){st.sel=+r.dataset.i;st.si=0;resetT();list();drawPv();names();if(st.tab==='scene')panel()};r.ondblclick=function(){st.sel=+r.dataset.i;commit()}});
  $('addsc').onclick=function(){if(S.length>=24){toast('Max 24 scenes');return}S.push({n:'Scene '+(S.length+1),bg:S.length%G.length,m:[]});st.sel=S.length-1;st.si=0;st.tab='scene';st.sub='layers';resetT();list();drawPv();names();panel();tabs();toast('Scene added')};
}
function resetT(){ovOn=false;$('ov').style.opacity=0;$('ov').innerHTML='';$('tbar').value=0}
function commit(fx,dur){st.pg=st.sel;if(window.sxOnScene)window.sxOnScene();resetT();list();screens(fx,dur);toast('Live: '+S[st.pg].n)}
$('bcut').onclick=function(){commit()};$('bsend').onclick=function(){commit($('fx').value,$('dur').value)};
$('tbar').oninput=function(e){if(!ovOn){draw($('ov'),S[st.sel]);ovOn=true}$('ov').style.opacity=e.target.value/100};
$('tbar').onchange=function(e){if(+e.target.value>=96)commit()};

function tabs(){
  var T=[['scene','✎ Scene'],['ovl','🏷 Overlay'],['audio','🔊 Audio'],['chat','💬 Chat'],['stream','📡 Stream'],['shield','🛡 Shield']],h='';
  T.push(['live','📋 Live']);T.forEach(function(t){h+='<button data-t="'+t[0]+'" class="'+(st.tab===t[0]&&st.dr?'on2':'')+'">'+t[1]+'</button>'});
  $('tabs').innerHTML=h;
  [].forEach.call($('tabs').querySelectorAll('button'),function(b){b.onclick=function(){st.tab=b.dataset.t;st.sub='layers';tabs();panel();cover()}});
}
function openDr(on){st.dr=on;$('main').className='main'+(on?' open':'');$('dr').style.display=on?'flex':'none';tabs()}
function sub(arr,cur,at){var h='<div class="sub">';arr.forEach(function(a){h+='<button '+at+'="'+a[0]+'" class="'+(cur===a[0]?'on2':'')+'">'+a[1]+'</button>'});return h+'</div>'}
function pills(arr,cur,key){var h='<div class="pills">';arr.forEach(function(a){h+='<button data-k="'+key+'" data-v="'+a+'" class="'+(cur===a?'on2':'')+'">'+a+'</button>'});return h+'</div>'}
function opts(arr,cur){return arr.map(function(a){return'<option value="'+a[0]+'"'+(a[0]==cur?' selected':'')+'>'+a[1]+'</option>'}).join('')}
function sl(lbl,f,min,max,v,step){return'<div><label class="k">'+lbl+' <b>'+v+'</b></label><input type="range" data-f="'+f+'" min="'+min+'" max="'+max+'" step="'+(step||1)+'" value="'+v+'"></div>'}

function panel(){if(st.tab==='live'){liveRender();return}
  var h='';
  if(st.tab==='scene'||st.tab==='ovl'){
    var ov=st.tab==='ovl',L=ov?O:S[st.sel].m,k=ov?'oi':'si',m=L[st[k]],s=S[st.sel],subs=[['layers','Layers'],['adjust','Adjust'],['style','Style'],['anim','Animate']];
    if(!ov)subs.push(['scene','Scene']);if(ov&&st.sub==='scene')st.sub='layers';
    h+='<div class="t"><span>'+(ov?'GLOBAL OVERLAYS (on every scene)':'SCENE '+(st.sel+1)+' · '+esc(s.n))+'</span></div>'+sub(subs,st.sub,'data-s');
    if(st.sub==='layers'){
      h+='<div class="add">'+(ov?'':'<button data-add="screen"><span>🖥</span>Screen</button><button data-add="cam"><span>📷</span>Camera</button>')+'<label class="btn" for="fi"><span>🖼</span>'+(ov?'Logo':'Image')+'</label><label class="btn" for="fv"><span>🎬</span>Video</label><button data-add="text"><span>T</span>Text</button></div><input type="file" id="fi" accept="image/*" multiple><input type="file" id="fv" accept="video/*" multiple>';
      if(!L.length)h+='<div class="hint">'+(ov?'Add a sponsor logo or name tag. It stays on top of every scene.':'Empty scene. Add a screen, camera, image or text.')+'</div>';
      for(var i=L.length-1;i>=0;i--){var x=L[i];h+='<div class="row'+(i===st[k]?' sel':'')+(x.locked?' locked':'')+'" data-r="'+i+'"><span>'+IC[x.t]+'</span><div class="g">'+esc(x.t==='text'?x.txt:x.name)+'</div><button data-lock="'+i+'" title="'+(x.locked?'Unlock layer':'Lock layer')+'">'+(x.locked?'🔒':'🔓')+'</button><button data-up="'+i+'">▲</button><button data-dn="'+i+'">▼</button><button data-eye="'+i+'" class="'+(x.vis?'':'off')+'">👁</button><button data-del="'+i+'" '+(x.locked?'disabled title="Unlock before deleting"':'')+'>✕</button></div>'}
      h+='<div class="hint">'+(!ov&&st.sel===st.pg?'⚠ Editing the LIVE scene.':'Tap a layer to adjust size and position.')+'</div>'+(ov?tplUI():'');
    }else if(st.sub==='style'||st.sub==='anim'){h+=m&&m.locked?'<div class="hint">🔒 Layer is locked. Unlock it in the Layers list to edit styles or animation.</div>':(st.sub==='style'?styleUI(m):animUI(m))}else if(st.sub==='adjust'){
      if(!m)h+='<div class="hint">Add a layer first.</div>';
      else if(m.locked)h+='<div class="card"><b>🔒 Layer locked</b><div class="hint">This layer is protected from moving, resizing, deleting and editing. Tap the lock icon in the Layers list to unlock it.</div></div>';
      else{
        h+='<div class="pr6">'+[['full','Full'],['ctr','Mid'],['tl','↖'],['tr','↗'],['bl','↙'],['br','↘']].map(function(p){return'<button data-p="'+p[0]+'">'+p[1]+'</button>'}).join('')+'</div>';
        h+='<div class="g2">'+sl('X %','x',0,100,m.x)+sl('Y %','y',0,100,m.y)+sl('Width %','w',5,100,m.w)+sl('Height %','h',5,100,m.h)+sl('Opacity','op',10,100,m.op)+'<div><label class="k">Appears after (s)</label><input type="number" data-f="show" min="0" value="'+m.show+'"></div></div>';
        if(m.t!=='text')h+='<div class="f"><div><label class="k">Fit</label><select data-f="fit">'+opts([['cover','Crop to fill'],['contain','Fit inside'],['fill','Stretch']],m.fit)+'</select></div></div>';
        else h+='<div class="f"><input type="text" data-f="txt" value="'+esc(m.txt)+'"></div><div class="g2"><div><label class="k">Animation</label><select data-f="anim">'+opts([['none','None'],['fade','Fade'],['slide','Slide'],['zoom','Zoom'],['bounce','Bounce']],m.anim)+'</select></div>'+sl('Font size','fs',1,12,m.fs,.5)+'</div>';
        if(m.t==='video')h+='<div class="g2"><div><label class="k">Trim start (s)</label><input type="number" data-f="ts" min="0" step=".5" value="'+m.ts+'"></div><div><label class="k">Trim end (0=full)</label><input type="number" data-f="te" min="0" step=".5" value="'+m.te+'"></div></div><button id="ml" style="width:100%">Loop: '+(m.loop?'ON':'OFF')+'</button><div class="g2" style="margin-top:6px"><button data-tg="mute" class="'+(m.mute?'dng':'')+'">'+(m.mute?'🔇 Sound OFF':'🔊 Sound ON')+'</button>'+sl('Video volume','vol',0,100,dv(m,'vol',100))+'</div>';
      }
    }else{
      h+='<div class="f"><input type="text" id="sn" value="'+esc(s.n)+'"></div><div class="t"><span>BACKGROUND</span></div><div class="sw">'+G.map(function(g,i){return'<button data-bg="'+i+'" class="'+(s.bg===i?'on2':'')+'" style="background:linear-gradient(135deg,'+g+')"></button>'}).join('')+'</div>';
      h+='<div class="f"><button id="dup">⧉ Duplicate</button><button id="dels" class="dng">🗑 Delete scene</button></div>';
    }
  }else if(st.tab==='audio'){
    h+='<div class="t"><span>MIXER</span></div>'+audCtl();
    aud.forEach(function(a,i){h+=audRow(a,i)});aud.slice(0,0).forEach(function(a,i){h+='<div class="row" style="flex-wrap:wrap;cursor:default"><div style="width:72px">'+a.n+'</div><div class="g" style="overflow:visible"><input type="range" min="0" max="100" value="'+a.v+'" data-a="'+i+'"><div class="mt"><i id="mt'+i+'"></i></div></div><button data-m="'+i+'" class="'+(a.m?'dng':'')+'">'+(a.m?'MUTED':'MUTE')+'</button></div>'});
  }else if(st.tab==='chat'){
    h+='<div class="chat" id="cl"></div><div class="f"><input type="text" id="ci" placeholder="Send to all live chats…"><button id="cs" class="pri" style="flex:0 0 58px">Send</button></div>';
  }else if(st.tab==='stream'){
    h+=sub([['dest','Destinations'],['video','Video']],st.ss,'data-z');
    if(st.ss==='dest'){h+=addChips();
      dest.forEach(function(d,i){h+='<div class="card"><div style="display:flex;align-items:center;gap:8px"><span class="dot'+(d.on&&st.live?' on':'')+'"></span><b style="flex:1">'+esc(d.n)+'</b>'+(dest.length>1?'<button data-rm="'+i+'">✕</button>':'')+'<button data-d="'+i+'" class="'+(d.on?'go':'')+'">'+(d.on?'ON':'OFF')+'</button></div><div class="f"><input type="text" data-u="'+i+'" value="'+esc(d.url)+'" placeholder="rtmp://…"></div><div class="f"><input type="password" data-key="'+i+'" value="'+esc(d.k)+'" placeholder="Stream key"><button data-sk="'+i+'" style="flex:0 0 38px">👁</button></div></div>'});
      h+='<button id="adddest" style="width:100%">+ Add custom RTMP</button><div class="hint">Copy the stream key from YouTube Studio (Go live) or Facebook Live Producer. One encoded stream goes to every ON destination.</div>';
    }else{
      h+='<div class="t"><span>PROTOCOL</span></div>'+pills(['RTMP','RTMPS','HLS'],cfg.proto,'proto')+'<div class="t"><span>RESOLUTION</span></div>'+pills(['720p','1080p','4K'],cfg.res,'res')+'<div class="t"><span>FRAME RATE</span></div>'+pills(['30 fps','60 fps'],cfg.fps,'fps')+'<div class="t"><span>ENCODER</span></div>'+pills(['H.264 (hardware)','H.265 (hardware)'],cfg.enc,'enc')+'<div class="t"><span>AUDIO</span></div>'+pills(['128 kbps','160 kbps','320 kbps'],cfg.ab,'ab');
      h+='<div class="t"><span>VIDEO BITRATE</span><span><b id="brv">'+cfg.br+'</b> kbps</span></div><input type="range" min="1000" max="12000" step="500" value="'+cfg.br+'" id="br"><div class="hint">Orientation: Landscape (locked)</div>';
    }
  }else{
    h+='<div class="t"><span>SHIELD COVER (viewers only)</span></div><div class="scr" style="margin-bottom:8px"><div class="cvr" id="shp">'+shInner()+'</div></div>';
    h+='<div class="f"><label class="btn" for="shf">🖼 Choose photo</label><button id="shc">Remove</button></div><input type="file" id="shf" accept="image/*">';
    h+='<div class="g2"><div><label class="k">Fit</label><select id="shfit">'+opts([['cover','Crop to fill'],['contain','Fit inside'],['fill','Stretch']],sh.fit)+'</select></div><div><label class="k">Darken <b>'+sh.dim+'</b></label><input type="range" id="shd" min="0" max="90" value="'+sh.dim+'"></div></div>';
    h+='<div class="f"><input type="text" id="sht" value="'+esc(sh.txt)+'" placeholder="Title"></div><div class="f"><input type="text" id="shs" value="'+esc(sh.sub)+'" placeholder="Subtitle"></div><button id="shtog" class="'+(st.shield?'am':'pri')+'" style="width:100%">'+(st.shield?'Turn shield OFF':'Turn shield ON')+'</button>';
  }
  $('panel').innerHTML=h;bind();hnd();if(st.tab==='chat')chatDraw($('cl'));
}
function bind(){
  var P=$('panel'),each=function(sel,fn){[].forEach.call(P.querySelectorAll(sel),fn)};
  each('[data-s]',function(b){b.onclick=function(){st.sub=b.dataset.s;panel()}});
  each('[data-z]',function(b){b.onclick=function(){st.ss=b.dataset.z;panel()}});
  if(st.tab==='scene'||st.tab==='ovl'){
    var ov=st.tab==='ovl',L=ov?O:S[st.sel].m,k=ov?'oi':'si',m=L[st[k]],s=S[st.sel],rd=function(){redraw();list()};
    each('[data-add]',function(b){b.onclick=function(){addL(b.dataset.add)}});
    var fi=$('fi'),fv=$('fv');if(fi)fi.onchange=function(e){files(e,'image')};if(fv)fv.onchange=function(e){files(e,'video')};
    each('[data-r]',function(r){r.onclick=function(){st[k]=+r.dataset.r;st.sub='adjust';panel()}});
    each('[data-eye]',function(b){b.onclick=function(e){e.stopPropagation();var x=L[+b.dataset.eye];x.vis=x.vis?0:1;rd();panel()}});
    each('[data-lock]',function(b){b.onclick=function(e){e.stopPropagation();var x=L[+b.dataset.lock];x.locked=!x.locked;try{localStorage.setItem('streamx_layer_locks',JSON.stringify({global:O.map(function(v){return !!v.locked}),scenes:S.map(function(sc){return sc.m.map(function(v){return !!v.locked})})}))}catch(e){}rd();panel();toast(x.locked?'Layer locked':'Layer unlocked')}});
    each('[data-del]',function(b){b.onclick=function(e){e.stopPropagation();var i=+b.dataset.del;if(L[i]&&L[i].locked){toast('Unlock this layer before deleting');return}L.splice(i,1);st[k]=0;rd();panel()}});
    each('[data-up]',function(b){b.onclick=function(e){e.stopPropagation();var i=+b.dataset.up;if(L[i]&&L[i].locked){toast('Unlock this layer before moving');return}if(i<L.length-1){var t=L[i];L[i]=L[i+1];L[i+1]=t;st[k]=i+1;rd();panel()}}});
    each('[data-dn]',function(b){b.onclick=function(e){e.stopPropagation();var i=+b.dataset.dn;if(L[i]&&L[i].locked){toast('Unlock this layer before moving');return}if(i>0){var t=L[i];L[i]=L[i-1];L[i-1]=t;st[k]=i-1;rd();panel()}}});
    each('[data-p]',function(b){b.onclick=function(){var a=PR[b.dataset.p];m.x=a[0];m.y=a[1];m.w=a[2];m.h=a[3];redraw();panel()}});
    each('[data-f]',function(el){var live=el.type==='range'||el.type==='text'||el.type==='color';el[live?'oninput':'onchange']=function(){var f=el.dataset.f,num=el.type==='range'||el.type==='number';m[f]=num?(+el.value||0):el.value;if(el.type==='range'){var b=el.parentNode.querySelector('b');if(b)b.textContent=el.value}if(f==='vol')applyVid();else redraw();if(f==='txt')list()}});
    var ml=$('ml');if(ml)ml.onclick=function(){m.loop=m.loop?0:1;redraw();panel()};
    each('[data-tg]',function(b){b.onclick=function(){var f=b.dataset.tg;m[f]=m[f]?0:1;redraw();panel()}});each('[data-pa]',function(b){b.onclick=playAnim});each('[data-tpl]',function(b){b.onclick=function(){addTpl(b.dataset.tpl)}});
    var rs=$('rs');if(rs)rs.onclick=function(){['br','ct','sat','bl','gs','rot','rad','bw','cz','cx','cy','flip','sh','col','bgc','bgon','fwn','ff','bc'].forEach(function(f){delete m[f]});redraw();panel()};
    var sn=$('sn');if(sn){sn.oninput=function(e){s.n=e.target.value;list();names()};
      each('[data-bg]',function(b){b.onclick=function(){s.bg=+b.dataset.bg;drawPv();panel()}});
      $('dup').onclick=function(){if(S.length>=24){toast('Max 24 scenes');return}S.splice(st.sel+1,0,JSON.parse(JSON.stringify(s)));if(st.pg>st.sel)st.pg++;st.sel++;st.si=0;list();drawPv();names();panel();toast('Scene duplicated')};
      $('dels').onclick=function(){if(S.length<2){toast('Keep at least one scene');return}S.splice(st.sel,1);if(st.pg===st.sel)st.pg=0;else if(st.pg>st.sel)st.pg--;st.sel=Math.min(st.sel,S.length-1);st.si=0;list();screens();panel()}}
  }else if(st.tab==='audio'){
    each('[data-a]',function(r){r.oninput=function(){aud[+r.dataset.a].v=+r.value;if(r.dataset.a==='0')syncVol();gains();var q=$('fd'+r.dataset.a);if(q)q.textContent=fdb(+r.value)}});
    each('[data-m]',function(b){b.onclick=function(){var a=aud[+b.dataset.m];a.m=!a.m;gains();panel();if(b.dataset.m==='0')syncVol()}});var mb=$('mic');if(mb)mb.onclick=function(){window.sxStartMic?window.sxStartMic():startMic()};var mf=$('mf');if(mf)mf.onchange=function(e){loadTrack(e.target.files[0])};var mp=$('mpl');if(mp)mp.onclick=toggleTrack;
  }else if(st.tab==='chat'){
    $('cs').onclick=function(){send('ci')};$('ci').onkeydown=function(e){if(e.key==='Enter')send('ci')};
  }else if(st.tab==='stream'){
    each('[data-d]',function(b){b.onclick=function(){var d=dest[+b.dataset.d];d.on=!d.on;panel()}});
    each('[data-u]',function(i){i.oninput=function(){dest[+i.dataset.u].url=i.value}});each('[data-key]',function(i){i.oninput=function(){dest[+i.dataset.key].k=i.value}});
    each('[data-sk]',function(b){b.onclick=function(){var i=P.querySelector('[data-key="'+b.dataset.sk+'"]');i.type=i.type==='password'?'text':'password'}});
    each('[data-rm]',function(b){b.onclick=function(){dest.splice(+b.dataset.rm,1);panel()}});
    var ad=$('adddest');if(ad)ad.onclick=function(){addDest('Custom')};each('[data-ad]',function(b){b.onclick=function(){addDest(b.dataset.ad)}});
    each('.pills button',function(b){b.onclick=function(){cfg[b.dataset.k]=b.dataset.v;panel()}});
    var br=$('br');if(br)br.oninput=function(e){cfg.br=+e.target.value;$('brv').textContent=cfg.br};
  }else{
    $('shf').onchange=function(e){var f=e.target.files[0];if(f){sh.img=URL.createObjectURL(f);cover();toast('Shield photo set')}};
    $('shc').onclick=function(){sh.img='';cover()};
    $('shfit').onchange=function(e){sh.fit=e.target.value;cover()};
    $('shd').oninput=function(e){sh.dim=+e.target.value;e.target.parentNode.querySelector('b').textContent=sh.dim;cover()};
    $('sht').oninput=function(e){sh.txt=e.target.value;cover()};$('shs').oninput=function(e){sh.sub=e.target.value;cover()};
    $('shtog').onclick=function(){toggleShield();panel()};
  }
}
function addL(t){
  var ov=st.tab==='ovl',L=ov?O:S[st.sel].m,max=ov?16:24;if(L.length>=max){toast('Max '+max+' layers here');return}
  var o=t==='cam'?box('br'):t==='text'?box('ctr',{txt:'New text',name:'New text',fs:5}):{};if(ov)box('tr',o);
  L.push(src(t,o));st[ov?'oi':'si']=L.length-1;st.sub='adjust';
  if(t==='cam')startCam();if(t==='screen')startScreen();redraw();list();panel();
}
function files(e,t){var ov=st.tab==='ovl',L=ov?O:S[st.sel].m,max=ov?16:24;[].forEach.call(e.target.files,function(f){if(L.length>=max)return;var o={src:URL.createObjectURL(f),name:f.name};if(ov)box('tr',o);L.push(src(t,o))});st[ov?'oi':'si']=L.length-1;st.sub='adjust';redraw();list();panel()}
function startCam(){if(cam||!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return;navigator.mediaDevices.getUserMedia({video:window.sxVideoC?window.sxVideoC():true,audio:false}).then(function(s){cam=s;s.getVideoTracks()[0].onended=function(){cam=null;screens()};screens()}).catch(function(){toast('Camera blocked here, placeholder shown')})}
function startScreen(){if(scr)return;if(!navigator.mediaDevices||!navigator.mediaDevices.getDisplayMedia){toast('ফোনের ব্রাউজারে স্ক্রিন ক্যাপচার নেই। ডেস্কটপ ব্রাউজার বা নেটিভ অ্যাপ লাগবে (এখন placeholder দেখানো হচ্ছে)');return}
  navigator.mediaDevices.getDisplayMedia({video:true}).then(function(s){scr=s;s.getVideoTracks()[0].onended=function(){scr=null;screens();toast('স্ক্রিন শেয়ার বন্ধ হয়েছে')};screens()}).catch(function(){toast('স্ক্রিন শেয়ার বাতিল হয়েছে')})}

function chatDraw(c,n){if(!c)return;var a=n?chat.slice(-n):chat;c.innerHTML=a.map(function(m){return'<div data-n="'+esc(m[1])+'" style="cursor:pointer"><em class="'+m[0]+'">'+(m[0]==='y'?'YT':m[0]==='f2'?'FB':m[0]==='t2'?'TW':'YOU')+'</em><b>'+esc(m[1])+':</b> '+esc(m[2])+'</div>'}).join('');c.scrollTop=c.scrollHeight;c.onclick=function(e){var r=e.target.closest('[data-n]');if(r){var i=c.id==='mc'?$('mi'):$('ci');if(i){i.value='@'+r.dataset.n+' ';i.focus()}}}}
function send(id){var i=$(id);if(!i.value.trim())return;chat.push(['','You',i.value]);i.value='';chatDraw($('cl'));chatDraw($('mc'),30)}

function acts(){
  var A=[[st.dr?'✕ Panel':'✎ Edit',function(){openDr(!st.dr);acts();if(st.dr)panel();if(st.dr&&innerWidth<=620)$('dr').scrollIntoView({behavior:'smooth'})},'pri'],[st.live?'■ Stop':'▶ Go Live',goLive,'go'+(st.live?' on':'')],[st.rec?'● Stop':'● Record',function(){st.rec=!st.rec;st.rsec=0;toast(st.rec?'Recording control enabled (preview only)':'Recording preview stopped; real encoder integration required');acts();head()},st.rec?'dng':''],
   [st.shield?'🛡 Shield ON':'🛡 Shield',function(){toggleShield();if(st.tab==='shield')panel()},st.shield?'am':''],['🎮 Game',function(){gameMode(true)},'']];
  var h='';A.forEach(function(a,i){h+='<button data-x="'+i+'" class="'+a[2]+'">'+a[0]+'</button>'});
  h+='<div class="vol"><button id="vm">'+(aud[0].m||aud[0].v===0?'🔇':aud[0].v<50?'🔉':'🔊')+'</button><input type="range" id="mv" min="0" max="100" value="'+aud[0].v+'"></div>';
  $('acts').innerHTML=h;
  [].forEach.call($('acts').querySelectorAll('button[data-x]'),function(b){b.onclick=A[+b.dataset.x][1]});
  $('mv').oninput=function(e){aud[0].v=+e.target.value;aud[0].m=false;gains();var f0=$('fd0');if(f0)f0.textContent=fdb(aud[0].v);$('vm').textContent=aud[0].v===0?'🔇':aud[0].v<50?'🔉':'🔊';var r=document.querySelector('[data-a="0"]');if(r)r.value=aud[0].v};
  $('vm').onclick=function(){aud[0].m=!aud[0].m;syncVol();toast(aud[0].m?'Master muted':'Master on')};
}
var ac=null,mic=null,micAn=null,mus=null,musG=null,musAn=null,trk='';
function ensureAC(){if(!ac){var C=window.AudioContext||window.webkitAudioContext;if(!C){toast('Audio is not supported here');return false}ac=new C()}if(ac.state==='suspended')ac.resume();return true}
function startMic(){if(!ensureAC())return;if(mic){toast('Mic already on');return}if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){toast('Mic needs a secure browser');return}
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){mic=s;var sr=ac.createMediaStreamSource(s);micAn=ac.createAnalyser();micAn.fftSize=1024;sr.connect(micAn);toast('Mic connected: speak to see the meter');if(st.tab==='audio')panel()}).catch(function(){toast('Mic blocked here (works in the app)')})}
function loadTrack(f){if(!f||!ensureAC())return;if(!mus){mus=new Audio();mus.loop=true;var s=ac.createMediaElementSource(mus);musG=ac.createGain();musAn=ac.createAnalyser();musAn.fftSize=1024;s.connect(musG);musG.connect(musAn);musAn.connect(ac.destination)}mus.src=URL.createObjectURL(f);trk=f.name;gains();mus.play().catch(function(){});panel();toast('Music deck playing')}
function toggleTrack(){if(!mus){toast('Load a track first');return}if(mus.paused)mus.play();else mus.pause();panel()}
function gains(){applyVid();var M=aud[0].m?0:aud[0].v/100;if(musG)musG.gain.value=aud[3].m?0:aud[3].v/100*M}
function dbOf(an){if(!an)return -90;var b=new Uint8Array(an.fftSize);an.getByteTimeDomainData(b);var s=0;for(var i=0;i<b.length;i++){var x=(b[i]-128)/128;s+=x*x}var r=Math.sqrt(s/b.length);return r<1e-4?-90:20*Math.log(r)/Math.LN10}
function fdb(v){return v<=0?'-inf dB':(20*Math.log(v/100)/Math.LN10).toFixed(1)+' dB'}
function audCtl(){return'<div class="f"><button id="mic">'+(mic?'🎤 Mic ON':'🎤 Enable mic')+'</button><label class="btn" for="mf">🎵 Load track</label><button id="mpl" style="flex:0 0 40px">'+(mus&&!mus.paused?'⏸':'▶')+'</button></div><input type="file" id="mf" accept="audio/*"><div class="hint" style="padding:2px 4px 8px">'+(trk?'Track: '+esc(trk):'Mic and Music deck are real. Game audio is captured by the native app.')+'</div>'}
function audRow(a,i){return'<div class="row" style="flex-wrap:wrap;cursor:default;row-gap:6px"><div style="flex:1">'+a.n+(i===2?' <small style="color:#8b9199">(native app)</small>':'')+'</div><div style="font-size:10px;color:#8b9199;font-variant-numeric:tabular-nums"><span id="fd'+i+'">'+fdb(a.v)+'</span> · <b id="db'+i+'" style="color:#e8edf3">-∞</b></div><button data-m="'+i+'" class="'+(a.m?'dng':'')+'">'+(a.m?'MUTED':'MUTE')+'</button><div class="g" style="flex-basis:100%;overflow:visible"><input type="range" min="0" max="100" value="'+a.v+'" data-a="'+i+'"><div class="mt"><i id="mt'+i+'"></i></div></div></div>'}
function meters(){var M=aud[0].m?0:aud[0].v/100,lg=function(x){return x<=0?-90:20*Math.log(x)/Math.LN10},d=[];
  d[1]=(micAn&&!aud[1].m)?dbOf(micAn)+lg(aud[1].v/100*M):-90;d[2]=(st.live&&!aud[2].m)?-26+Math.random()*14+lg(aud[2].v/100*M):-90;d[3]=(mus&&!mus.paused&&!aud[3].m)?dbOf(musAn):-90;d[0]=Math.max(d[1],d[2],d[3]);
  d.forEach(function(x,i){var e=$('mt'+i),t=$('db'+i);if(e)e.style.width=Math.max(0,Math.min(100,(x+60)/.6))+'%';if(t)t.textContent=x<-80?'-∞':x.toFixed(0)+' dB'})}
var CI='width:100%;height:32px;padding:2px;background:#17191d;border:1px solid #2b2f35;border-radius:8px';
function dv(m,f,d){return m[f]==null?d:m[f]}
function fxwrap(d,m,el){
  var vv=d.querySelector('video');if(vv&&vv._m)ap1(vv,el.id);var inn=document.createElement('div');while(d.firstChild)inn.appendChild(d.firstChild);
  var br=dv(m,'br',100),ct=dv(m,'ct',100),sa=dv(m,'sat',100),bl=dv(m,'bl',0),gs=dv(m,'gs',0);
  var f=(br===100&&ct===100&&sa===100&&!bl&&!gs)?'none':'brightness('+br+'%) contrast('+ct+'%) saturate('+sa+'%) blur('+bl+'px) grayscale('+gs+'%)';
  inn.style.cssText='position:absolute;inset:0;overflow:hidden;border-radius:'+dv(m,'rad',0)+'%;transform:rotate('+dv(m,'rot',0)+'deg) scaleX('+(m.flip?-1:1)+');filter:'+f+';'+(dv(m,'bw',0)?'border:'+m.bw+'px solid '+dv(m,'bc','#ffffff')+';':'')+(m.sh?'box-shadow:0 8px 24px #000a;':'');
  var motion=document.createElement('div');motion.style.cssText='position:absolute;inset:0;';motion.appendChild(inn);d.appendChild(motion);
  if(quiet||(el.id==='pv'&&!preAnim))return;
  var ain=m.ain&&m.ain!=='none'?m.ain:'',dur=m.adur||.6;
  if(ain&&AIN[ain])d.style.animation=AIN[ain]+' '+dur+'s var(--ez) both';
  if(m.idle&&AID[m.idle])motion.style.animation=AID[m.idle]+(m.idle==='spin'?' 6s linear ':' 3s ease-in-out ')+dur+'s infinite';
  if(m.hide>0){var ou=AOUT[m.aout||'fade'];tms[el.id].push(setTimeout(function(){if(ou){d.style.animation=ou+' '+dur+'s var(--ez) both';tms[el.id].push(setTimeout(function(){d.style.display='none'},dur*1000))}else d.style.display='none'},((m.show||0)+m.hide)*1000))}
}
function styleUI(m){
  if(!m)return'<div class="hint">Add a layer first.</div>';var h='';
  if(m.t==='text')h+='<div class="g2"><div><label class="k">Text color</label><input type="color" data-f="col" value="'+dv(m,'col','#ffffff')+'" style="'+CI+'"></div><div><label class="k">Background color</label><input type="color" data-f="bgc" value="'+dv(m,'bgc','#000000')+'" style="'+CI+'"></div></div><div class="f"><button data-tg="bgon" class="'+(m.bgon?'on2':'')+'">Background '+(m.bgon?'ON':'OFF')+'</button><button data-tg="fwn" class="'+(m.fwn?'on2':'')+'">Light weight</button></div><div class="f"><div><label class="k">Font</label><select data-f="ff">'+opts([['sans','Modern'],['serif','Classic'],['mono','Mono'],['round','Rounded'],['impact','Bold display']],dv(m,'ff','sans'))+'</select></div></div>';
  h+='<div class="g2">'+sl('Rotate','rot',-180,180,dv(m,'rot',0))+sl('Roundness','rad',0,50,dv(m,'rad',0))+sl('Border','bw',0,20,dv(m,'bw',0))+'<div><label class="k">Border color</label><input type="color" data-f="bc" value="'+dv(m,'bc','#ffffff')+'" style="'+CI+'"></div></div>';
  if(m.t!=='text')h+='<div class="g2">'+sl('Brightness','br',20,200,dv(m,'br',100))+sl('Contrast','ct',20,200,dv(m,'ct',100))+sl('Saturation','sat',0,300,dv(m,'sat',100))+sl('Blur','bl',0,20,dv(m,'bl',0))+sl('Grayscale','gs',0,100,dv(m,'gs',0))+sl('Crop zoom','cz',100,300,dv(m,'cz',100))+sl('Pan X','cx',0,100,dv(m,'cx',50))+sl('Pan Y','cy',0,100,dv(m,'cy',50))+'</div>';
  return h+'<div class="f"><button data-tg="flip" class="'+(m.flip?'on2':'')+'">⇋ Flip</button><button data-tg="sh" class="'+(m.sh?'on2':'')+'">Shadow</button><button id="rs">Reset style</button></div>';
}
function animUI(m){
  if(!m)return'<div class="hint">Add a layer first.</div>';
  var IN=[['none','None'],['fade','Fade'],['left','Slide from left'],['right','Slide from right'],['up','Slide from bottom'],['down','Slide from top'],['zoom','Zoom'],['bounce','Bounce'],['spin','Spin'],['flip','Flip'],['wipe','Wipe'],['blur','Blur in'],['elastic','Elastic pop'],['swing','Swing down'],['iris','Iris reveal'],['curtain','Curtain open'],['glitch','Glitch'],['rise','Soft rise']],OUT=[['blur','Blur out'],['iris','Iris close'],['rise','Float up'],['fade','Fade'],['left','To left'],['right','To right'],['up','To bottom'],['down','To top'],['zoom','Zoom out'],['spin','Spin'],['flip','Flip']],ID=[['none','None'],['float','Float'],['pulse','Pulse'],['spin','Slow spin'],['shake','Shake']];
  return'<div class="t"><span>ENTRANCE</span></div><div class="g2"><div><label class="k">Animation in</label><select data-f="ain">'+opts(IN,dv(m,'ain','none'))+'</select></div>'+sl('Speed (s)','adur',0.2,3,dv(m,'adur',0.6),0.1)+'</div><div class="t"><span>TIMING &amp; EXIT</span></div><div class="g2"><div><label class="k">Appears after (s)</label><input type="number" data-f="show" min="0" value="'+m.show+'"></div><div><label class="k">Disappears after (s, 0 = stay)</label><input type="number" data-f="hide" min="0" value="'+dv(m,'hide',0)+'"></div><div><label class="k">Animation out</label><select data-f="aout">'+opts(OUT,dv(m,'aout','fade'))+'</select></div><div><label class="k">Idle motion</label><select data-f="idle">'+opts(ID,dv(m,'idle','none'))+'</select></div></div><button data-pa="1" class="pri" style="width:100%">▶ Play animation in Preview</button><div class="hint">Preview stays still while you edit. Press play to watch it.</div>';
}
function playAnim(){preAnim=true;draw($('pv'),S[st.sel]);preAnim=false;toast('Playing animation')}
function tplUI(){return'<div class="t"><span>QUICK TEMPLATES</span></div><div class="f"><button data-tpl="lower">Lower third</button><button data-tpl="badge">LIVE badge</button><button data-tpl="ticker">Ticker</button></div>'}
function addTpl(k){if(O.length>=16){toast('Max overlays reached');return}
  var T={lower:{txt:'Your Name · Streamer',name:'Lower third',x:3,y:80,w:46,h:14,fs:2.6,bgon:1,bgc:'#111111',rad:12,ain:'left',adur:.7,anim:'none'},badge:{txt:'● LIVE',name:'LIVE badge',x:3,y:4,w:15,h:9,fs:2.4,bgon:1,bgc:'#ef4444',rad:30,idle:'pulse',ain:'zoom',anim:'none'},ticker:{txt:'Subscribe · Follow · Share  —  STREAMX STUDIO',name:'Ticker',x:0,y:91,w:100,h:9,fs:2.2,bgon:1,bgc:'#000000',ain:'up',anim:'none'}}[k];
  O.push(src('text',T));st.oi=O.length-1;st.sub='adjust';screens();list();panel();toast('Template added')}
function addChips(){return'<div class="t"><span>ADD A STREAM</span></div><div class="add" style="grid-template-columns:repeat(3,1fr)"><button data-ad="YouTube">+ YouTube</button><button data-ad="Facebook">+ Facebook</button><button data-ad="Twitch">+ Twitch</button><button data-ad="TikTok">+ TikTok</button><button data-ad="Kick">+ Kick</button><button data-ad="Custom">+ Custom</button></div>'}
function addDest(n){var U={YouTube:'rtmp://a.rtmp.youtube.com/live2',Facebook:'rtmps://live-api-s.facebook.com:443/rtmp/',Twitch:'rtmp://live.twitch.tv/app'};dest.push({n:n,url:U[n]||'rtmp://',k:'',on:true});panel();toast(n+' added: paste its stream key')}
var lv={thumb:'',title:'',desc:'',tags:'',cat:'Gaming',priv:'Public',when:''};
function hnd(){var H=$('hnd');if(!H)return;H.innerHTML='';var ov=st.tab==='ovl';if(st.tab!=='scene'&&!ov)return;
  var L=ov?O:S[st.sel].m,i=ov?st.oi:st.si,m=L[i];if(!m||m.locked)return;var b=document.createElement('div');b.className='hb';
  var pos=function(){b.style.cssText='left:'+m.x+'%;top:'+m.y+'%;width:'+m.w+'%;height:'+m.h+'%'};pos();
  [['nw',0,0],['ne',100,0],['sw',0,100],['se',100,100],['n',50,0],['s',50,100],['w',0,50],['e',100,50]].forEach(function(p){var h=document.createElement('div');h.className='hh'+(p[0].length===1?' he':'');h.dataset.d=p[0];h.style.cssText='left:'+p[1]+'%;top:'+p[2]+'%';b.appendChild(h)});
  H.appendChild(b);
  b.onpointerdown=function(e){e.preventDefault();var dir=e.target.dataset.d||'mv',R=H.getBoundingClientRect(),sx=e.clientX,sy=e.clientY,o={x:m.x,y:m.y,w:m.w,h:m.h},li=(ov?S[st.sel].m.length:0)+i,tg=$('pv').querySelector('[data-li="'+li+'"]');b.setPointerCapture(e.pointerId);
    b.onpointermove=function(e2){var dx=(e2.clientX-sx)/R.width*100,dy=(e2.clientY-sy)/R.height*100,x=o.x,y=o.y,w=o.w,h=o.h;
      if(dir==='mv'){x=o.x+dx;y=o.y+dy}
      else if(dir.length===2){w=Math.max(5,o.w+(dir[1]==='e'?dx:-dx));h=o.h*w/o.w;if(dir[1]==='w')x=o.x+o.w-w;if(dir[0]==='n')y=o.y+o.h-h}
      else{if(dir==='e')w=Math.max(5,o.w+dx);if(dir==='w'){w=Math.max(5,o.w-dx);x=o.x+o.w-w}if(dir==='s')h=Math.max(5,o.h+dy);if(dir==='n'){h=Math.max(5,o.h-dy);y=o.y+o.h-h}}
      m.x=Math.round(x*10)/10;m.y=Math.round(y*10)/10;m.w=Math.round(w*10)/10;m.h=Math.round(h*10)/10;pos();if(tg){tg.style.left=m.x+'%';tg.style.top=m.y+'%';tg.style.width=m.w+'%';tg.style.height=m.h+'%'}};
    b.onpointerup=function(){b.onpointermove=null;redraw();if(st.sub==='adjust')panel()}}}
function liveUI(){var C=['Gaming','Esports','Just Chatting','Music','Education','Sports','Other'].map(function(c){return[c,c]});
  return'<div class="t"><span>LIVE DETAILS</span></div><div class="scr" style="margin-bottom:8px"><div class="cvr" style="background:#14161a">'+(lv.thumb?'<img src="'+lv.thumb+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover" alt="">':'<span style="color:#8b9199">No thumbnail yet</span>')+'</div></div><div class="f"><label class="btn" for="lth">🖼 Thumbnail</label><button id="lthc">Remove</button></div><input type="file" id="lth" accept="image/*">'
  +'<div class="t"><span>TITLE</span><b id="ltc">'+lv.title.length+'/100</b></div><input type="text" id="lti" maxlength="100" value="'+esc(lv.title)+'" placeholder="Stream title">'
  +'<div class="t"><span>DESCRIPTION</span></div><textarea id="lde" rows="4" placeholder="What is this stream about?">'+esc(lv.desc)+'</textarea>'
  +'<div class="g2" style="margin-top:6px"><div><label class="k">Category</label><select id="lca">'+opts(C,lv.cat)+'</select></div><div><label class="k">Privacy</label><select id="lpr">'+opts([['Public','Public'],['Unlisted','Unlisted'],['Private','Private']],lv.priv)+'</select></div></div>'
  +'<div class="f"><input type="text" id="ltg" value="'+esc(lv.tags)+'" placeholder="Tags: esports, freefire"></div><div class="t"><span>SCHEDULE (optional)</span></div><div class="f"><input type="datetime-local" id="lwh" value="'+lv.when+'" style="'+CI+'"></div>'
  +'<button id="lsv" class="pri" style="width:100%">Save live details</button><div class="hint">In this beta the details stay in the page. The Android app will send them to YouTube and Facebook.</div>'}
function liveRender(){$('panel').innerHTML=liveUI();hnd();
  $('lth').onchange=function(e){var f=e.target.files[0];if(f){lv.thumb=URL.createObjectURL(f);liveRender();toast('Thumbnail set')}};$('lthc').onclick=function(){lv.thumb='';liveRender()};
  $('lti').oninput=function(e){lv.title=e.target.value;$('ltc').textContent=lv.title.length+'/100'};$('lde').oninput=function(e){lv.desc=e.target.value};$('ltg').oninput=function(e){lv.tags=e.target.value};
  $('lca').onchange=function(e){lv.cat=e.target.value};$('lpr').onchange=function(e){lv.priv=e.target.value};$('lwh').onchange=function(e){lv.when=e.target.value};
  $('lsv').onclick=function(){toast(lv.title?'Live details saved':'Add a title first')}}
var lgo=document.querySelector('.logo');lgo.title='Tap to set your own logo';lgo.onclick=function(){$('lgf').click()};
$('lgf').onchange=function(e){var f=e.target.files[0];if(!f)return;var s=document.querySelector('.logo .lg');if(s){var im=new Image();im.src=URL.createObjectURL(f);im.className='lg';im.style.cssText='width:28px;height:28px;object-fit:contain;border-radius:8px';s.replaceWith(im);toast('Your logo is set')}};
var mon='';
function ap1(v,id){var m=v._m,vol=(m.vol==null?100:m.vol)/100*(aud[0].m?0:aud[0].v/100);v.muted=!(mon===id&&!m.mute);v.volume=Math.max(0,Math.min(1,vol))}
function applyVid(){['pv','pg'].forEach(function(id){[].forEach.call($(id).querySelectorAll('video'),function(v){if(v._m)ap1(v,id)})})}
function setMon(w){mon=mon===w?'':w;$('mpv').textContent=mon==='pv'?'🔊':'🔇';$('mpg').textContent=mon==='pg'?'🔊':'🔇';$('mpv').classList.toggle('on2',mon==='pv');$('mpg').classList.toggle('on2',mon==='pg');applyVid();toast(mon?'Listening to '+(mon==='pv'?'Preview':'Program'):'Monitor off')}
$('mpv').onclick=function(){setMon('pv')};$('mpg').onclick=function(){setMon('pg')};
function syncVol(){gains();var v=$('mv');if(v)v.value=aud[0].v;var b=$('vm');if(b)b.textContent=aud[0].m||aud[0].v===0?'🔇':aud[0].v<50?'🔉':'🔊'}
function toggleShield(){st.shield=!st.shield;cover();acts();toast(st.shield?'Shield ON: viewers see your cover, your screen stays on':'Shield OFF: stream is back')}
function goLive(){
  var on=dest.filter(function(d){return d.on});
  if(!st.live&&!on.length){toast('Turn on a destination in Stream');st.tab='stream';st.ss='dest';openDr(true);panel();return}
  st.live=!st.live;st.sec=0;dropped=0;
  toast(st.live?'প্রিভিউ সেশন চালু: ব্রাউজার ভার্সন RTMP পাঠায় না, আসল স্ট্রিমিং নেটিভ ইঞ্জিনে হবে':'Preview session ended');acts();head();if(st.tab==='stream'&&st.dr)panel()
}
function head(){document.body.classList.toggle('islive',st.live);var b=$('bdg');b.textContent=st.live?'LIVE':(st.rec?'REC':'OFFLINE');b.className='bdg'+(st.live||st.rec?' on':'');$('tm').textContent=fmt(st.live?st.sec:st.rsec)}

function gameMode(on){$('game').classList.toggle('on',on);$('mini').classList.remove('on');if(on){chatDraw($('mc'),30);miniPills()}}
function miniPills(){var qp=quiet;quiet=true;draw($('mprev'),S[st.pg]);quiet=qp;var h='';S.forEach(function(s,i){h+='<button data-g="'+i+'" class="'+(i===st.pg?'dng':'')+'" style="flex:0 0 34px">'+(i+1)+'</button>'});$('mnp').innerHTML=h;
  [].forEach.call($('mnp').querySelectorAll('button'),function(b){b.onclick=function(){st.sel=+b.dataset.g;commit();miniPills()}})}
var bub=$('bub'),dx=0,dy=0,mv=false,pid=null;
bub.onpointerdown=function(e){pid=e.pointerId;bub.setPointerCapture(pid);mv=false;dx=e.clientX-bub.offsetLeft;dy=e.clientY-bub.offsetTop};
bub.onpointermove=function(e){if(pid===null)return;var x=e.clientX-dx,y=e.clientY-dy;if(Math.abs(x-bub.offsetLeft)+Math.abs(y-bub.offsetTop)>3)mv=true;bub.style.left=Math.max(0,Math.min(innerWidth-50,x))+'px';bub.style.top=Math.max(0,Math.min(innerHeight-50,y))+'px';bub.style.right='auto'};
bub.onpointerup=function(){pid=null;if(!mv){var m=$('mini');m.classList.toggle('on');if(m.classList.contains('on')){m.style.left=Math.max(6,Math.min(innerWidth-256,bub.offsetLeft-200))+'px';m.style.top=Math.max(6,Math.min(innerHeight-270,bub.offsetTop+56))+'px';chatDraw($('mc'),30);miniPills()}}};
$('ms').onclick=function(){send('mi')};var mcx=$('mclose');if(mcx)mcx.onclick=function(){$('mini').classList.remove('on')};$('mex').onclick=function(){gameMode(false)};$('msh').onclick=function(){toggleShield()};$('mmic').onclick=function(){aud[1].m=!aud[1].m;toast(aud[1].m?'Mic muted':'Mic on')};

setInterval(function(){
  if(st.live)st.sec++;if(st.rec)st.rsec++;head();
  
},1000);
setInterval(function(){if(!st.dr||st.tab!=='audio')return;meters()},150);

if('serviceWorker' in navigator && location.protocol!=='file:'){navigator.serviceWorker.register('./sw.js').catch(function(){})}
Object.assign(window,{O:O,S:S,st:st,src:src,screens:screens,list:list,panel:panel,toast:toast,addTpl:addTpl,addDest:addDest,goLive:goLive,aud:aud,gains:gains,syncVol:syncVol,ensureAC:ensureAC,getAC:function(){return ac},setCam:function(s){cam=s;screens()},setScr:function(s){scr=s;screens()},setMic:function(s){mic=s;if(st.tab==="audio")panel()},setMicAn:function(a){micAn=a},getMusAn:function(){return musAn},openDr:openDr,tabs:tabs});
openDr(st.dr);list();screens();acts();panel();head();
})();
