/* KS Portal service worker: push notifications + offline app shell */
const CV="ksp-v223",IMG="kspimg-v1";
const SHELL=["/staff.html","/staff.css","/staff-utils.css","/staff.js","/js/uniform.js","/js/holidays.js","/js/payslips.js","/js/people.js","/js/meetings.js","/js/admin.js","/js/reports.js","/js/cdcbmi.js","/js/timetable.js","/js/attendance.js","/js/afl.js","/js/printing.js","/js/extraclass.js","/js/coord.js","/js/bookmark.js","/js/bookhand.js","/js/hub.js","/js/events.js","/js/a11y.js","/logo-white.png","/logo-black.png","/favicon.png","/icon-192.png","/Exo2-VariableFont_wght.woff2","/MV_A_Waheed_Bold.woff2"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CV).then(c=>Promise.allSettled(SHELL.map(u=>c.add(u)))));});
self.addEventListener("activate",e=>e.waitUntil(Promise.all([self.clients.claim(),caches.keys().then(k=>Promise.all(k.filter(x=>x!==CV&&x.indexOf("ksp-")===0).map(x=>caches.delete(x))))])));
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method==="GET"&&r.destination==="image"&&/\.supabase\.co$/.test(u.hostname)&&u.pathname.indexOf("/storage/v1/object/public/media/")===0){
    /* staff/school photos: cache-first (server sends no-cache, so phones re-download every time); filenames are unique so this is safe */
    e.respondWith(caches.open(IMG).then(c=>c.match(r.url).then(h=>h||fetch(r.url,{mode:"no-cors"}).then(x=>{if(x.ok||x.type==="opaque")c.put(r.url,x.clone());return x;}).catch(()=>h||Response.error()))));
    return;
  }
  if(r.method!=="GET"||u.origin!==location.origin||u.pathname==="/sw.js")return;
  const code=/^\/(staff(-utils)?\.(html|css|js)|js\/[a-z0-9-]+\.js)$/.test(u.pathname);
  const asset=/\.(woff2|ttf|otf|png|svg|webmanifest)$/.test(u.pathname);
  if(code||(r.mode==="navigate"&&u.pathname==="/staff.html")){
    e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(CV).then(c=>c.put(r,y));}return x;}).catch(()=>caches.match(r,{ignoreSearch:true})));
  }else if(asset){
    e.respondWith(caches.match(r).then(h=>{const n=fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(CV).then(c=>c.put(r,y));}return x;});return h||n;}));
  }
});
self.addEventListener("push",e=>{
  let d={};try{d=e.data?e.data.json():{};}catch(x){d={body:e.data?e.data.text():""};}
  const t=d.title||"KS Portal";
  e.waitUntil(self.registration.showNotification(t,{body:d.body||"",icon:"/icon-192.png",badge:"/favicon.png",tag:d.tag||undefined,renotify:!!d.tag,data:{url:d.url||"/staff.html"}}));
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  const u=(e.notification.data&&e.notification.data.url)||"/staff.html";
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(L=>{
    for(const c of L){if(c.url.indexOf("/staff.html")>-1&&"focus"in c)return c.focus();}
    return self.clients.openWindow(u);
  }));
});
