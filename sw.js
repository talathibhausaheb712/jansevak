/* जनसेवक : ऑफलाइन व वेग
   - मुख्य पान : आधी इंटरनेटवरून (नवीन बदल लगेच दिसतात) ; २.५ सेकंदांत न आल्यास किंवा इंटरनेट नसल्यास जतन केलेली प्रत
   - फॉन्ट व चित्रे : जतन केलेली ; गावांची यादी : जतन केलेली लगेच, मागून नवीन */
const V="js-v1",M="https://talathibhausaheb.com/";
const CORE=["./","manifest.json","icon-192.png"],FONT=["400","700","800"].map(w=>M+"mukta-devanagari-"+w+"-normal.woff2");
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>Promise.all(FONT.map(u=>c.add(new Request(u,{mode:"cors"})).catch(()=>{}))))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const put=(k,r)=>{if(r&&r.ok){const c=r.clone();caches.open(V).then(h=>h.put(k,c)).catch(()=>{})}return r};
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET")return;const same=u.origin===self.location.origin;
 if(same&&r.mode==="navigate"){const net=fetch(r).then(x=>put("./",x));e.waitUntil(net.catch(()=>{}));
  e.respondWith(new Promise(ok=>{let d=0;const end=x=>{if(!d&&x){d=1;ok(x)}},old=()=>caches.match("./"),t=setTimeout(()=>old().then(end),2500);net.then(x=>{clearTimeout(t);end(x)}).catch(()=>old().then(x=>end(x||Response.error())))}));return}
 if(/\.(woff2|webp|png)$/.test(u.pathname)&&(same||r.url.startsWith(M))){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>put(r,x))));return}
 if(u.pathname.endsWith(".json")&&(same||r.url.startsWith(M)))e.respondWith(caches.match(r).then(m=>{const f=fetch(r).then(x=>put(r,x));if(m){f.catch(()=>{});return m}return f}));
});
