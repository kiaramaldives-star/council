/* ===== Printing requests (Classes → Printing Requests) ===== */
const PRQ={loaded:0,busy:0,err:"",d:null,tab:"all",q:"",msg:""};
const PRG=["LKG","UKG","Grade 1","Grade 2","Grade 3","Grade 4","Grade 5","Grade 6","Grade 7","Grade 8","Grade 9","Grade 10","Grade 2&3"];
const PRS=["Business Studies","Creative Art","Dhivehi","English","Health & PE","Islam","Mathematics","Preschool","Quran","Science","Social Studies"];
const PRP=["A4","A3","A5","Legal","Letter"];
const PRST={pending:["ބަލަމުން","Pending Approval","pd"],approved:["އެޕްރޫވްކުރެވިފައި","Approved","ap"],printed:["ޕްރިންޓްކުރެވިފައި","Printed","ok"],rejected:["ރިޖެކްޓްކުރެވިފައި","Rejected","no"],cancelled:["ކެންސަލްކުރެވިފައި","Cancelled","cx"]};
const prCol=c=>c==="colour"?LG("ކުލަ","Colour"):LG("ކަޅު / ހުދު","Black & White");
const prD=d=>{try{return new Date(d+"T00:00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"});}catch(e){return d;}};
const prT=t=>{try{return new Date(t).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",timeZone:"Indian/Maldives"});}catch(e){return "";}};
async function prLoad(){if(PRQ.busy)return;PRQ.busy=1;PRQ.err="";try{PRQ.d=await rpc("print_list");}catch(e){PRQ.err=e.message;}PRQ.busy=0;if(TAB==="print")render();}
function prRows(){const D=PRQ.d,R=(D&&D.rows)||[],q=PRQ.q.trim().toLowerCase();
  let L=R;if(PRQ.tab==="today")L=R.filter(r=>r.date_needed===D.today&&r.status!=="cancelled"&&r.status!=="rejected");
  else if(PRQ.tab==="tomorrow"){const x=new Date(D.today+"T00:00:00Z");x.setUTCDate(x.getUTCDate()+1);const tm=x.toISOString().slice(0,10);L=R.filter(r=>r.date_needed===tm&&r.status!=="cancelled"&&r.status!=="rejected");}
  else if(PRQ.tab==="mine")L=R.filter(r=>r.mine);else if(PRQ.tab==="pending")L=R.filter(r=>r.status==="pending");
  if(q)L=L.filter(r=>[r.teacher,r.grade,r.subject,r.date_needed,r.comment,r.status,r.paper].join(" ").toLowerCase().includes(q));
  return L;}
function prCard(r){const D=PRQ.d,me=D.me,s=PRST[r.status]||PRST.pending;
  const acts=[r.file?`<button type="button" class="btn sm ghost" data-prpdf="${esc(r.file)}">${LG("PDF ބަލާ","View PDF")}</button>`:"",
    r.status==="pending"&&me.approve?`<button type="button" class="btn sm okb" data-pract="approve" data-prid="${r.id}">✓ ${LG("އެޕްރޫވް","Approve")}</button><button type="button" class="btn sm ghost backb" data-pract="reject" data-prid="${r.id}">${LG("ރިޖެކްޓް","Reject")}</button>`:"",
    r.status==="approved"&&me.print?`<button type="button" class="btn sm okb" data-pract="printed" data-prid="${r.id}">🖨 ${LG("ޕްރިންޓްކުރެވިއްޖެ","Mark Printed")}</button>`:"",
    r.status==="pending"&&r.mine?`<button type="button" class="btn sm ghost" data-pract="cancel" data-prid="${r.id}">${LG("ކެންސަލް","Cancel")}</button>`:""].join("");
  return `<div class="prqc ${s[2]}"><div class="prqm"><div class="prqd"><small>${LG("ބޭނުންވާ ތާރީޚު","Date Needed")}</small><b class="num">${prD(r.date_needed)}</b></div>
    <div class="prqi"><b>${esc(r.grade)} · ${esc(r.subject)}</b><small>${esc(NM(r.teacher_dv,r.teacher)||"")}</small>
      <small class="prqs"><span class="num">${r.copies}</span> ${LG("ކޮޕީ","Copies")} · ${esc(r.paper)} · ${prCol(r.color)}</small>
      ${r.comment?`<p>${esc(r.comment)}</p>`:""}${r.note?`<p class="prqn">${LG("ނޯޓް","Note")}: ${esc(r.note)}</p>`:""}
      <small class="prqt">${LG("ފޮނުވީ","Submitted")} ${prT(r.created_at)}${r.reviewed_by?` · ${r.status==="rejected"?LG("ރިޖެކްޓްކުރީ","Rejected By"):LG("އެޕްރޫވްކުރީ","Approved By")} ${esc(r.reviewed_by)}`:""}${r.printed_by?` · ${LG("ޕްރިންޓްކުރީ","Printed By")} ${esc(r.printed_by)}`:""}</small></div>
    <div class="prqx"><span class="prqch ${s[2]}">${LG(s[0],s[1])}</span>${r.late?`<span class="prqch late">${LG("ލަސްވެފައި","Late Submission")}</span>`:""}</div></div>
    ${acts?`<div class="prqa">${acts}</div>`:""}</div>`;}
function prView(){if(!PRQ.loaded){PRQ.loaded=1;prLoad();}
  const D=PRQ.d;
  if(!D)return `<div class="card">${PRQ.err?`<div class="msg err">${esc(PRQ.err)}</div><button type="button" class="btn ghost" data-prrefresh>${LG("އަލުން ބަލާ","Try Again")}</button>`:`<div class="dbig muted">${LG("ލޯޑުކުރަނީ…","Loading…")}</div>`}</div>`;
  const R=D.rows,live=R.filter(r=>r.status!=="cancelled"),n=k=>R.filter(r=>r.status===k).length,cp=live.filter(r=>r.status!=="rejected").reduce((a,r)=>a+(+r.copies||0),0),L=prRows();
  const st=(v,l,c)=>`<div class="prqst ${c||""}"><small>${l}</small><b class="num">${v}</b></div>`;
  const tabs=[["all","ހުރިހާ","All Requests"],["today","މިއަދުގެ ޕްރިންޓިންގ","Today's Printing"],["tomorrow","މާދަމާގެ ޕްރިންޓިންގ","Tomorrow's Printing"],["pending","ބަލަމުން","Pending"],["mine","އަހަރެންގެ","My Requests"]];
  return `<div class="card prq"><div class="prqh"><div><h2>${LG("ޕްރިންޓިންގ ރިކުއެސްޓް","Printing Requests")}</h2><small>${LG("ހުރިހާ މުވައްޒަފުންނަށް ރިކުއެސްޓްތައް ފެންނާނެ. PDF ފެންނާނީ ފޮނުވި ފަރާތަށާއި ޕްރިންޓްކުރާ ފަރާތްތަކަށް.","All staff can view requests. PDFs open for the requester and for those who approve or print.")}</small></div>
      <div class="prqb"><button type="button" class="btn" data-prnew>+ ${LG("އާ ޕްރިންޓިންގ ރިކުއެސްޓް","New Printing Request")}</button></div></div>
    ${PRQ.err?`<div class="msg err">${esc(PRQ.err)}</div>`:""}${PRQ.msg?`<div class="msg ok">${esc(PRQ.msg)}</div>`:""}
    <div class="prqsts">${st(live.length,LG("ޖުމްލަ","Total"))}${st(n("pending"),LG("ބަލަމުން","Pending"),"pd")}${st(n("approved"),LG("ޕްރިންޓަށް ތައްޔާރު","To Print"),"ap")}${st(n("printed"),LG("ޕްރިންޓްކުރި","Printed"),"ok")}${st(cp,LG("ކޮޕީ","Copies"))}</div>
    <div class="prqtabs">${tabs.map(t=>`<button type="button" data-prtab="${t[0]}" class="${PRQ.tab===t[0]?"on":""}">${LG(t[1],t[2])}</button>`).join("")}</div>
    <input type="search" id="prQ" class="prqq" value="${esc(PRQ.q)}" placeholder="${LANG==="en"?"Search by Teacher, Grade, Subject or Date":"ޓީޗަރު، ގްރޭޑް، މާއްދާ ނުވަތަ ތާރީޚުން ހޯދާ"}">
    <small class="prqcnt"><span class="num">${L.length}</span> ${LG("ރިކުއެސްޓް","Printing Requests")}</small>
    <div class="prql">${L.map(prCard).join("")||`<div class="empty">${LG("ރިކުއެސްޓެއް ނެތް","No Printing Requests Here")}</div>`}</div></div>`;}
function prModal(){const D=PRQ.d;if(!D)return;const t=D.today,o=(a,ph)=>`<option value="">${ph}</option>`+a.map(x=>`<option>${esc(x)}</option>`).join(""),sel=LANG==="en"?"Select…":"ހޮވާ…",X=(d,e)=>LANG==="en"?e:d;
  rgClose();const m=document.createElement("div");m.id="rgModal";m.className="mdl";
  m.innerHTML=`<div class="mdlb" data-rcecancel></div><div class="mdlc prqf" role="dialog" aria-modal="true"><div class="mdlh"><b class="h">${LG("އާ ޕްރިންޓިންގ ރިކުއެސްޓް","New Printing Request")}</b><button type="button" class="mdlx" data-rcecancel aria-label="Close">✕</button></div>
   <div class="mdlbd"><div class="prqw">${LG("ބޭނުންވާ ތާރީޚު ފެށުމުގެ (00:00) މަދުވެގެން 24 ގަޑިއިރު ކުރިން ފޮނުވާ. އާދީއްތަ ދުވަހުގެ ޕްރިންޓިންގއަށް ސުންގަޑިއަކީ ހޮނިހިރު 00:00. ފަހުން ފޮނުވާ ރިކުއެސްޓްތައް \"ލަސްވެފައި\" ގޮތުގައި އެޕްރޫވަލަށް ފޮނުވޭނެ.","Submit at least 24 hours before the start of Date Needed (00:00 Maldives time). For Sunday printing, the deadline is Saturday 00:00. Later requests are marked Late submission and still sent for approval.")}</div>
    <div class="prqg">
     <label><span>${LG("މިއަދުގެ ތާރީޚު","Today's Date")}</span><input type="text" value="${prD(t)}" readonly></label>
     <label><span>${LG("ގްރޭޑް","Grade")}</span><select id="prG">${o(PRG,sel)}</select></label>
     <label><span>${LG("ބޭނުންވާ ތާރީޚު","Date Needed")}</span><input type="date" id="prD" min="${t}"></label>
     <label><span>${LG("މާއްދާ","Subject")}</span><select id="prS">${o(PRS,sel)}</select></label>
     <label><span>${LG("ޓީޗަރު","Teacher")}</span><input type="text" value="${esc(D.me.name||"")}" readonly></label>
     <label><span>${LG("ބޭނުންވާ ކޮޕީގެ އަދަދު","No of Copies Needed")}</span><input type="number" id="prC" min="1" max="5000" inputmode="numeric"></label>
     <label><span>${LG("ކަރުދާހުގެ ސައިޒް","Paper Size")}</span><select id="prP">${PRP.map(x=>`<option>${x}</option>`).join("")}</select></label>
     <label><span>${LG("PDF އަޕްލޯޑް","Upload PDF")}</span><input type="file" id="prF" accept="application/pdf"><small>${LG("ހަމައެކަނި PDF · އެންމެ ބޮޑުވެގެން 10 MB","PDF only · Maximum 10 MB")}</small></label>
     <label><span>${LG("ބާވަތް","Type")}</span><select id="prK"><option value="">${X("ޕްރިންޓިންގގެ ބާވަތް ހޮވާ","Choose Printing Type")}</option><option value="bw">${X("ކަޅު / ހުދު","Black & White")}</option><option value="colour">${X("ކުލަ","Colour")}</option></select></label>
     <label class="w"><span>${LG("ކޮމެންޓް","Comment")}</span><textarea id="prM" rows="4" maxlength="1000"></textarea></label>
    </div><div class="prqlate" id="prLate" hidden>${LG("މި ރިކުއެސްޓް ފޮނުވޭނީ \"ލަސްވެފައި\" ގޮތުގައި.","This will be sent as a Late submission.")}</div></div>
   <div class="mdlf"><div class="msg" role="status" aria-live="polite" id="prMsg"></div><button type="button" class="btn" data-prsend>${LG("ޕްރިންޓިންގ ރިކުއެސްޓް ފޮނުވާ","Submit Printing Request")}</button></div></div>`;
  document.body.appendChild(m);document.body.classList.add("mdl-open");}
const prIsLate=d=>{const D=PRQ.d;if(!D||!d)return false;return (new Date(d+"T00:00:00")-new Date(D.today+"T00:00:00"))/864e5<2;};
async function prUpload(file){if(file.size>10485760)throw new Error(LANG==="en"?"The file is too big (max 10 MB).":"ފައިލް ވަރަށް ބޮޑު (އެންމެ ގިނަވެގެން 10 MB).");
  if(file.type!=="application/pdf")throw new Error(LANG==="en"?"Please upload a PDF file.":"PDF ފައިލެއް އަޕްލޯޑް ކުރައްވާ.");
  const path=`${await uid()}/${Date.now()}-${Math.random().toString(36).slice(2,8)}.pdf`;
  const r=await fetch(`${SB_URL}/storage/v1/object/print-docs/${path}`,{method:"POST",headers:{apikey:SB_KEY,Authorization:"Bearer "+await token(),"Content-Type":"application/pdf","x-upsert":"false"},body:file});
  if(!r.ok){let j={};try{j=await r.json();}catch(e){}throw new Error(j.message||(LANG==="en"?"The upload failed. Please try again.":"އަޕްލޯޑް ނުވި. އަލުން މަސައްކަތް ކުރައްވާ."));}
  return path;}
async function prPdf(path){const w=window.open("","_blank");try{const r=await fetch(`${SB_URL}/storage/v1/object/sign/print-docs/${path}`,{method:"POST",headers:{apikey:SB_KEY,Authorization:"Bearer "+await token(),"Content-Type":"application/json"},body:JSON.stringify({expiresIn:600})});
  const j=await r.json();if(!r.ok||!j.signedURL)throw new Error(j.message||"not found");const u=`${SB_URL}/storage/v1${j.signedURL}`;if(w)w.location=u;else location.href=u;}catch(e){if(w)w.close();alert((LANG==="en"?"Could not open the PDF: ":"PDF ހުޅުވޭނެ ނުވި: ")+e.message);}}
async function prSend(btn){const msg=$("#prMsg"),v=id=>($("#"+id)||{}).value||"",file=($("#prF").files||[])[0],er=t=>{msg.className="msg err";msg.textContent=t;};
  if(!v("prG"))return er(LANG==="en"?"Choose the grade.":"ގްރޭޑް ހޮވާ.");if(!v("prD"))return er(LANG==="en"?"Choose the date needed.":"ބޭނުންވާ ތާރީޚު ހޮވާ.");
  if(!v("prS"))return er(LANG==="en"?"Choose the subject.":"މާއްދާ ހޮވާ.");if(!(+v("prC")>=1))return er(LANG==="en"?"Enter the number of copies needed.":"ކޮޕީގެ އަދަދު ލިޔޭ.");
  if(!file)return er(LANG==="en"?"Please upload the PDF to print.":"ޕްރިންޓްކުރާ PDF އަޕްލޯޑް ކުރައްވާ.");if(!v("prK"))return er(LANG==="en"?"Choose the printing type.":"ޕްރިންޓިންގގެ ބާވަތް ހޮވާ.");
  const old=btn.innerHTML;btn.disabled=true;btn.innerHTML="…";msg.className="msg";msg.textContent=LANG==="en"?"Uploading…":"އަޕްލޯޑް ކުރަނީ…";
  try{const path=await prUpload(file);const r=await rpc("print_request",{p:{grade:v("prG"),subject:v("prS"),date_needed:v("prD"),copies:+v("prC"),paper:v("prP"),color:v("prK"),file:path,file_name:file.name,comment:v("prM")}});
    PRQ.msg=(LANG==="en"?"Printing request sent for approval.":"ޕްރިންޓިންގ ރިކުއެސްޓް އެޕްރޫވަލަށް ފޮނުވިއްޖެ.")+(r&&r.late?(LANG==="en"?" It is marked as a late submission.":" މިއީ ލަސްވެފައިވާ ރިކުއެސްޓެއް."):"");
    rgClose();PRQ.tab="mine";await prLoad();render();}
  catch(e){er(e.message);btn.disabled=false;btn.innerHTML=old;}}
async function prAct(btn){const a=btn.dataset.pract,id=+btn.dataset.prid;let note=null;
  if(a==="reject"){note=prompt(LANG==="en"?"Why is this request rejected?":"ރިޖެކްޓް ކުރާ ސަބަބު؟");if(note===null)return;if(!note.trim())return alert(LANG==="en"?"Please write the reason.":"ސަބަބު ލިޔުއްވާ.");}
  if(a==="cancel"&&!confirm(LANG==="en"?"Cancel this printing request?":"މި ރިކުއެސްޓް ކެންސަލް ކުރަންވީތަ؟"))return;
  btn.disabled=true;PRQ.msg="";try{await rpc("print_review",{p_id:id,p_action:a,p_note:note});await prLoad();}catch(e){alert(e.message);btn.disabled=false;}render();}
document.addEventListener("click",e=>{const t=e.target;if(!t.closest)return;let b;
  if(t.closest('[data-tab="print"]')&&PRQ.loaded){PRQ.msg="";prLoad();}
  if(b=t.closest("[data-prnew]")){prModal();return;}
  if(b=t.closest("[data-prrefresh]")){PRQ.msg="";prLoad();render();return;}
  if(b=t.closest("[data-prtab]")){PRQ.tab=b.dataset.prtab;render();return;}
  if(b=t.closest("[data-prpdf]")){prPdf(b.dataset.prpdf);return;}
  if(b=t.closest("[data-pract]")){prAct(b);return;}
  if(b=t.closest("[data-prsend]")){prSend(b);return;}});
document.addEventListener("input",e=>{const t=e.target;if(t.id==="prQ"){PRQ.q=t.value;clearTimeout(PRQ.qt);PRQ.qt=setTimeout(()=>{render();const q=$("#prQ");if(q){q.focus();q.setSelectionRange(q.value.length,q.value.length);}},250);}
  if(t.id==="prD"){const l=$("#prLate");if(l)l.hidden=!prIsLate(t.value);}});
document.addEventListener("change",e=>{if(e.target.id==="prD"){const l=$("#prLate");if(l)l.hidden=!prIsLate(e.target.value);}});
