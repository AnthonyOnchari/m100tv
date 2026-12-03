function setupPreviews(){
  const videos=[...document.querySelectorAll('.preview-video')];
  const observers=[];
  videos.forEach((video,index)=>{
    const card=video.closest('.channel-card'),url=video.dataset.stream;
    let hls=null,started=false,failed=false;
    const markFailed=()=>{failed=true;card.querySelector('.channel-art').classList.add('preview-failed')};
    const start=()=>{
      if(failed||started)return;
      started=true;
      if(url.includes('.m3u8')&&window.Hls&&Hls.isSupported()){
        hls=new Hls({enableWorker:true,maxBufferLength:4,backBufferLength:0,liveSyncDurationCount:2});
        hls.on(Hls.Events.ERROR,(_,data)=>{if(data?.fatal)markFailed()});
        hls.loadSource(url);hls.attachMedia(video);
      }else{video.src=url}
      video.play().catch(()=>{});
    };
    const stop=()=>{video.pause();if(hls){hls.destroy();hls=null}started=false;video.removeAttribute('src')};
    card.addEventListener('mouseenter',start);card.addEventListener('mouseleave',stop);
    video.addEventListener('error',markFailed);
    if(index<6&&'IntersectionObserver' in window){
      const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)start();else stop()}),{threshold:.35});
      observer.observe(card);observers.push(observer);
    }
  });
}
