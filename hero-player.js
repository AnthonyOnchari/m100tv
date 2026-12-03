(function(){
  const video=document.getElementById('heroVideo'),loader=document.getElementById('heroLoader'),message=document.getElementById('heroLoaderText');
  if(!video)return;
  const messages=['Finding the best picture for you…','Tuning in to live television…','Almost ready — enjoy the show…'];
  let index=0;
  const timer=setInterval(()=>{if(message)message.textContent=messages[index++%messages.length]},2600);
  const ready=()=>{clearInterval(timer);loader?.classList.add('is-ready');video.classList.add('is-ready')};
  const failed=()=>{clearInterval(timer);loader?.classList.add('is-failed');if(message)message.textContent='Live previews are ready when you are.'};
  video.addEventListener('playing',ready,{once:true});video.addEventListener('error',failed,{once:true});
  const url=video.dataset.stream;
  if(window.Hls&&Hls.isSupported()){const hls=new Hls({enableWorker:true,startLevel:-1,capLevelToPlayerSize:true,maxBufferLength:6,backBufferLength:0,liveSyncDurationCount:2,abrEwmaFastLive:3,abrEwmaSlowLive:9,abrBandWidthFactor:.8,abrBandWidthUpFactor:.7});hls.on(Hls.Events.ERROR,(_,data)=>{if(data?.fatal)failed()});hls.loadSource(url);hls.attachMedia(video)}else{video.src=url}
  video.play().catch(()=>{});
})();
