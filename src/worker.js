// Publisher Connect demo-only display ad server. Not production billing infrastructure.
const json = (value, status=200, headers={}) => new Response(JSON.stringify(value), {status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store",...headers}});
const now = () => new Date().toISOString();
const validHttp = (value) => { try { const u = new URL(value); return ["https:","http:"].includes(u.protocol); } catch { return false; } };
const cors = (origin, allowed) => origin === allowed ? {"access-control-allow-origin":allowed,"vary":"Origin"} : {};
export function eligible(c, time) { return c.status === "approved" && c.active === 1 && c.starts_at <= time && c.ends_at > time && c.served_impressions < c.max_impressions; }
export default {
 async fetch(request, env) {
  const url = new URL(request.url), origin = request.headers.get("origin");
  const allowed = env.PUBLISHER_ORIGIN;
  const headers = cors(origin, allowed);
  if(url.pathname === "/health") return json({ok:true,mode:"demo",service:"publisher-connect-adserver"});
  if(url.pathname === "/sdk.js" && request.method === "GET") {
   return new Response(SDK, {headers:{"content-type":"text/javascript; charset=utf-8","cache-control":"public, max-age=300","access-control-allow-origin":"*"}});
  }
  if(url.pathname === "/v1/ads/decision" && request.method === "OPTIONS") {
   return new Response(null,{status:204,headers:{...headers,"access-control-allow-methods":"POST, OPTIONS","access-control-allow-headers":"Content-Type"}});
  }
  if(url.pathname === "/v1/ads/decision" && request.method === "POST") {
   if(origin !== allowed) return json({error:"origin_not_allowed"},403);
   let payload; try {payload=await request.json();}catch{return json({error:"invalid_json"},400,headers);}
   if(typeof payload.placement_id !== "string" || payload.placement_id.length>100) return json({error:"invalid_placement"},400,headers);
   const time=now();
   const row=await env.DB.prepare(`SELECT c.id AS creative_id, c.image_url, c.destination_url, c.alt_text, ca.id AS campaign_id, ca.status, ca.starts_at, ca.ends_at, ca.max_impressions, ca.served_impressions, c.active FROM creatives c JOIN campaigns ca ON ca.id=c.campaign_id JOIN placements p ON p.id=c.placement_id WHERE p.id=? AND p.active=1 AND p.publisher_domain=? ORDER BY ca.id LIMIT 30`).bind(payload.placement_id,new URL(allowed).hostname).all();
   const candidate=(row.results||[]).find(x=>eligible(x,time)&&validHttp(x.image_url)&&validHttp(x.destination_url));
   if(!candidate) return json({ad:null},200,headers);
   const id=crypto.randomUUID();
   await env.DB.prepare("INSERT INTO ad_decisions(id,creative_id,campaign_id,placement_id,issued_at) VALUES(?,?,?,?,?)").bind(id,candidate.creative_id,candidate.campaign_id,payload.placement_id,time).run();
   return json({decision_id:id,creative:{type:"image",image_url:candidate.image_url,alt_text:candidate.alt_text,click_url:url.origin+"/v1/click/"+id},impression_url:url.origin+"/v1/events/impression/"+id},200,headers);
  }
  if(url.pathname.startsWith("/v1/events/impression/") && request.method==="POST") {
   if(origin!==allowed) return json({error:"origin_not_allowed"},403);
   const id=url.pathname.split("/").pop();
   // Conditional update avoids duplicate impressions and atomically enforces campaign cap.
   const updated=await env.DB.prepare(`UPDATE campaigns SET served_impressions=served_impressions+1 WHERE id=(SELECT campaign_id FROM ad_decisions WHERE id=? AND impression_at IS NULL) AND status='approved' AND starts_at<=? AND ends_at>? AND served_impressions<max_impressions`).bind(id,now(),now()).run();
   if(updated.meta.changes===1) await env.DB.prepare("UPDATE ad_decisions SET impression_at=? WHERE id=? AND impression_at IS NULL").bind(now(),id).run();
   // This endpoint is illustrative, not concurrency-safe billing: use a transaction/DO in production.
   return json({accepted:updated.meta.changes===1},200,headers);
  }
  if(url.pathname.startsWith("/v1/click/") && request.method==="GET") {
   const id=url.pathname.split("/").pop();
   const row=await env.DB.prepare("SELECT c.destination_url, d.impression_at FROM ad_decisions d JOIN creatives c ON c.id=d.creative_id WHERE d.id=?").bind(id).first();
   if(!row||!row.impression_at||!validHttp(row.destination_url)) return json({error:"not_found"},404);
   await env.DB.prepare("UPDATE ad_decisions SET click_at=COALESCE(click_at,?) WHERE id=?").bind(now(),id).run();
   return Response.redirect(row.destination_url,302);
  }
  return json({error:"not_found"},404);
 }
};
const SDK = `(()=>{const base=new URL(document.currentScript.src).origin;for(const el of document.querySelectorAll('[data-pc-placement]')){const id=el.getAttribute('data-pc-placement');fetch(base+'/v1/ads/decision',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({placement_id:id})}).then(r=>r.json()).then(d=>{if(!d.creative)return;const a=document.createElement('a');a.href=d.creative.click_url;a.rel='nofollow sponsored noopener';const img=document.createElement('img');img.src=d.creative.image_url;img.alt=d.creative.alt_text;img.loading='lazy';img.style.maxWidth='100%';a.append(img);el.replaceChildren(a);const obs=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting&&e.intersectionRatio>=0.5)){obs.disconnect();fetch(d.impression_url,{method:'POST',keepalive:true}).catch(()=>{});}}, {threshold:[0.5]});obs.observe(img);}).catch(()=>{});}})();`;
