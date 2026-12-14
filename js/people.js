const PPL={q:"",f:"all"};
async function pplLoad(){PPL.loading=1;PPL.err="";try{PPL.d=await rpc("staff_admin_list");}catch(e){PPL.err=e.message;}PPL.loading=0;render();}
const pplRole=r=>({principal:["ޕްރިންސިޕަލް","Principal"],deputy:["ޑެޕިއުޓީ ޕްރިންސިޕަލް","Deputy principal"],leading:["ލީޑިންގ ޓީޗަރ","Leading teacher"],admin:["އިދާރީ","Admin"],teacher:["ޓީޗަރ","Teacher"],support:["ސަޕޯޓް ސްޓާފް","Support staff"]})[(r||"").toLowerCase()];
const pplIni=n=>(n||"?").split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join("").toUpperCase();
const pplAv=(d,c)=>`<span class="ppav ${c||""}">${d.photo?`<img src="${esc(d.photo)}" alt="" loading="lazy" onerror="this.remove()">`:""}<b>${esc(pplIni(d.name_en))}</b></span>`;
function pplView(){if(!PPL.d&&!PPL.loading&&!PPL.err)pplLoad();
  if(PPL.err)return `<div class="card"><div class="msg err">${esc(PPL.err)}</div><button type="button" class="btn sm u6" data-pplre>↻ ${LG("އަލުން މަސައްކަތްކުރޭ","Try Again")}</button></div>`;
  if(!PPL.d)return `<div class="card sk" aria-busy="true"><i class="skl ua"></i><i class="skl ub"></i><i class="skb"></i><i class="skb"></i><i class="skb"></i></div>`;
  const S=PPL.d.staff||[],U=PPL.d.unlinked||[],q=PPL.q.trim().toLowerCase(),f=PPL.f;
  const cnt=k=>S.filter(x=>k==="all"||(k==="teacher"?["teacher","leading","deputy","principal"].includes((x.data.role||"").toLowerCase()):k==="other"?!["teacher","leading","deputy","principal"].includes((x.data.role||"").toLowerCase()):k==="todo"?!x.emp_code||!x.type||!x.gender||!x.origin:false)).length;
  const L=S.filter(x=>{const d=x.data,r=(d.role||"").toLowerCase();if(f==="teacher"&&!["teacher","leading","deputy","principal"].includes(r))return false;if(f==="other"&&["teacher","leading","deputy","principal"].includes(r))return false;if(f==="todo"&&x.emp_code&&x.type&&x.gender&&x.origin)return false;
    return !q||[d.name_en,d.name_dv,d.title_en,d.title_dv,d.email,d.phone,x.emp_code,d.subject_en].some(v=>(v||"").toLowerCase().includes(q));});
  const P=S.filter(x=>x.type==="permanent").length,C=S.filter(x=>x.type==="contract").length,F=S.filter(x=>x.gender==="F").length,M=S.filter(x=>x.gender==="M").length;
  const chip=(k,dv,en)=>`<button type="button" class="${f===k?"on":""}" data-pplf="${k}">${LG(dv,en)}</button>`;
  return `<div class="ppst"><div><b class="num">${S.length}</b><span>${LG("ޖުމްލަ މުވައްޒަފުން","Total Staff")}</span></div><div><b class="num">${cnt("teacher")}</b><span>${LG("ޓީޗަރުން","Teachers")}</span></div><div><b class="num">${cnt("other")}</b><span>${LG("އިދާރީ / ސަޕޯޓް","Admin & Support")}</span></div><div><b class="num">${P}</b><span>${LG("ދާއިމީ","Permanent")}</span></div><div><b class="num">${C}</b><span>${LG("ކޮންޓްރެކްޓް","Contract")}</span></div><div><b class="num">${M}<small> / </small>${F}</b><span>${LG("ފިރިހެން / އަންހެން","Male / Female")}</span></div></div>
  <div class="card ppbar"><div class="ppsr"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input id="pplQ" value="${esc(PPL.q)}" placeholder="${TX("ނަމާއި، މަޤާމު، ފޯނު ނުވަތަ އައިޑީ","Search name, title, phone or ID")}"></div><button type="button" class="btn" data-ppledit="">＋ ${LG("މުވައްޒަފަކު އިތުރުކުރައްވާ","Add Staff")}</button></div>
  <div class="ppg">${L.map(x=>{const d=x.data,ro=pplRole(d.role),miss=[!x.emp_code&&LG("ފިންގަރ އައިޑީ","Fingerprint ID"),!x.type&&LG("ވަޒީފާގެ ބާވަތް","Staff Type"),!x.gender&&LG("ޖިންސް","Gender"),!x.origin&&LG("ރާއްޖެ / ބޭރު","Local / Expat")].filter(Boolean);
    return `<button type="button" class="ppc" data-pplopen="${x.id}">${pplAv(d)}<div class="ppi"><b>${esc(NM(d.name_dv,d.name_en))}</b><small>${esc(NM(d.title_dv,d.title_en))||(ro?LG(ro[0],ro[1]):"—")}</small>
      <div class="pptg">${x.emp_code?`<span class="ppt id">ID ${esc(x.emp_code)}</span>`:""}${x.type?`<span class="ppt ${x.type}">${x.type==="contract"?LG("ކޮންޓްރެކްޓް","Contract"):LG("ދާއިމީ","Permanent")}</span>`:""}${x.origin?`<span class="ppt ${x.origin}">${x.origin==="expat"?LG("ބޭރު","Expatriate"):LG("ރާއްޖެ","Local")}</span>`:""}${x.gender?`<span class="ppt g${x.gender}">${x.gender==="F"?LG("އަންހެން","Female"):LG("ފިރިހެން","Male")}</span>`:""}${x.published?"":`<span class="ppt off">${LG("ވެބްސައިޓުގައި ނެތް","Hidden on Website")}</span>`}</div>
      ${miss.length?`<small class="ppmiss"><svg class='ei' viewBox='0 0 24 24' aria-hidden='true'><path d='M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01'/></svg> ${LG("ނެތް","Missing")}: ${miss.join("، ")}</small>`:""}</div><i class="ppar">${LANG==="en"?"›":"‹"}</i></button>`;}).join("")||`<div class="card empty">${LG("ނުފެނުނު","Nothing Found")}</div>`}</div>
  ${U.length?`<div class="mdh mah"><h3 class="h">${LG("ފިންގަރޕްރިންޓް މެޝިނުގައި ހުރި، ލިސްޓުގައި ނެތް","On the fingerprint machine but not on the staff list")}</h3><span class="mcnt num">${U.length}</span></div>
   <div class="card ppun">${U.map(u=>`<div class="ppur"><div><b>${esc(u.name||"—")}</b><small>ID ${esc(u.emp_code)}${u.dept?` · ${esc(u.dept)}`:""}</small></div><button type="button" class="btn sm ghost" data-ppladd="${esc(u.emp_code)}" data-pplname="${esc(u.name||"")}">＋ ${LG("ލިސްޓަށް","Add to List")}</button></div>`).join("")}</div>`:""}`;}
function pplFind(id){return ((PPL.d&&PPL.d.staff)||[]).find(x=>String(x.id)===String(id));}
function pplOpen(id,tab){const x=pplFind(id);if(!x)return;PPL.cur=id;PPL.tab=tab||PPL.tab||"pro";rgClose();const d=x.data,m=document.createElement("div");m.id="rgModal";m.className="mdl";const tb=PPL.tab;
  const T=(k,dv,en)=>`<button type="button" class="${tb===k?"on":""}" data-ppltab="${k}">${LG(dv,en)}</button>`;
  m.innerHTML=`<div class="mdlb" data-rcecancel></div><div class="mdlc ppm uf" role="dialog" aria-modal="true"><div class="mdlh pph">${pplAv(d,"lg")}<div><b class="h">${esc(NM(d.name_dv,d.name_en))}</b><small>${esc(NM(d.title_dv,d.title_en))}${x.emp_code?` · ID ${esc(x.emp_code)}`:""}</small></div><button type="button" class="mdlx" data-rcecancel aria-label="Close">✕</button></div>
   <div class="ctseg pptabs">${T("pro","މަޢުލޫމާތު","Profile")}${T("job","ވަޒީފާ އަދި މުސާރަ","Job & pay")}${T("lv","ޗުއްޓީ","Leave")}${T("sc","ޑިއުޓީ ވަގުތު","Schedule")}</div>
   <div class="mdlbd" id="pplBody">${tb==="pro"?pplPro(x):tb==="job"?pplJob(x):tb==="sc"?pplSc(x):`<div class="sk" aria-busy="true"><i class="skl ua"></i><i class="skl ub"></i><i class="skb"></i><i class="skb"></i><i class="skb"></i></div>`}</div>
   <div class="mdlf"><div class="msg" role="status" aria-live="polite" id="pplMsg"></div>${tb==="pro"?`<button class="btn ghost" data-rcecancel>${LG("ކެންސަލް","Cancel")}</button><button class="btn" data-pplsave="${x.id}">${LG("ސޭވްކުރައްވާ","Save")}</button>`:`<button class="btn ghost" data-rcecancel>${LG("ނިންމާ","Close")}</button>`}</div></div>`;
  document.body.appendChild(m);document.body.classList.add("mdl-open");if(tb==="lv")pplLv(x);}
function pplPro(x,pre){const d=x?x.data:(pre||{}),f=(k,dv,en,o)=>`<label class="${o&&o.full?"full":""}"><span>${LG(dv,en)}</span><input data-pf="${k}" dir="${o&&o.dv?"rtl":"ltr"}" value="${esc(d[k]||"")}" ${o&&o.type?`type="${o.type}"`:""} ${o&&o.ph?`placeholder="${esc(o.ph)}"`:""}></label>`;
  const r=(d.role||"").toLowerCase();
  return `<div class="shf2 ppf">${f("name_en","ނަން (އިނގިރޭސިން)","Name (English)")}${f("name_dv","ނަން (ދިވެހިން)","Name (Dhivehi)",{dv:1})}${f("title_en","މަޤާމު (އިނގިރޭސިން)","Designation (English)")}${f("title_dv","މަޤާމު (ދިވެހިން)","Designation (Dhivehi)",{dv:1})}
   <label><span>${LG("ރޯލް","Role")}</span><select data-pf="role"><option value="">—</option>${["principal","deputy","leading","teacher","admin","support"].map(k=>`<option value="${k}" ${r===k?"selected":""}>${TX(...pplRole(k))}</option>`).join("")}</select></label>${f("emp_code","ފިންގަރޕްރިންޓް އައިޑީ","Fingerprint ID",{ph:x&&x.emp_code&&!x.code_set?x.emp_code+" ("+TX("ނަމުން ގުޅިފައި","matched by name")+")":""})}
   ${f("email","އީމެއިލް","Email",{type:"email"})}${f("phone","ފޯނު","Phone",{type:"tel"})}${f("subject_en","މާއްދާ (އިނގިރޭސިން)","Subject (English)")}${f("subject_dv","މާއްދާ (ދިވެހިން)","Subject (Dhivehi)",{dv:1})}${f("grades_en","ގްރޭޑް (އިނގިރޭސިން)","Grades (English)")}${f("grades_dv","ގްރޭޑް (ދިވެހިން)","Grades (Dhivehi)",{dv:1})}${f("duty_en","ޒިންމާ (އިނގިރޭސިން)","Duties (English)")}${f("duty_dv","ޒިންމާ (ދިވެހިން)","Duties (Dhivehi)",{dv:1})}
   <label class="chk full"><input type="checkbox" data-pf="smt" ${d.smt&&d.smt!=="0"?"checked":""}> ${LG("ސީނިއަރ މެނޭޖްމަންޓް ޓީމު","Senior Management Team")}</label>
   <label class="chk full"><input type="checkbox" id="pplPub" ${!x||x.published?"checked":""}> ${LG("ވެބްސައިޓުގެ މުވައްޒަފުންގެ ލިސްޓުގައި ދައްކާ","Show on the website's staff list")}</label></div>
   <p class="pct u7">${LG("ފޮޓޯ ބަދަލުކުރަނީ ވެބްސައިޓުގެ އެޑްމިން ޕޭޖުން.","Photos are changed in the website admin page.")}</p>${pplLoginBox(x)}`;}
/* admin creates a portal login (or sets a new password) for this staff member */
function pplLoginBox(x){const em=x&&x.data&&x.data.email;if(!em||!ME||!ME.admin)return "";
  return `<div class="pplogin"><b class="h">${LG("ޕޯޓަލް ލޮގިން","Portal Login")}</b><small>${LG("މި މުވައްޒަފަށް ލޮގިންވެވޭނެ ޕާސްވޯޑެއް ހައްދަވާ. ކުރިން އެކައުންޓެއް ހުރިނަމަ ޕާސްވޯޑް ބަދަލުވާނެ.","Set a password this person can sign in with. If they already have an account, this replaces their password.")}</small>
    <div class="pplrow"><span class="pplem" dir="ltr">${esc(em)}</span><input type="text" id="pplPw" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="72" placeholder="${LANG==="en"?"Password (at least 8 characters)":"ޕާސްވޯޑް (މަދުވެގެން 8 އަކުރު)"}"><button type="button" class="btn sm" data-ppllogin="${esc(em)}">${LG("ލޮގިން ހައްދަވާ","Create Login")}</button></div>
    <div class="msg" id="pplLgMsg" role="status" aria-live="polite"></div></div>`;}
async function pplLogin(btn){const m=$("#pplLgMsg"),pw=($("#pplPw")||{}).value||"",say=(c,t)=>{m.className="msg "+c;m.textContent=t;};
  if(pw.length<8)return say("err",LANG==="en"?"The password must be at least 8 characters.":"ޕާސްވޯޑުގައި މަދުވެގެން 8 އަކުރު ހުންނަން ޖެހޭ.");
  const old=btn.innerHTML;btn.disabled=true;btn.innerHTML="…";say("","");
  try{const r=await fetch(`${SB_URL}/functions/v1/staff-login`,{method:"POST",headers:{apikey:SB_KEY,Authorization:"Bearer "+await token(),"Content-Type":"application/json"},body:JSON.stringify({email:btn.dataset.ppllogin,password:pw})});
    let j={};try{j=await r.json();}catch(e){}
    if(!r.ok)throw new Error(j.message||j.error||(LANG==="en"?"Could not create the login. Please try again.":"ލޮގިން ނުހެދުނު. އަލުން މަސައްކަތް ކުރައްވާ."));
    say("ok",j.created?(LANG==="en"?"Login created. Give them this email and password to sign in.":"ލޮގިން ހެދިއްޖެ. ލޮގިންވުމަށް މި އީމެއިލާއި ޕާސްވޯޑް ދެއްވާ."):(LANG==="en"?"Password changed. Give them the new password.":"ޕާސްވޯޑް ބަދަލުކުރެވިއްޖެ. އާ ޕާސްވޯޑް ދެއްވާ."));}
  catch(e){say("err",e.message);}
  btn.disabled=false;btn.innerHTML=old;}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-ppllogin]");if(b)pplLogin(b);});
function pplNew(pre){PPL.cur=null;rgClose();const m=document.createElement("div");m.id="rgModal";m.className="mdl";
  m.innerHTML=`<div class="mdlb" data-rcecancel></div><div class="mdlc uf" role="dialog" aria-modal="true"><div class="mdlh"><div><b class="h">${LG("އާ މުވައްޒަފެއް","New Staff Member")}</b><small>${LG("ސޭވްކުރުމަށްފަހު ވަޒީފާ، މުސާރަ އަދި ޑިއުޓީ ވަގުތު ކަނޑައަޅާލެވޭނެ","After saving you can set job, pay and schedule")}</small></div><button type="button" class="mdlx" data-rcecancel aria-label="Close">✕</button></div>
   <div class="mdlbd">${pplPro(null,pre)}</div><div class="mdlf"><div class="msg" role="status" aria-live="polite" id="pplMsg"></div><button class="btn ghost" data-rcecancel>${LG("ކެންސަލް","Cancel")}</button><button class="btn" data-pplsave="">${LG("ސޭވްކުރައްވާ","Save")}</button></div></div>`;
  document.body.appendChild(m);document.body.classList.add("mdl-open");}
const pplNo=()=>`<div class="msg" role="status" aria-live="polite">${LG("މި މުވައްޒަފުގެ ފިންގަރޕްރިންޓް އައިޑީ އަދި ނެތް. <b>މަޢުލޫމާތު</b> ގައި އައިޑީ ލައްވާ.","This person has no fingerprint ID yet. Add it under <b>Profile</b> first.")}</div>`;
function pplJob(x){if(!x.emp_code)return pplNo();const e="",sel=(attr,v,o)=>`<select ${attr.replace(" data-e","")}>${o.map(([k,l])=>`<option value="${k}" ${String(v||"")===k?"selected":""}>${l}</option>`).join("")}</select>`;
  const C=(PPL.d&&PPL.d.ot)||{},hr=x.basic!=null&&+C.hpw?x.basic*12/(52*+C.hpw):null;
  return `<div class="ppsec"><h4>${LG("ވަޒީފާ","Job")}</h4><div class="shf2">
   <label><span>${LG("ޖިންސް","Gender")}</span>${sel("data-pj=\"gender\" data-e",x.gender,[["","—"],["M",TX("ފިރިހެން","Male")],["F",TX("އަންހެން","Female")]])}</label>
   <label><span>${LG("ރާއްޖެ / ބޭރު","Local / Expatriate")}</span>${sel("data-pj=\"origin\" data-e",x.origin,[["","—"],["local",TX("ރާއްޖެ","Local")],["expat",TX("ބޭރު","Expatriate")]])}</label>
   ${ME.admin?`<label><span>${LG("މުސްލިމް (ޗުއްޓީއަށް)","Muslim (For Leave)")}</span>${sel("data-pj=\"muslim\" data-e",x.muslim===false?"no":"yes",[["yes",TX("އާއެކޭ","Yes")],["no",TX("ނޫނެކޭ","No")]])}</label>`:""}
   <label><span>${LG("ވަޒީފާގެ ބާވަތް","Staff Type")}</span>${sel("data-pj=\"type\" data-e",x.type,[["","—"],["permanent",TX("ދާއިމީ","Permanent")],["contract",TX("ކޮންޓްރެކްޓް","Contract")]])}</label>
   <label><span>${LG("ވަޒީފާ ފެށި ތާރީޚު","Job Start Date")}</span><input type="date" data-pj="start" value="${esc(x.start||"")}"></label>
   <label><span>${LG("މެޝިނުގެ ނަން","Name on Machine")}</span><input value="${esc(x.bio&&x.bio.name||"—")}" disabled></label></div>
   <p class="pct u1a">${LG("ބަދަލުކުރުމުން އަމިއްލައަށް ރައްކާވާނެ. ޗުއްޓީގެ އަހަރު ގުނަނީ ފެށި ތާރީޚުން.","Changes save automatically. The leave year is counted from the start date.")}${x.last_punch?` · ${LG("ފަހުން ފިންގަރ ޖެހި","Last Punch")} ${dvDate(new Date(x.last_punch).toLocaleDateString("en-CA",{timeZone:"Indian/Maldives"}))}`:""}</p></div>
   ${CAN("pay")?`<div class="ppsec"><h4>${LG("މުސާރަ","Pay")}</h4><div class="shf2">
   <label><span>${LG("ބޭސިކް މުސާރަ (ރ)","Basic Salary (MVR)")}</span><input type="number" min="0" step="0.01" data-pj="basic" value="${x.basic??""}"></label>
   <label><span>${LG("ހާޒިރީ އެލަވަންސް / ދުވަހަކު (ރ)","Attendance allowance / day (MVR)")}</span><input type="number" min="0" step="0.01" data-pj="aa" value="${x.aa_day??""}" placeholder="${C.aa_day!=null?esc(C.aa_day):""}"></label></div>
   ${hr!=null?`<p class="pct u1a">${LG("ގަޑިއިރަކަށް","Hourly Rate")} <b class="num">${mvr(hr)}</b> · ${LG("އޯޓީ","OT")} ×${esc(C.r_norm||1.25)} = <b class="num">${mvr(hr*(+C.r_norm||1.25))}</b></p>`:""}</div>`:""}`;}
async function pplLv(x){const b=$("#pplBody");if(!x.emp_code){b.innerHTML=pplNo();return;}let D;try{D=await rpc("leave_staff_get",{p_emp:x.emp_code});}catch(e){b.innerHTML=`<div class="msg err">${esc(e.message)}</div>`;return;}
  if(PPL.cur!==x.id||PPL.tab!=="lv")return;
  b.innerHTML=`<p class="pct u3">${LG("ޗުއްޓީ އަހަރު","Leave Year")} ${dvDate(D.from)} – ${dvDate(D.to)}</p><div class="pplv">${(D.bal||[]).map(t=>{const al=t.allow,lf=al==null?null:al-t.used,p=al?Math.max(0,Math.min(1,lf/al)):0;
    return `<div class="pplvr"><div><b>${esc(NM(t.name_dv,t.name_en))}${t.custom?" *":""}</b><small>${LG("ނަގާފައި","Taken")} <span class="num">${dnum(t.used)}</span>${+t.pending?` · ${LG("ބަލަމުން","Pending")} <span class="num">${dnum(t.pending)}</span>`:""}</small>${al!=null?`<i class="ppbarl"><i style="width:${(p*100).toFixed(0)}%"></i></i>`:""}</div><span class="num ppbn">${al==null?LG("ލިމިޓެއް ނެތް","No Limit"):`<b>${dnum(lf)}</b><small>/${dnum(al)}</small>`}</span></div>`;}).join("")}</div>
   <button type="button" class="btn ghost" data-lsedit="${esc(x.emp_code)}" style="margin-top:12px">✎ ${LG("ލިބޭ ދުވަސް / ކުރިން ނަގާފައި","Set entitlement / taken before")}</button>`;}
function pplSc(x){if(!x.emp_code)return pplNo();const SH=(PPL.d&&PPL.d.shifts)||[],D=x.days||{},DW=[["އާދިއްތަ","Sunday"],["ހޯމަ","Monday"],["އަންގާރަ","Tuesday"],["ބުދަ","Wednesday"],["ބުރާސްފަތި","Thursday"],["ހުކުރު","Friday"],["ހޮނިހިރު","Saturday"]];
  return `<div class="ppsc">${DW.map(([dv,en],i)=>`<label><span>${LG(dv,en)}</span><select data-pplsc="${i}"><option value="">${TX("ބަންދު","Off")}</option>${SH.map(s=>`<option value="${s.id}" ${+D[i]===+s.id?"selected":""}>${esc(s.name)} · ${esc(s.start)}–${esc(s.end)}</option>`).join("")}</select></label>`).join("")}</div>
   <p class="pct u7">${LG("ބަދަލުކުރުމުން އަމިއްލައަށް ރައްކާވާނެ. ޝިފްޓްތައް ހަދަނީ މުވައްޒަފުންގެ ހާޒިރީ › ޑިއުޓީ ވަގުތުން.","Changes save automatically. Shifts are made in Staff attendance › Schedule.")}</p>`;}
function pplOk(t){const m=$("#pplMsg");if(m){m.className="msg ok";m.textContent=t||(LANG==="en"?"Saved ✓":"ރައްކާވެއްޖެ ✓");}}
function pplErr(e){const m=$("#pplMsg");if(m){m.className="msg err";m.textContent=e.message||e;}}
document.addEventListener("input",e=>{if(e.target.id==="pplQ"){PPL.q=e.target.value;const p=e.target.selectionStart;render();const n=$("#pplQ");if(n){n.focus();n.setSelectionRange(p,p);}}});
document.addEventListener("click",async e=>{const t=e.target;let b;
  if(t.closest("[data-pplre]")){PPL.err="";pplLoad();return;}
  if(b=t.closest("[data-pplf]")){PPL.f=b.dataset.pplf;render();return;}
  if(b=t.closest("[data-pplopen]")){PPL.tab="pro";pplOpen(b.dataset.pplopen);return;}
  if(b=t.closest("[data-ppltab]")){pplOpen(PPL.cur,b.dataset.ppltab);return;}
  if(b=t.closest("[data-ppledit]")){pplNew();return;}
  if(b=t.closest("[data-ppladd]")){pplNew({emp_code:b.dataset.ppladd,name_en:b.dataset.pplname});return;}
  if(b=t.closest("[data-pplsave]")){const p={};document.querySelectorAll("#rgModal [data-pf]").forEach(i=>{p[i.dataset.pf]=i.type==="checkbox"?(i.checked?"1":""):i.value;});p.published=$("#pplPub").checked;if(b.dataset.pplsave)p.id=b.dataset.pplsave;
    b.disabled=true;try{const r=await rpc("staff_admin_save",{p});await pplLoad();PPL.tab=b.dataset.pplsave?"pro":"job";pplOpen(r.id,PPL.tab);pplOk();}catch(er){b.disabled=false;pplErr(er);}return;}
},false);
document.addEventListener("change",async e=>{const t=e.target;if(!t.closest||!t.closest(".ppm"))return;const x=pplFind(PPL.cur);if(!x)return;
  const k=t.dataset.pj,v=t.value;if(t.dataset.pplsc==null&&!k)return;e.stopPropagation();
  try{if(t.dataset.pplsc!=null){await rpc("sched_set",{p_emp:x.emp_code,p_days:{[t.dataset.pplsc]:v}});x.days=x.days||{};if(v)x.days[t.dataset.pplsc]=+v;else delete x.days[t.dataset.pplsc];SA.sc=null;SA.data=null;}
    else if(k==="gender"){await rpc("job_set_gender",{p_emp:x.emp_code,p_gender:v});x.gender=v||null;}
    else if(k==="origin"||k==="muslim"){await rpc("job_set_more",{p_emp:x.emp_code,p_field:k,p_value:v});x[k]=k==="muslim"?v!=="no":(v||null);}
    else if(k==="type"){await rpc("job_set_type",{p_emp:x.emp_code,p_type:v});x.type=v||null;}
    else if(k==="start"){await rpc("job_set",{p_emp:x.emp_code,p_start:v||null});x.start=v||null;}
    else if(k==="basic"){const n=v===""?null:+v;await rpc("salary_set",{p_emp:x.emp_code,p_basic:n});x.basic=n;OT.sal=null;}
    else if(k==="aa"){const n=v===""?null:+v;await rpc("aa_set",{p_emp:x.emp_code,p_amount:n});x.aa_day=n;OT.sal=null;}
    SA.lvb=null;SA.lv=null;pplOk();}catch(er){pplErr(er);}},true);

async function lvReqModal(pick){if(!DB.lv){try{DB.lv=await rpc("my_leaves");}catch(e){return alert(e.message);}}const D=DB.lv;if(!D.linked)return alert(TX("ތިބާގެ ފިންގަރޕްރިންޓް އައިޑީ އަދި ގުޅާފައެއް ނެތް.","Your fingerprint ID is not linked yet."));
  const st=(ME&&ME.staff)||{},ini=(st.name_en||"?").split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join("").toUpperCase(),t=todayMV(),B=D.balances||[],COL=["#5B54A8","#2B7A78","#E0605E","#C8102E","#D97706","#2563EB","#7E22CE"];
  const left=x=>{const b=B.find(y=>y.name_en===x.name_en);return b&&b.allow!=null?Math.max(0,b.allow-b.used):null;};
  const opts=(D.types||[]).map((x,i)=>{const l=left(x);return `<option value="${x.id}" data-doc="${x.doc?1:""}" data-later="${x.doc_later?1:""}" data-col="${COL[i%COL.length]}">${x.short?x.short+" · ":""}${esc(LANG==="en"?x.name_en:(x.name_dv||x.name_en))} — ${l!=null?(LANG==="en"?`${dnum(l)} left`:`${dnum(l)} ދުވަސް ބާކީ`):x.months?(LANG==="en"?`up to ${x.months} months`:`${x.months} މަސް`):(LANG==="en"?"no limit":"ލިމިޓެއް ނެތް")}</option>`;}).join("");
  rgClose();const m=document.createElement("div");m.id="rgModal";m.className="mdl";
  m.innerHTML=`<div class="mdlb" data-rcecancel></div><div class="mdlc lrq u1b" role="dialog" aria-modal="true"><button type="button" class="mdlx lrqx" data-rcecancel aria-label="Close">✕</button>
   <div class="lrqh"><span class="tav">${st.photo?`<img src="${esc(st.photo)}" alt="">`:esc(ini)}</span><div><b class="h">${esc(NM(st.name_dv,st.name_en)||"")}</b><small>${esc(NM(st.title_dv,st.title_en)||"")}</small></div></div>
   <div class="lrqb"><label><span>${LG("ޗުއްޓީ އަދި ބާކީ","Leave Balance")}</span><div class="lrqs"><i id="lvDot"></i><select id="lvT">${opts}</select></div></label>
    <label><span>${LG("ތާރީޚު","Date")}</span><div class="lrqd"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg><input type="date" id="lvF" value="${t}"><b>${LANG==="en"?"→":"←"}</b><input type="date" id="lvTo" value="${t}"></div></label>
    <label><span>${LG("ސަބަބު","Reason")}</span><textarea id="lvR" dir="auto" rows="2"></textarea></label>
    <label id="lvDocL" hidden><span>${LG("ޑޮކިއުމަންޓް (PDF ނުވަތަ ފޮޓޯ) – ލާޒިމް","Document (PDF or photo) – required")}</span><input type="file" id="lvDoc" accept="application/pdf,image/*"></label>
    <div class="msg" role="status" aria-live="polite" id="lvMsg"></div>
    <button type="button" class="btn lrqbtn" data-lvsend>＋ ${LG("ޗުއްޓީއަށް އެދޭ","Request Leave")}</button></div></div>`;
  document.body.appendChild(m);document.body.classList.add("mdl-open");if(pick){const sl=$("#lvT"),ty=(D.types||[]).find(x=>(pick.id!=null&&x.id==pick.id)||x.name_en===pick.name_en);if(sl&&ty&&[...sl.options].some(o=>o.value==String(ty.id)))sl.value=String(ty.id);}lrqSync();}
function lrqSync(){const s=$("#lvT");if(!s)return;const o=s.selectedOptions[0],d=$("#lvDot"),L=$("#lvDocL");if(d&&o)d.style.background=o.dataset.col;if(L&&o)L.hidden=!o.dataset.doc;lvDocSync();}
document.addEventListener("click",e=>{if(e.target.closest("[data-mylvreq]")){const B=((DB.lv&&DB.lv.balances)||[]).filter(lvShow),b=TAB==="myleave"&&B.length?B[Math.min(MLV.sel||0,B.length-1)]:null;lvReqModal(b);}});
document.addEventListener("change",e=>{if(e.target.id==="lvT"&&e.target.closest(".lrq"))lrqSync();});
const MLV={};
const mlvD=d=>{const[y,m,x]=String(d).slice(0,10).split("-");return LANG==="en"?`${+x} ${["January","February","March","April","May","June","July","August","September","October","November","December"][m-1]} ${y}`:`<span class="num">${+x}</span> ${DVM[m-1]} <span class="num">${y}</span>`;};

const lvShow=b=>b.allow!=null||b.code==="official";
function mlvView(){if(!DB.lv&&!MLV.loading){MLV.loading=1;rpc("my_leaves").then(x=>{DB.lv=x;}).catch(e=>{MLV.err=e.message;}).finally(()=>{MLV.loading=0;render();});}
  if(MLV.err)return `<div class="card"><div class="msg err">${esc(MLV.err)}</div></div>`;if(!DB.lv)return `<div class="card sk" aria-busy="true"><i class="skl ua"></i><i class="skl ub"></i><i class="skb"></i><i class="skb"></i><i class="skb"></i></div>`;
  const L=DB.lv,B=(L.balances||[]).filter(lvShow),COL=["#5B54A8","#2B7A78","#E0605E","#C8102E","#D97706","#2563EB","#7E22CE"];
  if(L.linked===false)return `<div class="card"><div class="dbig muted">${LG("ފިންގަރޕްރިންޓް އައިޑީ ގުޅާފައެއް ނެތް","Fingerprint ID Not Linked")}</div></div>`;
  if(!B.length)return `<div class="card"><div class="dbig muted">${LG("ޗުއްޓީގެ މަޢުލޫމާތެއް ނެތް","No leave set up yet")}</div></div>`;
  const si=Math.min(MLV.sel||0,B.length-1),b=B[si],col=COL[si%COL.length],nl=b.allow==null,lf=nl?+b.used||0:Math.max(0,b.allow-b.used),fr=nl?1:b.allow>0?Math.min(1,lf/b.allow):0,AL=Math.PI*90;
  const R=(L.requests||[]).slice(0,10),stc={approved:["ok",LG("ހުއްދަ ދެވިފައި","Approved")],pending:["pd",LG("ހުށަހަޅާފައި","Pending")],rejected:["no",LG("ކެންސަލް ކުރެވިފައި","Rejected")]};
  return `<div class="mlv"><div class="mlvg" style="--c:${col}"><div class="mlvgw"><svg viewBox="0 0 220 125"><path d="M20 110 A90 90 0 0 1 200 110" class="bg"/><path d="M20 110 A90 90 0 0 1 200 110" class="fg" stroke="${col}" stroke-dasharray="${(fr*AL).toFixed(1)} ${AL.toFixed(1)}"/></svg>
     <div class="mlvn"><b class="num">${dnum(lf)}</b><small>${nl?LG("ދުވަސް ނަގާފައި · ލިމިޓެއް ނެތް","DAYS TAKEN · NO LIMIT"):LG(`${dnum(b.allow)} ގެ ތެރެއިން`,`OUT OF ${dnum(b.allow)}`)}</small></div></div><div class="mlvt">${b.short?`${esc(b.short)} · `:""}${esc(NM(b.name_dv,b.name_en))}</div><button type="button" class="btn mlvbtn mlvtop" data-mylvreq>＋ ${LG("ޗުއްޓީއަށް އެދޭ","Request Leave")}</button><div class="mlvp"><b class="mlvp1">${LG("ބާކީ ހުރި ޗުއްޓީ","Days Left")}</b>${L.period_from?`<div class="mlvp2">${LG("ޗުއްޓީ ގުނަމުންދާ މުއްދަތު","Leave Period")}: ${mlvD(L.period_from)} – ${mlvD(L.period_to)}</div>`:""}</div></div>
   <div class="mlvl">${B.map((x,i)=>{const c=COL[i%COL.length],l=Math.max(0,x.allow-x.used);return `<button type="button" class="mlvr ${i===si?"on":""}" data-mlv="${i}" style="--c:${c}"><i class="rad"></i><span class="nm">${esc(NM(x.name_dv,x.name_en))}</span><span class="vl">${x.allow==null?(LANG==="en"?`<b class="num">${dnum(+x.used||0)}</b> <small>taken</small>`:`<small>ނަގާފައި</small> <b class="num">${dnum(+x.used||0)}</b>`):LANG==="en"?`<b class="num">${dnum(l)}</b> <small>of <span class="num">${dnum(x.allow)}</span></small>`:`<small><span class="num">${dnum(x.allow)}</span> ގެ ތެރެއިން</small> <b class="num">${dnum(l)}</b>`}</span></button>`;}).join("")}</div>
   ${CAN("leave")?`<button type="button" class="btn mlvbtn" data-tab="lvbal"><svg class='ei' viewBox='0 0 24 24' aria-hidden='true'><path d='M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2'/><circle cx='9' cy='7' r='4'/><path d='M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8'/></svg> ${LG("ހުރިހާ މުވައްޒަފުންގެ ބާކީ ޗުއްޓީ","All Staff Leave Balances")}</button>`:""}${CAN("leave","setup")||CAN("people","edit")?`${CAN("leave","setup")?`<button type="button" class="btn ghost mlvbtn mlvadm" data-ltmodal><svg class='ei' viewBox='0 0 24 24' aria-hidden='true'><circle cx='12' cy='12' r='3'/><path d='M12 1v3M12 20v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M1 12h3M20 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1'/></svg> ${LG("ޗުއްޓީގެ ބާވަތްތައް (އެޑްމިން)","Leave Types (Admin)")}</button>`:""}${CAN("people","edit")?`<button type="button" class="btn ghost mlvbtn mlvadm" data-jobmodal><svg class='ei' viewBox='0 0 24 24' aria-hidden='true'><path d='M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2'/><circle cx='12' cy='7' r='4'/></svg> ${LG("ވަޒީފާގެ މަޢުލޫމާތު - ޖިންސް (އެޑްމިން)","Job details & gender (admin)")}</button>`:""}`:""}
   ${R.length?`<div class="mdh mah"><h3 class="h">${LG("ޗުއްޓީގެ ރިކުއެސްޓްތައް","My Leave Requests")}</h3><span class="mcnt num">${(L.requests||[]).length}</span></div><div class="mlvq">${R.map(r=>{const[c,t]=stc[r.status]||["pd",esc(r.status)];return `<div class="mlvqr"><div><b>${lvName(r)}</b><small>${lvRange(r.from,r.to,r.half)} · <span class="num">${dnum(r.days)}</span> ${LG("ދުވަސް",+r.days===1?"day":"days")}</small>${lvDocAddBtn(r)}</div><span class="mlvs ${c}">${t}</span></div>`;}).join("")}</div>`:""}</div>`;}
document.addEventListener("click",e=>{const b=e.target.closest("[data-mlv]");if(b){MLV.sel=+b.dataset.mlv;render();}});
const DB={};
async function dashLoad(){if(DB.loading)return;DB.loading=1;const td=todayMV();setTimeout(paLoad,50);setTimeout(calLoad,80);
  try{holLoad().then(()=>{if(TAB==="home")render();});const jobs=[rpc("my_punch_history",{p_from:addDays(td,-13),p_to:td}).catch(()=>[]),rpc("my_leaves").catch(()=>null)];rpc("leave_today").then(x=>{DB.lvt=x||[];if(TAB==="home")render();}).catch(()=>{});rpc("school_stats").then(x=>{DB.ss=x;if(TAB==="home")render();}).catch(()=>{});rpc("my_manual_requests").then(x=>{DB.mr=x||[];render();}).catch(()=>{DB.mr=[];});
    if(ME.lead)jobs.push(rpc("staff_att_day",{p_date:td}).catch(e=>({err:e.message})),rpc("dash_lead").catch(e=>({err:e.message})));
    rpc("staff_me").then(x=>{if(x&&x.staff){ME=x;if(TAB==="home")render();}}).catch(()=>{});const [pun,lv,day,dl]=await Promise.all(jobs);Object.assign(DB,{date:td,pun:pun||[],lv,day,dl,at:Date.now()});
    if(ME.lead)manPend();if(!RC.me)await rcLoad().catch(()=>{});if(RC.term&&!RC.ret)await rcRet();}
  finally{DB.loading=0;}if(TAB==="home")render();}
/* ===== live refresh: keeps the home page (class attendance, staff today, leave, report cards) and the bell up to date
   without leaving the page. Quietly re-reads the server every minute while the portal is on screen, and straight away
   when the portal comes back to the front. Redraws once, and only when something actually changed. ===== */
const LIVE={every:60000,min:15000};
function liveBusy(){const a=document.activeElement,t=a&&a.tagName;return !!(a&&(t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||a.isContentEditable))||!!document.querySelector(".mdl,.mdlc");}
function liveSig(){return JSON.stringify([ME,DB.pun,DB.lv,DB.day,DB.dl,DB.lvt,DB.ss,DB.mr,typeof RCS!=="undefined"?RCS.d:null,SA.pend,SA.lpend]);}
async function dashRefresh(){
  if(DB.rf||DB.loading||!ME||!DB.at||!document.body.classList.contains("in"))return;
  const td=todayMV();if(DB.date!==td){if(TAB==="home")render();return;}
  DB.rf=1;DB.rt=Date.now();const before=liveSig(),q=(fn,b)=>rpc(fn,b).catch(()=>undefined),lead=!!ME.lead;
  try{
    const [me,pun,lv,lvt,ss,mr,day,dl,rcs,ml,ll]=await Promise.all([q("staff_me"),q("my_punch_history",{p_from:addDays(td,-13),p_to:td}),q("my_leaves"),q("leave_today"),q("school_stats"),q("my_manual_requests"),
      lead?q("staff_att_day",{p_date:td}):undefined,lead?q("dash_lead"):undefined,typeof RCS!=="undefined"&&RCS.d&&!RCS.d.err?q("rc_status"):undefined,
      lead?q("manual_list",{p_status:"pending"}):undefined,lead?q("leave_list",{p_status:"pending"}):undefined]);
    if(!ME||todayMV()!==td)return;
    if(me&&(me.staff||!ME.staff))ME=me;
    if(Array.isArray(pun))DB.pun=pun;if(lv)DB.lv=lv;if(Array.isArray(lvt))DB.lvt=lvt;if(ss)DB.ss=ss;if(Array.isArray(mr))DB.mr=mr;
    if(day)DB.day=day;if(dl)DB.dl=dl;if(rcs){RCS.d=rcs;RCS.t=Date.now();}
    if(Array.isArray(ml))SA.pend=ml.filter(x=>!x.mine).length;if(ll&&Array.isArray(ll.requests))SA.lpend=ll.requests.filter(x=>!x.mine).length;
    if(pun!==undefined||me!==undefined)DB.at=Date.now();
    if(liveSig()!==before)DB.dirty=1;
  }catch(e){}finally{DB.rf=0;}
  liveDraw();}
function liveDraw(){if(!DB.dirty)return;if(TAB==="home"){if(liveBusy())return;DB.dirty=0;render();}else{DB.dirty=0;try{bellSync();}catch(e){}}}
function liveTick(force){if(document.hidden||!ME||!document.body.classList.contains("in"))return;if(navigator.onLine===false)return;
  if(DB.dirty)liveDraw();if(Date.now()-(DB.rt||DB.at||0)<(force?LIVE.min:LIVE.every-2000))return;dashRefresh();}
setInterval(()=>liveTick(false),LIVE.every);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)liveTick(true);});
window.addEventListener("focus",()=>liveTick(true));window.addEventListener("pageshow",()=>liveTick(true));window.addEventListener("online",()=>liveTick(true));
function dTile(n,label,cls,go,sub){return `<button type="button" class="dtile ${cls||""}" ${go?`data-dgo="${go}"`:""}><b class="num">${n}</b><span>${label}</span>${sub?`<small>${sub}</small>`:""}</button>`;}
const GORD=["LKG","UKG","Grade 1","Grade 2","Grade 3","Grade 4","Grade 5","Grade 6","Grade 7","Grade 8","Grade 9","Grade 10"];
/* ===== Meeting attendance sheet (downloads as image) ===== */
const MT=(()=>{try{const x=JSON.parse(localStorage.getItem("ksMeet")||"null");if(x&&Array.isArray(x.rows))return x;}catch(e){}return {title:"",date:"",rows:[]};})();
if(!MT.disc)MT.disc=[];if(!MT.dec)MT.dec=[];if(MT.type===undefined)MT.type="";
const MM={mode:"list",cur:null,list:(()=>{try{const x=JSON.parse(localStorage.getItem("ksMeetList")||"[]");return Array.isArray(x)?x:[];}catch(e){return[];}})()};
function mmSave(){try{localStorage.setItem("ksMeetList",JSON.stringify(MM.list));}catch(e){}}
/* Meetings are stored on the server (table "meetings"); localStorage is only a cache and the source for the one-time upload of older meetings */
