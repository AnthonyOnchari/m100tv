// Kenyan channels selected from the green feeds in the supplied reference.
// The preview player will fall back gracefully if a provider is temporarily offline.
const kenyaChannels=[
  {id:'CapuchinTV.ke',name:'Capuchin TV',category:'Entertainment',color:'#e59b3e',url:'https://goliveafrica.media:9998/live/64227f58b8413/index.m3u8',description:'Kenyan faith and community programming.',favorite:false},
  {id:'ClergyTV.ke',name:'Clergy TV',category:'Religious',color:'#48a986',url:'https://goliveafrica.media:9998/live/650452cf2ddb2/index.m3u8',description:'Faith, teaching and community programming.',favorite:false},
  {id:'CMTvKenya.ke',name:'CMTv Kenya',category:'Entertainment',color:'#b96fa6',url:'https://goliveafrica.media:9998/live/64ede813cfe1a/index.m3u8',description:'Kenyan entertainment and local stories.',favorite:false},
  {id:'DacwaTV.ke',name:'Dacwa TV',category:'Religious',color:'#4e9b65',url:'https://ap02.iqplay.tv:8082/iqb8002/d13w1/playlist.m3u8',description:'Kenyan faith and gospel programming.',favorite:false}
];
const storedChannels=JSON.parse(localStorage.getItem('streamlineChannels')||'null')||[];
kenyaChannels.forEach(channel=>{if(!storedChannels.some(existing=>existing.id===channel.id))storedChannels.push(channel)});
localStorage.setItem('streamlineChannels',JSON.stringify(storedChannels));

// Expand the catalog with Kenya-listed channels from the public iptv-org API.
// Only entries with a published stream URL are added to the viewer catalog.
if(false && !localStorage.getItem('kenyaApiImported')) Promise.all([
  fetch('https://iptv-org.github.io/api/channels.json').then(response=>response.json()),
  fetch('https://iptv-org.github.io/api/streams.json').then(response=>response.json())
]).then(([channelData,streamData])=>{
  const kenya=channelData.filter(channel=>channel.country==='KE');
  const imported=kenya.map(channel=>{
    const stream=streamData.find(item=>item.channel===channel.id&&item.url);
    if(!stream)return null;
    return {id:channel.id,name:channel.name,category:(channel.categories?.[0]||'General').replace(/^./,letter=>letter.toUpperCase()),color:'#3fbe83',url:stream.url,description:`${channel.name} · Kenya`,favorite:false};
  }).filter(Boolean);
  let changed=false;
  imported.forEach(channel=>{if(!storedChannels.some(existing=>existing.id===channel.id)){storedChannels.push(channel);changed=true}});
  if(changed){localStorage.setItem('streamlineChannels',JSON.stringify(storedChannels));if(typeof renderTabs==='function'){renderTabs();renderChannels()}}localStorage.setItem('kenyaApiImported','true');
}).catch(()=>{/* The hand-picked catalog remains available if the API is offline. */});

// Static fallback for local file previews where browser CORS can block the API.
const kenyaCatalogExpansion=[
  {id:'3StonesTV.ke',name:'3 Stones TV',category:'General',color:'#8db85a',url:'https://goliveafrica.media:9998/live/64d21e682fd26/index.m3u8',description:'Kenyan stories and community programming.',favorite:false},
  {id:'AkiliKids.ke',name:'Akili Kids!',category:'Kids',color:'#e89c4f',url:'https://m6.livecdn.io/akilikids.co.ke/akilikids.smil/playlist.m3u8',description:'Fun and educational shows for kids.',favorite:false},
  {id:'AviationTV.ke',name:'Aviation TV',category:'General',color:'#74a9c9',url:'http://streamer02.nbo1.angani.co:1935/aviationtv/myStream/playlist.m3u8',description:'Aviation news and industry stories.',favorite:false},
  {id:'BTLTV.ke',name:'BTL TV',category:'Religious',color:'#d68b57',url:'https://goliveafrica.media:9998/live/638da5440743c/index.m3u8',description:'Kenyan faith and community programming.',favorite:false},
  {id:'EBNTV.ke',name:'EBN TV',category:'General',color:'#7dbb9a',url:'https://goliveafrica.media:9998/live/65d8475d1e6cb/index.m3u8',description:'Local news and Kenyan programming.',favorite:false},
  {id:'ElevateTV.ke',name:'Elevate TV',category:'Entertainment',color:'#d68ca9',url:'https://goliveafrica.media:9998/live/64a98a7eac12a/index.m3u8',description:'Entertainment and youth programming.',favorite:false}
];
let fallbackChanged=false;
kenyaCatalogExpansion.forEach(channel=>{if(!storedChannels.some(existing=>existing.id===channel.id)){storedChannels.push(channel);fallbackChanged=true}});
if(fallbackChanged){localStorage.setItem('streamlineChannels',JSON.stringify(storedChannels));}
