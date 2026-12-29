/* ===== Online form applications (Office → Online Forms): sent from the Online Form pages on the website ===== */
const OFA={loaded:0,busy:0,err:"",d:null,tab:"open",form:"",q:"",msg:""};
const OFST={new:["އާ","New","pd"],processing:["މަސައްކަތް ކުރަމުން","Processing","ap"],ready:["ނަގަން ތައްޔާރު","Ready To Collect","ok"],issued:["ދޫކުރެވިފައި","Issued","ok"],rejected:["ރިޖެކްޓްކުރެވިފައި","Rejected","no"]};
const OFG=[["guardian_name","Parent / Guardian Full Name"],["phone","Parent / Guardian Phone Number"],["email","Parent / Guardian Email Address"]];
/* per form: Dhivehi name, English name, public address, [key, label, wide] in the order shown */
const OFF={
 leaving:["ލީވިންގ ސެޓްފިކެޓް","Leaving Certificate","/leaving-certificate",[["reason_request","Reason For Request"],["full_name","Full Name In English"],["id_card","National Identity Card No"],["index_no","Index No"],["phone","Mobile Number"],["dob","Date Of Birth"],["present_address","Present Address"],["permanent_address","Permanent Address"],["year_admitted","Year Of Admission"],["grade_admitted","Grade Admitted"],["last_class","Last Class Attended"],["date_leaving","Date Of Leaving"],["reason_leaving","Reason For Leaving",1],["positions","Special Position Or Ranks",1],["activities","Extracurricular Activities",1],["achievements","Special Achievements",1]]],
 attendance:["ހާޒިރީ ސެޓްފިކެޓް","Attendance Certificate","/attendance-certificate",[["full_name","Student Full Name"],["id_card","National ID / Index Number"],["grade_class","Grade And Class"],["period","Academic Year / Attendance Period"],["purpose","Purpose Of Attendance Certificate",1],["addressed_to","Certificate Addressed To"],["required_by","Required By Date"],...OFG]],
 reference:["ރެފަރެންސް ލެޓަރު","Reference Letter","/reference-letter",[["full_name","Student Full Name"],["id_card","National ID / Index Number"],["grade_class","Grade And Class"],["dob","Date Of Birth"],["purpose","Purpose Of Reference Letter",1],["addressed_to","Letter Addressed To"],["required_by","Required By Date"],["notes","Additional Notes",1],...OFG]]};
const OFRQ={completed:"Completed Studies",lost:"Lost / Replacement Request"};
const ofD=d=>{if(!d)return "";try{return new Date(d+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});}catch(e){return d;}};
const ofT=t=>{try{return new Date(t).toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",timeZone:"Indian/Maldives"});}catch(e){return "";}};
const ofOpen=r=>r.status==="new"||r.status==="processing"||r.status==="ready";
const ofVal=(r,k)=>{const v=k==="full_name"?r.student_name:k==="id_card"?r.id_no:k==="phone"?r.phone:(r.data||{})[k];return k==="reason_request"?(OFRQ[v]||v):/^(dob|date_leaving|required_by)$/.test(k)?ofD(v):v;};
async function ofLoad(){if(OFA.busy)return;OFA.busy=1;OFA.err="";try{OFA.d=await rpc("of_list");}catch(e){OFA.err=e.message;}OFA.busy=0;if(TAB==="oforms")render();}
function ofRows(tab,q,form){const R=(OFA.d&&OFA.d.rows)||[];let L=tab==="open"?R.filter(ofOpen):tab==="all"?R:R.filter(r=>r.status===tab);
  if(form)L=L.filter(r=>r.form===form);
  q=(q||"").trim().toLowerCase();if(q)L=L.filter(r=>[r.ref,r.student_name,r.id_no,r.phone,(r.data||{}).guardian_name].join(" ").toLowerCase().includes(q));return L;}
function ofCard(r){const s=OFST[r.status]||OFST.new,F=OFF[r.form]||OFF.leaving,d=r.data||{};
  return `<button type="button" class="prqc lcc" data-ofopen="${r.id}"><div class="prqm"><div class="prqd"><small>${LG("ހުށަހެޅި ތާރީޚު","Applied")}</small><b class="num">${ofD(String(r.created_at).slice(0,10))}</b></div>
    <div class="prqi"><b>${esc(r.student_name)}</b><small>${LG(F[0],F[1])} · <span class="num">${esc(r.ref||"")}</span></small>
      <small class="prqs">${esc(d.last_class||d.grade_class||"")} · <span class="num">${esc(r.id_no)}</span> · <span class="num">${esc(r.phone)}</span></small>${r.note?`<p class="prqn">${LG("ނޯޓް","Note")}: ${esc(r.note)}</p>`:""}</div>
    <div class="prqx"><span class="prqch ${s[2]}">${LG(s[0],s[1])}</span></div></div></button>`;}
const ofList=()=>ofRows(OFA.tab,OFA.q,OFA.form).map(ofCard).join("")||`<div class="empty">${LG("އެޕްލިކޭޝަނެއް ނެތް","No Applications Here")}</div>`;
function ofView(){if(!OFA.loaded){OFA.loaded=1;ofLoad();}
  const D=OFA.d;
  if(!D)return `<div class="card">${OFA.err?`<div class="msg err">${esc(OFA.err)}</div><button type="button" class="btn ghost" data-ofretry>${LG("އަލުން ބަލާ","Try Again")}</button>`:SKELI}</div>`;
  const tabs=[["open","ނުނިމި ހުރި","Open"],["new","އާ","New"],["processing","މަސައްކަތް ކުރަމުން","Processing"],["ready","ނަގަން ތައްޔާރު","Ready To Collect"],["issued","ދޫކުރެވިފައި","Issued"],["rejected","ރިޖެކްޓްކުރެވިފައި","Rejected"],["all","ހުރިހާ","All"]];
  return `<div class="card prq"><div class="prqh"><div><h2 class="srh">${LG("އޮންލައިން ފޯމު","Online Forms")}</h2></div>
      <div class="prqb"><a class="btn ghost" href="/#forms" target="_blank" rel="noopener">${LG("ވެބްސައިޓުން ބަލާ","View On Website")}</a></div></div>
    ${OFA.err?`<div class="msg err">${esc(OFA.err)}</div>`:""}<div class="msg ${OFA.msg?"ok":""}" role="status" aria-live="polite">${esc(OFA.msg)}</div>
    <div class="prqtabs">${tabs.map(t=>`<button type="button" data-oftab="${t[0]}" class="${OFA.tab===t[0]?"on":""}">${LG(t[1],t[2])} <span class="num">${ofRows(t[0],"",OFA.form).length}</span></button>`).join("")}</div>
    <div class="exfl"><select id="ofF" class="prqq ofsel" aria-label="${TX("ފޯމު","Form")}"><option value="">${TX("ހުރިހާ ފޯމެއް","All Forms")}</option>${Object.keys(OFF).map(k=>`<option value="${k}" ${OFA.form===k?"selected":""}>${LANG==="en"?OFF[k][1]:OFF[k][0]}</option>`).join("")}</select>
    <input type="search" id="ofQ" class="prqq" value="${esc(OFA.q)}" aria-label="Search" placeholder="${LANG==="en"?"Search By Name, ID, Reference Or Phone":"ނަން، އައިޑީ، ރެފަރެންސް ނުވަތަ ފޯނުން ހޯދާ"}"></div>
    <div class="prql">${ofList()}</div></div>`;}
function ofModal(id){const D=OFA.d,r=D&&D.rows.find(x=>String(x.id)===String(id));if(!r)return;const F=OFF[r.form]||OFF.leaving,mg=D.me&&D.me.manage,s=OFST[r.status]||OFST.new;
  const L=[["Form",F[1]],["Reference No",r.ref],["Applied On",ofT(r.created_at),1],...F[3].map(([k,l,w])=>[l,ofVal(r,k),w])];
  rgClose();const m=document.createElement("div");m.id="rgModal";m.className="mdl";
  m.innerHTML=`<div class="mdlb" data-rcecancel></div><div class="mdlc prqf" role="dialog" aria-modal="true"><div class="mdlh"><b class="h">${esc(r.student_name)}</b><button type="button" class="mdlx" data-rcecancel aria-label="Close">${IC("x")}</button></div>
   <div class="mdlbd"><dl class="lcd" dir="ltr" lang="en">${L.map(([k,v,w])=>`<div class="${w?"w":""}"><dt>${k}</dt><dd>${v==null||v===""?"-":esc(v)}</dd></div>`).join("")}</dl>
    ${mg?`<div class="prqg two lcs"><label><span>${LG("ހާލަތު","Status")}</span><select id="ofS">${Object.keys(OFST).map(k=>`<option value="${k}" ${k===r.status?"selected":""}>${LANG==="en"?OFST[k][1]:OFST[k][0]}</option>`).join("")}</select></label>
      <label class="w"><span>${LG("އޮފީހުގެ ނޯޓް","Office Note")}</span><textarea id="ofN" rows="2" maxlength="500">${esc(r.note||"")}</textarea></label></div>`
     :`<p class="lcst">${LG("ހާލަތު","Status")}: <span class="prqch ${s[2]}">${LG(s[0],s[1])}</span>${r.note?` · ${esc(r.note)}`:""}</p>`}</div>
   <div class="mdlf"><div class="msg" role="status" aria-live="polite" id="ofMsg"></div><button type="button" class="btn ghost" data-rcecancel>${LG("ނިންމާ","Close")}</button>${mg?`<button type="button" class="btn" data-ofsave="${r.id}">${LG("ސޭވްކުރޭ","Save Status")}</button>`:""}</div></div>`;
  document.body.appendChild(m);document.body.classList.add("mdl-open");}
document.addEventListener("click",async e=>{const t=e.target;if(!t.closest)return;let b;
  if(b=t.closest("[data-oftab]")){OFA.tab=b.dataset.oftab;OFA.msg="";render();return;}
  if(t.closest("[data-ofretry]")){OFA.err="";ofLoad();render();return;}
  if(b=t.closest("[data-ofopen]")){ofModal(b.dataset.ofopen);return;}
  if(b=t.closest("[data-ofsave]")){const old=b.innerHTML;b.disabled=true;b.innerHTML=BUSY;
    try{await rpc("of_set",{p_id:+b.dataset.ofsave,p_status:$("#ofS").value,p_note:$("#ofN").value});rgClose();OFA.msg=TX("ސޭވްކުރެވިއްޖެ.","Status saved.");await ofLoad();}
    catch(x){const m=$("#ofMsg");if(m){m.className="msg err";m.textContent=x.message;}b.disabled=false;b.innerHTML=old;}return;}
  if(t.closest('[data-tab="oforms"]')&&OFA.loaded){OFA.msg="";ofLoad();}});
document.addEventListener("input",e=>{const t=e.target;if(t.id!=="ofQ")return;OFA.q=t.value;const l=document.querySelector(".prq .prql");if(l)l.innerHTML=ofList();});
document.addEventListener("change",e=>{if(e.target.id==="ofF"){OFA.form=e.target.value;render();}});
