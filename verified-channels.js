// Keep only streams verified against the current public IPTV list.
const verifiedChannels=[
      {id:'AkiliKids.ke',name:'Akili Kids!',category:'Kids',color:'#e89c4f',url:'https://m6.livecdn.io/akilikids.co.ke/akilikids.smil/playlist.m3u8',preview:true,description:'Fun and educational shows for kids.'},
      {id:'InooroTV.ke',name:'Inooro TV',category:'General',color:'#d58149',url:'https://live-onesignal.royalmedia.co.ke/live/T-MxRsFebq6zx7k2QFMbLw.m3u8',preview:true,description:'Kenyan news, culture and local programming.'},
      {id:'K24.ke',name:'K24',category:'News',color:'#d84e45',url:'https://livecdn.premiumfree.tv/afxpstr/K24Backup/index.m3u8',preview:true,description:'Kenyan news and current affairs.'},
      {id:'MERUTV.ke',name:'MERU TV',category:'General',color:'#7eae69',url:'https://goliveafrica.media:9998/live/628e5c1991061/index.m3u8',preview:true,description:'Meru stories, news and community programming.'},
      {id:'MorningCloudTV.ke',name:'Morning Cloud TV',category:'Religious',color:'#74a5d4',url:'https://livecdn.live247stream.com/mc/tv/playlist.m3u8',preview:true,description:'Faith, teaching and community programming.'}
];
const staleKenyaIds=new Set(['3StonesTV.ke','AviationTV.ke','BTLTV.ke','CapuchinTV.ke','ClergyTV.ke','CMTvKenya.ke','DacwaTV.ke','EBNTV.ke','ElevateTV.ke','GBSTV.ke','GreatCommissionTV.ke','GTNTV.ke','HeavenBoundTV.ke','HisGraceTV.ke','HLCTV.ke','ICTV.ke','JCMTV.ke','KassTV.ke','LolweTV.ke','LuyaaTV.ke','MasharikiTV.ke','MOFTV.ke','MuugiTV.ke','MwangazaTV.ke','NdurumeniTV.ke','NiceTVKenya.ke','NjataTV.ke','PillarTV.ke','RaiaTV.ke','SayareTV.ke','UrejeshoTVAfrica.ke','UTV.ke','YOUNIBMediaTV.ke']);
const verifiedIds=new Set(verifiedChannels.map(channel=>channel.id));
const saved=JSON.parse(localStorage.getItem('streamlineChannels')||'[]');
const cleaned=saved.filter(channel=>!staleKenyaIds.has(channel.id)||verifiedIds.has(channel.id));
verifiedChannels.forEach(channel=>{const existing=cleaned.find(item=>item.id===channel.id);if(existing)Object.assign(existing,channel);else cleaned.push({...channel,favorite:false});});
localStorage.setItem('streamlineChannels',JSON.stringify(cleaned));
