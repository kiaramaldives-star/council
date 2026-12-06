(function(){
  const FOC='a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  let seq=0;
  const vis=e=>e.offsetParent!==null||e===document.activeElement;
  function top(){const a=document.querySelectorAll(".mdl");return a.length?a[a.length-1]:null;}
  function setup(m){
    if(m._a11y)return;m._a11y=1;
    m._ret=document.activeElement;
    const d=m.querySelector('[role="dialog"],[role="alertdialog"]');if(!d)return;
    if(!d.getAttribute("aria-labelledby")&&!d.getAttribute("aria-label")){
      const h=d.querySelector(".mdlh .h,.mdlh b,.mdlh h3,h2,h3,.h");
      if(h){if(!h.id)h.id="mdt"+(++seq);d.setAttribute("aria-labelledby",h.id);}
      else d.setAttribute("aria-label","Dialog");
    }
    d.setAttribute("tabindex","-1");
    setTimeout(()=>{if(!m.isConnected||d.contains(document.activeElement))return;
      const f=[...d.querySelectorAll(FOC)].find(e=>vis(e)&&!e.classList.contains("mdlx"))||d;f.focus({preventScroll:true});},30);
  }
  function teardown(m){const r=m._ret;if(r&&r.isConnected&&typeof r.focus==="function")setTimeout(()=>{if(!document.querySelector(".mdl"))r.focus({preventScroll:true});},0);}
  new MutationObserver(ml=>{for(const r of ml){
    r.addedNodes.forEach(n=>{if(n.nodeType===1&&n.classList&&n.classList.contains("mdl"))setup(n);});
    r.removedNodes.forEach(n=>{if(n.nodeType===1&&n.classList&&n.classList.contains("mdl"))teardown(n);});
  }}).observe(document.body,{childList:true});
  document.addEventListener("keydown",e=>{
    const m=top();if(!m)return;const d=m.querySelector('[role="dialog"],[role="alertdialog"]');if(!d)return;
    if(e.key==="Escape"&&!e.defaultPrevented){
      const x=d.querySelector(".mdlx")||m.querySelector(".mdlb");if(x){e.preventDefault();x.click();}return;}
    if(e.key!=="Tab")return;
    const f=[...d.querySelectorAll(FOC)].filter(vis);if(!f.length){e.preventDefault();d.focus();return;}
    const a=f[0],z=f[f.length-1];
    if(!d.contains(document.activeElement)){e.preventDefault();a.focus();}
    else if(e.shiftKey&&(document.activeElement===a||document.activeElement===d)){e.preventDefault();z.focus();}
    else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}
  });
})();

/* ---- Label table cells so list tables can stack as cards on phones ---- */
(function(){
  const SKIP=".art,.atb,.cdt,.ott,.hg,.sg,.scg,.mk,.box,.tt,.pay,.sst";
  function prep(t){
    t.setAttribute("data-rc","1");
    if(t.matches(SKIP)||!t.matches(".rct,.mtrg,.lbt"))return;
    const hr=t.tHead&&t.tHead.rows.length===1?t.tHead.rows[0]:null;if(!hr)return;
    const hs=[...hr.cells];if(hs.some(h=>h.colSpan>1||h.rowSpan>1))return;
    const rows=[...t.tBodies].flatMap(b=>[...b.rows]);if(!rows.length)return;
    if(rows.some(r=>r.cells.length!==hs.length||[...r.cells].some(c=>c.colSpan>1||c.rowSpan>1)))return;
    const en=document.documentElement.lang==="en",lb=hs.map(h=>{const c=h.cloneNode(true);c.querySelectorAll(en?".dv":".en").forEach(x=>x.remove());return c.textContent.replace(/\s+/g," ").trim();});
    rows.forEach(r=>[...r.cells].forEach((c,i)=>c.setAttribute("data-label",lb[i]||"")));
    t.classList.add("rc-cards");
  }
  let q=0;
  function scan(){q=0;document.querySelectorAll("table:not([data-rc])").forEach(prep);}
  new MutationObserver(()=>{if(!q)q=requestAnimationFrame(scan);}).observe(document.body,{childList:true,subtree:true});
  scan();
})();
