// Start only verified previews that approach the viewport.
function cardMarkup(c){
  const initials=c.name.split(' ').map(x=>x[0]).join('').slice(0,3);
  const hasPreview=Boolean(c.preview&&c.url);
  const art=hasPreview?`<video class="preview-video" muted playsinline loop preload="none" data-stream="${esc(c.url)}"></video><div class="preview-shade"></div><span class="preview-label">LIVE PREVIEW</span><span class="preview-loading"><i></i><b>Loading preview</b></span>`:`<div class="card-placeholder"><span>${esc(initials)}</span><small>SELECT TO WATCH</small></div>`;
  return `<article class="channel-card" style="--accent:${esc(c.color)}" data-channel="${c.id}"><div class="channel-art">${art}<button class="favorite ${c.favorite?'selected':''}" data-favorite="${c.id}" aria-label="Favorite ${esc(c.name)}">${c.favorite?'★':'☆'}</button><div class="card-play">▶</div></div><div class="channel-body"><div class="card-meta"><span class="live-label">● LIVE</span><span>${esc(c.category)}</span></div><h3>${esc(c.name)}</h3><p>${esc(c.description)}</p></div></article>`;
}
function setupPreviews(){
  document.querySelectorAll('.preview-video').forEach(video=>{
    const card=video.closest('.channel-card'),url=video.dataset.stream;
    let hls=null,started=false,initialized=false,failed=false;
    const markReady=()=>{card.classList.add('preview-ready');card.classList.remove('preview-loading')};
    const markFailed=()=>{failed=true;card.classList.add('preview-failed');card.classList.remove('preview-loading');removeBrokenChannel(card.dataset.channel)};
    const stop=()=>{video.pause();started=false};
    const start=()=>{
      if(started||failed)return;
      started=true;
      if(!initialized&&url.includes('.m3u8')&&window.Hls&&Hls.isSupported()){
        hls=new Hls({enableWorker:true,startLevel:-1,capLevelToPlayerSize:true,maxBufferLength:4,backBufferLength:0,liveSyncDurationCount:2,abrEwmaFastLive:3,abrEwmaSlowLive:9,abrBandWidthFactor:.8,abrBandWidthUpFactor:.7});
        hls.on(Hls.Events.ERROR,(_,data)=>{if(data?.fatal)markFailed()});
        hls.on(Hls.Events.MANIFEST_PARSED,markReady);
        hls.loadSource(url);hls.attachMedia(video);
        initialized=true;
      }else if(!initialized){video.src=url;initialized=true}
      video.play().catch(()=>{});
    };
    card.addEventListener('mouseenter',start);card.addEventListener('mouseleave',stop);
    video.addEventListener('playing',markReady,{once:true});video.addEventListener('error',markFailed);
    if('IntersectionObserver'in window){
      const observer=new IntersectionObserver(entries=>entries.forEach(entry=>entry.isIntersecting?start():stop()),{threshold:.35});
      observer.observe(card);
    }
  });
}
let brokenChannelTimer=null;
function removeBrokenChannel(id){
  window.brokenChannelIds=window.brokenChannelIds||new Set();
  window.brokenChannelIds.add(id);
  clearTimeout(brokenChannelTimer);
  brokenChannelTimer=setTimeout(()=>{
    if(!window.brokenChannelIds.size)return;
    const broken=window.brokenChannelIds;
    channels=channels.filter(channel=>!broken.has(channel.id));
    save();
    window.brokenChannelIds=new Set();
    if(typeof renderTabs==='function'&&typeof renderChannels==='function'){renderTabs();renderChannels()}
  },500);
}
