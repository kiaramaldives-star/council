/* ===== Extra classes (Classes → Extra Class) ===== */
const EXC={loaded:0,busy:0,err:"",d:null,tab:"all",q:"",msg:"",ros:[],mk:{}};
const exD=d=>{try{return new Date(d+"T00:00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"});}catch(e){return d;}};
const exT=t=>{try{return new Date(t).toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",timeZone:"Indian/Maldives"});}catch(e){return "";}};
const exNP=()=>LG("ނެތް","Not provided");
const exStu=a=>(a||[]).map(s=>`<span>${esc(NM(s.name_dv,s.name_en)||"")}${s.index?` <i class="num">(${LANG==="en"?"Index":"އިންޑެކްސް"} ${esc(s.index)})</i>`:""}</span>`).join("");
const exGr=g=>{const c=((EXC.d&&EXC.d.classes)||[]).find(x=>x.en===g);return esc(c?NM(c.dv,c.en):g);};
async function exLoad(){if(EXC.busy)return;EXC.busy=1;EXC.err="";try{EXC.d=await rpc("extra_list");}catch(e){EXC.err=e.message;}EXC.busy=0;if(TAB==="extra")render();}
function exRows(){const R=(EXC.d&&EXC.d.rows)||[],q=EXC.q.trim().toLowerCase();let L=R;
  if(EXC.tab==="todo")L=R.filter(r=>!r.checked_by);else if(EXC.tab==="done")L=R.filter(r=>r.checked_by);
  if(q)L=L.filter(r=>[r.teacher,r.grade,r.date,r.work,(r.present||[]).map(s=>s.name_en).join(" ")].join(" ").toLowerCase().includes(q));
  return L;}
function exCard(r){const me=EXC.d.me,ck=!!r.checked_by;
  const acts=[`<button type="button" class="btn sm ghost" data-exopen="${r.id}">${LG("ތަފްސީލު","Details")}</button>`,
    !ck&&me.check&&!r.mine?`<button type="button" class="btn sm okb" data-excheck="${r.id}">✓ ${LG("ޗެކްކުރެވިއްޖެ","Mark Checked")}</button>`:"",
    r.mine?`<button type="button" class="btn sm ghost" data-exedit="${r.id}">${LG("ބަދަލުކުރޭ","Edit")}</button>`:"",
    (r.mine&&!ck)||me.admin?`<button type="button" class="btn sm ghost backb" data-exdel="${r.id}">${LG("ފޮހެލާ","Delete")}</button>`:""].join("");
  return `<div class="prqc ${ck?"ok":"pd"}"><div class="prqm"><div class="prqd"><small>${LG("ތާރީޚު","Date")}</small><b class="num">${exD(r.date)}</b></div>
    <div class="prqi"><b>${exGr(r.grade)}</b><small>${esc(NM(r.teacher_dv,r.teacher)||"")}</small>
      <small class="prqs"><span class="num">${(r.present||[]).length}</span> ${LG("ހާޒިރު","Present")} · <span class="num">${(r.absent||[]).length}</span> ${LG("ގެއްލުން","Absent")}</small>
      <p dir="auto">${esc(r.work.length>160?r.work.slice(0,160)+"…":r.work)}</p>
      ${ck?`<small class="prqt">${LG("ޗެކްކުރީ","Checked By")} ${esc(r.checked_by)} · ${exT(r.checked_at)}</small>`:""}</div>
    <div class="prqx"><span class="prqch ${ck?"ok":"pd"}">${ck?LG("ޗެކްކުރެވިފައި","Checked"):LG("ޗެކްނުކުރެވޭ","Not Checked")}</span></div></div>
    <div class="prqa">${acts}</div></div>`;}
function exView(){if(!EXC.loaded){EXC.loaded=1;exLoad();}
  const D=EXC.d;
  if(!D)return `<div class="card">${EXC.err?`<div class="msg err">${esc(EXC.err)}</div><button type="button" class="btn ghost" data-exretry>${LG("އަލުން ބަލާ","Try Again")}</button>`:`<div class="dbig muted">${LG("ލޯޑުކުރަނީ…","Loading…")}</div>`}</div>`;
  const R=D.rows,L=exRows(),all=D.me.check||D.me.admin,st=(v,l,c)=>`<div class="prqst ${c||""}"><small>${l}</small><b class="num">${v}</b></div>`;
  const tabs=[["all","ހުރިހާ","All"],["todo","ޗެކްނުކުރެވޭ","Not Checked"],["done","ޗެކްކުރެވިފައި","Checked"]];
  return `<div class="card prq"><div class="prqh"><div><h2>${LG("އިތުރު ކްލާސް","Extra Class")}</h2><small>${all?LG("ހުރިހާ އިތުރު ކްލާސްތައް ތިޔަ ފަރާތަށް ފެންނާނެ. ޓީޗަރުންނަށް ފެންނާނީ އަމިއްލަ ކްލާސްތައް އެކަނި.","You see all extra classes. Teachers see only their own."):LG("މިތަނުން ފެންނާނީ ތިޔަ ފަރާތުން ނެގި އިތުރު ކްލާސްތައް އެކަނި.","Only the extra classes you entered are shown here.")}</small></div>
      <div class="prqb"><button type="button" class="btn" data-exnew>+ ${LG("އާ އިތުރު ކްލާހެއް","New Extra Class")}</button></div></div>
    ${EXC.err?`<div class="msg err">${esc(EXC.err)}</div>`:""}${EXC.msg?`<div class="msg ok">${esc(EXC.msg)}</div>`:""}
    <div class="prqsts">${st(R.length,LG("ޖުމްލަ","Total"))}${st(R.filter(r=>!r.checked_by).length,LG("ޗެކްނުކުރެވޭ","Not Checked"),"pd")}${st(R.filter(r=>r.checked_by).length,LG("ޗެކްކުރެވިފައި","Checked"),"ok")}</div>
    <div class="prqtabs">${tabs.map(t=>`<button type="button" data-extab="${t[0]}" class="${EXC.tab===t[0]?"on":""}">${LG(t[1],t[2])}</button>`).join("")}</div>
    <input type="search" id="exQ" class="prqq" value="${esc(EXC.q)}" placeholder="${LANG==="en"?"Search by Teacher, Grade, Student or Date":"ޓީޗަރު، ގްރޭޑް، ދަރިވަރު ނުވަތަ ތާރީޚުން ހޯދާ"}">
    <small class="prqcnt"><span class="num">${L.length}</span> ${LG("އިތުރު ކްލާސް","Extra Classes")}</small>
    <div class="prql">${L.map(exCard).join("")||`<div class="empty">${LG("އިތުރު ކްލާހެއް ނެތް","No Extra Classes Here")}</div>`}</div></div>`;}
function exDetails(id){const D=EXC.d,r=D&&D.rows.find(x=>x.id===id);if(!r)return;const f=(l,v,w)=>`<div class="${w?"w":""}"><small>${l}</small><div>${v}</div></div>`;
  rgClose();const m=document.createElement("div");m.id="rgModal";m.className="mdl";
  m.innerHTML=`<div class="mdlb" data-rcecancel></div><div class="mdlc prqf" role="dialog" aria-modal="true"><div class="mdlh"><b class="h">${LG("އިތުރު ކްލާހުގެ ތަފްސީލު","Extra Class Details")}</b><button type="button" class="mdlx" data-rcecancel aria-label="Close">✕</button></div>
   <div class="mdlbd"><div class="exdt">${f(LG("ގްރޭޑް","Grade"),exGr(r.grade))}${f(LG("ޓީޗަރު","Teacher"),esc(NM(r.teacher_dv,r.teacher)||""))}
     ${f(LG("ހާޒިރުވި ދަރިވަރުން","Present Students"),`<div class="exsl">${exStu(r.present)||exNP()}</div>`)}${f(LG("ހާޒިރުނުވާ ދަރިވަރުން","Absent Students"),`<div class="exsl">${exStu(r.absent)||exNP()}</div>`)}
     ${f(LG("ތާރީޚު","Date"),`<span class="num">${exD(r.date)}</span>`,1)}${f(LG("ކުރެވުނު މަސައްކަތް","Work Carried Out"),`<p dir="auto" class="exwk">${esc(r.work)}</p>`,1)}
     ${f(LG("ޗެކްކުރީ","Checked By"),r.checked_by?esc(r.checked_by):exNP())}${f(LG("ޗެކްކުރި ތާރީޚާއި ގަޑި","Checked Date & Time"),r.checked_at?`<span class="num">${exT(r.checked_at)}</span>`:exNP())}
     ${f(LG("ކުރިން ޗެކްކުރީ","Previous Checked By"),r.prev_checked_by?esc(r.prev_checked_by):exNP(),1)}</div></div>
   <div class="mdlf"><div class="msg" role="status" aria-live="polite"></div>${!r.checked_by&&D.me.check&&!r.mine?`<button type="button" class="btn" data-excheck="${r.id}">${LG("ޗެކްކުރެވިއްޖެ","Mark Checked")}</button>`:`<button type="button" class="btn ghost" data-rcecancel>${LG("ލައްޕާ","Close")}</button>`}</div></div>`;
  document.body.appendChild(m);document.body.classList.add("mdl-open");}
function exRosHtml(){const R=EXC.ros;if(EXC.rosBusy)return `<div class="exrh">${LG("ލޯޑުކުރަނީ…","Loading…")}</div>`;
  if(!R.length)return `<div class="exrh">${$("#exG")&&$("#exG").value?LG("މި ގްރޭޑްގައި ދަރިވަރުން ނެތް","No students in this grade"):LG("ފުރަތަމަ ގްރޭޑް ހޮވާ","Choose the grade first")}</div>`;
  const b=(id,k,l)=>`<button type="button" data-exmk="${id}|${k}" class="${EXC.mk[id]===k?"on "+k:""}">${l}</button>`;
  return `<div class="exrt"><button type="button" class="btn sm ghost" data-exallp>✓ ${LG("ހުރިހާ ހާޒިރު","All Present")}</button><button type="button" class="btn sm ghost" data-exclr>${LG("ސާފުކުރޭ","Clear")}</button></div>`+
    R.map((s,i)=>`<div class="exr"><span><i class="num">${i+1}.</i> ${esc(NM(s.name_dv,s.name_en)||"")}${s.index?` <i class="num">(${esc(s.index)})</i>`:""}</span><span class="exbt">${b(s.id,"p",LG("ހާޒިރު","Present"))}${b(s.id,"a",LG("ގެއްލުން","Absent"))}</span></div>`).join("");}
function exRosDraw(){const x=$("#exRos");if(x)x.innerHTML=exRosHtml();}
async function exRosLoad(g){EXC.ros=[];if(!g){exRosDraw();return;}EXC.rosBusy=1;exRosDraw();try{EXC.ros=await rpc("extra_roster",{p_grade:g});}catch(e){alert(e.message);}EXC.rosBusy=0;exRosDraw();}
function exForm(id){const D=EXC.d;if(!D)return;const r=id?D.rows.find(x=>x.id===id):null,sel=LANG==="en"?"Select…":"ހޮވާ…";
  EXC.mk={};EXC.ros=[];if(r){(r.present||[]).forEach(s=>EXC.mk[s.id]="p");(r.absent||[]).forEach(s=>EXC.mk[s.id]="a");}
  rgClose();const m=document.createElement("div");m.id="rgModal";m.className="mdl";
  m.innerHTML=`<div class="mdlb" data-rcecancel></div><div class="mdlc prqf" role="dialog" aria-modal="true"><div class="mdlh"><b class="h">${r?LG("އިތުރު ކްލާސް ބަދަލުކުރުން","Edit Extra Class"):LG("އާ އިތުރު ކްލާހެއް","New Extra Class")}</b><button type="button" class="mdlx" data-rcecancel aria-label="Close">✕</button></div>
   <div class="mdlbd">${r&&r.checked_by?`<div class="prqw">${LG("މި ކްލާސް ޗެކްކުރެވިފައި. ބަދަލެއް ގެނެސްފިނަމަ އަލުން ޗެކްކުރަން ފޮނުވޭނެ.","This extra class is already checked. Saving a change sends it back to be checked again.")}</div>`:""}
    <div class="prqg" style="margin-top:12px">
     <label><span>${LG("ގްރޭޑް","Grade")}</span><select id="exG"><option value="">${sel}</option>${D.classes.map(c=>`<option value="${esc(c.en)}"${r&&r.grade===c.en?" selected":""}>${esc(LANG==="en"?c.en:(c.dv||c.en))}</option>`).join("")}</select></label>
     <label><span>${LG("ތާރީޚު","Date")}</span><input type="date" id="exDt" max="${D.today}" value="${r?r.date:D.today}"></label>
     <label><span>${LG("ޓީޗަރު","Teacher")}</span><input type="text" value="${esc(r?r.teacher:D.me.name||"")}" readonly></label>
     <div class="w exrw"><span class="exlb">${LG("ދަރިވަރުން","Students")}</span><div id="exRos" class="exros"></div></div>
     <label class="w"><span>${LG("ކުރެވުނު މަސައްކަތް","Work Carried Out")}</span><textarea id="exW" rows="4" maxlength="3000" dir="auto">${esc(r?r.work:"")}</textarea></label>
    </div></div>
   <div class="mdlf"><div class="msg" role="status" aria-live="polite" id="exMsg"></div><button type="button" class="btn ghost" data-rcecancel>${LG("ކެންސަލް","Cancel")}</button><button type="button" class="btn" data-exsave="${r?r.id:""}">${LG("ސޭވްކުރައްވާ","Save")}</button></div></div>`;
  document.body.appendChild(m);document.body.classList.add("mdl-open");if(r)exRosLoad(r.grade);else exRosDraw();}
async function exSave(btn){const msg=$("#exMsg"),er=t=>{msg.className="msg err";msg.textContent=t;},g=$("#exG").value,d=$("#exDt").value,w=$("#exW").value.trim(),ids=k=>Object.keys(EXC.mk).filter(i=>EXC.mk[i]===k);
  if(!g)return er(LANG==="en"?"Choose the grade.":"ގްރޭޑް ހޮވާ.");if(!d)return er(LANG==="en"?"Choose the date.":"ތާރީޚު ހޮވާ.");
  if(!ids("p").length)return er(LANG==="en"?"Mark at least one student present.":"މަދުވެގެން އެއް ދަރިވަރަކު ހާޒިރު ކަމަށް ފާހަގަކުރޭ.");if(!w)return er(LANG==="en"?"Please write the work carried out.":"ކުރެވުނު މަސައްކަތް ލިޔުއްވާ.");
  const old=btn.innerHTML;btn.disabled=true;btn.innerHTML="…";
  try{await rpc("extra_save",{p:{id:btn.dataset.exsave||null,grade:g,date:d,work:w,present:ids("p"),absent:ids("a")}});rgClose();EXC.msg=LANG==="en"?"Extra class saved.":"އިތުރު ކްލާސް ސޭވްކުރެވިއްޖެ.";await exLoad();render();}
  catch(e){er(e.message);btn.disabled=false;btn.innerHTML=old;}}
async function exDo(btn,fn,id,ask){if(ask&&!confirm(ask))return;btn.disabled=true;EXC.msg="";try{await rpc(fn,{p_id:id});rgClose();await exLoad();}catch(e){alert(e.message);btn.disabled=false;}render();}
document.addEventListener("click",e=>{const t=e.target;if(!t.closest)return;let b;
  if(t.closest('[data-tab="extra"]')&&EXC.loaded){EXC.msg="";exLoad();}
  if(b=t.closest("[data-exnew]")){exForm(null);return;}
  if(b=t.closest("[data-exretry]")){exLoad();render();return;}
  if(b=t.closest("[data-extab]")){EXC.tab=b.dataset.extab;render();return;}
  if(b=t.closest("[data-exopen]")){exDetails(+b.dataset.exopen);return;}
  if(b=t.closest("[data-exedit]")){exForm(+b.dataset.exedit);return;}
  if(b=t.closest("[data-excheck]")){exDo(b,"extra_check",+b.dataset.excheck);return;}
  if(b=t.closest("[data-exdel]")){exDo(b,"extra_delete",+b.dataset.exdel,LANG==="en"?"Delete this extra class?":"މި އިތުރު ކްލާސް ފޮހެލަންވީތަ؟");return;}
  if(b=t.closest("[data-exmk]")){const [id,k]=b.dataset.exmk.split("|");if(EXC.mk[id]===k)delete EXC.mk[id];else EXC.mk[id]=k;exRosDraw();return;}
  if(b=t.closest("[data-exallp]")){EXC.ros.forEach(s=>{EXC.mk[s.id]="p";});exRosDraw();return;}
  if(b=t.closest("[data-exclr]")){EXC.mk={};exRosDraw();return;}
  if(b=t.closest("[data-exsave]")){exSave(b);return;}});
document.addEventListener("change",e=>{if(e.target.id==="exG"){EXC.mk={};exRosLoad(e.target.value);}});
document.addEventListener("input",e=>{const t=e.target;if(t.id==="exQ"){EXC.q=t.value;clearTimeout(EXC.qt);EXC.qt=setTimeout(()=>{render();const q=$("#exQ");if(q){q.focus();q.setSelectionRange(q.value.length,q.value.length);}},250);}});
