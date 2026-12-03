function setupPreviews(){
  document.querySelectorAll('.preview-video').forEach(video=>{
    const card=video.closest('.channel-card'),url=video.dataset.stream;
    let hls=null,started=false;
    const start=()=>{
      if(!started){
        started=true;
        if(url.includes('.m3u8')&&window.Hls&&Hls.isSupported()){hls=new Hls({enableWorker:true,maxBufferLength:6});hls.loadSource(url);hls.attachMedia(video)}
        else{video.src=url}
      }
      video.play().catch(()=>{});
    };
    const stop=()=>{video.pause();if(hls){hls.destroy();hls=null}started=false;video.removeAttribute('src')};
    card.addEventListener('mouseenter',start);card.addEventListener('mouseleave',stop);
    video.addEventListener('error',()=>card.querySelector('.channel-art').classList.add('preview-failed'));
  });
}
