/* ===== Activity calendar (Classes → Activity Calendar): the ހަރަކާތްތަކުގެ ކަލަންޑަރު page on the website =====
   Shares its form window, Dhivehi keyboard and row styles with js/dayplan.js */
const AC={loaded:0,busy:0,d:null,err:"",msg:"",yr:"",st:"all"};
const ACF=[["title","ހަރަކާތް","Activity"],["teacher","ޒިންމާދާރު ޓީޗަރު","Teacher In Charge"],["audience","ބައިވެރިވާނީ","Who Takes Part"]];
const ACT={event:["ހަރަކާތް","Event"],holiday:["ބަންދު","Holiday"],exam:["އިމްތިޙާން","Exam"]};
const ACS={done:["ކުރިއަށް ގެންގޮސްފައި","Done","ok"],miss:["ކުރިއަށް ނުގެންދެވޭ","Not Done","no"],now:["ކުރިއަށް ދަނީ","Ongoing","ap"],next:["ކުރިއަށް އޮތް","Upcoming",""]};
const acEnd=r=>r.end||r.date||"";
const acSt=r=>r.status==="done"?"done":acEnd(r)<AC.d.today?"miss":r.date<=AC.d.today?"now":"next";
const acD=s=>{const d=new Date(s+"T00:00:00");return LG(`<span class="num">${d.getDate()}</span> ${DVM[d.getMonth()]}`,`${d.getDate()} ${ENM[d.getMonth()]}`);};
async function acLoad(){if(AC.busy)return;AC.busy=1;AC.err="";try{AC.d=await rpc("actcal_get");}catch(e){AC.err=e.message;}AC.busy=0;if(TAB==="actcal")render();}
function acView(){if(!AC.loaded){AC.loaded=1;acLoad();}
  const D=AC.d;if(!D)return `<div class="card">${AC.err?`<div class="msg err">${esc(AC.err)}</div><button type="button" class="btn ghost" data-acretry>${LG("އަލުން ބަލާ","Try Again")}</button>`:SKELI}</div>`;
  const ty=D.today.slice(0,4),yrs=[...new Set(D.rows.map(r=>String(r.date).slice(0,4)).concat(ty,String(+ty+1)))].sort();if(!AC.yr)AC.yr=ty;
  const Y=D.rows.filter(r=>String(r.date).slice(0,4)===AC.yr),n=k=>Y.filter(r=>acSt(r)===k).length,L=AC.st==="all"?Y:AC.st==="next"?Y.filter(r=>["now","next"].includes(acSt(r))):Y.filter(r=>acSt(r)===AC.st);
  const seg=(k,l,c,v)=>`<button type="button" data-acst="${k}" class="exseg ${c} ${AC.st===k?"on":""}" aria-pressed="${AC.st===k}"><small>${l}</small><b class="num">${v}</b></button>`;
  const row=r=>{const s=acSt(r),S=ACS[s],tag=D.edit?"button":"div",nm=esc(NM(r.title_dv,r.title_en)||"");
    return `<div class="dprow"><${tag} ${D.edit?`type="button" data-acedit="${r.id}"`:""} class="dpmain acmain"><span class="dptm">${acD(r.date)}${acEnd(r)!==r.date?`<i>–</i>${acD(acEnd(r))}`:""}</span><span class="dpinf"><b>${nm}${r.type&&r.type!=="event"&&ACT[r.type]?` <em class="acty">${LG(...ACT[r.type])}</em>`:""}</b><small>${["teacher","audience"].map(k=>`<span>${esc(NM(r[k+"_dv"],r[k+"_en"])||"")}</span>`).join("")}</small></span><span class="prqch acs ${S[2]}">${LG(S[0],S[1])}</span></${tag}>
      ${D.edit?`<span class="acact">${s==="done"?`<button type="button" class="exb" data-acdone="${r.id}|0">${LG("އަނބުރާ","Undo")}</button>`:s!=="next"?`<button type="button" class="exb" data-acdone="${r.id}|1">${IC("check")} ${LG("ގެންގޮސްފި","Mark Done")}</button>`:""}<button type="button" class="exb del" data-acdel="${r.id}" aria-label="${TX("ފޮހެލާ","Delete")} ${nm}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/></svg></button></span>`:""}</div>`;};
  let body="",cm="";L.forEach(r=>{const k=String(r.date).slice(0,7);if(k!==cm){cm=k;const [y,m]=k.split("-").map(Number);body+=`<h3 class="acmh h">${LG(`${DVM[m-1]} <span class="num">${y}</span>`,new Date(y,m-1,1).toLocaleDateString("en-GB",{month:"long",year:"numeric"}))}</h3>`;}body+=row(r);});
  return `<div class="card prq dpc"><div class="dptop"><label class="acyr"><span>${LG("އަހަރު","Year")}</span><select id="acYr">${yrs.map(y=>`<option${y===AC.yr?" selected":""}>${y}</option>`).join("")}</select></label>
     <div class="dpbar">${D.edit?`<button type="button" class="btn" data-acnew>${IC("plus")} ${LG("ހަރަކާތެއް އިތުރުކުރޭ","Add Activity")}</button>`:""}<a class="btn ghost" href="/#activities" target="_blank" rel="noopener">${LG("ވެބްސައިޓުން ބަލާ","View On Website")}</a></div></div>
    <div class="exsegs cr4" role="group">${seg("all",LG("ހުރިހާ","All"),"",Y.length)}${seg("next",LG("ކުރިއަށް އޮތް","Upcoming"),"",n("next")+n("now"))}${seg("miss",LG("ނުގެންދެވޭ","Not Done"),"rt",n("miss"))}${seg("done",LG("ގެންގޮސްފައި","Done"),"ok",n("done"))}</div>
    <div class="msg ${AC.err?"err":AC.msg?"ok":""}" role="status" aria-live="polite">${esc(AC.err||AC.msg)}</div>
    <div class="exday dptb ${D.edit?"aced":""}"><div class="dphd achd" aria-hidden="true"><span>${LG("ތާރީޚު","Date")}</span>${ACF.map(([,dv,en])=>`<span>${LG(dv,en)}</span>`).join("")}<span>${LG("ހާލަތު","Status")}</span></div>${body||`<div class="empty">${LG("ހަރަކާތެއް ނެތް","No activities here")}</div>`}</div></div>`;}
function acForm(id){const D=AC.d;if(!D)return;const r=id?D.rows.find(x=>x.id===id):{type:"event"};if(!r)return;
  const f=([k,dv,en])=>`<label><span>${LG(dv+" (ދިވެހިން)",en+" (Dhivehi)")}</span><input type="text" dir="rtl" lang="dv" maxlength="300" data-dp="${k}_dv" list="acl_${k}" value="${esc(r[k+"_dv"]||"")}"></label><label><span>${LG(dv+" (އިނގިރޭސިން)",en+" (English)")}</span><input type="text" dir="ltr" lang="en" maxlength="300" data-dp="${k}_en" value="${esc(r[k+"_en"]||"")}"></label>`;
  dpModal(id?LG("ހަރަކާތް ބަދަލުކުރުން","Edit Activity"):LG("އާ ހަރަކާތެއް","New Activity"),
   `<div class="dpkb"><button type="button" class="exb" data-dpkb>${LG("ދިވެހި ކީބޯޑް:","Dhivehi Keyboard:")} <b>${dpKbL()}</b></button></div>
    <div class="prqg two dpg"><label class="dpd"><span>${LG("ފަށާ ތާރީޚު","Start Date")}</span><input type="date" id="acD1" value="${r.date||""}"></label><label class="dpd"><span>${LG("ނިމޭ ތާރީޚު (ބޭނުންނަމަ)","End Date (Optional)")}</span><input type="date" id="acD2" value="${acEnd(r)!==r.date?acEnd(r):""}"></label>
    <label class="dpd"><span>${LG("ބާވަތް","Type")}</span><select id="acTy">${Object.entries(ACT).map(([k,v])=>`<option value="${k}"${(r.type||"event")===k?" selected":""}>${LANG==="en"?v[1]:v[0]}</option>`).join("")}</select></label>${ACF.map(f).join("")}
    <label class="w prqck acck"><input type="checkbox" id="acDn"${r.status==="done"?" checked":""}><span>${LG("ހަރަކާތް ކުރިއަށް ގެންގޮސްފައި","This Activity Was Carried Out")}</span></label></div>
    ${ACF.map(([k])=>`<datalist id="acl_${k}">${((D.lists||{})[k]||[]).map(x=>`<option value="${esc(x.dv)}">${esc(x.en||"")}</option>`).join("")}</datalist>`).join("")}`,
   `<button type="button" class="btn" data-acsave="${id||""}">${LG("ސޭވްކުރޭ","Save Activity")}</button>`,1);}
function acSave(btn){const p={id:btn.dataset.acsave||null,date:$("#acD1").value,end:$("#acD2").value,type:$("#acTy").value,status:$("#acDn").checked?"done":""};
  document.querySelectorAll("#rgModal [data-dp]").forEach(i=>{p[i.dataset.dp]=i.value.trim();});
  if(!p.date)return dpErr(TX("ފަށާ ތާރީޚު ހޮވާ.","Choose the start date."));if(p.end&&p.end<p.date)return dpErr(TX("ނިމޭ ތާރީޚު އޮތީ ފަށާ ތާރީޚުގެ ކުރިން.","The end date is before the start date."));
  if(!p.title_dv&&!p.title_en)return dpErr(TX("ހަރަކާތުގެ ނަން ލިޔުއްވާ.","Write the name of the activity."));
  dpRun(btn,async()=>{await rpc("actcal_save",{p});rgClose();AC.yr=p.date.slice(0,4);AC.st="all";AC.msg=TX("ސޭވްކުރެވިއްޖެ. މިހާރު ވެބްސައިޓުން ފެންނާނެ.","Saved. It now shows on the website.");await acLoad();});}
document.addEventListener("click",async e=>{const t=e.target;if(!t.closest)return;let b;
  if(t.closest("[data-acretry]")){acLoad();render();return;}
  if(b=t.closest("[data-acst]")){AC.st=b.dataset.acst;AC.msg="";render();return;}
  if(t.closest("[data-acnew]")){acForm("");return;}
  if(b=t.closest("[data-acedit]")){acForm(b.dataset.acedit);return;}
  if(b=t.closest("[data-acsave]")){acSave(b);return;}
  if(b=t.closest("[data-acdone]")){const [id,v]=b.dataset.acdone.split("|");dpRun(b,async()=>{await rpc("actcal_done",{p_id:id,p_done:v==="1"});AC.msg=v==="1"?TX("ކުރިއަށް ގެންގޮސްފައިކަމަށް ފާހަގަކުރެވިއްޖެ.","Marked as done."):TX("ބަދަލުކުރެވިއްޖެ.","Changed back.");await acLoad();});return;}
  if(b=t.closest("[data-acdel]")){if(!(await uiAsk(TX("މި ހަރަކާތް ކަލަންޑަރުން ފޮހެލަންތޯ؟","Delete this activity from the calendar?"),TX("ހަރަކާތް ފޮހެލާ","Delete Activity"))))return;
    dpRun(b,async()=>{await rpc("actcal_delete",{p_id:b.dataset.acdel});AC.msg=TX("ފޮހެލެވިއްޖެ.","Activity deleted.");await acLoad();});return;}
  if(t.closest('[data-tab="actcal"]')&&AC.loaded){AC.msg="";acLoad();}});
document.addEventListener("change",e=>{const t=e.target;if(t.id==="acYr"){AC.yr=t.value;AC.msg="";render();return;}
  if(t.dataset&&/_dv$/.test(t.dataset.dp||"")&&/^acl_/.test(t.getAttribute("list")||"")){const k=t.dataset.dp.slice(0,-3),x=(((AC.d||{}).lists||{})[k]||[]).find(o=>o.dv===t.value.trim()),en=document.querySelector(`#rgModal [data-dp="${k}_en"]`);if(x&&x.en&&en&&!en.value.trim())en.value=x.en;}});
