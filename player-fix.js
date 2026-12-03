let playerHls=null;
function stopPlayer(){
  const video=$('videoPlayer');
  if(!video)return;
  video.pause();
  video.muted=true;
  video.removeAttribute('src');
  if(playerHls){playerHls.destroy();playerHls=null}
  video.load();
}
function openPlayer(channel){
  stopPlayer();
  $('playerTitle').textContent=channel.name;
  $('playerCategory').textContent=`${channel.category} · ${channel.description}`;
  $('playerModal').classList.remove('hidden');
  const video=$('videoPlayer');
  video.muted=false;
  $('videoPlaceholder').classList.toggle('hidden',!!channel.url);
  if(!channel.url)return;
  if(window.Hls&&Hls.isSupported()&&channel.url.includes('.m3u8')){
    playerHls=new Hls({enableWorker:true,startLevel:-1,capLevelToPlayerSize:true,maxBufferLength:20,maxMaxBufferLength:60,abrEwmaFastLive:3,abrEwmaSlowLive:9,abrBandWidthFactor:.8,abrBandWidthUpFactor:.7});
    playerHls.loadSource(channel.url);
    playerHls.attachMedia(video);
    playerHls.on(Hls.Events.MANIFEST_PARSED,()=>video.play().catch(()=>{}));
  }else{
    video.src=channel.url;
    video.play().catch(()=>{});
  }
}
function close(id){if(id==='playerModal')stopPlayer();$(id).classList.add('hidden')}
