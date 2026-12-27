/* ===== Daily schedule (Classes → Daily Schedule): the ދުވަހުގެ ތާވަލު page on the website, one day at a time ===== */
const DP={date:"",d:null,busy:0,err:"",msg:"",form:null};
const DPF=[["activity","ހަރަކާތް","Activity"],["grade","ގްރޭޑް","Grade"],["staff","ދަރިވަރުން ބަލަހައްޓާނީ","Supervised By"],["venue","ތަން","Venue"]];
const dpAdd=(d,n)=>{const x=new Date(d+"T00:00:00");x.setDate(x.getDate()+n);return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,"0")}-${String(x.getDate()).padStart(2,"0")}`;};
const dpT=t=>{const [h,m]=String(t||"0:0").split(":").map(Number);return `<span class="num" dir="ltr">${h%12||12}:${String(m).padStart(2,"0")} ${h>=12?"PM":"AM"}</span>`;};
async function dpLoad(d){DP.date=d||DP.date||todayMV();const want=DP.date;DP.busy=1;DP.err="";
  try{const r=await rpc("dayplan_get",{p_date:want});if(want===DP.date)DP.d=r;}catch(e){if(want===DP.date){DP.err=e.message;DP.d=null;}}
  if(want===DP.date){DP.busy=0;if(TAB==="dayplan")render();}}
function dpGo(d){if(!d||d===DP.date)return;DP.msg="";DP.d=null;dpLoad(d);render();}
function dpView(){if(!DP.date)dpLoad(todayMV());
  const D=DP.d,R=(D&&D.rows)||[],nav=(n,l,ic)=>`<button type="button" class="exb dpnv" data-dpday="${n}" aria-label="${l}">${ic}</button>`;
  const row=r=>`<div class="dprow"><button type="button" class="dpmain" data-dpedit="${r.id}"><span class="dptm">${dpT(r.start)}<i>–</i>${dpT(r.end)}</span><span class="dpinf"><b>${esc(NM(r.activity_dv,r.activity_en))}</b><small>${["grade","staff","venue"].map(k=>`<span>${esc(NM(r[k+"_dv"],r[k+"_en"])||"")}</span>`).join("")}</small></span></button>
    <button type="button" class="exb del" data-dpdel="${r.id}" aria-label="${TX("ފޮހެލާ","Delete")} ${esc(NM(r.activity_dv,r.activity_en))}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/></svg></button></div>`;
  const body=!D?(DP.err?`<div class="msg err">${esc(DP.err)}</div><button type="button" class="btn ghost" data-dpretry>${LG("އަލުން ބަލާ","Try Again")}</button>`:SKELI)
    :`<div class="exday dptb"><div class="dphd" aria-hidden="true"><span>${LG("ގަޑި","Time")}</span>${DPF.map(([,dv,en])=>`<span>${LG(dv,en)}</span>`).join("")}</div>${R.length?R.map(row).join(""):`<div class="empty">${LG("މި ދުވަހަށް ތާވަލެއް ނެތް","No schedule for this day")}${D.prev?`<br><button type="button" class="btn ghost dpcp" data-dpprev="${esc(D.prev)}">${LG("ކޮޕީކުރޭ:","Copy From")} ${dvDate(D.prev)}</button>`:""}</div>`}</div>`;
  return `<div class="card prq dpc"><div class="dptop"><div class="dpnav">${nav(-1,TX("ކުރީ ދުވަސް","Previous day"),ICB())}<label class="dpick"><span>${fullDate(DP.date)}</span>${IC("cal")}<input type="date" id="dpDate" value="${DP.date}" aria-label="${TX("ތާރީޚު","Date")}"></label>${nav(1,TX("ދެން އޮތް ދުވަސް","Next day"),ICF())}</div>
    <div class="dpbar"><button type="button" class="btn" data-dpnew ${D?"":"disabled"}>${IC("plus")} ${LG("ހަރަކާތެއް އިތުރުކުރޭ","Add Activity")}</button>${R.length?`<button type="button" class="btn ghost" data-dpcopy>${LG("މި ދުވަސް ކޮޕީކުރޭ","Copy This Day")}</button>`:""}<a class="btn ghost" href="/#schedule" target="_blank" rel="noopener">${LG("ވެބްސައިޓުން ބަލާ","View On Website")}</a></div></div>
    <div class="msg ${DP.msg?"ok":""}" role="status" aria-live="polite">${esc(DP.msg)}</div>${body}</div>`;}
function dpModal(title,body,foot,wide){rgClose();const m=document.createElement("div");m.id="rgModal";m.className="mdl";
  m.innerHTML=`<div class="mdlb" data-rcecancel></div><div class="mdlc prqf ${wide?"dpw":""}" role="dialog" aria-modal="true"><div class="mdlh"><b class="h">${title}</b><button type="button" class="mdlx" data-rcecancel aria-label="Close">${IC("x")}</button></div><div class="mdlbd">${body}</div>
   <div class="mdlf"><div class="msg" role="status" aria-live="polite" id="dpMsg"></div><button type="button" class="btn ghost" data-rcecancel>${LG("ކެންސަލް","Cancel")}</button>${foot}</div></div>`;
  document.body.appendChild(m);document.body.classList.add("mdl-open");}
function dpForm(id){const D=DP.d;if(!D)return;const r=id?D.rows.find(x=>x.id===id):{},last=D.rows[D.rows.length-1];if(!r)return;
  const s=r.start||(last?last.end:"07:00"),h=+s.slice(0,2),e=r.end||(h<23?String(h+1).padStart(2,"0")+s.slice(2):"23:55");
  const f=([k,dv,en])=>`<label><span>${LG(dv+" (ދިވެހިން)",en+" (Dhivehi)")}</span><input type="text" dir="rtl" lang="dv" maxlength="300" data-dp="${k}_dv" list="dpl_${k}" value="${esc(r[k+"_dv"]||"")}"></label><label><span>${LG(dv+" (އިނގިރޭސިން)",en+" (English)")}</span><input type="text" dir="ltr" lang="en" maxlength="300" data-dp="${k}_en" value="${esc(r[k+"_en"]||"")}"></label>`;
  dpModal(id?LG("ހަރަކާތް ބަދަލުކުރުން","Edit Activity"):LG("އާ ހަރަކާތެއް","New Activity"),
   `<div class="dpkb"><button type="button" class="exb" data-dpkb>${LG("ދިވެހި ކީބޯޑް:","Dhivehi Keyboard:")} <b>${dpKbL()}</b></button></div>
    <div class="prqg two dpg"><label class="w dpd"><span>${LG("ތާރީޚު","Date")}</span><input type="date" id="dpFd" value="${r.date||DP.date}"></label>
    <div class="dptf"><span>${LG("ފަށާ ގަޑި","Starts")}</span>${tSel("dpS",s,5)}</div><div class="dptf"><span>${LG("ނިމޭ ގަޑި","Ends")}</span>${tSel("dpE",e,5)}</div>${DPF.map(f).join("")}</div>
    ${DPF.map(([k])=>`<datalist id="dpl_${k}">${((D.lists||{})[k]||[]).map(x=>`<option value="${esc(x.dv)}">${esc(x.en||"")}</option>`).join("")}</datalist>`).join("")}`,
   `<button type="button" class="btn" data-dpsave="${id||""}">${LG("ސޭވްކުރޭ","Save Activity")}</button>`,1);}
function dpCopyForm(){dpModal(LG("މި ދުވަސް ކޮޕީކުރުން","Copy This Day"),
   `<p class="dpp">${fullDate(DP.date)}</p><div class="prqg two"><label class="w"><span>${LG("ކޮޕީކުރާ ތާރީޚު","Copy To")}</span><input type="date" id="dpTo" value="${dpAdd(DP.date,1)}"></label></div>`,
   `<button type="button" class="btn" data-dpcopygo>${LG("ކޮޕީކުރޭ","Copy Day")}</button>`);}
function dpErr(t){const m=$("#dpMsg");if(m){m.className="msg err";m.textContent=t;}else alert(t);}
async function dpRun(btn,fn){const old=btn.innerHTML;btn.disabled=true;btn.innerHTML=BUSY;try{await fn();}catch(e){dpErr(e.message);btn.disabled=false;btn.innerHTML=old;}}
function dpSave(btn){const p={id:btn.dataset.dpsave||null,date:$("#dpFd").value,start:tGet("dpS"),end:tGet("dpE")};
  document.querySelectorAll("#rgModal [data-dp]").forEach(i=>{p[i.dataset.dp]=i.value.trim();});
  if(!p.date)return dpErr(TX("ތާރީޚު ހޮވާ.","Choose the date."));if(!p.activity_dv&&!p.activity_en)return dpErr(TX("ހަރަކާތް ލިޔުއްވާ.","Write the activity."));
  if(p.end<=p.start)return dpErr(TX("ނިމޭ ގަޑި ވާންވާނީ ފަށާ ގަޑީގެ ފަހުން.","The finish time must be after the start time."));
  dpRun(btn,async()=>{await rpc("dayplan_save",{p});rgClose();DP.msg=TX("ސޭވްކުރެވިއްޖެ. މިހާރު ވެބްސައިޓުން ފެންނާނެ.","Saved. It now shows on the website.");DP.d=null;await dpLoad(p.date);});}
function dpCopy(btn,from,to){if(!to||to===from)return dpErr(TX("އެހެން ތާރީޚެއް ހޮވާ.","Choose a different date."));
  dpRun(btn,async()=>{const r=await rpc("dayplan_copy",{p_from:from,p_to:to});rgClose();DP.msg=TX(`${r.count} ހަރަކާތް ކޮޕީކުރެވިއްޖެ.`,`${r.count} ${r.count===1?"activity":"activities"} copied.`);DP.d=null;await dpLoad(to);});}
document.addEventListener("click",async e=>{const t=e.target;if(!t.closest)return;let b;
  if(b=t.closest("[data-dpday]")){dpGo(dpAdd(DP.date,+b.dataset.dpday));return;}
  if(t.closest("[data-dpretry]")){DP.err="";dpLoad();render();return;}
  if(t.closest("[data-dpnew]")){dpForm("");return;}
  if(b=t.closest("[data-dpedit]")){dpForm(b.dataset.dpedit);return;}
  if(b=t.closest("[data-dpsave]")){dpSave(b);return;}
  if(t.closest("[data-dpcopy]")){dpCopyForm();return;}
  if(b=t.closest("[data-dpcopygo]")){dpCopy(b,DP.date,$("#dpTo").value);return;}
  if(b=t.closest("[data-dpprev]")){dpCopy(b,b.dataset.dpprev,DP.date);return;}
  if(b=t.closest("[data-dpkb]")){DPKB=!DPKB;try{localStorage.setItem("thaanaKb",DPKB?"1":"0")}catch(_){}b.querySelector("b").innerHTML=dpKbL();return;}
  if(b=t.closest("[data-dpdel]")){if(!(await uiAsk(TX("މި ހަރަކާތް ތާވަލުން ފޮހެލަންތޯ؟","Delete this activity from the schedule?"),TX("ހަރަކާތް ފޮހެލާ","Delete Activity"))))return;
    dpRun(b,async()=>{await rpc("dayplan_delete",{p_id:b.dataset.dpdel});DP.msg=TX("ފޮހެލެވިއްޖެ.","Activity deleted.");await dpLoad();});return;}
  if(t.closest('[data-tab="dayplan"]')&&DP.date){DP.msg="";dpLoad();}});
document.addEventListener("change",e=>{const t=e.target;if(t.id==="dpDate"){dpGo(t.value);return;}
  /* a known Dhivehi name brings its English name with it */
  if(t.dataset&&/_dv$/.test(t.dataset.dp||"")){const k=t.dataset.dp.slice(0,-3),x=(((DP.d||{}).lists||{})[k]||[]).find(o=>o.dv===t.value.trim()),en=document.querySelector(`#rgModal [data-dp="${k}_en"]`);if(x&&x.en&&en&&!en.value.trim())en.value=x.en;}});
/* typing Dhivehi on an English keyboard (same layout as the website admin) */
const DPTK={q:"ް",w:"އ",e:"ެ",r:"ރ",t:"ތ",y:"ޔ",u:"ު",i:"ި",o:"ޮ",p:"ޕ",a:"ަ",s:"ސ",d:"ދ",f:"ފ",g:"ގ",h:"ހ",j:"ޖ",k:"ކ",l:"ލ",z:"ޒ",x:"×",c:"ޗ",v:"ވ",b:"ބ",n:"ނ",m:"މ",
 Q:"ޤ",W:"ޢ",E:"ޭ",R:"ޜ",T:"ޓ",Y:"ޠ",U:"ޫ",I:"ީ",O:"ޯ",P:"÷",A:"ާ",S:"ށ",D:"ޑ",F:"ﷲ",G:"ޣ",H:"ޙ",J:"ޛ",K:"ޚ",L:"ޅ",Z:"ޡ",X:"ޘ",C:"ޝ",V:"ޥ",B:"ޞ",N:"ޏ",M:"ޟ",",":"،",";":"؛","?":"؟"};
let DPKB=(()=>{try{const v=localStorage.getItem("thaanaKb");if(v)return v==="1"}catch(e){}return matchMedia("(pointer:fine)").matches})();
const dpKbL=()=>DPKB?LG("ހުޅުވިފައި","On"):LG("ނިއްވާފައި","Off");
document.addEventListener("keydown",e=>{const el=e.target;if(!DPKB||!el.matches||!el.matches('#rgModal input[data-dp$="_dv"]')||e.ctrlKey||e.metaKey||e.altKey||e.key.length!==1||!DPTK[e.key])return;
  e.preventDefault();if(!document.execCommand("insertText",false,DPTK[e.key])){el.setRangeText(DPTK[e.key],el.selectionStart,el.selectionEnd,"end");el.dispatchEvent(new Event("input",{bubbles:true}));}});
