// Import channels from every country in the public IPTV index.
// Stream playback remains lazy: only cards near the viewer attempt to play.
(function importGlobalChannels(){
  const importedKey='globalChannelsImported:v1';
  const saved=JSON.parse(localStorage.getItem('streamlineChannels')||'[]');
  const normalized=saved.map(channel=>channel.url&&channel.preview!==true?{...channel,preview:true}:channel);
  if(JSON.stringify(saved)!==JSON.stringify(normalized))localStorage.setItem('streamlineChannels',JSON.stringify(normalized));
  if(localStorage.getItem(importedKey))return;
  Promise.all([
    fetch('https://iptv-org.github.io/api/channels.json').then(response=>response.json()),
    fetch('https://iptv-org.github.io/api/streams.json').then(response=>response.json())
  ]).then(([channelData,streamData])=>{
    const streamByChannel=new Map();
    streamData.forEach(stream=>{if(stream.channel&&stream.url&&!streamByChannel.has(stream.channel))streamByChannel.set(stream.channel,stream.url)});
    const current=JSON.parse(localStorage.getItem('streamlineChannels')||'[]');
    const existing=new Set(current.map(channel=>channel.id));
    const additions=channelData.filter(channel=>channel.id&&channel.country&&streamByChannel.has(channel.id)&&!(channel.country==='KE'&&typeof staleKenyaIds!=='undefined'&&staleKenyaIds.has(channel.id))).map(channel=>({id:channel.id,name:channel.name||channel.id,country:channel.country,category:(channel.categories?.[0]||'General').replace(/^./,letter=>letter.toUpperCase()),color:'#3fbe83',url:streamByChannel.get(channel.id),description:`${channel.name||channel.id} · ${channel.country}`,favorite:false})).filter(channel=>!existing.has(channel.id));
    if(additions.length){current.push(...additions.map(channel=>({...channel,preview:true})));localStorage.setItem('streamlineChannels',JSON.stringify(current));}
    localStorage.setItem(importedKey,'true');
    if(typeof renderTabs==='function'){renderTabs();renderChannels();}
  }).catch(()=>{/* The verified local catalog remains available offline. */});
})();
