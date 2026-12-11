/* OBS-style Audio Mixer: vertical fader + meter (0..-60 dB), mute, monitor */
(function(){
 const $=id=>document.getElementById(id);
 const defs=[['Desktop Audio (Game)',2],['Music',3],['Mic/Aux',1],['Master',0]],SC=[0,-6,-12,-18,-24,-30,-36,-42,-48,-54,-60];
 const root=document.createElement('div');root.id='obs-mixer';
 root.innerHTML=defs.map(([n,i])=>'<div class="om-oc" data-i="'+i+'"><div class="om-h">GLOBAL</div><div class="om-n">'+n+'</div><div class="om-db">0.0 dB</div><div class="om-bd"><input class="om-f" type="range" min="0" max="100"><div class="om-mt"><i></i><b></b></div><div class="om-sc2">'+SC.map(x=>'<span>'+x+'</span>').join('')+'</div></div><div class="om-bt"><button class="om-mu" title="Mute">🔊</button><button class="om-hp" title="Monitor"'+(i===1?'':' disabled')+'>🎧</button></div></div>').join('');
 const old=$('sx-bottom-mixer');old.parentNode.insertBefore(root,old);
 const C=defs.map(([n,i])=>{const el=root.querySelector('[data-i="'+i+'"]');return{i,el,f:el.querySelector('.om-f'),db:el.querySelector('.om-db'),mi:el.querySelector('.om-mt i'),pk:el.querySelector('.om-mt b'),mu:el.querySelector('.om-mu'),hp:el.querySelector('.om-hp'),nm:el.querySelector('.om-n'),v:-90,p:-90,t:0}});
 C.forEach(c=>{c.f.oninput=()=>{window.aud[c.i].v=+c.f.value;window.gains();window.syncVol()};
  c.mu.onclick=()=>{window.aud[c.i].m=!window.aud[c.i].m;window.gains()};
  if(c.i===1){c.hp.onclick=()=>window.SXA&&window.SXA.mon();c.nm.onclick=()=>{if(!(window.SXA&&window.SXA.g.s)&&window.sxStartMic)window.sxStartMic()}}});
 const BUF=new WeakMap();function peak(an){if(!an)return -90;let b=BUF.get(an);if(!b){b=new Uint8Array(an.fftSize);BUF.set(an,b)}an.getByteTimeDomainData(b);let p=0;for(const v of b){const x=Math.abs(v-128)/128;if(x>p)p=x}return p<1e-4?-90:20*Math.log10(p)}
 const gd=v=>v<=0?-90:20*Math.log10(v);
 function tick(){const A=window.aud;if(A){const S=(window.SXA&&window.SXA.g)||{},mg=A[0].m?0:A[0].v/100,bo=(window.SXA?window.SXA.P.boost:100)/100,ma=window.getMusAn&&window.getMusAn();
  const L=[];L[1]=S.an&&!A[1].m?peak(S.an)+gd(A[1].v/100*mg*bo):-90;L[2]=S.gan&&!A[2].m?peak(S.gan)+gd(A[2].v/100*mg):-90;L[3]=ma&&!A[3].m?peak(ma)+gd(A[3].v/100*mg):-90;L[0]=Math.max(L[1],L[2],L[3]);
  const now=performance.now();
  C.forEach(c=>{const a=A[c.i],x=Math.min(0,L[c.i]);c.v=x>c.v?x:c.v-1.8;if(x>=c.p||now-c.t>1000){if(x>=c.p)c.t=now;c.p=x>=c.p?x:Math.max(x,c.p-1.4)}
   c.mi.style.height=(100-Math.max(0,Math.min(100,(c.v+60)/60*100)))+'%';c.pk.style.bottom=Math.max(0,Math.min(98,(c.p+60)/60*100))+'%';
   if(document.activeElement!==c.f)c.f.value=a.v;const d=a.v<=0?'-inf':gd(a.v/100).toFixed(1);c.db.textContent=d+' dB';
   c.mu.classList.toggle('on',!!a.m);c.mu.textContent=a.m?'🔇':'🔊';
   if(c.i===1){const on=!!S.s;c.nm.textContent=on?'Mic/Aux':'Mic/Aux ⚠';c.nm.classList.toggle('warn',!on);c.hp.classList.toggle('on',!!(window.SXA&&window.SXA.P.mon))}})}
  document.hidden?setTimeout(tick,600):requestAnimationFrame(tick)}
 tick();
})();
