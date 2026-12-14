/* ===== Book handover (Classes → Book Handover): book list per grade, received counts, printable sheet per student ===== */
const BH={loaded:0,busy:0,err:"",msg:"",d:null,g:"",rc:{}};
const bhX=(d,e)=>LANG==="en"?e:d;
async function bhLoad(y){if(BH.busy)return;BH.busy=1;BH.err="";try{BH.d=await rpc("bh_list",{p_year:y||(BH.d&&BH.d.year)||null});BH.rc={};}catch(e){BH.err=e.message;}BH.busy=0;if(TAB==="bookhand")render();}
/* status of one book for a class of n students: [key, dv, en] */
function bhStat(it,n){const r=+it.received||0,a=+it.approved||0;
  if(n&&a<n)return r>0?["cc","ކްލާހުގެ ކޮޕީ","Class Copy ("+r+")"]:["pd","ނުލިބޭ","Pending"];
  if(r<=0)return ["pd","ނުލިބޭ","Pending"];if(!n||r>=n)return ["ok","ލިބިފައި","Received"];return ["pt","ބައެއް ލިބިފައި","Partly Received ("+r+")"];}
function bhGrade(){const D=BH.d,G=(D&&D.grades)||[];if(!G.length)return null;return G.find(x=>x.grade===BH.g)||(BH.g=G[0].grade,G[0]);}
function bhView(){if(!BH.loaded){BH.loaded=1;bhLoad();}
  const D=BH.d;
  if(!D)return `<div class="card">${BH.err?`<div class="msg err">${esc(BH.err)}</div><button type="button" class="btn ghost" data-bhretry>${LG("އަލުން ބަލާ","Try Again")}</button>`:`<div class="dbig muted">${LG("ލޯޑުކުރަނީ…","Loading…")}</div>`}</div>`;
  const G=D.grades||[],g=bhGrade(),chip={ok:"ok",pd:"pd",cc:"pd",pt:"pd"};
  const seg=x=>{const n=((x.students||{}).rows||[]).length,ok=(x.items||[]).filter(i=>bhStat(i,n)[0]==="ok").length;return `<button type="button" data-bhg="${esc(x.grade)}" class="exseg ${x.grade===BH.g?"on":""} ${ok===(x.items||[]).length?"ok":ok?"pd":""}" aria-pressed="${x.grade===BH.g}"><small>${esc(x.grade)}</small><b class="num">${ok}/${(x.items||[]).length}</b></button>`;};
  let body=`<div class="empty">${LG("ފޮތުގެ ލިސްޓެއް ނެތް","No book list yet for this year.")}</div>`;
  if(g){const S=(g.students||{}).rows||[],n=S.length,IT=g.items||[],ok=IT.filter(i=>bhStat(i,n)[0]==="ok").length,dirty=Object.keys(BH.rc).length>0,st=g.students||{};
    body=`<div class="bhsum"><b>${esc(g.grade)}</b> · <span class="num">${n}</span> ${LG("ދަރިވަރުން","students")} · <span class="num">${ok}/${IT.length}</span> ${LG("ފޮތް ލިބިފައި","books received")}${st.from_grade?`<small>${LG(`ދަރިވަރުންގެ ލިސްޓު: ${esc(st.from)} ގެ ${esc(st.from_grade)} (${esc(D.year)} ގެ ލިސްޓު އަދި ނެތް)`,`Student list: the ${esc(st.from)} ${esc(st.from_grade)} class moved up, because the ${esc(D.year)} list is not in the registry yet.`)}</small>`:""}</div>
     <div class="bhl">${IT.map((it,i)=>{const s=bhStat(it,n),v=it.id in BH.rc?BH.rc[it.id]:it.received;return `<div class="bhr"><span class="bhn num">${i+1}</span><div class="bhi"><b>${esc(it.title)}</b><small><span dir="ltr">${esc(it.code)}</span> · ${LG("އެޕްރޫވްކުރި","Approved")} <span class="num">${it.approved}</span></small></div>
        ${D.edit?`<label class="bhrc"><span>${LG("ލިބުނު","Received")}</span><input type="number" inputmode="numeric" min="0" max="9999" value="${esc(v)}" data-bhrc="${it.id}" aria-label="${esc(it.title)}"></label>`:`<span class="bhrc ro"><span>${LG("ލިބުނު","Received")}</span><b class="num">${it.received}</b></span>`}
        <span class="prqch ${chip[s[0]]}">${LG(s[1],s[2])}</span>${D.edit?`<button type="button" class="exb del" data-bhdel="${it.id}" aria-label="${bhX("ފޮހެލާ","Delete")} ${esc(it.title)}">✕</button>`:""}</div>`;}).join("")}</div>
     <div class="bhacts">${D.edit?`<button type="button" class="btn" data-bhsave ${dirty?"":"disabled"}>${LG("ލިބުނު އަދަދު ރައްކާކުރޭ","Save Received Counts")}</button><button type="button" class="btn ghost" data-bhadd>+ ${LG("ފޮތެއް އިތުރުކުރޭ","Add Book")}</button>`:""}<button type="button" class="btn ghost" data-bhprint="grade">🖨 ${LG(`${esc(g.grade)} ގެ ޝީޓުތައް ޕްރިންޓްކުރޭ`,`Print ${esc(g.grade)} Sheets`)}</button></div>
     <h4 class="prqs4">${LG("ދަރިވަރުން","Students")} (<span class="num">${n}</span>)</h4>
     ${n?`<div class="bhst">${S.map((s,i)=>`<div class="bhs"><div><b>${esc(s.name)}</b><small>${LG("އިންޑެކްސް","Index")} <span class="num">${esc(s.index||"")}</span>${s.guardian?` · ${esc(s.guardian)}`:""}</small></div><button type="button" class="btn ghost sm" data-bhprint="${i}">${LG("ޝީޓު","Sheet")}</button></div>`).join("")}</div>`:`<div class="empty">${LG("ދަރިވަރުން ނެތް","No students found for this grade.")}</div>`}`;}
  return `<div class="card prq exl"><div class="prqh"><div><h2>${LG("ފޮތް ހަވާލުކުރުން","Book Handover")}</h2><small>${LG("ފޮތް ލިބުމުން ލިބުނު އަދަދު ބަދަލުކޮށް، ކޮންމެ ދަރިވަރަކަށް ހަވާލުކުރާ ޝީޓު ޕްރިންޓްކުރޭ.","Update the received counts when books arrive, then print a handover sheet for each student.")}</small></div>
      <div class="prqb">${(D.years||[]).length>1?`<select id="bhY" aria-label="Year">${D.years.map(y=>`<option${y===D.year?" selected":""}>${esc(y)}</option>`).join("")}</select>`:""}<button type="button" class="btn" data-bhprint="all">🖨 ${LG("ހުރިހާ ގްރޭޑެއް ޕްރިންޓްކުރޭ","Print All Grades")}</button></div></div>
    ${BH.err?`<div class="msg err">${esc(BH.err)}</div>`:""}${BH.msg?`<div class="msg ok">${esc(BH.msg)}</div>`:""}
    <small class="prqcnt">${LG("އަހަރު","Academic Year")} <span class="num">${esc(D.year)}</span></small>
    <div class="exsegs bhg" role="group">${G.map(seg).join("")}</div>${body}</div>`;}
/* the printed sheet: one A4 page per student */
function bhSheet(g,s,year){const n=((g.students||{}).rows||[]).length,IT=g.items||[],e=x=>esc(x==null?"":x);let got=0,pend=0,cc=0;
  const rows=IT.map((it,i)=>{const st=bhStat(it,n);if(st[0]==="ok")got++;else if(st[0]==="cc")cc++;else pend++;return `<tr><td class="c">${i+1}</td><td>${e(it.code)}</td><td><b>${e(it.title)}</b></td><td class="${st[0]==="ok"?"ok":"pd"}">${st[2]}</td><td></td><td></td></tr>`;}).join("");
  return `<section><header><div><h1>Kon&#39;dey School</h1><p class="min">Ministry of Education, Higher Education and Skills Development</p></div><div class="r"><b class="sh">Book Handover Sheet</b><b>Academic Year ${e(year)}</b><p>Printed ${new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"Indian/Maldives"})}</p></div></header>
   <table class="det"><tr><td><small>STUDENT NAME</small><b>${e(s.name)}</b></td><td><small>INDEX NO.</small><b>${e(s.index)}</b></td><td><small>ID CARD NO.</small><b>${e(s.id_no)||"&nbsp;"}</b></td><td><small>GRADE (${e(year)})</small><b>${e(g.grade)}</b></td></tr>
    <tr><td><small>PARENT / GUARDIAN</small><b>${e(s.guardian)||"&nbsp;"}</b></td><td><small>CONTACT NO.</small><b>${e(s.phone)||"&nbsp;"}</b></td><td colspan="2"><small>CLASS TEACHER${(g.students||{}).teacher_year?` (${e(g.students.teacher_year)})`:""}</small><b>${e((g.students||{}).teacher)||"&nbsp;"}</b></td></tr></table>
   <table class="bk"><thead><tr><th>#</th><th>Code</th><th>Book Title</th><th>Status</th><th>Given (Tick)</th><th>Date Given</th></tr></thead><tbody>${rows}</tbody></table>
   <div class="sig"><div><b>Handed Over By (School)</b><p>Name: ...............................................</p><p>Signature: .........................................</p><p>Date: ................................................</p></div><div><b>Received By (Parent / Guardian)</b><p>Name: ...............................................</p><p>Signature: .........................................</p><p>Date: ................................................</p></div></div></section>`;}
function bhPrint(what){const D=BH.d;if(!D)return;const G=D.grades||[],g=bhGrade(),P=[];
  if(what==="all")G.forEach(x=>((x.students||{}).rows||[]).forEach(s=>P.push([x,s])));
  else if(what==="grade"){if(g)((g.students||{}).rows||[]).forEach(s=>P.push([g,s]));}
  else if(g){const s=((g.students||{}).rows||[])[+what];if(s)P.push([g,s]);}
  if(!P.length)return alert(bhX("ޕްރިންޓްކުރާނެ ދަރިވަރުން ނެތް.","There are no students to print for."));
  if(Object.keys(BH.rc).length&&!confirm(bhX("ރައްކާނުކުރާ ބަދަލުތައް ޝީޓުގައި ނުހިމެނޭނެ. ކުރިއަށް ދާންވީތަ؟","Unsaved received counts will not be on the sheets. Print anyway?")))return;
  const css=`@page{size:A4;margin:14mm 15mm}*{box-sizing:border-box}body{margin:0;font:10pt/1.35 Arial,Helvetica,sans-serif;color:#000}section{page-break-after:always;break-after:page}section:last-child{page-break-after:auto;break-after:auto}
   header{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #000;padding-bottom:6px;margin-bottom:14px}h1{margin:0;font-size:17pt;line-height:1.1}header p{margin:2px 0 0;color:#000;font-size:9pt}header p.min{font-size:10pt;font-weight:700}.r{text-align:right}.r b{display:block;color:#000;font-size:11pt}.r b.sh{font-size:14pt;line-height:1.3}
   table{width:calc(100% - 2px);margin-left:1px;border-collapse:collapse}.det{margin-bottom:14px}.det td{border:1px solid #000;padding:5px 8px;vertical-align:top}.det td:first-child{width:43%}.det small{display:block;font-size:7.5pt;color:#000}.det b{font-size:11.5pt}
   .bk th{background:#fff;color:#000;font-size:8.5pt;text-align:center;vertical-align:middle;padding:6px;border:1px solid #000;border-bottom:2px solid #000}.bk td{border:1px solid #000;padding:6px;font-size:9.5pt}.bk td.c{text-align:center}.bk th:nth-child(1){width:5%}.bk th:nth-child(2){width:19%}.bk th:nth-child(4){width:16%}.bk th:nth-child(5),.bk th:nth-child(6){width:11%}
   .bk td.ok{font-weight:700;text-align:center}.bk td.pd{font-style:italic;text-align:center}
   .note{font-size:8.5pt;color:#000;margin:8px 0 26px}.sig{display:flex;gap:30px;margin-top:30px}.sig div{flex:1}.sig p{margin:16px 0 0}
   @media print{.bk th,.det td,.bk td{-webkit-print-color-adjust:exact;print-color-adjust:exact}}`;
  const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Book Handover Sheets ${esc(D.year)}</title><style>${css}</style></head><body>${P.map(([x,s])=>bhSheet(x,s,D.year)).join("")}</body></html>`;
  let f=document.getElementById("bhFrame");if(f)f.remove();f=document.createElement("iframe");f.id="bhFrame";f.setAttribute("aria-hidden","true");f.style.cssText="position:fixed;width:0;height:0;border:0;opacity:0;pointer-events:none";
  /* the frame loads twice (first an empty page, then the sheets): print once, and only when the sheets are there */
  f.onload=()=>{try{const d=f.contentDocument;if(f.dataset.done||!d||!d.querySelector("section"))return;f.dataset.done="1";f.contentWindow.focus();f.contentWindow.print();}catch(e){alert(e.message);}};f.srcdoc=html;document.body.appendChild(f);}
function bhAddForm(){const D=BH.d;if(!D)return;rgClose();const m=document.createElement("div");m.id="rgModal";m.className="mdl";
  m.innerHTML=`<div class="mdlb" data-rcecancel></div><div class="mdlc prqf" role="dialog" aria-modal="true"><div class="mdlh"><b class="h">${LG("ފޮތެއް އިތުރުކުރުން","Add Book")}</b><button type="button" class="mdlx" data-rcecancel aria-label="Close">✕</button></div>
   <div class="mdlbd"><div class="prqg" style="margin-top:12px">
     <label><span>${LG("އަހަރު","Academic Year")} *</span><input type="number" id="bhAY" min="2024" max="2099" inputmode="numeric" value="${esc(D.year)}"></label>
     <label><span>${LG("ގްރޭޑް","Grade")} *</span><select id="bhAG">${(D.all_grades||[]).map(x=>`<option${x===BH.g?" selected":""}>${esc(x)}</option>`).join("")}</select></label>
     <label><span>${LG("ކޯޑް","Code")}</span><input type="text" id="bhAC" maxlength="40" dir="ltr"></label>
     <label class="w"><span>${LG("ފޮތުގެ ނަން","Book Title")} *</span><input type="text" id="bhAT" maxlength="200"></label>
     <label><span>${LG("އެޕްރޫވްކުރި","Approved")}</span><input type="number" id="bhAA" min="0" inputmode="numeric" value="0"></label>
     <label><span>${LG("ލިބުނު","Received")}</span><input type="number" id="bhAR" min="0" inputmode="numeric" value="0"></label></div></div>
   <div class="mdlf"><div class="msg" role="status" aria-live="polite" id="bhAM"></div><button type="button" class="btn" data-bhaddsave>${LG("އިތުރުކުރޭ","Add Book")}</button></div></div>`;
  document.body.appendChild(m);document.body.classList.add("mdl-open");}
async function bhDo(body,okMsg,btn){if(btn)btn.disabled=true;BH.msg="";try{await rpc("bh_save",{p:body});rgClose();BH.msg=okMsg;await bhLoad(body.add?String(body.add.year):null);if(body.add)BH.g=body.add.grade;}
  catch(e){const m=document.getElementById("bhAM");if(m&&body.add){m.className="msg err";m.textContent=e.message;}else alert(e.message);if(btn)btn.disabled=false;}render();}
document.addEventListener("click",e=>{const t=e.target;if(!t.closest)return;let b;
  if(t.closest('[data-tab="bookhand"]')&&BH.loaded){BH.msg="";bhLoad();}
  if(t.closest("[data-bhretry]")){bhLoad();render();return;}
  if(b=t.closest("[data-bhg]")){if(Object.keys(BH.rc).length&&!confirm(bhX("ރައްކާނުކުރާ ބަދަލުތައް ގެއްލޭނެ. ކުރިއަށް ދާންވީތަ؟","Unsaved received counts will be lost. Continue?")))return;BH.rc={};BH.g=b.dataset.bhg;BH.msg="";render();return;}
  if(b=t.closest("[data-bhprint]")){bhPrint(b.dataset.bhprint);return;}
  if(t.closest("[data-bhadd]")){bhAddForm();return;}
  if(b=t.closest("[data-bhaddsave]")){const v=id=>(document.getElementById(id)||{}).value||"",msg=document.getElementById("bhAM");
    if(!v("bhAT").trim()){msg.className="msg err";msg.textContent=bhX("ފޮތުގެ ނަން ލިޔޭ.","Enter the book title.");return;}
    bhDo({add:{year:v("bhAY"),grade:v("bhAG"),code:v("bhAC").trim(),title:v("bhAT").trim(),approved:v("bhAA")||0,received:v("bhAR")||0}},bhX("ފޮތް އިތުރުކުރެވިއްޖެ.","Book added."),b);return;}
  if(b=t.closest("[data-bhsave]")){const rec=Object.keys(BH.rc).map(id=>({id:+id,received:Math.max(0,parseInt(BH.rc[id],10)||0)}));if(rec.length)bhDo({received:rec},bhX("ލިބުނު އަދަދު ރައްކާކުރެވިއްޖެ.","Received counts saved."),b);return;}
  if(b=t.closest("[data-bhdel]")){if(confirm(bhX("މި ފޮތް ލިސްޓުން ނަގަންވީތަ؟","Remove this book from the list?")))bhDo({delete:+b.dataset.bhdel},bhX("ފޮތް ނަގައިފި.","Book removed."),b);return;}});
document.addEventListener("input",e=>{const t=e.target;if(!t.dataset||t.dataset.bhrc===undefined)return;const g=bhGrade(),it=g&&(g.items||[]).find(x=>String(x.id)===t.dataset.bhrc);if(!it)return;
  if(t.value===""||+t.value===+it.received)delete BH.rc[it.id];else BH.rc[it.id]=t.value;const sv=document.querySelector("[data-bhsave]");if(sv)sv.disabled=!Object.keys(BH.rc).length;});
document.addEventListener("change",e=>{if(e.target.id==="bhY"){BH.rc={};BH.g="";bhLoad(e.target.value);}});
