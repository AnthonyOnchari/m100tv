// Attach HLS.js to card previews so .m3u8 streams can autoplay in Chrome/Edge as well as Safari.
function setupPreviews(){
  document.querySelectorAll('.preview-video').forEach(video=>{
    const card=video.closest('.channel-card');
    let hls=null;
    const start=()=>video.play().catch(()=>{});
    const stop=()=>{video.pause();video.currentTime=0};
    if(video.src.includes('.m3u8')&&window.Hls&&Hls.isSupported()){
      hls=new Hls({enableWorker:true,maxBufferLength:8});
      hls.loadSource(video.src);
      hls.attachMedia(video);
    }else if(video.src.includes('.m3u8')&&video.canPlayType('application/vnd.apple.mpegurl')){
      video.src=video.getAttribute('src');
    }
    card.addEventListener('mouseenter',start);card.addEventListener('mouseleave',stop);
    video.addEventListener('error',()=>card.querySelector('.channel-art').classList.add('preview-failed'));
    if('IntersectionObserver'in window){
      const observer=new IntersectionObserver(entries=>entries.forEach(entry=>entry.isIntersecting?start():stop()),{threshold:.5});
      observer.observe(video);
    }
  });
}
