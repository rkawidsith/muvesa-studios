// Public, fixed-channel catalogue. The API key stays in the Pages runtime.
export async function onRequestGet({env,request}) {
 const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':'public, max-age=3600'};
 const reply=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:status===200?headers:{...headers,'Cache-Control':'no-store'}});
 if(!env.YOUTUBE_API_KEY)return reply({error:'Catalogue not configured'},503);
 const cacheKey=new Request(new URL('/api/channel-videos',request.url));
 const cache=caches.default; const hit=await cache.match(cacheKey); if(hit)return hit;
 async function api(resource,params){
  const url=new URL('https://www.googleapis.com/youtube/v3/'+resource);
  for(const [k,v] of Object.entries(params))url.searchParams.set(k,v);
  const res=await fetch(url,{headers:{'x-goog-api-key':env.YOUTUBE_API_KEY}});
  if(!res.ok)throw Error('YouTube request failed');
  return res.json();
 }
 try{
  const c=await api('channels',{part:'id,contentDetails',forHandle:'@MuvesaStudios'});
  const channel=c.items?.[0];if(!channel?.id?.startsWith('UC'))throw Error('Channel unavailable');
  // YouTube's generated non-Shorts uploads playlist; fail closed if unavailable.
  const playlist='UULF'+channel.id.slice(2);
  const ids=new Set();let token='';
  do{
   const p=await api('playlistItems',{part:'contentDetails',playlistId:playlist,maxResults:'50',...(token?{pageToken:token}:{})});
   for(const i of p.items||[])if(i.contentDetails?.videoId)ids.add(i.contentDetails.videoId);
   token=p.nextPageToken||'';
  }while(token);
  const videos=[];const all=[...ids];
  for(let i=0;i<all.length;i+=50){
   const batch=await api('videos',{part:'snippet,status,contentDetails',id:all.slice(i,i+50).join(',')});
   for(const v of batch.items||[]){
    if(v.status?.privacyStatus!=='public'||v.snippet?.channelId!==channel.id||v.snippet?.liveBroadcastContent!=='none')continue;
    const s=v.snippet;videos.push({id:v.id,title:s.title,language:s.defaultAudioLanguage||null,metadataLanguage:s.defaultLanguage||null,embeddable:v.status.embeddable===true,publishedAt:s.publishedAt,thumbnail:s.thumbnails?.high?.url||s.thumbnails?.medium?.url||s.thumbnails?.default?.url||null});
   }
  }
  videos.sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt));
  const response=reply({videos,source:'public non-Shorts uploads playlist',updatedAt:new Date().toISOString()});
  await cache.put(cacheKey,response.clone());return response;
 }catch{return reply({error:'YouTube catalogue temporarily unavailable'},502);}
}
