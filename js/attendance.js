function p4(ts,sh){if(!ts||!ts.length)return null;const T=[...ts].sort(),mm=t=>hm2m(tmMV(t)),end=sh&&sh.end?hm2m(sh.end):null;let reg=T,ex=[];
  if(end!=null){const bf=T.filter(t=>mm(t)<=end),af=T.filter(t=>mm(t)>end);
    if(bf.length&&af.length){if(bf.length>=4){reg=bf;ex=af;}else{const rb=bf.length>=2?p4core(bf,sh):null;if(rb&&rb.out){reg=bf;ex=af;}else{reg=bf.concat(af.slice(0,1));ex=af.slice(1);}}}}
  else if(T.length>4){reg=T.slice(0,4);ex=T.slice(4);}
  if(!ex.length&&!hasBrk(sh)&&reg.length<3)return null;
  const r=p4core(reg,sh);r.ex=ex;r.ot=0;r.otp=[];for(let i=0;i<ex.length;i+=2){const a=ex[i],b=ex[i+1]||null,m=b?Math.max(0,mm(b)-mm(a)):0;r.otp.push({i:a,o:b,m});r.ot+=m;}
  r.oi=ex[0]||null;r.oo=ex[1]||null;return r;}
const otPairTag=q=>q&&q.otp&&q.otp.length?`<div class="otpw">${q.otp.map(x=>`<span class="otp"><small>${LG("އޯޓީ އިން","OT In")}</small> <b class="num">${tmMV(x.i)}</b> ${ICF()} <small>${LG("އޯޓީ އައުޓް","OT Out")}</small> <b class="num">${x.o?tmMV(x.o):"-"}</b>${x.o?` <span class="num">(${minTxt(x.m)})</span>`:""}</span>`).join("")}</div>`:"";
const isSat=d=>new Date(d+"T00:00:00").getDay()===6;
const otNeed=t=>t==="contract"?360:t==="permanent"?480:null;
const etLbl=t=>t==="contract"?LG("ކޮންޓްރެކްޓް","Contract"):t==="permanent"?LG("ދާއިމީ","Permanent"):LG("ބާވަތް ނެތް","Type Not Set");
/* minutes worked: check in → check out, break time included */
function workMin(ts,sh){if(!ts||ts.length<2)return null;const mm=t=>hm2m(tmMV(t)),q=p4(ts,sh);
  if(q){if(!q.in||!q.out)return null;const w=mm(q.out)-mm(q.in)+(q.ot||0);return Number.isFinite(w)?Math.max(0,w):null;}
  const w=mm(ts[ts.length-1])-mm(ts[0]);return Number.isFinite(w)?Math.max(0,w):null;}
function otTag(w,et,d){if(w==null)return "";const n=otNeed(et),h=`<span class="wkt">${LG("މަސައްކަތްކުރި","Worked")} <span class="num">${hhmm(w)}</span></span>`;
  if(d&&isSat(d)&&et==="contract")return h+`<span class="otx ok">${LG("ބަންދު ދުވަސް · އޯޓީއަށް","Holiday · OT")} <span class="num">${hhmm(w)}</span></span>`;
  if(n==null)return h;return h+(w>=n?`<span class="otx ok">${LG("އޯޓީއަށް","OT")} <span class="num">${hhmm(w-n)}</span></span>`:`<span class="otx no">${LG(`${n/60} ގަޑިއިރު ފުރިހަމަ ނުވޭ`,`Under ${n/60}h`)} <span class="num">(−${hhmm(n-w)})</span></span>`);}
const P4L=()=>[LG("ޗެކް އިން","Check In"),LG("ބްރޭކް އައުޓް","Break Out"),LG("ބްރޭކް އިން","Break In"),LG("ޗެކް އައުޓް","Check Out")];
const longTag=q=>q&&q.long>0?`<span class="lt">${LG("ބްރޭކް ދިގުވި","Long Break")} +${minTxt(q.long)}</span>`:"";
function earlyBy(tout,n,sh){if(!tout||!sh||!(n>1))return 0;const d=hm2m(sh.end)-t2m(tout);return d>0?d:0;}
const minTxt=m=>m>=60?`${Math.floor(m/60)}${LANG==="en"?"h ":" ގަ. "}${m%60}${LANG==="en"?"m":" މި."}`:`${m} ${LANG==="en"?"min":"މިނެޓް"}`;
const shTag=sh=>sh?`<span class="shtag num" dir="ltr">${esc(sh.start)}–${esc(sh.end)}${hasBrk(sh)?` <svg class='ei' viewBox='0 0 24 24' aria-hidden='true'><path d='M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zM6 1v3M10 1v3M14 1v3'/></svg>${esc(sh.brk)}m`:""}</span>`:"";
function shListModal(){const SH=(SA.sc&&SA.sc.shifts)||[];rgClose();const m=document.createElement("div");m.id="rgModal";m.className="mdl";
  m.innerHTML=`<div class="mdlb" data-rcecancel></div><div class="mdlc uk" role="dialog" aria-modal="true"><div class="mdlh"><div><b class="h">${LG("ޝިފްޓްތައް","Shifts")}</b><small>${LG("ފެށޭ ގަޑި، ނިމޭ ގަޑި، އަދި ލަސްވުމަށް ހުއްދަ މިނެޓް","Start, end and minutes allowed late")}</small></div><button type="button" class="mdlx" data-rcecancel aria-label="Close">${IC("x")}</button></div>
   <div class="mdlbd"><div class="shl">${SH.map(x=>`<div class="shi"><b>${esc(x.name)}</b><span class="num" dir="ltr">${x.start}–${x.end}</span>${hasBrk(x)?`<small class="shbk"><svg class='ei' viewBox='0 0 24 24' aria-hidden='true'><path d='M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zM6 1v3M10 1v3M14 1v3'/></svg> <span class="num">${x.brk}</span> ${LG("މިނެޓް ބްރޭކް","min break")} · 4 ${LG("ފިންގަރ","punches")}</small>`:""}<small>${LG("ހުއްދަ","Late After")} <span class="num">${x.grace}</span> ${LG("މިނެޓް","min")}</small><button class="btn sm ghost" data-shedit="${x.id}">${LG("ބަދަލު","Edit")}</button><button class="btn sm ghost backb" data-shdel="${x.id}">${IC("x")}</button></div>`).join("")||`<div class="empty">${LG("އަދި ޝިފްޓެއް ނެތް","No Shifts Yet")}</div>`}</div></div>
   <div class="mdlf"><button class="btn ghost" data-rcecancel>${LG("ނިންމާ","Close")}</button><button class="btn" data-shnew>${IC("plus")} ${LG("ޝިފްޓެއް އިތުރުކުރައްވާ","Add Shift")}</button></div></div>`;
  document.body.appendChild(m);document.body.classList.add("mdl-open");}
function shModal(ed){ed=ed||{};rgClose();const m=document.createElement("div");m.id="rgModal";m.className="mdl";
  m.innerHTML=`<div class="mdlb" data-rcecancel></div><div class="mdlc ud" role="dialog" aria-modal="true"><div class="mdlh"><div><b class="h">${ed.id?LG("ޝިފްޓް ބަދަލުކުރުން","Edit Shift"):LG("އާ ޝިފްޓެއް","New Shift")}</b></div><button type="button" class="mdlx" data-rcecancel aria-label="Close">${IC("x")}</button></div>
   <div class="mdlbd"><div class="shf2"><label class="full"><span>${LG("ނަން","Name")}</span><input id="shN" dir="auto" value="${esc(ed.name||"")}" placeholder="${LANG==="en"?"e.g. Morning":"މިސާލު: ހެނދުނު"}"></label>
     <label><span>${LG("ފެށޭ","Start")}</span>${tSel("shS",ed.start||"07:00",5)}</label><label><span>${LG("ނިމޭ","End")}</span>${tSel("shE",ed.end||"13:30",5)}</label>
     <label class="chk full"><input type="checkbox" id="shBk" ${hasBrk(ed)?"checked":""}> ${LG("4 ފިންގަރޕްރިންޓް (ބްރޭކް އާއެކު)","4 fingerprints (with a break)")}</label>
     <div class="full shbkf" id="shBkF" ${hasBrk(ed)?"":"hidden"}><label><span>${LG("ބްރޭކްގެ މުއްދަތު (މިނެޓް)","Break Length (Minutes)")}</span><input type="number" id="shBM" min="5" max="240" value="${esc(ed.brk||30)}"></label><small class="pct">${LG("މުވައްޒަފުންނަށް ބްރޭކަށް ދެވޭނީ ކޮންމެ ވަގުތަކުވެސް. ބްރޭކް އައުޓް ޖެހުމަށް ފަހު މި މިނެޓްތަކުގެ ތެރޭގައި ބްރޭކް އިން ޖަހަންވާނެ. ވުރެ ލަސްވެއްޖެނަމަ ބްރޭކް ދިގުވި ކަމަށް ދައްކާނެ.","Staff can take the break at any time. They must press Break In within these minutes after Break Out, or it shows as a long break.")}</small></div>
     <label class="full"><span>${LG("ލަސްވުމަށް ހުއްދަ މިނެޓް","Minutes Allowed Late")}</span><input type="number" id="shG" min="0" max="120" value="${esc(ed.grace??5)}"><small class="pct">${LG("މިސާލު: 07:00 ގައި ފެށޭ ޝިފްޓަކަށް 5 މިނެޓް ދީފިނަމަ 07:05 ގެ ފަހުން އަންނަ މީހުން ލަސްވީ ކަމަށް ބަލާނެ.","Example: with a 07:00 start and 5 minutes, arriving after 07:05 counts as late.")}</small></label></div>
   <div class="msg" role="status" aria-live="polite" id="shMsg"></div></div>
   <div class="mdlf"><button class="btn ghost" data-shlist>${LG("ފަހަތަށް","Back")}</button><button class="btn" data-shsave="${ed.id||""}">${LG("ޝިފްޓް ސޭވްކުރައްވާ","Save Shift")}</button></div></div>`;
  document.body.appendChild(m);document.body.classList.add("mdl-open");setTimeout(()=>{const n=$("#shN");if(n)n.focus();},50);}
async function scLoad(){SA.scl=true;render();try{SA.sc=await rpc("sched_get");}catch(e){SA.sc={err:e.message};}SA.scl=false;render();}
/* the shift a person works on a date: a dated schedule (sched_ov) wins over the regular weekly one */
function schOn(p,d){const O=p&&p.sched_ov;if(O&&Object.prototype.hasOwnProperty.call(O,d))return O[d]||null;const S=p&&p.sched;return S?S[new Date(d+"T00:00:00").getDay()]||null:null;}
const scpD=d=>new Date(d+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
const scpCur=()=>((SA.sc&&SA.sc.periods)||[]).find(x=>String(x.id)===String(SA.scp))||null;
function scView(){if(!SA.sc&&!SA.scl)scLoad();const C=SA.sc;if(!C||SA.scl)return stSeg()+`${SKEL}`;if(C.err)return stSeg()+`<div class="card"><div class="msg err">${esc(C.err)}</div></div>`;
  const SH=C.shifts||[],PR=C.periods||[],P=scpCur(),shN=id=>{const x=SH.find(y=>String(y.id)===String(id));return x?x.name:"";};if(SA.scp&&!P)SA.scp=null;
  const shOpts=v=>SH.map(x=>`<option value="${x.id}"${String(v)===String(x.id)?" selected":""}>${esc(x.name)} (${x.start}–${x.end})</option>`).join("");
  const opt=v=>`<option value="">-</option>${shOpts(v)}`;
  /* dated schedule cell: "" = follow the regular schedule, "off" = day off, else a shift */
  const popt=(v,reg)=>`<option value=""${v==null?" selected":""}>${LG("އާންމު","Regular")}${reg===undefined?"":` (${reg?esc(shN(reg)):LG("ބަންދު","Off")})`}</option><option value="off"${v===0?" selected":""}>${LG("ބަންދު ދުވަސް","Day Off")}</option>${shOpts(v||"")}`;
  const tabs=`<div class="scpb" role="tablist"><button type="button" class="scpt${P?"":" on"}" data-scp="">${LG("އާންމު ޝެޑިއުލް","Regular Schedule")}</button>${PR.map(x=>`<button type="button" class="scpt${P&&P.id===x.id?" on":""}" data-scp="${x.id}"><b>${esc(x.name||LG("ތާރީޚުތަކަށް ޚާއްޞަ","Dated Schedule"))}</b> <span class="num" dir="ltr">${scpD(x.from)} – ${scpD(x.to)}</span></button>`).join("")}<button type="button" class="btn sm ghost" data-scpnew>${IC("plus")} ${LG("ތާރީޚުތަކަށް ޝެޑިއުލެއް","Schedule Between Dates")}</button></div>`;
  const info=P?`<div class="scpi"><div><b>${esc(P.name||LG("ތާރީޚުތަކަށް ޚާއްޞަ ޝެޑިއުލް","Dated Schedule"))}</b> · <span class="num" dir="ltr">${scpD(P.from)} – ${scpD(P.to)}</span><br><small>${LG("މި ތާރީޚުތަކުގެ ތެރޭގައި، ތިރީގައި ބަދަލުކުރާ ދުވަސްތަކަށް މި ޝެޑިއުލް ހިނގާނެ. 'އާންމު' ގައި ހުންނަ ދުވަސްތައް އާންމު ޝެޑިއުލާ އެއްގޮތަށް.","Between these dates, the days you change below follow this schedule. Days left on 'Regular' follow the regular schedule.")}</small></div><span class="scpa"><button type="button" class="btn sm ghost" data-scpedit="${P.id}">${LG("ތާރީޚު ބަދަލުކުރޭ","Edit Dates")}</button><button type="button" class="btn sm ghost backb" data-scpdel="${P.id}">${LG("ޝެޑިއުލް ފޮހެލާ","Delete Schedule")}</button></span></div>`:"";
  const PD=P?P.days||{}:null;
  return stSeg()+`<div class="card shbar"><div><b class="h">${LG("ޝިފްޓްތައް","Shifts")}</b><span class="shchips">${SH.map(x=>`<span class="shtag">${esc(x.name)} <span class="num" dir="ltr">${x.start}–${x.end}</span></span>`).join("")||`<span class="pct">${LG("އަދި ޝިފްޓެއް ނެތް","No Shifts Yet")}</span>`}</span></div><button class="btn" data-shlist>${LG("ޝިފްޓްތައް ބެލުން","Manage Shifts")}</button></div>
   ${SH.length?`<div class="card"><h3 class="h u4">${LG("މުވައްޒަފުންގެ ޝެޑިއުލް","Staff Schedules")}</h3>${tabs}${info}
    <div class="shb"><span>${LG("ހުރިހާ މުވައްޒަފުންނަށް (އާދިއްތަ–ބުރާސްފަތި)","Set for Everyone (Sun–Thu)")}:</span><select id="scAll">${P?popt(undefined):opt("")}</select><button class="btn sm" data-scall>${LG("ހުރިހާ މީހުންނަށް ލާ","Apply to All")}</button></div>
    <p class="pct ul">${P?LG("ބަދަލުކުރުމުން އަމިއްލައަށް ރައްކާވާނެ.","Changes save automatically."):LG("ބަދަލުކުރުމުން އަމިއްލައަށް ރައްކާވާނެ. ހުސްކޮށް ބާއްވަންޏާ ބަންދު ދުވަސް.","Changes save automatically. '-' means a day off.")}</p>
    <div class="hgw"><table class="hg scg"><thead><tr><th class="nmc">${LG("މުވައްޒަފު","Staff")}</th><th>${LG("ހުރިހާ ދުވަސް","All Days")}</th>${WD.map(w=>`<th>${LANG==="en"?w[1]:w[0]}</th>`).join("")}</tr></thead><tbody>
    ${(C.staff||[]).map(p=>{const D=p.days||{},O=P?PD[p.emp_code]||{}:null;return `<tr class="${p.onlist?"":"off"}"><th class="nmc"><b>${esc(p.onlist?NM(p.name_dv,p.name_en):p.name_en)}</b></th>${P
      ?`<td><select data-scprow="${esc(p.emp_code)}"><option value="-" selected>-</option>${popt(undefined).replace(" selected","")}</select></td>${WD.map((w,i)=>{const v=O[i];return `<td><select data-scpday="${esc(p.emp_code)}|${i}" class="${v==null?"":v===0?"offd":"has"}">${popt(v,D[i]||0)}</select></td>`;}).join("")}`
      :`<td><select data-scrow="${esc(p.emp_code)}">${opt("")}</select></td>${WD.map((w,i)=>`<td><select data-scday="${esc(p.emp_code)}|${i}" class="${D[i]?"has":""}">${opt(D[i]||"")}</select></td>`).join("")}`}</tr>`;}).join("")}</tbody></table></div><div class="msg" role="status" aria-live="polite" id="scMsg"></div></div>`:""}`;}
function scpModal(ed){ed=ed||{};rgClose();const m=document.createElement("div");m.id="rgModal";m.className="mdl";
  m.innerHTML=`<div class="mdlb" data-rcecancel></div><div class="mdlc ud" role="dialog" aria-modal="true"><div class="mdlh"><div><b class="h">${ed.id?LG("ތާރީޚު ބަދަލުކުރުން","Edit Dated Schedule"):LG("ތާރީޚުތަކަށް އާ ޝެޑިއުލެއް","New Schedule Between Dates")}</b></div><button type="button" class="mdlx" data-rcecancel aria-label="Close">${IC("x")}</button></div>
   <div class="mdlbd"><div class="shf2"><label class="full"><span>${LG("ނަން","Name")}</span><input id="scpN" dir="auto" value="${esc(ed.name||"")}" placeholder="${LANG==="en"?"e.g. Holiday Reporting":"މިސާލު: ޗުއްޓީގެ ހާޒިރީ"}"></label>
     <label><span>${LG("ފެށޭ ތާރީޚު","From Date")}</span><input type="date" id="scpF" value="${esc(ed.from||"")}"></label><label><span>${LG("ނިމޭ ތާރީޚު","To Date")}</span><input type="date" id="scpT" value="${esc(ed.to||"")}"></label>
     <small class="pct full">${LG("ސޭވްކުރުމަށްފަހު، މި ތާރީޚުތަކަށް ކޮންމެ މުވައްޒަފެއްގެ ޝިފްޓް ކަނޑައަޅުއްވާ. ތާރީޚު ނިމުމުން އަމިއްލައަށް އާންމު ޝެޑިއުލަށް ބަދަލުވާނެ.","After saving, choose each person's shift for these dates. When the dates end, everyone returns to the regular schedule automatically.")}</small></div>
   <div class="msg" role="status" aria-live="polite" id="shMsg"></div></div>
   <div class="mdlf"><button class="btn ghost" data-rcecancel>${LG("ކެންސަލް","Cancel")}</button><button class="btn" data-scpsave="${ed.id||""}">${LG("ޝެޑިއުލް ސޭވްކުރައްވާ","Save Schedule")}</button></div></div>`;
  document.body.appendChild(m);document.body.classList.add("mdl-open");setTimeout(()=>{const n=$("#scpN");if(n)n.focus();},50);}
async function scpSet(emps,days){const m=$("#scMsg"),P=scpCur();if(!P)return;try{await rpc("sched_period_set",{p_period:P.id,p_emps:emps,p_days:days});P.days=P.days||{};emps.forEach(e=>{const o=P.days[e]=P.days[e]||{};for(const k in days){const v=days[k];if(v===""||v==null)delete o[k];else o[k]=v==="off"?0:+v;}});SA.data=null;SA.hdata=null;if(m){m.className="msg ok";m.textContent=LANG==="en"?"Saved":"ރައްކާވެއްޖެ";}render();}catch(e){if(m){m.className="msg err";m.textContent=e.message;}}}
async function scSet(emp,days){const m=$("#scMsg");try{await rpc("sched_set",{p_emp:emp,p_days:days});const p=(SA.sc.staff||[]).find(x=>x.emp_code===emp);if(p){p.days=p.days||{};for(const k in days){if(days[k])p.days[k]=+days[k];else delete p.days[k];}}SA.data=null;SA.hdata=null;if(m){m.className="msg ok";m.textContent=LANG==="en"?"Saved":"ރައްކާވެއްޖެ";}render();}catch(e){if(m){m.className="msg err";m.textContent=e.message;}}}
const REGF=[["index_no","Index no"],["id_no","ID card no"],["name_en","Name (English)"],["name_dv","ނަން (ދިވެހި)"],["grade","Grade (e.g. Grade 2)"],["section","Class (A, B…)"],["sex_en","Sex (Boy/Girl)"],["sex_dv","ޖިންސު"],["dob","Date of birth","date"],["address_en","Address (English)"],["address_dv","އެޑްރެސް (ދިވެހި)"],["island_en","Island (English)"],["island_dv","ރަށް (ދިވެހި)"],["guardian_en","Guardian (English)"],["guardian_dv","ބެލެނިވެރިޔާ (ދިވެހި)"],["guardian_phone","Guardian phone"],["phone","Phone"],["email","Student email"]];
const REGG=[["ދަރިވަރު","Student",[["name_dv","ނަން (ދިވެހިން)","Name (Dhivehi)"],["name_en","ނަން (އިނގިރޭސިން)","Name (English)",0,1],["index_no","އިންޑެކްސް ނަންބަރު","Index no"],["id_no","އައިޑީ ކާޑު ނަންބަރު","ID card no"],["dob","އުފަން ތާރީޚު","Date of birth","date"],["sex_en","ޖިންސު","Sex","sex"]]],
 ["ކްލާސް","Class",[["grade","ގްރޭޑް","Grade","grade",1],["section","ކްލާސް (A، B…)","Section (A, B…)"]]],
 ["އެޑްރެސް","Address",[["address_dv","އެޑްރެސް (ދިވެހިން)","Address (Dhivehi)"],["address_en","އެޑްރެސް (އިނގިރޭސިން)","Address (English)"],["island_dv","ރަށް (ދިވެހިން)","Island (Dhivehi)"],["island_en","ރަށް (އިނގިރޭސިން)","Island (English)"]]],
 ["ބެލެނިވެރިޔާ","Parent / guardian",[["guardian_dv","ބެލެނިވެރިޔާގެ ނަން (ދިވެހިން)","Guardian (Dhivehi)"],["guardian_en","ބެލެނިވެރިޔާގެ ނަން (އިނގިރޭސިން)","Guardian (English)"],["guardian_phone","ބެލެނިވެރިޔާގެ ފޯނު","Guardian phone","tel"],["phone","ފޯނު","Phone","tel"],["email","ދަރިވަރުގެ އީމެއިލް","Student email","email"]]]];
function rgField([k,dv,en,t,req],s){const lab=`<span>${LG(dv,en)}${req?' <b class="req">*</b>':""}</span>`,CL=(RC.me&&RC.me.classes)||[];
  if(t==="grade")return `<label>${lab}<select data-r="grade"><option value=""></option>${CL.map(c=>`<option value="${esc(c.class_en)}"${c.class_en===s.grade?" selected":""}>${esc(NM(c.class_dv,c.class_en))}</option>`).join("")}${s.grade&&!CL.some(c=>c.class_en===s.grade)?`<option selected>${esc(s.grade)}</option>`:""}</select></label>`;
  if(t==="sex")return `<label>${lab}<select data-r="sex_en"><option value=""></option>${[["Boy","ފިރިހެން"],["Girl","އަންހެން"]].map(([o,d])=>`<option value="${o}"${o===s.sex_en?" selected":""}>${LANG==="en"?o:d}</option>`).join("")}</select></label>`;
  const ltr=/_en$|index_no|id_no|phone|email|dob/.test(k);return `<label>${lab}<input type="${t||"text"}" ${ltr?'dir="ltr"':'dir="rtl"'} data-r="${k}" value="${esc(s[k]??"")}"></label>`;}
function rcEditForm(id){const s=(RC.reg||[]).find(x=>x.id===id)||{active:true,grade:RC.rg||""};rgClose();
  const m=document.createElement("div");m.id="rgModal";m.className="mdl";
  m.innerHTML=`<div class="mdlb" data-rcecancel></div><div class="mdlc" role="dialog" aria-modal="true"><div class="mdlh"><div><b class="h">${id?LG("ދަރިވަރުގެ މަޢުލޫމާތު ބަދަލުކުރުން","Edit Student"):LG("އާ ދަރިވަރެއް","New Student")}</b>${id?`<small>${esc(NM(s.name_dv,s.name_en))}</small>`:""}</div><button type="button" class="mdlx" data-rcecancel aria-label="Close">${IC("x")}</button></div>
   <div class="mdlbd">${REGG.map(([dv,en,F])=>`<fieldset><legend>${LG(dv,en)}</legend><div class="rgg">${F.map(x=>rgField(x,s)).join("")}</div></fieldset>`).join("")}
   <label class="chk act"><input type="checkbox" data-r="active" ${s.active?"checked":""}> ${LG("ސްކޫލުގައި ކިޔަވަމުން","Currently at School")}</label></div>
   <div class="mdlf"><div class="msg" role="status" aria-live="polite" id="rcEMsg"></div><button class="btn ghost" data-rcecancel>${LG("ކެންސަލް","Cancel")}</button><button class="btn" data-rcssave="${id||""}">${LG("ދަރިވަރު ސޭވްކުރައްވާ","Save Student")}</button></div></div>`;
  document.body.appendChild(m);document.body.classList.add("mdl-open");setTimeout(()=>{const f=m.querySelector("input,select");if(f)f.focus();},50);}
function rgClose(){const m=$("#rgModal");if(m)m.remove();document.body.classList.remove("mdl-open");}
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("#rgModal"))rgClose();});
function loadXLSX(){return window.XLSX?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement("script");s.src="/vendor/xlsx.full.min.js";s.onload=ok;s.onerror=()=>no(new Error("Could not load the Excel reader"));document.head.appendChild(s);});}
function rcParse(wb){const X=window.XLSX,v=x=>{if(x==null)return null;if(x instanceof Date)return x;const s=String(x).trim();return s===""||s==="-"?null:s;};
  const iso=d=>d instanceof Date?`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`:null;
  const reg=wb.Sheets["Student (Main Registry)"];if(!reg)throw new Error("Sheet 'Student (Main Registry)' not found");
  const R=X.utils.sheet_to_json(reg,{header:1,raw:true,defval:null}),S=[];
  R.forEach(r=>{const g=v(r[11]),nm=v(r[2]);if(!g||!nm)return;const d=r[6] instanceof Date?r[6]:(typeof r[6]==="number"?new Date(Math.round((r[6]-25569)*864e5)):null);
    S.push({id_no:v(r[0]),index_no:v(r[1])&&String(v(r[1])),name_en:nm,name_dv:v(r[3]),phone:v(r[4])&&String(v(r[4])),email:v(r[5]),dob:iso(d),sex_en:v(r[7]),sex_dv:v(r[8]),address_en:v(r[9]),address_dv:v(r[10]),grade:g,island_en:v(r[17]),island_dv:v(r[18]),guardian_dv:v(r[19]),guardian_en:v(r[20]),guardian_phone:v(r[21])&&String(v(r[21]))});});
  const E=[],rc=wb.Sheets["Report Card"];
  if(rc){const cols={10:"att_days",11:"late_days",12:"absent_days",13:"excused_days",14:"teaching_days",16:"height",17:"weight",64:"key_comment",65:"general_comment",70:"comp_en_r",71:"comp_en_w",72:"comp_en_s",73:"comp_dv_r",74:"comp_dv_w",75:"comp_dv_s",76:"comp_ma_ar",77:"comp_ma_re",81:"cd_rules",82:"cd_pers",83:"cd_punct",84:"cd_clean",85:"cd_polite",86:"cd_lead",87:"cd_coop"};
    [["quran",18,0],["islam",22,1],["dhivehi",27,1],["english",32,1],["maths",37,1],["science",42,1],["social",47,0],["hpe",51,0],["arts",55,0],["business",59,1]].forEach(([s,st,m])=>{["comment",...(m?["marks"]:[]),"fa","ma","a"].forEach((k,i)=>cols[st+i]=s+"_"+k);});
    X.utils.sheet_to_json(rc,{header:1,raw:true,defval:null}).slice(5).forEach(r=>{const nm=v(r[0]);if(!nm)return;const d={};for(const [ci,k] of Object.entries(cols)){const x=v(r[ci-1]);if(x!=null&&!(x instanceof Date))d[k]=String(x);}if(Object.keys(d).length)E.push({name_en:nm,data:d});});}
  return {S,E};}
/* ---- printable report ---- */
const enDate=s=>{if(!s)return"";const d=new Date(String(s).slice(0,10)+"T00:00:00");return isNaN(d)?esc(s):`${d.getDate()} ${["January","February","March","April","May","June","July","August","September","October","November","December"][d.getMonth()]} ${d.getFullYear()}`;};
const num=x=>{const n=parseFloat(x);return isNaN(n)?null:n;};
const pct=(a,t)=>t?(Math.round(a/t*1000)/10).toFixed(a/t*100%1?1:0):"-";
function gradeOf(p){if(p==null)return "MC";return p>=85?"A+":p>=75?"A":p>=64?"B":p>=50?"C":p>=40?"D":p>=35?"E":p>=1?"F":"MC";}
function rcHTML(R){const T=R.term||{},C=R.class||{},O=location.origin,rd=enDate(T.report_date||T.end_date);
  const L2=(en,dv)=>`<span class="en">${en}</span><span class="tn">${dv}</span>`;
  const head=(s)=>`<header class="hd"><img class="lgc" src="${O}/logo-white.png" alt=""><img class="lgb" src="${O}/logo-black.png" alt=""><div class="ht"><div class="sn">Kon'dey School</div><div class="mn">Ministry of Education, Higher Education and Skills Development</div></div><div class="hr"><div class="rt">Student Progress Report</div><div class="rtd">ދަރިވަރުގެ ރިޕޯޓް ކާޑު</div><div class="tm">${esc(T.name_en||"")}</div></div></header>`;
  const strip=(s,cls)=>`<div class="strip"><div><small>Student · <span class="tn">ދަރިވަރު</span></small><b>${esc(s.name_en)}</b>${s.name_dv?`<i class="tn">${esc(s.name_dv)}</i>`:""}</div><div><small>Class · <span class="tn">ކުލާސް</span></small><b>${esc(cls)}</b></div><div><small>Index No.</small><b>${esc(s.index_no||"—")}</b></div><div><small>ID Card</small><b>${esc(s.id_no||"—")}</b></div></div>`;
  const out=R.students.map(({s,data:d})=>{const ct=(T.class_teachers||{})[s.grade]||C.teacher_en||"",ld=(T.leads||{})[s.grade]||"",cls=[s.grade,s.section].filter(Boolean).join(" ");
    const foot=(n,tot)=>`<footer class="ft"><span>${esc(s.name_en)} · ${esc(cls)}</span><span>${esc(T.name_en||"")}</span><span>Page ${n} of ${tot}</span></footer>`;
    const sec=(en,dv)=>`<h3 class="sec"><span>${en}</span><span class="tn">${dv}</span></h3>`;
    const fld=(en,dv,v,wide)=>`<div class="fld${wide?" w":""}"><label>${en}<span class="tn">${dv}</span></label><div class="v">${v||"—"}</div></div>`;
    const TD=num(T.teaching_days||d.teaching_days),AT=num(d.att_days),AP=TD&&AT!=null?Math.round(AT/TD*1000)/10:null;
    const tile=(en,dv,v,cl)=>`<div class="tile ${cl||""}"><b>${v??"—"}</b><span>${en}</span><span class="tn">${dv}</span></div>`;
    const p1=`${fld("Full Name","ފުރިހަމަ ނަން",esc(s.name_en)+(s.name_dv?`<div class="tn sub">${esc(s.name_dv)}</div>`:""),1)}${fld("Identity Number","އައިޑީ ކާޑު ނަންބަރު",esc(s.id_no||""))}${fld("Date of Birth","އުފަން ތާރީޚު",enDate(s.dob))}
      ${fld("Grade","ގްރޭޑް",esc(s.grade||""))}${fld("Class","ކުލާސް",esc(cls))}${fld("Permanent Address","ދާއިމީ އެޑްރެސް",esc(s.address_en||""))}${fld("Atoll / Island","އަތޮޅު / ރަށް",esc(s.island_en||""))}
      ${fld("Parent / Guardian","ބެލެނިވެރިޔާ",esc(s.guardian_en||"")+(s.guardian_dv?`<div class="tn sub">${esc(s.guardian_dv)}</div>`:""),1)}`;
    const page1=`${sec("Student Particulars","ދަރިވަރުގެ މަޢުލޫމާތު")}<div class="grid">${p1}</div>
      ${sec("Term Dates","ޓާމުގެ ތާރީޚުތައް")}<div class="dates"><div><small><span>Term started</span><span class="tn">ފެށުނު</span></small><b>${enDate(T.start_date)||"—"}</b></div><div><small><span>Term ended</span><span class="tn">ނިމުނު</span></small><b>${enDate(T.end_date)||"—"}</b></div><div><small><span>School re-opens</span><span class="tn">ހުޅުވޭނީ</span></small><b>${enDate(T.reopen_date)||"—"}</b></div></div>
      ${sec("Attendance","ޙާޒިރީ")}<div class="tiles">${tile("Days to attend","ޙާޒިރުވާން ޖެހޭ",TD)}${tile("Days attended","ޙާޒިރުވި",AT,"g")}${tile("Days absent","ހާޟިރުނުވާ",num(d.absent_days),num(d.absent_days)?"r":"")}${tile("Excused","ބަލިވެގެން",num(d.excused_days))}${tile("Days late","ގަޑިޖެހުނު",num(d.late_days),num(d.late_days)?"a":"")}</div>
      ${AP!=null?`<div class="meter"><div class="ml"><span>Attendance rate · <span class="mlv">ޙާޒިރީގެ މިންވަރު</span></span><b>${AP}%</b></div><div class="mb"><i style="width:${Math.min(100,AP)}%"></i></div></div>`:""}
      ${sec("Physical Development","ހެދި ބޮޑުވުން")}<div class="tiles two">${tile("Height (cm)","އިސްކޮޅު (ސ.މ)",d.height?esc(d.height):null)}${tile("Weight (kg)","ބަރުދަން (ކ.ގ)",d.weight?esc(d.weight):null)}${(()=>{const hb=+d.height>0&&+d.weight>0,bm=hb?+d.weight/Math.pow(+d.height/100,2):0,on=Math.min(Date.now(),new Date(T.report_date||T.end_date||Date.now())),ck=hb&&window.bmiCat?window.bmiCat(bm,/^g/i.test(s.sex_en||"")?2:/^b/i.test(s.sex_en||"")?1:0,s.dob,on):null,CT={under:["Underweight","ބަރުދަން ކުޑަ","#1D4ED8"],healthy:["Healthy weight","ރަނގަޅު ބަރުދަން","#15803D"],over:["Overweight","ބަރުދަން ބޮޑު","#C2410C"],obese:["Obesity","މާބޮޑު ބަރުދަން","#B91C1C"]}[ck];return `<div class="tile"><b>${hb?(Math.round(bm*10)/10).toFixed(1):"—"}</b><span>BMI (kg/m²)</span><span class="tn">ބީއެމްއައި</span>${CT?`<span style="display:block;margin-top:4px;font-weight:700;color:${CT[2]}">${CT[0]}</span>`:""}</div>`;})()}</div>`;
    const filled=k=>d[k+"_comment"]||d[k+"_fa"]||d[k+"_ma"]||d[k+"_a"];
    const CMAP={english:[["comp_en_r","Reading"],["comp_en_w","Writing"],["comp_en_s","Speaking"]],dhivehi:[["comp_dv_r","Reading"],["comp_dv_w","Writing"],["comp_dv_s","Speaking"]],maths:[["comp_ma_ar","Arithmetics"],["comp_ma_re","Reasoning"]]};
    const lvc=v=>({Exceeding:"l4",Proficient:"l3",Developing:"l2","Need Support":"l1"}[v]||"");
    const subj=k=>{const s0=RSUB.find(x=>x[0]===k),fa=num(d[k+"_fa"]),ma=num(d[k+"_ma"]),a=num(d[k+"_a"]),t=(fa||0)+(ma||0)+(a||0),w=x=>t?(x||0)/t*100:0;
      const cm=CMAP[k]?`<div class="lv">${CMAP[k].map(([ck,n])=>`<span class="${lvc(d[ck])}"><small>${n}</small>${esc(d[ck]||"—")}</span>`).join("")}</div>`:"";
      return `<div class="sj"><div class="sjh"><div><b>${s0[2]}</b></div>
        <div class="oc">${t?`<div class="bar3"><i class="fa" style="width:${w(fa)}%"></i><i class="ma" style="width:${w(ma)}%"></i><i class="a" style="width:${w(a)}%"></i></div>`:""}
        <div class="ocn"><span class="fa"><i></i><b>${fa??"–"}</b><small>FA${fa==null?"":" · "+pct(fa,t)+"%"}</small></span><span class="ma"><i></i><b>${ma??"–"}</b><small>MA${ma==null?"":" · "+pct(ma,t)+"%"}</small></span><span class="a"><i></i><b>${a??"–"}</b><small>A${a==null?"":" · "+pct(a,t)+"%"}</small></span><span class="tt"><b>${t||"–"}</b><small>Total</small></span></div></div><span class="tn sjd">${s0[1]}</span></div>
        <div class="cmt" dir="auto">${esc(d[k+"_comment"]||"")||'<span class="none">No comment</span>'}</div>${cm}</div>`;};
    const ks=["quran","islam","dhivehi","english","maths","science","social","hpe","arts","business"].filter(k=>filled(k)||(k!=="quran"&&k!=="business"));
    /* height of one subject block in mm, measured from printed cards: English comments take about 6.3 a line and Dhivehi about 5.2; a competency row adds 8.5 */
    const est=k=>{const c=String(d[k+"_comment"]||"").trim();if(!c)return 22.5+(CMAP[k]?8.5:0);let h=0,lat=0;c.split("\n").forEach(l=>{const dv=/[\u0780-\u07BF]/.test(l);if(!dv)lat=1;h+=Math.max(1,Math.ceil(l.length/(dv?105:104)))*(dv?5.2:6.3);});return 20.4+(lat?1.9:0)+h+(CMAP[k]?8.5:0);};
    const packs=[];let cur=[],h=0;ks.forEach(k=>{const e=est(k);if(cur.length&&h+e>(packs.length?214:206)){packs.push(cur);cur=[];h=0;}cur.push(k);h+=e;});if(cur.length)packs.push(cur);
    const legend=`<div class="legend"><span><i class="fa"></i>FA · Fully achieved · <span class="lv">ފުރިހަމައަށް ހާސިލްވެފައި</span></span><span><i class="ma"></i>MA · Mostly achieved · <span class="lv">ބޮޑުބައި ހާސިލްވެފައި</span></span><span><i class="a"></i>A · Achieving · <span class="lv">ހާސިލްވަމުންދަނީ</span></span></div>`;
    const lkey=`<div class="lkey"><b>Competency levels:</b> <span class="l4">Exceeding</span><span class="l3">Proficient</span><span class="l2">Developing</span><span class="l1">Need Support</span></div>`;
    const subPages=packs.map((pk,i)=>`${sec(i?"Subject Teachers' Feedback (continued)":"Subject Teachers' Feedback","މާއްދާ ޓީޗަރުންގެ ބަޔާން")}${i?"":legend}${pk.map(subj).join("")}${i===packs.length-1?lkey:""}`);
    const ex=EXTRA.filter(([k])=>d[k]);
    const cdc=v=>({Excellent:0,Good:1,"Needs Improvement":2}[v]);
    const page4=`${sec("Student Conduct","އަޚްލާޤާއި ސުލޫކު")}<table class="cd"><thead><tr><th></th><th>Rating</th><th></th></tr></thead><tbody>${COND.map(([k,en,dv])=>{const c=cdc(d[k]);return `<tr><td><b>${en}</b></td><td class="ck">${c!=null?`<span class="cr c${c}">${["Excellent","Good","Needs Improvement"][c]}</span>`:"—"}</td><td class="cdv"><span class="tn">${dv}</span></td></tr>`;}).join("")}</tbody></table>
      ${ex.length?`${sec("Extra Activities","އިތުރު ހަރަކާތްތައް")}<div class="grid">${ex.map(([k,en,dv])=>fld(en,dv,`<span dir="auto">${esc(d[k])}</span>`)).join("")}</div>`:""}
      ${sec("Key Competencies","މައިގަނޑު ޤާބިލިއްޔަތުތައް")}<div class="note" dir="auto">${esc(d.key_comment||"")||'<span class="none">—</span>'}</div>
      ${sec("Class Teacher's Comment","ކުލާސް ޓީޗަރުގެ ބަޔާން")}<div class="note" dir="auto">${esc(d.general_comment||"")||'<span class="none">—</span>'}</div>
      <div class="sigs">${[["Class Teacher","ކުލާސް ޓީޗަރ",ct],["Leading Teacher","ލީޑިންގް ޓީޗަރ",ld],["Head of School","ސްކޫލުގެ ވެރިޔާ",T.head_of_school||""]].map(([en,dv,n])=>`<div><div class="sl"></div><b>${esc(n)||"&nbsp;"}</b><span>${en} · <span class="tn">${dv}</span></span><small>Date: ${rd||"—"}</small></div>`).join("")}</div>`;
    const out60=T.marks_out_of||60,gcl=g=>({"A+":"g1",A:"g1",B:"g2",C:"g3",D:"g4",E:"g4",F:"g5",MC:"g6"}[g]);
    const mrows=MARKSUB.map(k=>{const s0=RSUB.find(x=>x[0]===k),m=num(d[k+"_marks"]),p=m==null?null:m/out60*100,g=gradeOf(p);return {s0,m,p,g};});
    const tot=mrows.reduce((a,x)=>a+(x.m||0),0),cnt=mrows.filter(x=>x.m!=null).length,avg=cnt?tot/(cnt*out60)*100:null;
    const page5=MARKG.includes(s.grade)?`${sec("Term Test Marks","ޓާމް ޓެސްޓުގެ މާކްސް")}<table class="mk"><thead><tr><th>Subject · <span class="tn">މާއްދާ</span></th><th>Marks<small> / ${out60}</small></th><th>Percentage</th><th>Grade</th></tr></thead><tbody>${mrows.map(({s0,m,p,g})=>`<tr><td><b>${s0[2]}</b><span class="tn">${s0[1]}</span></td><td class="c">${m??"—"}</td><td><div class="pb"><i style="width:${p==null?0:Math.min(100,p)}%"></i></div><span class="pv">${p==null?"—":(Math.round(p*10)/10)+"%"}</span></td><td class="c"><span class="gd ${gcl(g)}">${g}</span></td></tr>`).join("")}</tbody>
      <tfoot><tr><td><b>Total</b></td><td class="c" style="white-space:nowrap"><b style="display:inline">${cnt?tot:"—"}</b><small> / ${cnt*out60||"—"}</small></td><td><span class="pv"><b>${avg==null?"—":(Math.round(avg*10)/10)+"%"}</b></span></td><td class="c">${avg==null?"":`<span class="gd ${gcl(gradeOf(avg))}">${gradeOf(avg)}</span>`}</td></tr></tfoot></table>
      <div class="gkey">${[["A+","85–100","g1"],["A","75–84","g1"],["B","64–74","g2"],["C","50–63","g3"],["D","40–49","g4"],["E","35–39","g4"],["F","1–34","g5"],["MC","Missed","g6"]].map(([g,r,c])=>`<span><i class="gd ${c}">${g}</i>${r}</span>`).join("")}</div>`:"";
    const pages=[page1,...subPages,page4,page5].filter(Boolean),n=pages.length;
    return pages.map((p,i)=>`<section class="pg">${i===0?head(s):`<div class="mini"><img class="lgc" src="${O}/logo.png" alt=""><img class="lgb" src="${O}/logo-black.png" alt=""><span>KON'DEY SCHOOL · Student Progress Report · ${esc(T.name_en||"")}</span></div>`}${strip(s,cls)}<div class="body">${p}</div>${foot(i+1,n)}</section>`).join("");}).join("");
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Report cards · ${esc(C.class_en||"")} · ${esc(T.name_en||"")}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com"><style>
  @font-face{font-family:Faruma;src:url("${O}/Faruma%20V2.0%20(official%20release).ttf")}@font-face{font-family:Waheed;src:url(${O}/MV_A_Waheed_Bold.ttf) format("truetype")}
  @page{size:A4;margin:0}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  :root{--r:#C8102E;--rd:#8E0B22;--ink:#111827;--mu:#6B7280;--ln:#E5E7EB;--bg:#F9FAFB}
  body{margin:0;font:10.5pt/1.45 "Exo 2",Arial,sans-serif;color:var(--ink);background:#E5E7EB}
  .tn{font-family:ExoL,Faruma,"MV Faseyha",sans-serif;direction:rtl;unicode-bidi:isolate}
  .bar{position:sticky;top:0;z-index:5;background:var(--rd);color:#fff;padding:10px 18px;display:flex;align-items:center;justify-content:space-between;font-weight:600}.bar button{background:#fff;color:var(--r);border:0;border-radius:8px;padding:8px 18px;font:700 13px "Exo 2",Arial;cursor:pointer}
  .pg{background:#fff;width:210mm;min-height:297mm;margin:14px auto;position:relative;display:flex;flex-direction:column;box-shadow:0 4px 20px rgba(0,0,0,.12)}
  .hd{display:flex;align-items:center;gap:14px;padding:11mm 14mm 8mm;background:linear-gradient(120deg,var(--rd),var(--r) 65%,#DC2F48);color:#fff}
  .hd img{width:58px;height:58px}.ht{flex:1}.sn{font-weight:800;font-size:19pt;letter-spacing:.06em;line-height:1.1}.sd{font-family:ExoL,Waheed,Faruma,sans-serif;font-size:13pt;opacity:.9;direction:rtl;text-align:left}
  .hr{text-align:right}.rt{font-weight:700;font-size:12.5pt;text-transform:uppercase;letter-spacing:.08em}.rtd{font-family:ExoL,Waheed,Faruma,sans-serif;font-size:12pt;opacity:.9}.tm{display:inline-block;margin-top:4px;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.35);border-radius:99px;padding:2px 12px;font-weight:700;font-size:9.5pt}
  .mini{display:flex;align-items:center;gap:8px;padding:7mm 14mm 0;color:var(--mu);font-size:8.5pt;font-weight:600;letter-spacing:.04em;text-transform:uppercase}.mini img{width:22px;height:22px}
  .strip{display:grid;grid-template-columns:2.4fr 1fr 1fr 1.1fr;margin:5mm 14mm 0;border:1px solid var(--ln);border-radius:8px;background:var(--bg);overflow:hidden}
  .strip>div{padding:6px 10px;border-inline-start:1px solid var(--ln)}.strip>div:first-child{border:0}.strip small{display:block;font-size:7.5pt;color:var(--mu);text-transform:uppercase;letter-spacing:.06em;font-weight:600}.strip b{font-size:10.5pt}.strip i{font-style:normal;display:block;font-size:10pt;color:#374151;text-align:left}
  .body{flex:1;padding:2mm 14mm 0}
  .sec{display:flex;justify-content:space-between;align-items:baseline;margin:6mm 0 3mm;padding-bottom:4px;border-bottom:2px solid var(--r);font-size:11pt;font-weight:800;color:var(--rd);text-transform:uppercase;letter-spacing:.05em}.sec .tn{font-family:ExoL,Waheed,Faruma,sans-serif;font-size:12.5pt;font-weight:400;text-transform:none;letter-spacing:0}
  .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border:1px solid var(--ln);border-radius:8px;overflow:hidden}
  .fld{padding:7px 10px;border-bottom:1px solid var(--ln);border-inline-end:1px solid var(--ln)}.fld.w{grid-column:span 2}
  .fld label{display:flex;justify-content:space-between;gap:6px;font-size:7.5pt;color:var(--mu);text-transform:uppercase;letter-spacing:.05em;font-weight:600}.fld label .tn{text-transform:none;letter-spacing:0;font-size:9pt}
  .fld .v{font-weight:600;font-size:10.5pt;margin-top:2px}.fld .sub{font-weight:400;font-size:10.5pt;color:#374151;text-align:left}
  .dates{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.dates>div{border:1px solid var(--ln);border-radius:8px;padding:8px 12px;border-top:3px solid var(--r)}.dates small{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font-size:8pt;color:var(--mu);font-weight:600}.dates small .tn{font-family:Waheed,Faruma,sans-serif;font-size:11pt;font-weight:400;color:var(--rd);direction:rtl}.dates b{font-size:11pt}
  .tiles{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}.tiles.two{grid-template-columns:repeat(3,1fr);max-width:90%}
  .tile{border:1px solid var(--ln);border-radius:8px;padding:9px 8px;text-align:center;background:var(--bg)}.tile b{display:block;font-size:19pt;font-weight:800;line-height:1.1}.tile span{display:block;font-size:8pt;color:var(--mu);font-weight:600}.tile .tn{font-size:8.5pt;font-weight:400}
  .tile.g b{color:#15803D}.tile.r b{color:#DC2626}.tile.a b{color:#D97706}
  .meter{margin-top:8px}.strip .tn{font-family:Waheed,Faruma,sans-serif;font-weight:400;font-style:normal;text-transform:none;letter-spacing:0}.strip small .tn{font-size:9.5pt}.ml{display:flex;justify-content:space-between;font-size:9pt;color:var(--mu);font-weight:600}.ml .mlv{font-family:Waheed,Faruma,sans-serif;font-weight:400;font-size:10.5pt;direction:rtl;unicode-bidi:isolate}.ml b{color:#15803D;font-size:11pt}.mb{height:8px;border-radius:99px;background:#F3F4F6;overflow:hidden;margin-top:4px}.mb i{display:block;height:100%;background:linear-gradient(90deg,#16A34A,#22C55E)}
  .legend{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:8pt;color:var(--mu);margin:-1mm 0 3mm}.legend .lv{font-family:Waheed,Faruma,sans-serif;font-weight:400;font-size:9.5pt;direction:rtl;unicode-bidi:isolate}.legend i{display:inline-block;width:9px;height:9px;border-radius:2px;margin-inline-end:5px;vertical-align:-1px}
  i.fa,.bar3 .fa{background:#16A34A}i.ma,.bar3 .ma{background:#F59E0B}i.a,.bar3 .a{background:#94A3B8}
  .sj{border:1px solid var(--ln);border-radius:8px;margin-bottom:3mm;overflow:hidden;break-inside:avoid}
  .sjh{display:flex;justify-content:space-between;align-items:center;gap:12px;background:var(--bg);padding:6px 10px;border-bottom:1px solid var(--ln)}
  .sjh>div:first-child b{font-size:11pt;font-weight:800;margin-inline-end:8px}.sjh .sjd{font-family:ExoL,Waheed,Faruma,sans-serif;font-size:11pt;color:var(--rd);flex:none}
  .oc{min-width:58%;margin-inline-start:auto}.bar3{display:flex;height:6px;border-radius:99px;overflow:hidden;background:#EEF0F3;margin-bottom:4px}.bar3 i{display:block;height:100%}
  .oc{min-width:58%}.bar3{gap:2px;height:8px;background:none;margin-bottom:6px}.bar3 i{border-radius:99px;min-width:3px}
  .ocn{display:grid;grid-template-columns:repeat(3,1fr) auto;gap:6px;font-size:8pt;color:var(--mu);font-weight:600;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  .ocn>span{display:flex;align-items:baseline;gap:5px;background:#fff;border:1px solid var(--ln);border-radius:7px;padding:3px 8px;position:relative;padding-inline-start:16px;white-space:nowrap}
  .ocn>span i{position:absolute;inset-inline-start:7px;top:50%;width:6px;height:6px;margin-top:-3px;border-radius:50%}
  .ocn b{color:var(--ink);font-size:12pt;font-weight:800;line-height:1}.ocn small{font-size:7.5pt;font-weight:600}
  .ocn .fa i{background:#16A34A}.ocn .ma i{background:#F59E0B}.ocn .a i{background:#94A3B8}
  .ocn .fa b{color:#15803D}.ocn .ma b{color:#B45309}.ocn .a b{color:#475569}
  .ocn .tt{background:#111827;border-color:#111827;padding-inline-start:10px}.ocn .tt b{color:#fff}.ocn .tt small{color:#D1D5DB}
  .cmt{padding:7px 11px;font-family:"Exo 2",Arial,Faruma,"MV Faseyha",sans-serif;font-size:10pt;line-height:1.85;unicode-bidi:plaintext;text-align:start;white-space:pre-line}
  .none{color:#9CA3AF;font-style:italic}
  .lv{display:flex;gap:6px;padding:0 10px 8px;flex-wrap:wrap}.lv span{border-radius:6px;padding:2px 9px;font-size:8.5pt;font-weight:700;background:#F3F4F6;color:#374151}.lv small{font-weight:500;margin-inline-end:5px;opacity:.85}
  .l4{background:#166534!important;color:#fff!important}.l3{background:#DCFCE7!important;color:#166534!important}.l2{background:#FEF3C7!important;color:#92400E!important}.l1{background:#FEE2E2!important;color:#991B1B!important}
  .lkey{font-size:8pt;color:var(--mu);margin-top:2mm;display:flex;gap:6px;align-items:center;flex-wrap:wrap}.lkey span{border-radius:5px;padding:1px 8px;font-weight:700}
  table{width:100%;border-collapse:separate;border-spacing:0;border:1px solid var(--ln);border-radius:8px;overflow:hidden}
  th{background:var(--bg);font-size:8pt;text-transform:uppercase;letter-spacing:.05em;color:var(--mu);font-weight:700;padding:7px 10px;border-bottom:1px solid var(--ln);text-align:left}
  td{padding:6px 10px;border-bottom:1px solid var(--ln);font-size:10pt}tbody tr:last-child td{border-bottom:0}
  td b{display:block}td .tn{display:block;font-family:Waheed,Faruma,sans-serif;font-size:11pt;color:var(--mu);text-align:left}
  .cd th:not(:first-child){text-align:center;width:24%}.cd th:first-child,.cd th:last-child{width:38%}.ck .cr{display:inline-block;min-width:108px;padding:3px 12px;border-radius:999px;font-weight:700;font-size:9pt;white-space:nowrap}.ck .cr.c0{background:#DCFCE7;color:#14532D}.ck .cr.c1{background:#ECFCCB;color:#3F6212}.ck .cr.c2{background:#FEE2E2;color:#B91C1C}.cd td{vertical-align:middle}.cd td.cdv .tn{text-align:right;direction:rtl;unicode-bidi:isolate}.ck{text-align:center}.ck i{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;color:#fff;font-style:normal;font-weight:800;font-size:10pt}.c0{background:#166534}.c1{background:#22C55E}.c2{background:#DC2626}
  .note{border:1px solid var(--ln);border-inline-start:4px solid var(--r);border-radius:8px;padding:9px 12px;font-family:"Exo 2",Arial,Faruma,"MV Faseyha",sans-serif;font-size:10pt;line-height:1.9;min-height:20mm;unicode-bidi:plaintext;text-align:start;white-space:pre-line;background:#fff}
  .sigs{display:grid;grid-template-columns:repeat(3,1fr);gap:10mm;margin-top:12mm}.sigs>div{display:flex;flex-direction:column;gap:2px;font-size:9pt}.sl{height:12mm;border-bottom:1.5px solid #374151;margin-bottom:4px}.sigs b{font-size:10pt}.sigs span{color:var(--mu);font-weight:600;font-size:8.5pt}.sigs span .tn{font-family:ExoL,Waheed,Faruma,sans-serif;font-size:10pt}.sigs small{color:var(--mu)}
  .mk td.c{text-align:center}.mk th:not(:first-child){text-align:center}.mk tfoot td{background:var(--bg);border-top:2px solid var(--ln);border-bottom:0}
  .pb{display:inline-block;width:60%;height:7px;border-radius:99px;background:#EEF0F3;overflow:hidden;vertical-align:middle}.pb i{display:block;height:100%;background:var(--r)}.pv{display:inline-block;width:36%;text-align:right;font-weight:600}
  .gd{display:inline-grid;place-items:center;min-width:30px;height:22px;border-radius:6px;font-weight:800;font-size:9.5pt;font-style:normal;padding:0 6px}
  .g1{background:#166534;color:#fff}.g2{background:#22C55E;color:#fff}.g3{background:#FEF3C7;color:#92400E}.g4{background:#FED7AA;color:#9A3412}.g5{background:#FEE2E2;color:#991B1B}.g6{background:#E5E7EB;color:#374151}
  .gkey{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:4mm;font-size:8.5pt;color:var(--mu)}.gkey span{display:flex;align-items:center;gap:5px}.gkey .gd{height:18px;min-width:26px;font-size:8pt}
  .ft{display:flex;justify-content:space-between;margin:0 14mm;padding:4mm 0 7mm;border-top:1px solid var(--ln);font-size:8pt;color:var(--mu);font-weight:600}
  .mn{font-weight:700;font-size:8.6pt;line-height:1.3;margin-top:3px}.hr{flex:none}.rt{white-space:nowrap}.sn{letter-spacing:.01em}.bar .bb{display:flex;gap:8px}.bar button.alt{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.6)}
  body.bw{--r:#000;--rd:#000;--ink:#000;--mu:#4B4B4B;--ln:#8C8C8C;--bg:#F3F3F3}
  body.bw{color:#000}
  body.bw .hd{background:#fff;color:#000;border-bottom:3px double #000;margin:0 14mm;padding:10mm 0 5mm}
  body.bw .sd,body.bw .rtd{opacity:1;color:#222}
  body.bw .tm{background:#000;border-color:#000;color:#fff}
  body.bw .sec{color:#000;border-bottom:2px solid #000}
  body.bw .strip,body.bw .tile,body.bw .sjh,body.bw th,body.bw .mk tfoot td{background:#F3F3F3}
  body.bw .strip i,body.bw .fld .sub{color:#222}
  body.bw .dates>div{border-top:3px solid #000}
  body.bw .dates small .tn,body.bw .sjh .sjd{color:#000}
  body.bw .tile.g b,body.bw .tile.r b,body.bw .tile.a b,body.bw .ml b{color:#000}
  body.bw .mb{background:#fff;border:1px solid #000;height:9px}
  body.bw .mb i{background:#000}
  body.bw i.fa,body.bw .bar3 .fa,body.bw .ocn .fa i{background:#000}
  body.bw i.ma,body.bw .bar3 .ma,body.bw .ocn .ma i{background:repeating-linear-gradient(135deg,#000 0 1.6px,#fff 1.6px 3.4px);box-shadow:inset 0 0 0 1px #000}
  body.bw i.a,body.bw .bar3 .a,body.bw .ocn .a i{background:#fff;box-shadow:inset 0 0 0 1px #000}
  body.bw .bar3{height:9px}
  body.bw .legend i{width:16px;height:9px}
  body.bw .ocn>span{border-color:#000}
  body.bw .ocn>span i{width:8px;height:8px;margin-top:-4px;inset-inline-start:6px}
  body.bw .ocn>span{padding-inline-start:19px}
  body.bw .ocn .fa b,body.bw .ocn .ma b,body.bw .ocn .a b{color:#000}
  body.bw .ocn small{color:#333}
  body.bw .ocn .tt{background:#000;border-color:#000;padding-inline-start:10px}
  body.bw .ocn .tt small{color:#fff}
  body.bw .lv span{background:#fff;color:#000;border:1px solid #8C8C8C}
  body.bw .l4{background:#000!important;color:#fff!important;border:1px solid #000!important}
  body.bw .l3{background:#595959!important;color:#fff!important;border:1px solid #595959!important}
  body.bw .l2{background:#DADADA!important;color:#000!important;border:1px solid #8C8C8C!important}
  body.bw .l1{background:#fff!important;color:#000!important;border:1px dashed #000!important}
  body.bw .ck .cr.c0{background:#000;color:#fff}
  body.bw .ck .cr.c1{background:#DADADA;color:#000;box-shadow:inset 0 0 0 1px #8C8C8C}
  body.bw .ck .cr.c2{background:#fff;color:#000;box-shadow:inset 0 0 0 1px #000}
  body.bw .c0{background:#000}
  body.bw .c1{background:#595959}
  body.bw .c2{background:#fff;color:#000!important;box-shadow:inset 0 0 0 1.5px #000}
  body.bw td .tn,body.bw .sigs span,body.bw .sigs small,body.bw .ft,body.bw .legend,body.bw .lkey{color:#333}
  body.bw .note{border-inline-start:4px solid #000}
  body.bw .sl{border-bottom:1.5px solid #000}
  body.bw .pb{background:#fff;box-shadow:inset 0 0 0 1px #000}
  body.bw .pb i{background:#000}
  body.bw .g1{background:#000;color:#fff}
  body.bw .g2{background:#595959;color:#fff}
  body.bw .g3{background:#BFBFBF;color:#000}
  body.bw .g4{background:#E6E6E6;color:#000}
  body.bw .g5{background:#fff;color:#000;box-shadow:inset 0 0 0 1px #000}
  body.bw .g6{background:#fff;color:#000;box-shadow:inset 0 0 0 1px #8C8C8C}
  body.bw .none{color:#666}
  body.bw .pg [style*="color"]{color:#000!important}
  body.bw .hd img.lgc,body.bw .mini img.lgc,body:not(.bw) .hd img.lgb,body:not(.bw) .mini img.lgb{display:none}
  body.bw .bar{background:#111}body.bw .bar button{color:#111}body.bw .bar button.alt{color:#fff}
  @media print{body{background:#fff}.bar{display:none}.pg{margin:0;box-shadow:none;break-after:page}}
  </style></head><body class="bw"><div class="bar"><span>${esc(C.class_en||"")} · ${R.students.length} report card${R.students.length===1?"":"s"}</span><span class="bb"><button class="alt" id="bwT" onclick="var b=document.body.classList.toggle('bw');this.textContent=b?'Switch to Colour':'Switch to Black and White';try{localStorage.setItem('ksp_rc_bw',b?'1':'0')}catch(e){}">Switch to Colour</button><button onclick="print()">Print / Save as PDF</button></span></div><script>try{if(localStorage.getItem("ksp_rc_bw")==="0"){document.body.classList.remove("bw");document.getElementById("bwT").textContent="Switch to Black and White";}}catch(e){}
  function fit(){document.querySelectorAll(".pg").forEach(function(pg){var b=pg.querySelector(".body");if(!b)return;b.style.zoom="";var max=pg.offsetWidth*297/210+2,z=1;for(var i=0;i<12&&pg.scrollHeight>max;i++){z-=0.03;b.style.zoom=z;}});}
  window.addEventListener("load",function(){fit();setTimeout(fit,600);});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);window.addEventListener("beforeprint",fit);<\/script>${out||'<p style="padding:20px">No students.</p>'}</body></html>`;}
async function rcPrint(sid){const w=window.open("","_blank");if(w)w.document.write('<p style="font:16px Arial;padding:20px">Loading…</p>');
  try{const R=await rpc("rc_report",{p_term:RC.term,p_class:RC.cls,p_student:sid||null});const html=rcHTML(R);if(w){w.document.open();w.document.write(html);w.document.close();}else{const u=URL.createObjectURL(new Blob([html],{type:"text/html"}));location.href=u;}}
  catch(e){if(w)w.close();alert(e.message);}}
/* ---- Stationery voucher letters (Grade 1-9) ---- */
function vcHTML(L){const O=location.origin,cl=t=>String(t||"").replace(/([\u07a6-\u07b0])\1+/g,"$1").replace(/\s+/g," ").trim(),bl=w=>`<span class="bl" style="min-width:${w}mm"></span>`;
  const pages=L.map(x=>`<section class="pg"><div class="lt">
  <p>މިނިސްޓަރ އޮފް އެޑިޔުކޭޝަން، ހަޔަރ އެޑިޔުކޭޝަން އެންޑް ސްކިލްސް ޑިވެލޮޕްމަންޓަށް، ވެދުން ސަލާމަށްފަހު ދަންނަވަމެވެ.</p>
  <p class="sp">އަޅުގަނޑުގެ ބެލެނިވެރިކަމުގައިވާ <span class="nm">${esc(cl(x.name_dv||x.name_en))}</span> އައި.ޑީ. ކާޑު ނަންބަރު ${bl(38)} އަކީ 2027 ވަނަ އަހަރު ${bl(46)} (ސްކޫލް)ގެ ގްރޭޑް ${bl(14)} ގައި ކިޔެވުމަށް ހަމަޖެހިފައިވާ ކުއްޖެކެވެ.</p>
  <p>ވީމާ، މި ދަރިވަރަށް ސްކޫލުގައި ކިޔެވުމަށް ބޭނުންވާ ލިޔެކިޔުމުގެ ތަކެތި ހޯދުމަށް ތިޔަ މިނިސްޓްރީން ދެއްވާ ސްޓޭޝަނަރީ ވައުޗަރ ލިބޭނޭގޮތް ހަމަޖައްސަވާދެއްވުން އެދެމެވެ.</p>
  <p class="sp">އިޙްތިރާމް ޤަބޫލްކުރެއްވުން އެދެމެވެ.</p>
  <p class="dt"><span dir="ltr">05</span> ޑިސެންބަރު <span dir="ltr">2026</span></p>
  <div class="sg"><p>ޚާދިމުކުމް / ޚާދިމަތުކުމް</p><p>${bl(42)} (ސޮއި)</p><p>${bl(42)} (ނަން)</p></div></div></section>`).join("");
  return `<!doctype html><html lang="dv"><head><meta charset="utf-8"><title>Stationery voucher letters</title><style>
  @font-face{font-family:Faruma;src:url("${O}/Faruma%20V2.0%20(official%20release).ttf")}
  @page{size:A4;margin:0}html,body{margin:0;background:#E5E7EB}
  .bar{position:sticky;top:0;z-index:5;background:#8E0B22;color:#fff;padding:10px 18px;display:flex;align-items:center;justify-content:space-between;font:600 14px Arial}.bar button{background:#fff;color:#8E0B22;border:0;border-radius:8px;padding:8px 18px;font:700 13px Arial;cursor:pointer}
  .pg{background:#fff;width:210mm;height:297mm;margin:14px auto;box-sizing:border-box;padding:28mm 24mm 0;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,.12)}
  .lt{direction:rtl;text-align:right;font-family:Faruma,sans-serif;font-size:15pt;line-height:2.5;color:#000}.lt p{margin:0}.lt .sp{margin-top:7mm}
  .nm{border-bottom:1px solid #000;padding:0 3mm}.bl{display:inline-block;border-bottom:1px solid #000;height:1em;vertical-align:baseline}
  .dt{margin-top:14mm!important}.sg{margin-top:50mm}.sg p{margin-bottom:3mm}
  @media print{html,body{background:#fff}.bar{display:none}.pg{margin:0;box-shadow:none;break-after:page}}
  </style></head><body><div class="bar"><span>${L.length} letter${L.length===1?"":"s"}</span><button onclick="print()">Print / Save as PDF</button></div>${pages||'<p style="padding:20px;font:16px Arial">No students.</p>'}</body></html>`;}
function vcPrint(){const R=RC.reg||[],g=RC.rg||"",gn=x=>{const m=/^Grade\s*([1-9])$/i.exec(x.grade||"");return m?+m[1]:0;};
  const L=R.filter(x=>x.active&&gn(x)&&(!g||x.grade===g)).sort((a,b)=>gn(a)-gn(b)||String(a.index_no||"").localeCompare(String(b.index_no||""),undefined,{numeric:true})||String(a.name_en||"").localeCompare(String(b.name_en||"")));
  if(!L.length){alert(TX("ގްރޭޑް 1 އިން 9 އަށް ދަރިވަރުން ނެތް.","No Grade 1-9 students found."));return;}
  const w=window.open("","_blank"),html=vcHTML(L);
  if(w){w.document.open();w.document.write(html);w.document.close();}else{const u=URL.createObjectURL(new Blob([html],{type:"text/html"}));location.href=u;}}
/* ---- Main registry PDF (print window, Save as PDF) ---- */
function rgFiltered(){const R=RC.reg||[],q=(RC.rq||"").toLowerCase(),g=RC.rg||"",st=RC.rst||"active";
  return R.filter(x=>(st==="all"||(st==="active"?x.active:!x.active))&&(!g||x.grade===g)&&(!q||[x.name_en,x.name_dv,x.index_no,x.id_no,x.guardian_en,x.guardian_dv].some(v=>String(v||"").toLowerCase().includes(q))));}
function rgPrint(){const O=location.origin,en=LANG==="en",g=RC.rg||"",st=RC.rst||"active",
  L=rgFiltered().slice().sort((a,b)=>String(a.grade||"").localeCompare(String(b.grade||""),undefined,{numeric:true})||String(a.index_no||"").localeCompare(String(b.index_no||""),undefined,{numeric:true})||String(a.name_en||"").localeCompare(String(b.name_en||"")));
  if(!L.length){alert(TX("ދަރިވަރުން ނެތް.","No students to print."));return;}
  const e=esc,sub=[g?clsName(g):"All classes",st==="active"?"At school":st==="left"?"Left school":"Everyone"].join(" · "),now=new Date().toLocaleDateString("en-GB",{day:"2-digit",month:"long",year:"numeric",timeZone:"Indian/Maldives"});
  const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Main Registry</title><style>
  @font-face{font-family:Faruma;src:url("${O}/Faruma%20V2.0%20(official%20release).ttf")}
  @page{size:A4 landscape;margin:10mm}html,body{margin:0;background:#E5E7EB;font:9.5pt Arial,sans-serif;color:#111827}
  .bar{position:sticky;top:0;background:#8E0B22;color:#fff;padding:10px 18px;display:flex;justify-content:space-between;align-items:center;font-weight:600}.bar button{background:#fff;color:#8E0B22;border:0;border-radius:8px;padding:8px 18px;font-weight:700;cursor:pointer}
  .pg{background:#fff;max-width:277mm;margin:14px auto;padding:10mm;box-sizing:border-box;box-shadow:0 4px 20px rgba(0,0,0,.12)}
  header{display:flex;align-items:center;gap:12px;border-bottom:2px solid #8E0B22;padding-bottom:8px;margin-bottom:10px}header img{width:46px;height:46px}header b{font-size:15pt;display:block}header span{color:#6b7280}.rt{margin-inline-start:auto;text-align:right}.rt b{color:#8E0B22;font-size:13pt;text-transform:uppercase}
  table{width:100%;border-collapse:collapse}th{background:#F3F4F6;text-align:left;font-size:8pt;text-transform:uppercase;letter-spacing:.05em;color:#6b7280;padding:5px 7px;border:1px solid #E5E7EB}td{padding:4px 7px;border:1px solid #E5E7EB;vertical-align:middle}tr{break-inside:avoid}thead{display:table-header-group}
  .dv{font-family:Faruma,sans-serif;direction:rtl;unicode-bidi:plaintext;font-size:12pt;display:block;text-align:left}.off td{color:#9CA3AF}.n{width:8mm;text-align:center;color:#6b7280}
  @media print{html,body{background:#fff}.bar{display:none}.pg{margin:0;padding:0;box-shadow:none;max-width:none}}
  </style></head><body><div class="bar"><span>${L.length} students</span><button onclick="print()">Print / Save as PDF</button></div><div class="pg">
  <header><img src="${O}/logo.png" alt=""><div><b>Kondey School</b><span>Ga. Kondey</span></div><div class="rt"><b>Main Registry</b><br><span>${e(sub)} · ${L.length} students · ${now}</span></div></header>
  <table><thead><tr><th>#</th><th>Index</th><th>Name</th><th>Class</th><th>Sex</th><th>ID card</th><th>Guardian</th><th>Phone</th></tr></thead><tbody>${L.map((x,i)=>`<tr class="${x.active?"":"off"}"><td class="n">${i+1}</td><td>${e(x.index_no||"")}</td><td>${e(x.name_en||"")}${x.name_dv?`<span class="dv">${e(x.name_dv)}</span>`:""}</td><td>${e(clsName(x.grade||""))}${x.section?" "+e(x.section):""}</td><td>${e(x.sex_en||"")}</td><td>${e(x.id_no||"")}</td><td>${e(x.guardian_en||"")}${x.guardian_dv?`<span class="dv">${e(x.guardian_dv)}</span>`:""}</td><td>${e(x.guardian_phone||x.phone||"")}</td></tr>`).join("")}</tbody></table></div></body></html>`;
  const w=window.open("","_blank");if(w){w.document.open();w.document.write(html);w.document.close();}else{const u=URL.createObjectURL(new Blob([html],{type:"text/html"}));location.href=u;}}
/* ---- Voucher handover list (print window, Save as PDF) ---- */
function vhNext(g){g=String(g||"").trim();if(/^ukg$/i.test(g))return 1;const m=/^Grade\s*(\d+)$/i.exec(g);return m?+m[1]+1:0;}
function vhPrint(){const O=location.origin,R=RC.reg||[],g=RC.rg||"",e=esc,
  L=R.filter(x=>x.active&&(!g||x.grade===g)&&vhNext(x.grade)).map(x=>({x,n:vhNext(x.grade)})).sort((a,b)=>a.n-b.n||String(a.x.index_no||"").localeCompare(String(b.x.index_no||""),undefined,{numeric:true})||String(a.x.name_en||"").localeCompare(String(b.x.name_en||"")));
  if(!L.length){alert(TX("ދަރިވަރުން ނެތް.","No students found."));return;}
  const G=[...new Set(L.map(r=>r.n))],now=new Date().toLocaleDateString("en-GB",{day:"2-digit",month:"long",year:"numeric",timeZone:"Indian/Maldives"});
  const pages=G.map(n=>{const rows=L.filter(r=>r.n===n);return `<section class="pg"><div class="top"><img src="${O}/logo.png" onerror="this.style.display='none'" alt=""><div><h1>Kon'dey School</h1><h2 class="mn">Ministry of Education, Higher Education and Skills Development</h2></div><div class="tr"><h2>Stationery Voucher Handover List</h2><div class="dvt">ސްޓޭޝަނަރީ ވައުޗަރ ހަވާލުކުރާ ލިސްޓް</div></div></div>
  <table><thead><tr><th class="n">#</th><th>ID number</th><th>Student name</th><th>Grade in 2027</th><th>Parent name (portal)</th><th class="fill">Received by (parent name)</th><th class="fill">Signature</th></tr></thead><tbody>${rows.map((r,i)=>{const x=r.x;return `<tr><td class="n">${i+1}</td><td>${e(x.id_no||"")}</td><td>${e(x.name_en||"")}${x.name_dv?`<span class="dv">${e(x.name_dv)}</span>`:""}</td><td>Grade ${n}</td><td>${e(x.guardian_en||"")}${x.guardian_dv?`<span class="dv">${e(x.guardian_dv)}</span>`:""}</td><td class="fill"></td><td class="fill"></td></tr>`;}).join("")}</tbody></table><footer class="ft">Grade ${n} in 2027 · ${rows.length} students · ${now}</footer></section>`;}).join("");
  const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Voucher handover list</title><style>
  @font-face{font-family:Waheed;src:url(${O}/MV_A_Waheed_Bold.ttf) format("truetype")}
  @font-face{font-family:Faruma;src:url("${O}/Faruma%20V2.0%20(official%20release).ttf")}
  @page{size:A4 landscape;margin:10mm}html,body{margin:0;background:#E5E7EB;font:9.5pt Arial,sans-serif;color:#111827}
  .bar{position:sticky;top:0;z-index:5;background:#8E0B22;color:#fff;padding:10px 18px;display:flex;justify-content:space-between;align-items:center;font-weight:600}.bar button{background:#fff;color:#8E0B22;border:0;border-radius:8px;padding:8px 18px;font-weight:700;cursor:pointer}
  .pg{display:flex;flex-direction:column;min-height:188mm;background:#fff;max-width:277mm;margin:14px auto;padding:10mm;box-sizing:border-box;box-shadow:0 4px 20px rgba(0,0,0,.12)}
  .top{display:flex;align-items:center;gap:14px;border-bottom:3px solid #A50E28;padding-bottom:10px;margin-bottom:10px}.top img{width:58px;height:58px}.top h1{margin:0;font-size:20px;color:#A50E28}.top h2{margin:2px 0 0;font-size:15px;font-weight:700}.top .tr{margin-left:auto;text-align:right;align-self:flex-end}.top .tr h2{margin:0 0 4px;font-size:15px;font-weight:700}.top .mn{font-weight:700;font-size:15px;color:#111827}.ft{margin-top:auto;padding-top:10px;border-top:1px solid #9CA3AF;font-size:15px;font-weight:700}.top .dvt{font-family:Waheed,Faruma,sans-serif;font-size:20px;color:#A50E28;direction:rtl}
  table{width:100%;border-collapse:collapse}th{background:#F3F4F6;text-align:left;font-size:8pt;text-transform:uppercase;letter-spacing:.05em;color:#6b7280;padding:5px 7px;border:1px solid #9CA3AF}td{padding:4px 7px;border:1px solid #9CA3AF;vertical-align:middle;height:12mm}tr{break-inside:avoid}thead{display:table-header-group}
  .fill{width:52mm}.n{width:8mm;text-align:center}.dv{font-family:Faruma,sans-serif;direction:rtl;unicode-bidi:plaintext;font-size:12pt;display:block;text-align:left}
  @media print{html,body{background:#fff}.bar{display:none}.pg{margin:0;padding:0;min-height:188mm;box-shadow:none;max-width:none;break-after:page}.pg:last-child{break-after:auto}}
  </style></head><body><div class="bar"><span>${L.length} students · ${G.length} grade${G.length===1?"":"s"}</span><button onclick="print()">Print / Save as PDF</button></div>${pages}</body></html>`;
  const w=window.open("","_blank");if(w){w.document.open();w.document.write(html);w.document.close();}else{const u=URL.createObjectURL(new Blob([html],{type:"text/html"}));location.href=u;}}
/* ---- events ---- */
