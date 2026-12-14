/* ===== Coordination meetings (Classes → Coordination Meeting) ===== */
const CRD={loaded:0,busy:0,err:"",d:null,tab:"all",q:"",fs:"",msg:"",lim:40,tp:[]};
const CRST={pending:["އެޕްރޫވަލަށް","Pending Approval","pd"],approved:["އެޕްރޫވްކުރެވިފައި","Approved","ok"],returned:["މުރާޖަޢާއަށް ރައްދުކުރެވިފައި","Returned for Review","no"]};
const crD=d=>{try{return new Date(d+"T00:00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"});}catch(e){return d;}};
const crT=t=>{try{return new Date(t).toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",timeZone:"Indian/Maldives"});}catch(e){return "";}};
async function crLoad(){if(CRD.busy)return;CRD.busy=1;CRD.err="";try{CRD.d=await rpc("coord_list");}catch(e){CRD.err=e.message;}CRD.busy=0;if(TAB==="coord")render();}
function crBase(){const R=(CRD.d&&CRD.d.rows)||[],q=CRD.q.trim().toLowerCase();let L=R;
  if(CRD.fs)L=L.filter(r=>r.chaired_by===CRD.fs||(r.attendance||[]).some(a=>a.name===CRD.fs));
  if(q)L=L.filter(r=>[r.grade,"week "+r.week,r.chaired_by,r.meeting_no,r.date,crD(r.date),(r.topics||[]).map(t=>t.subject).join(" ")].join(" ").toLowerCase().includes(q));
  return L;}
function crView(){if(!CRD.loaded){CRD.loaded=1;crLoad();}
  const D=CRD.d;
  if(!D)return `<div class="card">${CRD.err?`<div class="msg err">${esc(CRD.err)}</div><button type="button" class="btn ghost" data-crretry>${LG("އަލުން ބަލާ","Try Again")}</button>`:`<div class="dbig muted">${LG("ލޯޑުކުރަނީ…","Loading…")}</div>`}</div>`;
  const F=crBase(),n=k=>F.filter(r=>r.status===k).length,L=CRD.tab==="all"?F:F.filter(r=>r.status===CRD.tab),S=L.slice(0,CRD.lim),pct=F.length?Math.round(n("approved")/F.length*100):0;
  const seg=(k,l,v,c)=>`<button type="button" data-crtab="${k}" class="exseg ${c} ${CRD.tab===k?"on":""}" aria-pressed="${CRD.tab===k}"><small>${l}</small><b class="num">${v}</b></button>`;
  const names=[...new Set(D.rows.map(r=>r.chaired_by).concat(D.teachers||[]))].sort();
  const row=r=>{const s=CRST[r.status]||CRST.pending;return `<tr data-cropen="${r.id}" tabindex="0"><td data-l="${LANG==="en"?"Grade":"ގްރޭޑް"}"><b>${esc(r.grade)}</b></td><td data-l="${LANG==="en"?"Date":"ތާރީޚު"}" class="num">${crD(r.date)}</td><td data-l="${LANG==="en"?"Week":"ހަފްތާ"}" class="num">${esc(r.week)}</td><td data-l="${LANG==="en"?"Chaired By":"ރިޔާސަތު"}">${esc(r.chaired_by)}</td><td data-l="${LANG==="en"?"Meeting No":"ބައްދަލުވުން ނަންބަރު"}" class="num">${esc(r.meeting_no)}</td><td data-l="${LANG==="en"?"Approval":"އެޕްރޫވަލް"}"><span class="prqch ${s[2]}">${LG(s[0],s[1])}</span></td><td class="crgo"><span>${LG("ތަފްސީލު","Details")} →</span></td></tr>`;};
  return `<div class="card prq exl"><div class="prqh"><div><h2>${LG("ކޯޑިނޭޝަން ބައްދަލުވުން","Coordination Meeting")}</h2><small>${LG("ބައްދަލުވުމުގެ ހާޒިރީއާއި މާއްދާތަކުގެ މަޝްވަރާގެ ރެކޯޑު. ހުށަހަޅާ ޕްލޭން ލޮކްވާނެ؛ ޕްރިންސިޕަލްއަށް އެޕްރޫވްކުރެވޭނެ ނުވަތަ މުރާޖަޢާއަށް ރައްދުކުރެވޭނެ.","Meeting attendance and subject discussion records. Submitted plans are locked; the principal can approve or return them for review.")}</small></div>
      <div class="prqb"><button type="button" class="btn" data-crnew>+ ${LG("އާ ބައްދަލުވުމެއް","New Meeting")}</button></div></div>
    ${CRD.err?`<div class="msg err">${esc(CRD.err)}</div>`:""}${CRD.msg?`<div class="msg ok">${esc(CRD.msg)}</div>`:""}
    <div class="exsegs cr4" role="group">${seg("all",LG("ޖުމްލަ","Total"),F.length,"")}${seg("pending",LG("އެޕްރޫވަލަށް","Pending Approval"),n("pending"),"pd")}${seg("approved",LG("އެޕްރޫވްކުރި","Approved"),n("approved"),"ok")}${seg("returned",LG("ރައްދުކުރި","Returned for Review"),n("returned"),"rt")}</div>
    <div class="crbar" title="${pct}%"><i style="width:${pct}%"></i></div>
    <div class="exfl"><input type="search" id="crQ" class="prqq" value="${esc(CRD.q)}" placeholder="${LANG==="en"?"Search Grade, Week, Chairperson or Subject":"ގްރޭޑް، ހަފްތާ، ރިޔާސަތު ނުވަތަ މާއްދާ ހޯދާ"}">
      ${D.me.all?`<select id="crFS" aria-label="Staff"><option value="">${LANG==="en"?"All Staff":"ހުރިހާ މުވައްޒަފުން"}</option>${names.map(t=>`<option value="${esc(t)}"${CRD.fs===t?" selected":""}>${esc(t)}</option>`).join("")}</select>`:""}</div>
    <small class="prqcnt"><span class="num">${L.length}</span> ${LG("ބައްދަލުވުން","Meetings")}</small>
    ${S.length?`<div class="crtw"><table class="crt crd"><thead><tr><th>${LG("ގްރޭޑް","Grade")}</th><th>${LG("ތާރީޚު","Date")}</th><th>${LG("ހަފްތާ","Week")}</th><th>${LG("ރިޔާސަތު","Chaired By")}</th><th>${LG("ބައްދަލުވުން ނަންބަރު","Meeting No")}</th><th>${LG("އެޕްރޫވަލް","Approval")}</th><th></th></tr></thead><tbody>${S.map(row).join("")}</tbody></table></div>`:`<div class="empty">${LG("ބައްދަލުވުމެއް ނެތް","No Meetings Here")}</div>`}
    ${L.length>CRD.lim?`<button type="button" class="btn ghost exmore" data-crmore>${LG("އިތުރަށް ދައްކާ","Show More")} <span class="num">(${L.length-CRD.lim})</span></button>`:""}</div>`;}
function crDetails(id){const D=CRD.d,r=D&&D.rows.find(x=>x.id===id);if(!r)return;const s=CRST[r.status]||CRST.pending,A=r.attendance||[],P=A.filter(a=>a.status==="present"),Ab=A.filter(a=>a.status==="absent"),NP=()=>LG("ނެތް","None");
  const f=(l,v,w)=>`<div class="${w?"w":""}"><small>${l}</small><div>${v}</div></div>`,nl=a=>a.length?`<div class="exsl">${a.map(x=>`<span>${esc(x.name)}</span>`).join("")}</div>`:NP();
  const canEdit=r.status==="returned"&&(r.mine||D.me.admin),canDel=D.me.admin||(r.mine&&r.status==="returned");
  rgClose();const m=document.createElement("div");m.id="rgModal";m.className="mdl";
  m.innerHTML=`<div class="mdlb" data-rcecancel></div><div class="mdlc prqf" role="dialog" aria-modal="true"><div class="mdlh"><div><b class="h">${LG("ކޯޑިނޭޝަން ބައްދަލުވުން","Coordination Meeting")}</b><small><span class="prqch ${s[2]}">${LG(s[0],s[1])}</span></small></div><button type="button" class="mdlx" data-rcecancel aria-label="Close">✕</button></div>
   <div class="mdlbd">${r.status==="returned"&&r.note?`<div class="prqw crret"><b>${LG("ޕްރިންސިޕަލްގެ ނޯޓް","Principal's note")}:</b> ${esc(r.note)}</div>`:""}
    <div class="exdt cr3">${f(LG("ގްރޭޑް","Grade"),esc(r.grade))}${f(LG("ތާރީޚު","Date"),`<span class="num">${crD(r.date)}</span>`)}${f(LG("ހަފްތާ","Week"),`<span class="num">${esc(r.week)}</span>`)}
     ${f(LG("ރިޔާސަތު","Chaired By"),esc(r.chaired_by))}${f(LG("ބައްދަލުވުން ނަންބަރު","Meeting No"),`<span class="num">${esc(r.meeting_no)}</span>`)}${f(LG("ހުށަހެޅީ","Submitted By"),esc(r.by||""))}
     ${f(`${LG("ހާޒިރުވި ޓީޗަރުން","Teachers Present")} (<span class="num">${P.length}</span>)`,nl(P))}${f(`${LG("ހާޒިރުނުވާ ޓީޗަރުން","Teachers Absent")} (<span class="num">${Ab.length}</span>)`,nl(Ab))}
     ${f(LG("އެޕްރޫވްކުރީ","Reviewed By"),r.reviewed_by?`${esc(r.reviewed_by)}${r.reviewed_at?` · <span class="num">${crT(r.reviewed_at)}</span>`:""}`:NP())}</div>
    <h4 class="prqs4">${LG("މަޝްވަރާކުރެވުނު ކަންކަން / ދިމާވި މައްސަލަތައް","Topics Discussed / Problems Raised")}</h4>
    ${(r.topics||[]).map(t=>`<div class="crtp"><b>${esc(t.subject)}</b><p dir="auto">${esc(t.text)}</p></div>`).join("")}</div>
   <div class="mdlf"><div class="msg" role="status" aria-live="polite"></div>
    ${canDel?`<button type="button" class="btn ghost backb" data-cract="delete" data-crid="${r.id}">${LG("ފޮހެލާ","Delete")}</button>`:""}
    ${canEdit?`<button type="button" class="btn" data-credit="${r.id}">${LG("ބަދަލުކޮށް އަލުން ހުށަހަޅާ","Edit and Resubmit")}</button>`:""}
    ${r.status==="pending"&&D.me.approve?`<button type="button" class="btn ghost backb" data-cract="return" data-crid="${r.id}">${LG("މުރާޖަޢާއަށް ރައްދުކުރޭ","Return for Review")}</button><button type="button" class="btn okb" data-cract="approve" data-crid="${r.id}">✓ ${LG("އެޕްރޫވް","Approve")}</button>`:""}
    ${!canEdit&&!(r.status==="pending"&&D.me.approve)?`<button type="button" class="btn ghost" data-rcecancel>${LG("ލައްޕާ","Close")}</button>`:""}</div></div>`;
  document.body.appendChild(m);document.body.classList.add("mdl-open");}
function crTopicsHtml(){return CRD.tp.map((t,i)=>`<div class="crtb"><label><span>${LG("މާއްދާ","Subject")} *</span><select data-crts="${i}"><option value="">${LANG==="en"?"Select Subject…":"މާއްދާ ހޮވާ…"}</option>${[...new Set(((CRD.d&&CRD.d.subjects)||[]).concat(t.subject?[t.subject]:[]))].map(x=>`<option value="${esc(x)}"${t.subject===x?" selected":""}>${esc(x)}</option>`).join("")}</select></label>
    <label><span>${LG("މަޝްވަރާކުރެވުނު ކަންކަން / ދިމާވި މައްސަލަތައް","Topics Discussed / Problems Raised")} *</span><textarea data-crtt="${i}" rows="4" maxlength="4000" dir="auto">${esc(t.text)}</textarea></label>
    ${CRD.tp.length>1?`<button type="button" class="lnk crrm" data-crtrm="${i}">${LG("މާއްދާ ނަގާ","Remove Subject")}</button>`:""}</div>`).join("");}
function crSum(){const P=[],A=[];document.querySelectorAll("[data-crat]").forEach(s=>{if(s.value==="present")P.push(s.dataset.crat);else if(s.value==="absent")A.push(s.dataset.crat);});
  const x=$("#crSum");if(x)x.innerHTML=`${LG("ހާޒިރުވި ޓީޗަރުން","Present teachers")} (<span class="num">${P.length}</span>): ${P.length?esc(P.join(", ")):LG("ނެތް","None")} · ${LG("ހާޒިރުނުވާ ޓީޗަރުން","Absent teachers")} (<span class="num">${A.length}</span>): ${A.length?esc(A.join(", ")):LG("ނެތް","None")}`;return {P,A};}
function crForm(id){const D=CRD.d;if(!D)return;const r=id?D.rows.find(x=>x.id===id):null,sel=LANG==="en"?"Select…":"ހޮވާ…",X=(d,e)=>LANG==="en"?e:d;
  CRD.tp=r?(r.topics||[]).map(t=>({subject:t.subject,text:t.text})):[{subject:"",text:""}];if(!CRD.tp.length)CRD.tp=[{subject:"",text:""}];
  const st={};if(r)(r.attendance||[]).forEach(a=>st[a.name]=a.status);
  const T=[...new Set((D.teachers||[]).concat(Object.keys(st)))].sort(),CH=[...new Set(T.concat(r?[r.chaired_by]:[]))].sort();
  rgClose();const m=document.createElement("div");m.id="rgModal";m.className="mdl";
  m.innerHTML=`<div class="mdlb" data-rcecancel></div><div class="mdlc prqf" role="dialog" aria-modal="true"><div class="mdlh"><b class="h">${LG("ކޯޑިނޭޝަން ބައްދަލުވުން","Coordination Meeting")}</b><button type="button" class="mdlx" data-rcecancel aria-label="Close">✕</button></div>
   <div class="mdlbd">${r&&r.note?`<div class="prqw crret"><b>${LG("ޕްރިންސިޕަލްގެ ނޯޓް","Principal's note")}:</b> ${esc(r.note)}</div>`:""}
    <div class="prqg" style="margin-top:12px">
     <label><span>${LG("ގްރޭޑް","Grade")} *</span><select id="crG"><option value="">${sel}</option>${(D.grades||[]).map(g=>`<option${r&&r.grade===g?" selected":""}>${esc(g)}</option>`).join("")}</select></label>
     <label><span>${LG("ތާރީޚު","Date")} *</span><input type="date" id="crDt" value="${r?r.date:D.today}"></label>
     <label><span>${LG("ހަފްތާ","Week")} *</span><input type="number" id="crW" min="1" max="60" inputmode="numeric" value="${r?esc(r.week):""}" placeholder="${X("ސްކޫލް ހަފްތާގެ ނަންބަރު","School week number")}"></label>
     <label><span>${LG("ރިޔާސަތު ބެލެހެއްޓީ","Chaired By")} *</span><select id="crCh"><option value="">${sel}</option>${CH.map(t=>`<option${r&&r.chaired_by===t?" selected":""}>${esc(t)}</option>`).join("")}</select></label>
     <label><span>${LG("ބައްދަލުވުން ނަންބަރު","Meeting No")} *</span><input type="text" id="crNo" maxlength="30" inputmode="numeric" value="${r?esc(r.meeting_no):""}"></label>
    </div>
    <h4 class="prqs4">${LG("ހާޒިރުވި / ނުވާ ޓީޗަރުން","Teachers Present / Absent")}</h4>
    <small class="prqhint">${LG("ބައިވެރިވާ ޓީޗަރުން ހާޒިރު ނުވަތަ ގެއްލުން ކަމަށް ފާހަގަކުރޭ. \"ނުހިމެނޭ\" ޓީޗަރުން ޕްލޭނުގައި ނުހިމެނޭނެ.","Mark participating teachers as Present or Absent. Teachers marked Not Included are left out of the submitted plan.")}</small>
    <div class="exros crat">${T.map(t=>`<div class="exr"><span>${esc(t)}</span><select data-crat="${esc(t)}" class="${st[t]||""}"><option value="">${X("ނުހިމެނޭ","Not Included")}</option><option value="present"${st[t]==="present"?" selected":""}>${X("ހާޒިރު","Present")}</option><option value="absent"${st[t]==="absent"?" selected":""}>${X("ގެއްލުން","Absent")}</option></select></div>`).join("")}</div>
    <div class="prqw" id="crSum" style="margin-top:12px"></div>
    <h4 class="prqs4">${LG("މަޝްވަރާކުރެވުނު ކަންކަން / ދިމާވި މައްސަލަތައް","Topics Discussed / Problems Raised")}</h4>
    <small class="prqhint">${LG("ކޮންމެ މާއްދާއަކަށް ތަފްސީލު ދެއްވާ.","Give details for each subject.")}</small>
    <div id="crTp">${crTopicsHtml()}</div>
    <button type="button" class="btn ghost sm" data-crtadd>+ ${LG("މާއްދާއެއް އިތުރުކުރޭ","Add Subject Discussion")}</button>
    <div class="prqw" style="margin-top:14px">${LG("ސޭވްކުރުމަށްފަހު ޕްރިންސިޕަލްގެ އެޕްރޫވަލް ބޭނުންވާނެ. ހުށަހެޅުމުން ޕްލޭން ލޮކްވާނެ.","Principal approval is required after saving. Submitting locks the plan.")}</div></div>
   <div class="mdlf"><div class="msg" role="status" aria-live="polite" id="crMsg"></div><button type="button" class="btn" data-crsave="${r?r.id:""}">${LG("ބައްދަލުވުމުގެ ޕްލޭން ހުށަހަޅާ","Submit Meeting Plan")}</button></div></div>`;
  document.body.appendChild(m);document.body.classList.add("mdl-open");crSum();}
async function crSave(btn){const msg=$("#crMsg"),er=t=>{msg.className="msg err";msg.textContent=t;},v=id=>($("#"+id)||{}).value||"",{P,A}=crSum();
  if(!v("crG"))return er(LANG==="en"?"Choose the grade.":"ގްރޭޑް ހޮވާ.");if(!v("crDt"))return er(LANG==="en"?"Choose the date.":"ތާރީޚު ހޮވާ.");
  if(!(+v("crW")>=1))return er(LANG==="en"?"Enter the school week number.":"ހަފްތާގެ ނަންބަރު ލިޔޭ.");if(!v("crCh"))return er(LANG==="en"?"Choose who chaired the meeting.":"ރިޔާސަތު ބެލެހެއްޓި ފަރާތް ހޮވާ.");
  if(!v("crNo").trim())return er(LANG==="en"?"Enter the meeting number.":"ބައްދަލުވުން ނަންބަރު ލިޔޭ.");if(!P.length)return er(LANG==="en"?"Mark at least one teacher present.":"މަދުވެގެން އެއް ޓީޗަރަކު ހާޒިރު ކަމަށް ފާހަގަކުރޭ.");
  const tp=CRD.tp.map(t=>({subject:t.subject.trim(),text:t.text.trim()})).filter(t=>t.subject||t.text);
  if(!tp.length||tp.some(t=>!t.subject||!t.text))return er(LANG==="en"?"Each subject needs its name and the topics discussed.":"ކޮންމެ މާއްދާއެއްގެ ނަމާއި މަޝްވަރާކުރެވުނު ކަންކަން ލިޔޭ.");
  const old=btn.innerHTML;btn.disabled=true;btn.innerHTML="…";
  try{await rpc("coord_save",{p:{id:btn.dataset.crsave||null,grade:v("crG"),date:v("crDt"),week:+v("crW"),chaired_by:v("crCh"),meeting_no:v("crNo").trim(),attendance:P.map(n=>({name:n,status:"present"})).concat(A.map(n=>({name:n,status:"absent"}))),topics:tp}});
    rgClose();CRD.msg=LANG==="en"?"Meeting plan submitted for the principal's approval.":"ބައްދަލުވުމުގެ ޕްލޭން ޕްރިންސިޕަލްގެ އެޕްރޫވަލަށް ހުށަހެޅިއްޖެ.";CRD.tab="all";await crLoad();render();}
  catch(e){er(e.message);btn.disabled=false;btn.innerHTML=old;}}
async function crAct(btn){const a=btn.dataset.cract,id=+btn.dataset.crid;let note=null;
  if(a==="return"){note=prompt(LANG==="en"?"What needs to change?":"ބަދަލުކުރަންޖެހޭ ކަންކަން؟");if(note===null)return;if(!note.trim())return alert(LANG==="en"?"Please write what needs to change.":"ބަދަލުކުރަންޖެހޭ ކަންކަން ލިޔުއްވާ.");}
  if(a==="delete"&&!confirm(LANG==="en"?"Delete this meeting record?":"މި ބައްދަލުވުމުގެ ރެކޯޑު ފޮހެލަންވީތަ؟"))return;
  btn.disabled=true;CRD.msg="";try{await rpc("coord_review",{p_id:id,p_action:a,p_note:note});rgClose();await crLoad();}catch(e){alert(e.message);btn.disabled=false;}render();}
document.addEventListener("click",e=>{const t=e.target;if(!t.closest)return;let b;
  if(t.closest('[data-tab="coord"]')&&CRD.loaded){CRD.msg="";crLoad();}
  if(b=t.closest("[data-crnew]")){crForm(null);return;}
  if(b=t.closest("[data-crretry]")){crLoad();render();return;}
  if(b=t.closest("[data-crtab]")){CRD.tab=b.dataset.crtab;CRD.lim=40;render();return;}
  if(b=t.closest("[data-crmore]")){CRD.lim+=60;render();return;}
  if(b=t.closest("[data-cract]")){crAct(b);return;}
  if(b=t.closest("[data-credit]")){crForm(+b.dataset.credit);return;}
  if(b=t.closest("[data-crtadd]")){CRD.tp.push({subject:"",text:""});$("#crTp").innerHTML=crTopicsHtml();return;}
  if(b=t.closest("[data-crtrm]")){CRD.tp.splice(+b.dataset.crtrm,1);$("#crTp").innerHTML=crTopicsHtml();return;}
  if(b=t.closest("[data-crsave]")){crSave(b);return;}
  if(b=t.closest("[data-cropen]")){crDetails(+b.dataset.cropen);return;}});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.matches&&e.target.matches("tr[data-cropen]"))crDetails(+e.target.dataset.cropen);});
document.addEventListener("change",e=>{const t=e.target;if(t.dataset&&t.dataset.crat!==undefined){t.className=t.value;crSum();}
  if(t.id==="crFS"){CRD.fs=t.value;CRD.lim=40;render();}});
document.addEventListener("input",e=>{const t=e.target;if(!t.dataset)return;
  if(t.dataset.crts!==undefined)CRD.tp[+t.dataset.crts].subject=t.value;if(t.dataset.crtt!==undefined)CRD.tp[+t.dataset.crtt].text=t.value;
  if(t.id==="crQ"){CRD.q=t.value;CRD.lim=40;clearTimeout(CRD.qt);CRD.qt=setTimeout(()=>{render();const q=$("#crQ");if(q){q.focus();q.setSelectionRange(q.value.length,q.value.length);}},250);}});
