/* ===== Book marking (Classes → Book Marking) ===== */
const BMK={loaded:0,busy:0,err:"",d:null,tab:"all",q:"",fs:"",msg:"",lim:40,ros:[],rosBusy:0,st:{},grade:""};
const BMST={pending:["ޗެކްކުރުމަށް","Pending Checking","pd"],checked:["ޗެކްކުރެވިފައި","Checked","ok"],returned:["އަލުން ޗެކްކުރުމަށް ރައްދުކުރެވިފައި","Returned for Recheck","no"]};
const BMCK=[["regular","ފޮތް ގަވާއިދުން މާކުކުރެވިފައި","Book Regularly Marked"],["feedback","ޓީޗަރުގެ ފީޑްބެކް ފެންނަން އެބަހުރި","Teacher Feedback Evident"],["corrections","ދަރިވަރުގެ އިސްލާހުތައް ފެންނަން އެބަހުރި","Student Corrections Evident"],["neat","މަސައްކަތް ފުރިހަމަ އަދި ސާފު","Work Complete and Neat"],["parent_sig","ބެލެނިވެރިޔާ ޗެކްކުރި ސޮއި ފެންނަން އެބަހުރި","Parent Checking Signature Evident"],["teacher_sig","ޓީޗަރު ޗެކްކުރި ސޮއި ފެންނަން އެބަހުރި","Teacher Checking Signature Evident"],["knowledge","ޓީޗަރުގެ މާއްދާގެ މަޢުލޫމާތު ފެންނަން އެބަހުރި","Teacher Content Knowledge Evident"]];
const BMSC=[["submitted","ފޮތް ހުށަހެޅި","Book Submitted"],["parent","ބެލެނިވެރިޔާގެ ސޮއި","Parent Signature"],["teacher","ޓީޗަރުގެ ސޮއި","Teacher Signature"],["incomplete","ނުނިމޭ މަސައްކަތް","Incomplete Work"]];
const bmD=d=>{try{return new Date(d+"T00:00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"});}catch(e){return d;}};
const bmT=t=>{try{return new Date(t).toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",timeZone:"Indian/Maldives"});}catch(e){return "";}};
const bmX=(d,e)=>LANG==="en"?e:d;
const bmYN=v=>v===true?`<span class="bmy">${LG("އާނ","Yes")}</span>`:v===false?`<span class="bmn">${LG("ނޫން","No")}</span>`:"—";
const bmOpt=v=>`<option value="">${bmX("ހޮވާ…","Select…")}</option><option value="y"${v===true?" selected":""}>${bmX("އާނ","Yes")}</option><option value="n"${v===false?" selected":""}>${bmX("ނޫން","No")}</option>`;
const bmB=v=>v==="y"?true:v==="n"?false:null;
async function bmLoad(){if(BMK.busy)return;BMK.busy=1;BMK.err="";try{BMK.d=await rpc("book_list");}catch(e){BMK.err=e.message;}BMK.busy=0;if(TAB==="bookmark")render();}
function bmBase(){const R=(BMK.d&&BMK.d.rows)||[],q=BMK.q.trim().toLowerCase();let L=R;
  if(BMK.fs)L=L.filter(r=>r.teacher===BMK.fs);
  if(q)L=L.filter(r=>[r.teacher,r.grade,r.subject,r.book_type,r.date,bmD(r.date)].join(" ").toLowerCase().includes(q));
  return L;}
function bmView(){if(!BMK.loaded){BMK.loaded=1;bmLoad();}
  const D=BMK.d;
  if(!D)return `<div class="card">${BMK.err?`<div class="msg err">${esc(BMK.err)}</div><button type="button" class="btn ghost" data-bmretry>${LG("އަލުން ބަލާ","Try Again")}</button>`:`<div class="dbig muted">${LG("ލޯޑުކުރަނީ…","Loading…")}</div>`}</div>`;
  const F=bmBase(),n=k=>F.filter(r=>r.status===k).length,L=BMK.tab==="all"?F:F.filter(r=>r.status===BMK.tab),S=L.slice(0,BMK.lim),pct=F.length?Math.round(n("checked")/F.length*100):0;
  const seg=(k,l,v,c)=>`<button type="button" data-bmtab="${k}" class="exseg ${c} ${BMK.tab===k?"on":""}" aria-pressed="${BMK.tab===k}"><small>${l}</small><b class="num">${v}</b></button>`;
  const names=[...new Set(D.rows.map(r=>r.teacher).concat(D.teachers||[]))].sort();
  const row=r=>{const s=BMST[r.status]||BMST.pending;return `<tr data-bmopen="${r.id}" tabindex="0"><td data-l="${bmX("ޗެކްކުރި ތާރީޚު","Checked Date")}" class="num">${bmD(r.date)}</td><td data-l="${bmX("ގްރޭޑް","Grade")}"><b>${esc(r.grade)}</b></td><td data-l="${bmX("މާއްދާ","Subject")}">${esc(r.subject)}</td><td data-l="${bmX("ފޮތުގެ ބާވަތް","Book Type")}">${esc(r.book_type)}</td><td data-l="${bmX("ޓީޗަރު","Teacher")}">${esc(r.teacher)}</td><td data-l="${bmX("ޕްރިންސިޕަލްގެ ރިވިއު","Principal Review")}"><span class="prqch ${s[2]}">${LG(s[0],s[1])}</span></td><td class="crgo"><span>${LG("ތަފްސީލު","Details")} →</span></td></tr>`;};
  return `<div class="card prq exl"><div class="prqh"><div><h2>${LG("ފޮތް މާކުކުރުން","Book Marking")}</h2><small>${LG("ފޮތްތަކާއި، ފީޑްބެކާއި، ދަރިވަރުންގެ ކުރިއެރުން ބެލުން. ޕްރިންސިޕަލް ޗެކްކުރުމަށް ހުށަހަޅާ؛ ޗެކްކުރެވުނު ހުށަހެޅުންތައް ލޮކްވާނެ.","Review exercise books, feedback and student progress. Leading teachers submit book checks for the principal's checking; checked submissions are locked.")}</small></div>
      ${D.me.add?`<div class="prqb"><button type="button" class="btn" data-bmnew>+ ${LG("ފޮތް ޗެކެއް އިތުރުކުރޭ","Add Book Check")}</button></div>`:""}</div>
    ${BMK.err?`<div class="msg err">${esc(BMK.err)}</div>`:""}${BMK.msg?`<div class="msg ok">${esc(BMK.msg)}</div>`:""}
    <div class="exsegs cr4" role="group">${seg("all",LG("ޖުމްލަ","Total"),F.length,"")}${seg("pending",LG("ޗެކްކުރުމަށް","Pending Checking"),n("pending"),"pd")}${seg("checked",LG("ޗެކްކުރި","Checked"),n("checked"),"ok")}${seg("returned",LG("ރައްދުކުރި","Returned for Recheck"),n("returned"),"rt")}</div>
    <div class="crbar" title="${pct}%"><i style="width:${pct}%"></i></div>
    <div class="exfl"><input type="search" id="bmQ" class="prqq" value="${esc(BMK.q)}" placeholder="${bmX("ޓީޗަރު، ގްރޭޑް، މާއްދާ ނުވަތަ ފޮތުގެ ބާވަތް ހޯދާ","Search Teacher, Grade, Subject or Book Type")}">
      ${D.me.all?`<select id="bmFS" aria-label="Staff"><option value="">${bmX("ހުރިހާ މުވައްޒަފުން","All Staff")}</option>${names.map(t=>`<option value="${esc(t)}"${BMK.fs===t?" selected":""}>${esc(t)}</option>`).join("")}</select>`:""}</div>
    <small class="prqcnt"><span class="num">${L.length}</span> ${LG("ރެކޯޑު","Records")}</small>
    ${S.length?`<div class="crtw"><table class="crt bmk"><thead><tr><th>${LG("ޗެކްކުރި ތާރީޚު","Checked Date")}</th><th>${LG("ގްރޭޑް","Grade")}</th><th>${LG("މާއްދާ","Subject")}</th><th>${LG("ފޮތުގެ ބާވަތް","Book Type")}</th><th>${LG("ޓީޗަރު","Teacher")}</th><th>${LG("ޕްރިންސިޕަލްގެ ރިވިއު","Principal Review")}</th><th></th></tr></thead><tbody>${S.map(row).join("")}</tbody></table></div>`:`<div class="empty">${LG("ރެކޯޑެއް ނެތް","No Book Checks Here")}</div>`}
    ${L.length>BMK.lim?`<button type="button" class="btn ghost exmore" data-bmmore>${LG("އިތުރަށް ދައްކާ","Show More")} <span class="num">(${L.length-BMK.lim})</span></button>`:""}</div>`;}
function bmDetails(id){const D=BMK.d,r=D&&D.rows.find(x=>x.id===id);if(!r)return;const s=BMST[r.status]||BMST.pending,C=r.checks||{},ST=r.students||[];
  const f=(l,v,w)=>`<div class="${w?"w":""}"><small>${l}</small><div>${v}</div></div>`;
  const canEdit=r.status==="returned"&&(r.mine||D.me.admin),canDel=D.me.admin||(r.mine&&r.status==="returned"),canRev=r.status==="pending"&&D.me.approve;
  rgClose();const m=document.createElement("div");m.id="rgModal";m.className="mdl";
  m.innerHTML=`<div class="mdlb" data-rcecancel></div><div class="mdlc prqf bmw" role="dialog" aria-modal="true"><div class="mdlh"><div><b class="h">${LG("ފޮތް މާކުކުރުން","Book Marking")}</b><small><span class="prqch ${s[2]}">${LG(s[0],s[1])}</span></small></div><button type="button" class="mdlx" data-rcecancel aria-label="Close">✕</button></div>
   <div class="mdlbd">${r.status==="returned"&&r.note?`<div class="prqw crret"><b>${LG("ޕްރިންސިޕަލްގެ ނޯޓް","Principal's note")}:</b> ${esc(r.note)}</div>`:""}
    <div class="exdt cr3">${f(LG("ޗެކްކުރި ތާރީޚު","Checked Date"),`<span class="num">${bmD(r.date)}</span>`)}${f(LG("ގްރޭޑް","Grade"),esc(r.grade))}${f(LG("މާއްދާ","Subject"),esc(r.subject))}
     ${f(LG("ފޮތުގެ ބާވަތް","Book Type"),esc(r.book_type))}${f(LG("ޓީޗަރު","Teacher"),esc(r.teacher))}${f(LG("ހުށަހެޅީ","Submitted By"),esc(r.by||""))}</div>
    <div class="bmcl">${BMCK.map(c=>`<div><span>${LG(c[1],c[2])}</span>${bmYN(C[c[0]])}</div>`).join("")}</div>
    ${r.comment?`<h4 class="prqs4">${LG("ޖުމްލަ ކޮމެންޓް","Overall Comment")}</h4><div class="crtp"><p dir="auto" style="margin:0">${esc(r.comment)}</p></div>`:""}
    <h4 class="prqs4">${LG("ދަރިވަރުންގެ ފޮތް ޗެކް","Student Book Checks")} (<span class="num">${ST.length}</span>)</h4>
    ${ST.length?`<div class="crtw"><table class="crt bmst"><thead><tr><th>${LG("ދަރިވަރު / އިންޑެކްސް","Student Name / Index #")}</th>${BMSC.map(c=>`<th>${LG(c[1],c[2])}</th>`).join("")}<th>${LG("ކޮމެންޓް","Comment")}</th></tr></thead><tbody>${ST.map(x=>`<tr><td class="bmsn"><b>${esc(x.name)}</b>${x.index?`<small class="num">Index # ${esc(x.index)}</small>`:""}</td>${BMSC.map(c=>`<td data-l="${bmX(c[1],c[2])}">${bmYN(x[c[0]])}</td>`).join("")}<td class="bmsc" dir="auto">${esc(x.comment||"")}</td></tr>`).join("")}</tbody></table></div>`:`<small class="prqhint" style="margin:0">${LG("ދަރިވަރެއް ޗެކެއް ނުކުރޭ","No students were checked individually.")}</small>`}
    ${r.reviewed_by?`<small class="prqhint" style="margin:12px 0 0">${LG("ރިވިއުކުރީ","Reviewed by")} ${esc(r.reviewed_by)}${r.reviewed_at?` · <span class="num">${bmT(r.reviewed_at)}</span>`:""}</small>`:""}</div>
   <div class="mdlf"><div class="msg" role="status" aria-live="polite"></div>
    ${canDel?`<button type="button" class="btn ghost backb" data-bmact="delete" data-bmid="${r.id}">${LG("ފޮހެލާ","Delete")}</button>`:""}
    ${canEdit?`<button type="button" class="btn" data-bmedit="${r.id}">${LG("ބަދަލުކޮށް އަލުން ހުށަހަޅާ","Edit and Resubmit")}</button>`:""}
    ${canRev?`<button type="button" class="btn ghost backb" data-bmact="return" data-bmid="${r.id}">${LG("އަލުން ޗެކްކުރުމަށް ރައްދުކުރޭ","Return for Recheck")}</button><button type="button" class="btn okb" data-bmact="check" data-bmid="${r.id}">✓ ${LG("ޗެކްކުރެވިއްޖެ","Mark as Checked")}</button>`:""}
    ${!canEdit&&!canRev?`<button type="button" class="btn ghost" data-rcecancel>${LG("ލައްޕާ","Close")}</button>`:""}</div></div>`;
  document.body.appendChild(m);document.body.classList.add("mdl-open");}
function bmRosDraw(){const x=$("#bmRos"),c=$("#bmRosN");if(!x)return;
  if(c)c.innerHTML=`<span class="num">${BMK.ros.length}</span> ${LG("ދަރިވަރުން · ނަންތަކާއި އިންޑެކްސް ނަންބަރު ދަރިވަރުންގެ ރަޖިސްޓަރީން","students · Names and index numbers are loaded from the student register.")}`;
  if(BMK.rosBusy){x.innerHTML=`<div class="empty">${LG("ލޯޑުކުރަނީ…","Loading…")}</div>`;return;}
  if(!BMK.grade){x.innerHTML=`<div class="empty">${LG("ދަރިވަރުން ލޯޑުކުރުމަށް މަތިން ގްރޭޑެއް ހޮވާ","Choose a grade above to load students.")}</div>`;return;}
  if(!BMK.ros.length){x.innerHTML=`<div class="empty">${LG("މި ގްރޭޑުގައި ދަރިވަރުން ނެތް","No students found in this grade.")}</div>`;return;}
  x.innerHTML=BMK.ros.map(s=>{const v=BMK.st[s.key]||{};return `<div class="bmr"><div class="bmsn"><b>${esc(s.name)}</b>${s.index?`<small class="num">Index # ${esc(s.index)}</small>`:""}</div>
    <div class="bmrg">${BMSC.map(c=>`<label><span>${LG(c[1],c[2])}</span><select data-bms="${esc(s.key)}" data-bmf="${c[0]}" class="${v[c[0]]===true?"present":v[c[0]]===false?"absent":""}">${bmOpt(v[c[0]])}</select></label>`).join("")}</div>
    <textarea data-bms="${esc(s.key)}" data-bmf="comment" rows="1" maxlength="400" dir="auto" placeholder="${bmX("ކޮމެންޓް","Comment")}">${esc(v.comment||"")}</textarea></div>`;}).join("");}
async function bmRosLoad(g,keep){BMK.grade=g;BMK.ros=[];if(!keep)BMK.st={};if(!g){bmRosDraw();return;}BMK.rosBusy=1;bmRosDraw();
  let R=[];try{R=await rpc("extra_roster",{p_grade:g});}catch(e){alert(e.message);}
  if(BMK.grade!==g)return;
  BMK.ros=(R||[]).map(s=>({key:"s"+s.id,id:s.id,name:s.name_en||s.name_dv||"",index:s.index||""}));
  Object.keys(BMK.st).forEach(k=>{if(!BMK.ros.some(s=>s.key===k)){const v=BMK.st[k];BMK.ros.push({key:k,id:v.id||null,name:v.name||"",index:v.index||""});}});
  BMK.rosBusy=0;bmRosDraw();}
function bmForm(id){const D=BMK.d;if(!D)return;const r=id?D.rows.find(x=>x.id===id):null,sel=bmX("ހޮވާ…","Select…"),C=(r&&r.checks)||{};
  BMK.st={};BMK.ros=[];BMK.grade="";
  if(r)(r.students||[]).forEach((x,i)=>{BMK.st[x.id!=null?"s"+x.id:"x"+i]={id:x.id,name:x.name,index:x.index,submitted:x.submitted,parent:x.parent,teacher:x.teacher,incomplete:x.incomplete,comment:x.comment||""};});
  const T=[...new Set((D.teachers||[]).concat(r?[r.teacher]:[]))].sort(),SJ=[...new Set((D.subjects||[]).concat(r?[r.subject]:[]))],BT=[...new Set(D.rows.map(x=>x.book_type).concat(["Exercise Book","Text Book","Workbook","Notebook"]))];
  rgClose();const m=document.createElement("div");m.id="rgModal";m.className="mdl";
  m.innerHTML=`<div class="mdlb" data-rcecancel></div><div class="mdlc prqf bmw" role="dialog" aria-modal="true"><div class="mdlh"><b class="h">${r?LG("ފޮތް ޗެކް ބަދަލުކުރުން","Edit Book Marking"):LG("ފޮތް ޗެކެއް އިތުރުކުރުން","Add Book Marking")}</b><button type="button" class="mdlx" data-rcecancel aria-label="Close">✕</button></div>
   <div class="mdlbd">${r&&r.note?`<div class="prqw crret"><b>${LG("ޕްރިންސިޕަލްގެ ނޯޓް","Principal's note")}:</b> ${esc(r.note)}</div>`:""}
    <div class="prqg bm2" style="margin-top:12px">
     <label><span>${LG("ޗެކްކުރި ތާރީޚު","Checked Date")} *</span><input type="date" id="bmDt" max="${D.today}" value="${r?r.date:D.today}"></label>
     <label><span>${LG("ގްރޭޑް","Grade")} *</span><select id="bmG"><option value="">${sel}</option>${(D.grades||[]).map(g=>`<option${r&&r.grade===g?" selected":""}>${esc(g)}</option>`).join("")}</select></label>
     <label><span>${LG("މާއްދާ","Subject")} *</span><select id="bmSj"><option value="">${sel}</option>${SJ.map(g=>`<option${r&&r.subject===g?" selected":""}>${esc(g)}</option>`).join("")}</select></label>
     <label><span>${LG("ފޮތުގެ ބާވަތް","Book Type")} *</span><input type="text" id="bmBt" list="bmBtL" maxlength="80" value="${r?esc(r.book_type):""}" placeholder="${bmX("މިސާލު: އެކްސަސައިޒް ފޮތް","e.g. Exercise Book")}"><datalist id="bmBtL">${BT.map(b=>`<option value="${esc(b)}">`).join("")}</datalist></label>
     <label><span>${LG("ޓީޗަރު","Teacher")} *</span><select id="bmTc"><option value="">${sel}</option>${T.map(t=>`<option${r&&r.teacher===t?" selected":""}>${esc(t)}</option>`).join("")}</select></label>
     ${BMCK.map(c=>`<label><span>${LG(c[1],c[2])} *</span><select data-bmck="${c[0]}" class="${C[c[0]]===true?"present":C[c[0]]===false?"absent":""}">${bmOpt(C[c[0]])}</select></label>`).join("")}
     <label class="w"><span>${LG("ޖުމްލަ ކޮމެންޓް","Overall Comment")}</span><textarea id="bmCm" rows="3" maxlength="2000" dir="auto">${r?esc(r.comment||""):""}</textarea></label>
    </div>
    <h4 class="prqs4">${LG("ދަރިވަރުންގެ ފޮތް ޗެކް","Student Book Checks")}</h4>
    <small class="prqhint" id="bmRosN"></small>
    <small class="prqhint" style="margin:0 0 8px">${LG("ޗެކްކުރާ ކޮންމެ ދަރިވަރަކަށް ހަތަރު ސުވާލުވެސް ފުރިހަމަކުރޭ. އަތްނުލާ ދަރިވަރުން ސޭވެއް ނުވާނެ. ނުނިމޭ މަސައްކަތް: \"އާނ\" އަކީ މަސައްކަތް ނުނިމޭ ކަމެވެ.","Complete all four Yes/No checks for each student you check. Untouched rows are not saved. Incomplete Work: Yes means unfinished work.")}</small>
    <div id="bmRos" class="bmros"></div>
    <div class="prqw" style="margin-top:14px">${LG("މި ފޮތް ޗެކް ޕްރިންސިޕަލް ޗެކްކުރުމަށް ހުށަހަޅާ.","Submit this book check for the principal's checking.")}</div></div>
   <div class="mdlf"><div class="msg" role="status" aria-live="polite" id="bmMsg"></div><button type="button" class="btn" data-bmsave="${r?r.id:""}">${LG("ފޮތް ޗެކް ހުށަހަޅާ","Submit Book Check")}</button></div></div>`;
  document.body.appendChild(m);document.body.classList.add("mdl-open");
  if(r)bmRosLoad(r.grade,true);else bmRosDraw();}
async function bmSave(btn){const msg=$("#bmMsg"),er=t=>{msg.className="msg err";msg.textContent=t;},v=id=>($("#"+id)||{}).value||"";
  if(!v("bmDt"))return er(bmX("ތާރީޚު ހޮވާ.","Choose the checked date."));if(!v("bmG"))return er(bmX("ގްރޭޑް ހޮވާ.","Choose the grade."));
  if(!v("bmSj"))return er(bmX("މާއްދާ ހޮވާ.","Choose the subject."));if(!v("bmBt").trim())return er(bmX("ފޮތުގެ ބާވަތް ލިޔޭ.","Enter the book type."));
  if(!v("bmTc"))return er(bmX("ޓީޗަރު ހޮވާ.","Choose the teacher."));
  const checks={};let miss=0;document.querySelectorAll("[data-bmck]").forEach(s=>{const b=bmB(s.value);if(b===null)miss++;checks[s.dataset.bmck]=b;});
  if(miss)return er(bmX("ކޮންމެ ސުވާލަކަށް އާނ ނުވަތަ ނޫން ހޮވާ.","Answer Yes or No for every check."));
  const students=[];let bad="";
  BMK.ros.forEach(s=>{const x=BMK.st[s.key];if(!x)return;const a=BMSC.map(c=>x[c[0]]),n=a.filter(y=>y===true||y===false).length;
    if(!n&&!(x.comment||"").trim())return;if(n<4){bad=bad||s.name;return;}
    students.push({id:s.id,name:s.name,index:s.index,submitted:x.submitted,parent:x.parent,teacher:x.teacher,incomplete:x.incomplete,comment:(x.comment||"").trim()});});
  if(bad)return er(bmX("ހަތަރު ސުވާލުވެސް ފުރިހަމަކުރޭ: ","Complete all four Yes/No checks for ")+bad+".");
  const old=btn.innerHTML;btn.disabled=true;btn.innerHTML="…";
  try{await rpc("book_save",{p:{id:btn.dataset.bmsave||null,date:v("bmDt"),grade:v("bmG"),subject:v("bmSj"),book_type:v("bmBt").trim(),teacher:v("bmTc"),checks,comment:v("bmCm").trim(),students}});
    rgClose();BMK.msg=bmX("ފޮތް ޗެކް ޕްރިންސިޕަލް ޗެކްކުރުމަށް ހުށަހެޅިއްޖެ.","Book check submitted for the principal's checking.");BMK.tab="all";await bmLoad();render();}
  catch(e){er(e.message);btn.disabled=false;btn.innerHTML=old;}}
async function bmAct(btn){const a=btn.dataset.bmact,id=+btn.dataset.bmid;let note=null;
  if(a==="return"){note=prompt(bmX("އަލުން ޗެކްކުރަންޖެހޭ ކަންކަން؟","What needs to be rechecked?"));if(note===null)return;if(!note.trim())return alert(bmX("އަލުން ޗެކްކުރަންޖެހޭ ކަންކަން ލިޔުއްވާ.","Please write what needs to be rechecked."));}
  if(a==="delete"&&!confirm(bmX("މި ރެކޯޑު ފޮހެލަންވީތަ؟","Delete this book check?")))return;
  btn.disabled=true;BMK.msg="";try{await rpc("book_review",{p_id:id,p_action:a,p_note:note});rgClose();await bmLoad();}catch(e){alert(e.message);btn.disabled=false;}render();}
document.addEventListener("click",e=>{const t=e.target;if(!t.closest)return;let b;
  if(t.closest('[data-tab="bookmark"]')&&BMK.loaded){BMK.msg="";bmLoad();}
  if(b=t.closest("[data-bmnew]")){bmForm(null);return;}
  if(b=t.closest("[data-bmretry]")){bmLoad();render();return;}
  if(b=t.closest("[data-bmtab]")){BMK.tab=b.dataset.bmtab;BMK.lim=40;render();return;}
  if(b=t.closest("[data-bmmore]")){BMK.lim+=60;render();return;}
  if(b=t.closest("[data-bmact]")){bmAct(b);return;}
  if(b=t.closest("[data-bmedit]")){bmForm(+b.dataset.bmedit);return;}
  if(b=t.closest("[data-bmsave]")){bmSave(b);return;}
  if(b=t.closest("[data-bmopen]")){bmDetails(+b.dataset.bmopen);return;}});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.matches&&e.target.matches("tr[data-bmopen]"))bmDetails(+e.target.dataset.bmopen);});
document.addEventListener("change",e=>{const t=e.target;if(!t.dataset)return;
  if(t.id==="bmG"){bmRosLoad(t.value,false);return;}
  if(t.id==="bmFS"){BMK.fs=t.value;BMK.lim=40;render();return;}
  if(t.dataset.bmck!==undefined){t.className=t.value==="y"?"present":t.value==="n"?"absent":"";return;}
  if(t.dataset.bms!==undefined&&t.dataset.bmf!=="comment"){const s=BMK.ros.find(x=>x.key===t.dataset.bms);if(!s)return;const o=BMK.st[s.key]||(BMK.st[s.key]={id:s.id,name:s.name,index:s.index});o[t.dataset.bmf]=bmB(t.value);t.className=t.value==="y"?"present":t.value==="n"?"absent":"";}});
document.addEventListener("input",e=>{const t=e.target;if(!t.dataset)return;
  if(t.dataset.bms!==undefined&&t.dataset.bmf==="comment"){const s=BMK.ros.find(x=>x.key===t.dataset.bms);if(!s)return;(BMK.st[s.key]||(BMK.st[s.key]={id:s.id,name:s.name,index:s.index})).comment=t.value;}
  if(t.id==="bmQ"){BMK.q=t.value;BMK.lim=40;clearTimeout(BMK.qt);BMK.qt=setTimeout(()=>{render();const q=$("#bmQ");if(q){q.focus();q.setSelectionRange(q.value.length,q.value.length);}},250);}});
