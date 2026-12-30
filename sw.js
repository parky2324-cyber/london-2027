const C='ldn27-v2',F=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
/* 사진: 하나가 실패해도 설치는 계속 */
const G=['bett2.webp','bett2b.webp','bett3.webp','bett4.webp','bigben.webp','bl_a.webp','bl_b.webp','bm.webp','cc.webp','excel.webp','eye.webp','goodnotes.webp','hotel_academy.webp','hotel_breakfast.webp','hotel_ext.webp','hotel_lobby.webp','hotel_twin.webp','icn_t2.webp','london.webp','meal_albany.webp','meal_burger_lobster.webp','meal_jingogae.webp','meal_jumak39.webp','meal_majangdong.webp','meal_pho_oxford.webp','meal_pizzaexpress.webp','meal_yiban.webp','meal_zizzi.webp','near_boots.webp','near_sainsburys.webp','near_uch.webp','ng.webp','oxford_bridge.webp','pittrivers.webp','plug_g.webp','radcliffe.webp','ucl_a.webp','ucl_b.webp','uk_map.webp'].map(f=>'img/'+f);
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F).then(()=>Promise.allSettled(G.map(g=>c.add(g))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ldn27-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
/* 온라인이면 새 내용, 오프라인이면 저장된 내용 */
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 const own=u.href.startsWith(self.registration.scope),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(!own&&!font)return;
 const save=r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r};
 if(font||u.pathname.includes('/img/')){e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(save)));return}
 e.respondWith(fetch(e.request).then(save).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||(e.request.mode==='navigate'?caches.match('./'):Response.error()))));
});
