const seedChannels = [
  {id:'news-1',name:'Global News',category:'News',color:'#c9f45b',url:'',description:'The latest headlines from around the world.',favorite:false},
  {id:'sports-1',name:'Arena Sports',category:'Sports',color:'#ff9b6b',url:'',description:'Live action, highlights and analysis.',favorite:false},
  {id:'ent-1',name:'Culture+',category:'Entertainment',color:'#b19cff',url:'',description:'Stories, series and entertainment for everyone.',favorite:false},
  {id:'kids-1',name:'Little Stars',category:'Kids',color:'#75d9ff',url:'',description:'Big adventures for curious little minds.',favorite:false},
  {id:'music-1',name:'Pulse FM',category:'Music',color:'#ff7bb6',url:'',description:'The sound of your city, live 24/7.',favorite:false}
];
let channels = JSON.parse(localStorage.getItem('streamlineChannels') || 'null') || seedChannels;
let activeCategory = 'All';
const $ = id => document.getElementById(id);
const save = () => localStorage.setItem('streamlineChannels', JSON.stringify(channels));
const esc = value => String(value || '').replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));

function renderTabs(){
  const categories = ['All', ...new Set(channels.map(c => c.category))];
  $('categoryTabs').innerHTML = categories.map(c => `<button class="category-tab ${c===activeCategory?'active':''}" data-category="${esc(c)}">${esc(c)}</button>`).join('');
  document.querySelectorAll('[data-category]').forEach(b => b.onclick = () => {activeCategory=b.dataset.category; renderTabs(); renderChannels();});
}
function renderChannels(){
  const query = $('searchInput').value.toLowerCase().trim();
  const shown = channels.filter(c => (activeCategory==='All'||c.category===activeCategory) && (!query || `${c.name} ${c.category} ${c.description}`.toLowerCase().includes(query)));
  $('channelGrid').innerHTML = shown.map(c => `<article class="channel-card" style="--accent:${esc(c.color)}"><div class="channel-art"><button class="favorite ${c.favorite?'selected':''}" data-favorite="${c.id}" aria-label="Favorite ${esc(c.name)}">${c.favorite?'★':'☆'}</button><div class="channel-logo">${esc(c.name.split(' ').map(x=>x[0]).join('').slice(0,3))}</div></div><div class="channel-body"><span class="live-label">● ${c.url?'LIVE':'READY'}</span><h3>${esc(c.name)}</h3><p>${esc(c.category)} · ${esc(c.description)}</p></div></article>`).join('');
  $('emptyState').classList.toggle('hidden', shown.length > 0); $('favoriteCount').textContent = channels.filter(c=>c.favorite).length;
  document.querySelectorAll('.channel-card').forEach(card => card.onclick = e => { if(e.target.closest('[data-favorite]')) return; openPlayer(channels.find(c => c.id===card.querySelector('[data-favorite]').dataset.favorite)); });
  document.querySelectorAll('[data-favorite]').forEach(b => b.onclick = e => {e.stopPropagation(); const c=channels.find(x=>x.id===b.dataset.favorite); c.favorite=!c.favorite; save(); renderChannels();});
}
function openPlayer(channel){ $('playerTitle').textContent=channel.name; $('playerCategory').textContent=`${channel.category} · ${channel.description}`; $('playerModal').classList.remove('hidden'); const video=$('videoPlayer'); $('videoPlaceholder').classList.toggle('hidden',!!channel.url); video.pause(); video.removeAttribute('src'); if(channel.url){if(window.Hls && Hls.isSupported() && channel.url.includes('.m3u8')){const hls=new Hls();hls.loadSource(channel.url);hls.attachMedia(video);}else{video.src=channel.url;}}}
function renderAdmin(){ $('adminList').innerHTML=channels.map(c=>`<div class="admin-row"><div class="channel-logo" style="color:${esc(c.color)}">${esc(c.name.split(' ').map(x=>x[0]).join('').slice(0,3))}</div><div class="row-info"><strong>${esc(c.name)}</strong><small>${esc(c.category)} · ${c.url?'Stream configured':'No stream URL yet'}</small></div><div class="row-actions"><button data-edit="${c.id}">Edit</button><button class="delete" data-delete="${c.id}">Delete</button></div></div>`).join('') || '<p class="admin-note">No channels yet. Add your first stream.</p>'; document.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>editChannel(b.dataset.edit)); document.querySelectorAll('[data-delete]').forEach(b=>b.onclick=()=>{if(confirm('Delete this channel?')){channels=channels.filter(c=>c.id!==b.dataset.delete);save();renderAdmin();renderTabs();renderChannels();}}); }
function editChannel(id){const c=channels.find(x=>x.id===id); $('editorTitle').textContent=c?'Edit channel':'Add a channel'; $('channelId').value=c?.id||'';$('channelName').value=c?.name||'';$('channelUrl').value=c?.url||'';$('channelCategory').value=c?.category||'News';$('channelColor').value=c?.color||'#c9f45b';$('channelDescription').value=c?.description||'';$('channelEditor').classList.remove('hidden');}
function close(id){$(id).classList.add('hidden')}
document.addEventListener('DOMContentLoaded',()=>{renderTabs();renderChannels();$('searchInput').oninput=renderChannels;$('adminButton').onclick=()=>{$('adminModal').classList.remove('hidden');renderAdmin()};$('addChannelButton').onclick=()=>editChannel('');$('channelForm').onsubmit=e=>{e.preventDefault();const data={id:$('channelId').value||crypto.randomUUID(),name:$('channelName').value.trim(),url:$('channelUrl').value.trim(),category:$('channelCategory').value,color:$('channelColor').value,description:$('channelDescription').value.trim(),favorite:false};const i=channels.findIndex(c=>c.id===data.id);if(i<0)channels.push(data);else{data.favorite=channels[i].favorite;channels[i]=data}save();close('channelEditor');renderAdmin();renderTabs();renderChannels()};document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>close(b.dataset.close));document.querySelectorAll('.modal-backdrop').forEach(m=>m.onclick=e=>{if(e.target===m)close(m.id)});$('themeButton').onclick=()=>document.body.classList.toggle('light');});
