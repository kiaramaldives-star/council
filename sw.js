/* KS Portal service worker: phone push notifications */
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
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
