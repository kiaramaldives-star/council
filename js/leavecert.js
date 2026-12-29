/* ===== Leaving certificate applications (Office → Leaving Certificates): sent from /leaving-certificate on the website ===== */
const LCA={loaded:0,busy:0,err:"",d:null,tab:"open",q:"",msg:""};
const LCST={new:["އާ","New","pd"],processing:["މަސައްކަތް ކުރަމުން","Processing","ap"],ready:["ނަގަން ތައްޔާރު","Ready To Collect","ok"],issued:["ދޫކުރެވިފައި","Issued","ok"],rejected:["ރިޖެކްޓްކުރެވިފައި","Rejected","no"]};
const LCRQ={completed:["ކިޔެވުން ނިންމުން","Completed Studies"],lost:["ގެއްލިގެން / އަލުން ހޯދަން","Lost / Replacement Request"]};
const lcD=d=>{if(!d)return "";try{return new Date(d+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});}catch(e){return d;}};
const lcT=t=>{try{return new Date(t).toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",timeZone:"Indian/Maldives"});}catch(e){return "";}};
const lcOpen=r=>r.status==="new"||r.status==="processing"||r.status==="ready";
async function lcLoad(){if(LCA.busy)return;LCA.busy=1;LCA.err="";try{LCA.d=await rpc("lc_list");}catch(e){LCA.err=e.message;}LCA.busy=0;if(TAB==="leavecert")render();}
function lcRows(tab,q){const R=(LCA.d&&LCA.d.rows)||[];let L=tab==="open"?R.filter(lcOpen):tab==="all"?R:R.filter(r=>r.status===tab);
  q=(q||"").trim().toLowerCase();if(q)L=L.filter(r=>[r.ref,r.full_name,r.id_card,r.index_no,r.phone,r.last_class].join(" ").toLowerCase().includes(q));return L;}
function lcCard(r){const s=LCST[r.status]||LCST.new,rq=LCRQ[r.reason_request]||LCRQ.completed;
  return `<button type="button" class="prqc lcc" data-lcopen="${r.id}"><div class="prqm"><div class="prqd"><small>${LG("ހުށަހެޅި ތާރީޚު","Applied")}</small><b class="num">${lcD(String(r.created_at).slice(0,10))}</b></div>
    <div class="prqi"><b>${esc(r.full_name)}</b><small><span class="num">${esc(r.ref||"")}</span> · ${esc(r.last_class||"")} · <span class="num">${esc(r.id_card)}</span></small>
      <small class="prqs">${LG(rq[0],rq[1])} · <span class="num">${esc(r.phone)}</span></small>${r.note?`<p class="prqn">${LG("ނޯޓް","Note")}: ${esc(r.note)}</p>`:""}</div>
    <div class="prqx"><span class="prqch ${s[2]}">${LG(s[0],s[1])}</span></div></div></button>`;}
function lcView(){if(!LCA.loaded){LCA.loaded=1;lcLoad();}
  const D=LCA.d;
  if(!D)return `<div class="card">${LCA.err?`<div class="msg err">${esc(LCA.err)}</div><button type="button" class="btn ghost" data-lcretry>${LG("އަލުން ބަލާ","Try Again")}</button>`:SKELI}</div>`;
  const L=lcRows(LCA.tab,LCA.q),tabs=[["open","ނުނިމި ހުރި","Open"],["new","އާ","New"],["processing","މަސައްކަތް ކުރަމުން","Processing"],["ready","ނަގަން ތައްޔާރު","Ready To Collect"],["issued","ދޫކުރެވިފައި","Issued"],["rejected","ރިޖެކްޓްކުރެވިފައި","Rejected"],["all","ހުރިހާ","All"]];
  return `<div class="card prq"><div class="prqh"><div><h2 class="srh">${LG("ލީވިންގ ސެޓްފިކެޓް","Leaving Certificates")}</h2></div>
      <div class="prqb"><a class="btn ghost" href="/leaving-certificate" target="_blank" rel="noopener">${LG("ފޯމު ހުޅުވާ","Open The Form")}</a></div></div>
    ${LCA.err?`<div class="msg err">${esc(LCA.err)}</div>`:""}<div class="msg ${LCA.msg?"ok":""}" role="status" aria-live="polite">${esc(LCA.msg)}</div>
    <div class="prqtabs">${tabs.map(t=>`<button type="button" data-lctab="${t[0]}" class="${LCA.tab===t[0]?"on":""}">${LG(t[1],t[2])} <span class="num">${lcRows(t[0],"").length}</span></button>`).join("")}</div>
    <input type="search" id="lcQ" class="prqq" value="${esc(LCA.q)}" aria-label="Search" placeholder="${LANG==="en"?"Search By Name, ID Card, Reference Or Phone":"ނަން، އައިޑީ ކާޑު، ރެފަރެންސް ނުވަތަ ފޯނުން ހޯދާ"}">
    <div class="prql">${L.map(lcCard).join("")||`<div class="empty">${LG("އެޕްލިކޭޝަނެއް ނެތް","No Applications Here")}</div>`}</div></div>`;}
function lcModal(id){const D=LCA.d,r=D&&D.rows.find(x=>String(x.id)===String(id));if(!r)return;const rq=LCRQ[r.reason_request]||LCRQ.completed,mg=D.me&&D.me.manage;
  const F=[["Reference No",r.ref],["Applied On",lcT(r.created_at)],["Reason For Request",rq[1]],["Full Name In English",r.full_name],["National Identity Card No",r.id_card],["Index No",r.index_no],["Mobile Number",r.phone],["Date Of Birth",lcD(r.dob)],
    ["Present Address",r.present_address],["Permanent Address",r.permanent_address],["Year Of Admission",r.year_admitted],["Grade Admitted",r.grade_admitted],["Last Class Attended",r.last_class],["Date Of Leaving",lcD(r.date_leaving)],["Reason For Leaving",r.reason_leaving,1],
    ["Special Position Or Ranks",r.positions,1],["Extracurricular Activities",r.activities,1],["Special Achievements",r.achievements,1]];
  rgClose();const m=document.createElement("div");m.id="rgModal";m.className="mdl";
  m.innerHTML=`<div class="mdlb" data-rcecancel></div><div class="mdlc prqf" role="dialog" aria-modal="true"><div class="mdlh"><b class="h">${esc(r.full_name)}</b><button type="button" class="mdlx" data-rcecancel aria-label="Close">${IC("x")}</button></div>
   <div class="mdlbd"><dl class="lcd" dir="ltr" lang="en">${F.map(([k,v,w])=>`<div class="${w?"w":""}"><dt>${k}</dt><dd>${v==null||v===""?"-":esc(v)}</dd></div>`).join("")}</dl>
    ${mg?`<div class="prqg two lcs"><label><span>${LG("ހާލަތު","Status")}</span><select id="lcS">${Object.keys(LCST).map(k=>`<option value="${k}" ${k===r.status?"selected":""}>${LANG==="en"?LCST[k][1]:LCST[k][0]}</option>`).join("")}</select></label>
      <label class="w"><span>${LG("އޮފީހުގެ ނޯޓް","Office Note")}</span><textarea id="lcN" rows="2" maxlength="500">${esc(r.note||"")}</textarea></label></div>`
     :`<p class="lcst">${LG("ހާލަތު","Status")}: <span class="prqch ${(LCST[r.status]||LCST.new)[2]}">${LG((LCST[r.status]||LCST.new)[0],(LCST[r.status]||LCST.new)[1])}</span>${r.note?` · ${esc(r.note)}`:""}</p>`}</div>
   <div class="mdlf"><div class="msg" role="status" aria-live="polite" id="lcMsg"></div><button type="button" class="btn ghost" data-rcecancel>${LG("ނިންމާ","Close")}</button>${mg?`<button type="button" class="btn" data-lcsave="${r.id}">${LG("ސޭވްކުރޭ","Save Status")}</button>`:""}</div></div>`;
  document.body.appendChild(m);document.body.classList.add("mdl-open");}
document.addEventListener("click",async e=>{const t=e.target;if(!t.closest)return;let b;
  if(b=t.closest("[data-lctab]")){LCA.tab=b.dataset.lctab;LCA.msg="";render();return;}
  if(t.closest("[data-lcretry]")){LCA.err="";lcLoad();render();return;}
  if(b=t.closest("[data-lcopen]")){lcModal(b.dataset.lcopen);return;}
  if(b=t.closest("[data-lcsave]")){const old=b.innerHTML;b.disabled=true;b.innerHTML=BUSY;
    try{await rpc("lc_set",{p_id:+b.dataset.lcsave,p_status:$("#lcS").value,p_note:$("#lcN").value});rgClose();LCA.msg=TX("ސޭވްކުރެވިއްޖެ.","Status saved.");await lcLoad();}
    catch(x){const m=$("#lcMsg");if(m){m.className="msg err";m.textContent=x.message;}b.disabled=false;b.innerHTML=old;}return;}
  if(t.closest('[data-tab="leavecert"]')&&LCA.loaded){LCA.msg="";lcLoad();}});
document.addEventListener("input",e=>{const t=e.target;if(t.id!=="lcQ")return;LCA.q=t.value;const l=document.querySelector(".prq .prql");
  if(l)l.innerHTML=lcRows(LCA.tab,LCA.q).map(lcCard).join("")||`<div class="empty">${LG("އެޕްލިކޭޝަނެއް ނެތް","No Applications Here")}</div>`;});
