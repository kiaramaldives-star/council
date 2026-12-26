/* ===== AFL: assessment for learning (outcomes, indicators, class score sheet, student paper) =====
   Only the teacher assigned to a class + subject (and portal admins) can open it. The database enforces
   this (afl_* functions), the tab is just hidden for everyone else. */
var AFL={g:"",me:null,init:0,cur:null,data:null,sc:null,view:"sheet",sel:"",pend:{},stu:"",from:"",to:"",msg:"",busy:0};
const AFR=[["Fully Achieved","FA","f"],["Mostly Achieved","MA","m"],["Achieving","A","a"],["Not Assessed","NA","n"]];
const aflTh=t=>/[\u0780-\u07BF]/.test(t||"")?" afdv":"";
const aflD=s=>s?enDate(s):"";
const aflSubT=k=>{const s=(typeof RSUB!=="undefined"&&RSUB.find(x=>x[0]===k))||[k,k,k];return LANG==="en"?s[2]:s[1];};
const aflCls=c=>`${esc(clsName(c.grade))} · ${esc(aflSubT(c.subject))}`;
function aflInit(){if(AFL.init||!ME)return;AFL.init=1;rpc("afl_me").then(r=>{AFL.me=Array.isArray(r)?r:[];render();}).catch(()=>{AFL.me=[];});}
async function aflLoad(){const c=AFL.cur;if(!c||AFL.busy)return;AFL.busy=1;
  try{const D=await rpc("afl_sheet",{p_grade:c.grade,p_subject:c.subject});AFL.data=D;AFL.sc={};D.scores.forEach(x=>{AFL.sc[x.i+"|"+x.s]=x.r;});AFL.pend={};
    const ds=D.indicators.map(x=>x.date).filter(Boolean).sort();AFL.from=ds[0]||"";AFL.to=ds[ds.length-1]||"";
    if(!D.students.some(s=>s.id===AFL.stu))AFL.stu=(D.students[0]||{}).id||"";if(!D.indicators.some(i=>i.id===AFL.sel))AFL.sel="";AFL.msg="";}
  catch(e){AFL.data={err:e.message};}
  AFL.busy=0;render();}
const aflEff=(i,s)=>{const k=i+"|"+s;return k in AFL.pend?AFL.pend[k]:(AFL.sc[k]||"");};
const aflPill=r=>{const x=AFR.find(y=>y[0]===r);return x?`<i class="afp ${x[2]}">${x[1]}</i>`:"";};
function aflCardH(key,title,st,sub,data){const pc=(a,b)=>b?Math.min(100,Math.round(a*100/b)):0,f=pc(st.scored,st.n*st.students),d=pc(st.dated,st.n);
  return `<button type="button" class="rcc" ${data}><b class="h">${title} <span class="rcst">- <span class="num">${st.students}</span> ${LG("ދަރިވަރުން","Students")}</span></b>${sub?`<small><span>${sub}</span></small>`:""}
    <div class="rcsm"><div class="rpsn"><b class="num">${f}%</b><small>${LG("ފުރިފައި","filled")}</small></div><div class="rpsn ap"><b class="num">${d}%</b><small>${LG("ތާރީޚު ޖެހިފައި","dated")}</small></div></div>
    <div class="rpb big" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${f}"><i class="f" style="width:${f}%"></i><i class="a" style="width:${Math.min(f,d)}%"></i></div></button>`;}
function aflCards(){const G=[...new Set(AFL.me.map(x=>x.grade))];
  if(!AFL.g)return `<div class="card"><h2 class="h" style="margin:0 0 10px;font-size:20px">${LG("ކްލާހެއް ހޮވާ","Choose a Class")}</h2><div class="rccls">${G.map(g=>{const L=AFL.me.filter(x=>x.grade===g),st={students:L[0].students,n:0,scored:0,dated:0,};
      L.forEach(x=>{st.n+=+x.n;st.scored+=+x.scored;st.dated+=+x.dated;});st.n=st.n;
      const tot=L.reduce((a,x)=>a+x.n*x.students,0);return aflCardH(g,esc(clsName(g)),{students:st.students,n:st.n,scored:st.scored,dated:st.dated,_t:tot},"",`data-afg="${esc(g)}"`).replace(/aria-valuenow="\d+"/,"$&");}).join("")}</div></div>`;
  const L=AFL.me.map((x,n)=>[x,n]).filter(([x])=>x.grade===AFL.g);
  return `<div class="card"><button class="lnk u2" data-afgback>${ICB()} ${LG("ކްލާސްތަކަށް","All Classes")}</button><h2 class="h" style="margin:6px 0 10px;font-size:20px">${esc(clsName(AFL.g))}</h2><div class="rccls">${L.map(([x,n])=>{const adm=ME&&ME.admin;return `<div class="afcw${adm&&!x.active?" off":""}">${aflCardH(n,esc(aflSubT(x.subject)),x,"",`data-afpick="${n}"`)}${adm?`<label class="afact"><span class="sw sm"><input type="checkbox" data-afact="${n}"${x.active?" checked":""}><span></span></span> <span>${x.active?LG("ޓީޗަރުންނަށް ފެންނާނެ","Active for Teachers"):LG("ޓީޗަރުންނަށް ނުފެނޭ","Hidden from Teachers")}</span></label>`:""}</div>`;}).join("")}</div></div>`;}
function aflView(){const c=AFL.cur,D=AFL.data;if(!c)return aflCards();
  const sel=`<button class="lnk u2" data-afback>${ICB()} ${LG("ސަބްޖެކްޓްތަކަށް","Subjects")}</button><h3 class="h afh">${aflCls(c)}</h3>${ME&&ME.admin?`<div class="afimp"><button type="button" class="btn ghost" data-afimp>${LG("އެކްސެލް އަޕްލޯޑް","Import Excel")}</button><input type="file" id="afimpf" accept=".xlsx,.xlsm" hidden></div>`:""}`;
  const seg=`<div class="ctseg afseg">${[["sheet","ސްކޯ ޝީޓް","Score Sheet"],["ind","އައުޓްކަމް އަދި އިންޑިކޭޓަރ","Outcomes & Indicators"],["res","އައުޓްކަމް ނަތީޖާ","Outcome Results"],["paper","ދަރިވަރުގެ ޕޭޕަރ","Student Paper"]].map(([k,dv,en])=>`<button type="button" class="${AFL.view===k?"on":""}" data-afv="${k}">${LG(dv,en)}</button>`).join("")}</div>`;
  let body;
  if(!D)body=`${SKEL}`;
  else if(D.err)body=`<div class="card"><p class="msg err">${esc(D.err)}</p></div>`;
  else body=AFL.view==="ind"?aflInd(D):AFL.view==="res"?aflRes(D):AFL.view==="paper"?aflPaper(D):aflSheet(D);
  /* a leading teacher who is not the assigned teacher sees the sheet but cannot change it (the server refuses edits too) */
  const ro=!!c.ro;
  return `<div class="card afhd">${sel}${D&&!D.err&&D.indicators.length?aflUse(D):""}${seg}</div>${ro?`<div class="card afron"><b>${LG("ބެލުމަށް އެކަނި","View only")}</b> ${LANG==="en"?"You are viewing this sheet as a Leading Teacher. Only the assigned teacher can change it.":"ލީޑިންގ ޓީޗަރެއްގެ ހައިސިއްޔަތުން ބައްލަވަނީ. ބަދަލުކުރެވޭނީ ހަވާލުކުރެވިފައިވާ ޓީޗަރަށް."}</div>`:""}<div class="${ro?"afro":""}">${body}</div>`;}
/* ---------- Score sheet ---------- */
function aflSheet(D){const I=D.indicators,S=D.students;
  if(!I.length)return `<div class="card"><p class="pct">${LG("އިންޑިކޭޓަރުތައް އިތުރުކުރައްވާ – 'އައުޓްކަމް އަދި އިންޑިކޭޓަރ' ތެރެއިން.","Add the outcomes and indicators first (Outcomes & indicators tab).")}</p></div>`;
  if(!S.length)return `<div class="card"><p class="pct">${LG("ކްލާހުގައި ދަރިވަރުން ނެތް.","No students in this class.")}</p></div>`;
  const und=I.filter(x=>!x.date&&S.some(s=>AFL.sc[x.id+"|"+s.id])).length;
  const head=I.map(x=>`<th class="afth${x.id===AFL.sel?" sel":""}${x.date?"":" nodate"}" data-afsel="${x.id}"><button type="button" class="afcode" data-afsel="${x.id}">${esc(x.code)}<b>${esc(x.letter)}</b></button><input type="date" data-afdate="${x.id}" value="${esc(x.date||"")}" aria-label="Date"><button type="button" class="afall" data-affill="${x.id}" title="${LANG==="en"?"Mark every empty cell FA":"ހުސް ތަންތަން FA ކުރޭ"}">FA</button><button type="button" class="afall na" data-affill="${x.id}" data-affr="Not Assessed" title="${LANG==="en"?"Mark every empty cell Not Assessed":"ހުސް ތަންތަން NA ކުރޭ"}">NA</button></th>`).join("");
  const rows=S.map((s,n)=>`<tr><th class="afst"><span class="num">${n+1}</span> ${esc(NM(s.name_dv,s.name_en))}</th>${I.map(x=>aflCell(x.id,s.id)).join("")}</tr>`).join("");
  return `<div class="card aftc"><div class="aflg"><span>${LG("ކޮންމެ ގޮށެއްގައި ޓެޕްކުރުމުން ބަދަލުވާނެ:","Tap a cell to change:")}</span>${AFR.map(x=>`<i class="afp ${x[2]}">${x[1]}</i> ${LANG==="en"?x[0]:""}`).join(" ")}</div>
    ${und?`<p class="afwarn">${LG(`ތާރީޚެއް ނެތް އިންޑިކޭޓަރު ${und}: ދަރިވަރުންގެ ސްކޯޝީޓް އިން ނުފެންނާނެ.`,`${und} scored indicator${und===1?" has":"s have"} no date, so ${und===1?"it":"they"} will not appear on the student paper. Set the date above the column.`)}</p>`:""}
    <div class="afdet" id="afdet">${aflDet(D)}</div>
    <div class="aftw"><table class="aft"><thead><tr><th class="afst afcorner">${LG("ދަރިވަރު","Student")}</th>${head}</tr></thead><tbody>${rows}</tbody></table></div>
    <div class="afbar"><span id="afpc">${aflPc()}</span><button type="button" class="btn" data-afsave>${LG("ސްކޯ ސޭވްކުރައްވާ","Save Scores")}</button><div class="msg" role="status" aria-live="polite" id="afmsg">${AFL.msg}</div></div></div>`;}
function aflUse(D){const I=D.indicators,S=D.students,u=I.filter(x=>!S.some(t=>aflEff(x.id,t.id))),oc=[...new Set(I.map(x=>x.code))],uo=oc.filter(c=>I.filter(x=>x.code===c).every(x=>u.includes(x))),en=LANG==="en",adm=true;
  const st=(n,l,b,bad)=>`<div class="afus${bad?" bad":""}"><b class="num">${n}</b><small>${l}</small></div>`;
  return `<div class="afuse"><div class="afuss${adm?"":" two"}">${st(oc.length,LG("އައުޓްކަމް","Outcomes"))}${adm?st(uo.length,LG("ބޭނުންކުރެވިފައެއް ނުވާ","Outcomes Not Used"),0,uo.length):""}${st(I.length,LG("އިންޑިކޭޓަރު","Indicators"))}${adm?st(u.length,LG("ބޭނުންކުރެވިފައެއް ނުވާ","Indicators Not Used"),0,u.length):""}</div>
  ${adm&&u.length?`<details class="afud"><summary>${LG("ބޭނުންކުރެވިފައެއް ނުވާ ތަފްސީލު","Show what is not used")}</summary>${uo.length?`<p><b>${LG("އައުޓްކަމް","Outcomes")}:</b> ${uo.map(esc).join(", ")}</p>`:""}<p><b>${LG("އިންޑިކޭޓަރު","Indicators")}:</b> ${u.map(x=>`<button type="button" class="afuc" data-afsel="${x.id}">${esc(x.code)} ${esc(x.letter)}</button>`).join(" ")}</p></details>`:""}</div>`;}
function aflCell(i,s){const r=aflEff(i,s),x=AFR.find(y=>y[0]===r),ch=(i+"|"+s) in AFL.pend?" ch":"";return `<td><button type="button" class="afc ${x?x[2]:""}${ch}" data-afcell="${i}|${s}" aria-label="${x?x[0]:""}">${x?x[1]:"·"}</button></td>`;}
function aflPc(){const n=Object.keys(AFL.pend).length;return n?(LANG==="en"?`${n} unsaved change${n===1?"":"s"}`:`ރައްކާނުކުރެވޭ ބަދަލު ${n}`):"";}
function aflDet(D){const x=D.indicators.find(y=>y.id===AFL.sel);if(!x)return `<p class="pct">${LG("އިންޑިކޭޓަރެއްގެ ކޯޑު ޓެޕްކޮށް ތަފްސީލު ބައްލަވާ.","Tap an indicator code to read it.")}</p>`;
  const k=D.students.map(s=>AFL.sc[x.id+"|"+s.id]).filter(Boolean);
  return `<div class="afdt"><b>${esc(x.code)} ${esc(x.letter)}</b> <small>${esc(x.strand||"")}${x.sub?" · "+esc(x.sub):""}</small><p dir="auto" class="${aflTh(x.outcome).trim()}">${esc(x.outcome)}</p><p dir="auto" class="${aflTh(x.text).trim()}"><em>${esc(x.text)}</em></p></div>`;}
/* ---------- Outcome results: indicator-based scoring (FA 3, MA 2, A 1; NA and blank excluded; FA from 85%, MA from 60%) ---------- */
const AFM={"Fully Achieved":3,"Mostly Achieved":2,"Achieving":1},AFT=[[85,"FA","f"],[60,"MA","m"],[0,"A","a"]];
const AFTC=[["FA","f"],["MA","m"],["A","a"],["NA","n"]];
const aflLv=p=>p==null?["NA","n"]:AFT.find(y=>p>=y[0]).slice(1);
const aflPct=p=>p==null?"-":(Math.round(p*10)/10)+"%";
function aflCalc(L,sid){let e=0,n=0;L.forEach(x=>{const m=AFM[aflEff(x.id,sid)];if(m){e+=m;n++;}});const pct=n?e*100/(n*3):null,t=aflLv(pct);
  return {e,max:n*3,n,pct,cov:L.length?n*100/L.length:0,lv:t[0],cl:t[1]};}
const aflLvP=(r)=>`<i class="afp ${r.cl}">${r.lv}${r.n&&r.cov<100?"*":""}</i>`;
/* term filter: terms come from the report-card terms (rc_terms); an indicator belongs to a term by its assessment date */
function aflTerms(){let T=null;try{if(typeof RC!=="undefined"&&RC.me&&Array.isArray(RC.me.terms))T=RC.me.terms;}catch(e){}
  if(!T)T=AFL.terms;if(!T){if(!AFL.tl){AFL.tl=1;rpc("rc_me").then(r=>{AFL.terms=(r&&r.terms)||[];render();}).catch(()=>{AFL.terms=[];});}return [];}
  T=T.filter(t=>t.start_date).slice().sort((a,b)=>a.start_date<b.start_date?-1:1);const cur=T.find(t=>t.is_current)||T[T.length-1],y=cur?cur.start_date.slice(0,4):"";
  return T.filter(t=>t.start_date.slice(0,4)===y).map((t,i,L)=>({id:t.id,name:NM(t.name_dv,t.name_en)||t.name_en||"",en:t.name_en||"",from:t.start_date,to:L[i+1]?L[i+1].start_date:"9999"}));}
const aflTermCur=()=>aflTerms().find(t=>t.id===AFL.term)||null;
function aflResI(D){const t=aflTermCur();return t?D.indicators.filter(x=>x.date&&x.date>=t.from&&x.date<t.to):D.indicators;}
function aflTermBar(D){const T=aflTerms();if(!T.length)return "";const nd=D.indicators.filter(x=>!x.date).length;
  return `<div class="ctseg afseg afterm">${[{id:"",name:LANG==="en"?"All":"ހުރިހާ"}].concat(T).map(t=>`<button type="button" class="${(AFL.term||"")===t.id?"on":""}" data-afterm="${esc(t.id)}">${esc(t.name)}</button>`).join("")}</div>${AFL.term&&aflTermCur()&&nd?`<p class="afwarn">${LG(`ތާރީޚެއް ނެތް އިންޑިކޭޓަރު ${nd}`,`${nd} indicator${nd===1?" has":"s have"} no date, so ${nd===1?"it is":"they are"} not counted in any term. Set the date on the Score Sheet.`)}</p>`:""}`;}
function aflResM(D){const I=aflResI(D),S=D.students;
  const oc=[...new Set(I.map(x=>x.code))],G={};I.forEach(x=>{(G[x.code]=G[x.code]||[]).push(x);});
  const M=S.map(s=>{const o=oc.map(c=>aflCalc(G[c],s.id)),as=o.filter(r=>r.n),pct=as.length?as.reduce((a,r)=>a+r.pct,0)/as.length:null,n=o.reduce((a,r)=>a+r.n,0),t=aflLv(pct);
    const tot={FA:0,MA:0,A:0,NA:0};o.forEach(r=>{tot[r.lv]++;});return {s,o,tot,all:{pct,n,cov:n*100/I.length,lv:t[0],cl:t[1]}};});
  return {oc,G,M};}
function aflRes(D){const I=aflResI(D),S=D.students;
  if(!D.indicators.length)return `<div class="card"><p class="pct">${LG("އިންޑިކޭޓަރު ނެތް","No indicators yet.")}</p></div>`;
  if(!S.length)return `<div class="card"><p class="pct">${LG("ކްލާހުގައި ދަރިވަރުން ނެތް.","No students in this class.")}</p></div>`;
  if(!I.length)return `<div class="card aftc">${aflTermBar(D)}<p class="pct">${LG("މި ޓާމްގައި އިންޑިކޭޓަރު ނެތް","No indicators are dated in this term.")}</p></div>`;
  const {oc,G,M}=aflResM(D);
  const rows=M.map((m,k)=>`<tr><th class="afst"><span class="num">${k+1}</span> ${esc(NM(m.s.name_dv,m.s.name_en))}</th><td class="afra">${aflLvP(m.all)}<small class="num">${aflPct(m.all.pct)} · ${Math.round(m.all.cov)}%</small></td>${AFTC.map(t=>`<td class="afrtot num">${m.tot[t[0]]}</td>`).join("")}${m.o.map(r=>`<td>${aflLvP(r)}<small class="num">${r.n?`${r.e}/${r.max} · ${aflPct(r.pct)}`:"-"}</small></td>`).join("")}</tr>`).join("");
  const sum=oc.map((c,j)=>{const R=M.map(m=>m.o[j]),as=R.filter(r=>r.n),avg=as.length?as.reduce((a,r)=>a+r.pct,0)/as.length:null,cov=R.reduce((a,r)=>a+r.cov,0)/R.length,k=l=>R.filter(r=>r.lv===l).length,st=!as.length?["a","Not Yet Assessed"]:cov<100?["m","Partially Assessed"]:["f","Complete"];
    return `<tr><th class="afst">${esc(c)}</th><td class="afro" dir="auto">${esc((G[c][0].outcome||"").replace(/^[A-Z]+\d+\s*:\s*/,""))}</td><td class="num">${G[c].length}</td><td class="num">${as.length}</td><td class="num">${aflPct(avg)}</td><td class="num">${Math.round(cov)}%</td><td class="num">${k("FA")}</td><td class="num">${k("MA")}</td><td class="num">${k("A")}</td><td class="num">${k("NA")}</td><td><i class="afp ${st[0]}">${st[1]}</i></td></tr>`;}).join("");
  const as=M.filter(m=>m.all.pct!=null),cavg=as.length?as.reduce((a,m)=>a+m.all.pct,0)/as.length:null,ccov=M.reduce((a,m)=>a+m.all.cov,0)/M.length,st=(n,l)=>`<div class="afus"><b class="num">${n}</b><small>${l}</small></div>`;
  return `<div class="card aftc">${aflTermBar(D)}<div class="afpb afrb"><button type="button" class="btn" data-afrespdf>${LG("PDF ޑައުންލޯޑް","Download PDF")}</button></div><div class="afuss afr4">${st(S.length,LG("ދަރިވަރުން","Students"))}${st(aflPct(cavg),"Class Average")}${st(Math.round(ccov)+"%","Coverage")}${st(oc.length,LG("އައުޓްކަމް","Outcomes"))}</div>
    <div class="aflg"><span>FA 3 · MA 2 · A 1 · NA ${LANG==="en"?"excluded":"-"}.</span><span>${AFT.map(t=>`<i class="afp ${t[2]}">${t[1]}</i> ${t[0]?"≥ "+t[0]+"%":"< 60%"}`).join(" ")}</span><span>* = ${LANG==="en"?"provisional (coverage below 100%)":"Provisional"}</span><span>${LANG==="en"?"Total = number of outcomes at each level":"Total = އައުޓްކަމް"}</span></div>
    ${Object.keys(AFL.pend).length?`<p class="afwarn">${LG("ސޭވްނުކުރެވޭ ބަދަލުތައް ހިމެނިފައި","Includes unsaved changes from the score sheet.")}</p>`:""}
    <h4 class="h afrh">${LG("ދަރިވަރުންގެ ނަތީޖާ","Student Results")}</h4>
    <div class="aftw"><table class="aft afr"><thead><tr><th class="afst afcorner">${LG("ދަރިވަރު","Student")}</th><th class="afra">Overall<small>Score · Coverage</small></th>${AFTC.map(t=>`<th class="afrtot" title="Outcomes at ${t[0]}"><i class="afp ${t[1]}">${t[0]}</i><small>Total</small></th>`).join("")}${oc.map(c=>`<th title="${esc(G[c][0].outcome||"")}">${esc(c)}<small>Marks · Score</small></th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>
    <h4 class="h afrh">${LG("ކްލާސް ސަމަރީ","Class Summary")}</h4>
    <div class="aftw"><table class="aft afr"><thead><tr><th class="afst afcorner">Code</th><th>${LG("އައުޓްކަމް","Outcome")}</th><th>Indicators</th><th>Students Assessed</th><th>Class Average</th><th>Coverage</th><th>FA</th><th>MA</th><th>A</th><th>NA</th><th>Status</th></tr></thead><tbody>${sum}</tbody></table></div>
    <p class="pct afrn">${LANG==="en"?"Proposed internal scoring model. The marks and thresholds are not official Ministry requirements.":"Proposed internal scoring model."}</p></div>`;}
async function aflResPdf(btn){const D=AFL.data,c=AFL.cur;if(!D||!D.indicators.length||!D.students.length)return;const old=btn.innerHTML,sx=window.scrollX,sy=window.scrollY;btn.disabled=true;btn.innerHTML=BUSY;
  try{if(typeof pdfCover==="function")pdfCover(1);await h2pLoad();if(document.fonts&&document.fonts.ready)await document.fonts.ready;
    const I=aflResI(D);if(!I.length)return;const {oc,G,M}=aflResM(D),S=D.students,tm=aflTermCur(),now=new Date().toLocaleDateString("en-CA",{timeZone:"Indian/Maldives"}),dd=d=>d.slice(8,10)+"/"+d.slice(5,7)+"/"+d.slice(0,4);
    const sub=(typeof RSUB!=="undefined"&&RSUB.find(x=>x[0]===c.subject)||[0,0,c.subject])[2],cls=String(clsName(c.grade));
    const nm=s=>esc(s.name_en||s.name_dv||""),lvt=r=>r.lv+(r.n&&r.cov<100?"*":"");
    const as=M.filter(m=>m.all.pct!=null),cavg=as.length?as.reduce((a,m)=>a+m.all.pct,0)/as.length:null,ccov=M.reduce((a,m)=>a+m.all.cov,0)/M.length,cl=aflLv(cavg);
    const dist=AFTC.map(t=>[t[0],t[1],M.filter(m=>m.all.lv===t[0]).length]),LN={FA:"Fully Achieved",MA:"Mostly Achieved",A:"Achieving",NA:"Not Assessed"};
    /* A4 landscape, paged by hand: every page repeats the header and the table heading, and a table that does not fit carries on to the next page. */
    const A4H=736,per=Math.ceil(oc.length/Math.ceil(oc.length/10)),groups=[];
    for(let a=0;a<oc.length;a+=per){const b=Math.min(oc.length,a+per),first=!a;groups.push({cls:"afqt",
      thead:`<thead><tr><th class="afqn">Student</th>${first?`<th class="afqo">Overall<small>Score · Coverage</small></th>`+AFTC.map(t=>`<th class="afqc ${t[1]}">${t[0]}</th>`).join(""):""}${oc.slice(a,b).map(x=>`<th>${esc(x)}</th>`).join("")}</tr></thead>`,
      rows:M.map((m,k)=>`<tr><td class="afqn"><i>${k+1}</i>${nm(m.s)}</td>${first?`<td class="afqo afql ${m.all.cl}"><b>${lvt(m.all)}</b><small>${aflPct(m.all.pct)} · ${Math.round(m.all.cov)}%</small></td>${AFTC.map(t=>`<td class="afqc">${m.tot[t[0]]||'<u>0</u>'}</td>`).join("")}`:""}${m.o.slice(a,b).map(r=>`<td class="afql ${r.cl}"><b>${lvt(r)}</b><small>${r.n?`${r.e}/${r.max} · ${aflPct(r.pct)}`:"-"}</small></td>`).join("")}</tr>`)});}
    const sumG=[{cls:"afqt afqsm",thead:`<thead><tr><th class="afqn">Code</th><th class="afqx">Outcome</th><th>Indicators</th><th>Students Assessed</th><th>Class Average</th><th>Coverage</th>${AFTC.map(t=>`<th class="afqc ${t[1]}">${t[0]}</th>`).join("")}<th>Status</th></tr></thead>`,
      rows:oc.map((x,j)=>{const R=M.map(m=>m.o[j]),a2=R.filter(r=>r.n),avg=a2.length?a2.reduce((a,r)=>a+r.pct,0)/a2.length:null,cov=R.reduce((a,r)=>a+r.cov,0)/R.length,k=l=>R.filter(r=>r.lv===l).length,st=!a2.length?["a","Not Yet Assessed"]:cov<100?["m","Partially Assessed"]:["f","Complete"],o=(G[x][0].outcome||"").replace(/^[A-Z]+\d+\s*:\s*/,""),al=aflLv(avg);
        return `<tr><td class="afqn"><b>${esc(x)}</b></td><td class="afqx${aflTh(o)}" dir="auto">${esc(o)}</td><td>${G[x].length}</td><td>${a2.length}/${S.length}</td><td class="afql ${al[1]}"><b>${aflPct(avg)}</b></td><td>${Math.round(cov)}%</td>${["FA","MA","A","NA"].map(l=>`<td class="afqc">${k(l)||'<u>0</u>'}</td>`).join("")}<td><span class="afqs ${st[0]}">${st[1]}</span></td></tr>`;})}];
    const head=`<div class="afqh"><img src="/logo.png" alt=""><div class="afqhs"><b>Kondey School</b><span>Ga. Kondey, Republic of Maldives</span></div><div class="afqht"><small>Assessment for Learning</small><b>Outcome Results Report</b></div></div>
      <div class="afqm">${[["Class",cls],["Subject",sub],["Term",tm&&tm.en?tm.en:"All Terms"],["Students",S.length],["Outcomes",oc.length],["Indicators",I.length],["Generated",dd(now)]].map(x=>`<div><small>${x[0]}</small><b>${esc(x[1])}</b></div>`).join("")}</div>`;
    const cards=`<div class="afqk"><div class="afqkc"><small>Class Average</small><b>${aflPct(cavg)}</b><span class="afqs ${cl[1]}">${LN[cl[0]]}</span></div><div class="afqkc"><small>Assessment Coverage</small><b>${Math.round(ccov)}%</b><span class="afqbar"><i style="width:${Math.round(ccov)}%"></i></span></div>
        <div class="afqkd"><small>Overall Level of Students</small><div class="afqds">${dist.filter(d=>d[2]).map(d=>`<i class="${d[1]}" style="flex:${d[2]}">${d[2]}</i>`).join("")}</div><div class="afqdl">${dist.map(d=>`<span><i class="${d[1]}"></i>${LN[d[0]]} <b>${d[2]}</b></span>`).join("")}</div></div></div>`;
    const foot=`<div class="afqfoot"><div class="afqsg">${["Subject Teacher","Leading Teacher","Head of School"].map(x=>`<div><i></i><span>${x}</span></div>`).join("")}</div>
      <p class="afqnote"><span>Marks: FA 3 · MA 2 · A 1 · NA excluded &nbsp;|&nbsp; Level: FA 85% and above · MA 60% to below 85% · A below 60% &nbsp;|&nbsp; * Provisional (not all indicators assessed) &nbsp;|&nbsp; FA / MA / A / NA columns count outcomes at each level</span><span>Kondey School · Indicator-based AfL assessment · Proposed internal scoring model, not an official Ministry requirement<b class="afqpn"></b></span></p></div>`;
    const el=document.createElement("div");el.className="afq afqa4";el.dir="ltr";el.lang="en";
    const box=document.createElement("div");box.style.cssText="position:fixed;left:-20000px;top:0";box.appendChild(el);document.body.appendChild(box);
    const pages=[],newPage=(title,extra)=>{const p=document.createElement("div");p.className="afqp"+(pages.length?" afqbr":"");p.innerHTML=head+(extra||"")+`<h4><i></i>${title}</h4><div class="afqb"></div>`+foot;el.appendChild(p);pages.push(p);return p.querySelector(".afqb");};
    /* a table is kept whole: if it does not fit in the space left it moves to the next page; only a table too long for one page is split, and its rows carry on to the next page */
    const flow=(title,extra,GS)=>{let body=newPage(title,extra);const cont=title+" (continued)",over=()=>body.parentNode.offsetHeight>A4H;GS.forEach(g=>{let t,tb;const open=()=>{t=document.createElement("table");t.className=g.cls;t.innerHTML=g.thead+"<tbody></tbody>";body.appendChild(t);tb=t.tBodies[0];},fill=R=>R.forEach(r=>tb.insertAdjacentHTML("beforeend",r));
      open();fill(g.rows);if(over()&&body.children.length>1){t.remove();body=newPage(cont);open();fill(g.rows);}
      while(over()&&tb.rows.length>1){const mv=[];while(over()&&tb.rows.length>1){mv.unshift(tb.lastElementChild.outerHTML);tb.lastElementChild.remove();}body=newPage(cont);open();fill(mv);}});};
    /* lay out twice: the first pass makes the browser load the Dhivehi font, the second measures the pages with the real text heights */
    const lay=()=>{pages.length=0;el.innerHTML="";flow("Student Results",cards,groups);flow("Class Summary","",sumG);};
    lay();try{await Promise.all([document.fonts.load('13px FarumaReal',"ދިވެހި"),document.fonts.load('13px Faruma',"ދިވެހި"),document.fonts.load('800 12px "Exo 2"')]);}catch(e){}if(document.fonts&&document.fonts.ready)await document.fonts.ready;await new Promise(r=>setTimeout(r,250));lay();
    pages.forEach((p,n)=>{p.querySelector(".afqpn").textContent=` · Page ${n+1} of ${pages.length}`;});
    window.scrollTo(0,0);await new Promise(r=>setTimeout(r,150));
    await window.html2pdf().set({margin:6,filename:`Outcome-Results-${cls.replace(/[^\w]+/g,"-")}-${String(sub).replace(/[^\w]+/g,"-")}${tm&&tm.en?"-"+tm.en.replace(/[^\w]+/g,"-"):""}.pdf`,image:{type:"jpeg",quality:.96},html2canvas:{scale:2,useCORS:true,backgroundColor:"#ffffff",scrollX:0,scrollY:0},jsPDF:{unit:"mm",format:"a4",orientation:"landscape"},pagebreak:{mode:[],before:".afqbr"}}).from(el).save();
    box.remove();}catch(e){alert(e.message||e);}finally{window.scrollTo(sx,sy);if(typeof pdfCover==="function")pdfCover(0);btn.disabled=false;btn.innerHTML=old;}}
/* ---------- Outcomes & indicators ---------- */
function aflInd(D){const I=D.indicators,g={};I.forEach(x=>{const s=x.strand||"-";(g[s]=g[s]||{});(g[s][x.code]=g[s][x.code]||[]).push(x);});
  const list=Object.keys(g).map(s=>`<div class="afstr"><h4 class="h">${esc(s)}</h4>${Object.keys(g[s]).map(c=>{const L=g[s][c];return `<div class="afout"><div class="afoh"><b>${esc(c)}</b><span dir="auto" class="${aflTh(L[0].outcome).trim()}">${esc((L[0].outcome||"").replace(/^[A-Z]+\d+\s*:\s*/,""))}</span></div>
      ${L.map(x=>`<div class="afir"><span class="afl">${esc(x.letter)}</span><div class="afit${aflTh(x.text)}" dir="auto">${esc(x.text)}<small>${x.date?aflD(x.date):`<em class="afnd">${LG("ތާރީޚެއް ނެތް","No Date")}</em>`}</small></div><div class="afia"><button type="button" class="btn sm ghost" data-afedit="${x.id}">${LG("ބަދަލު","Edit")}</button><button type="button" class="btn sm ghost" data-afdel="${x.id}">${LG("ފޮހެލާ","Delete")}</button></div></div>`).join("")}</div>`;}).join("")}</div>`).join("");
  return `<div class="card"><div class="aftop"><div><b class="num">${I.length}</b> <span>${LG("އިންޑިކޭޓަރު","indicators")}</span> · <b class="num">${new Set(I.map(x=>x.code)).size}</b> <span>${LG("އައުޓްކަމް","outcomes")}</span></div><div class="aftb">${ME&&ME.admin?`<button type="button" class="btn ghost" data-afoi>${LG("އައުޓްކަމް އަދި އިންޑިކޭޓަރު އަޕްލޯޑް","Upload Outcomes & Indicators")}</button><input type="file" id="afoif" accept=".xlsx,.xlsm" hidden>`:""}<button type="button" class="btn" data-afedit="">${IC("plus")} ${LG("އިންޑިކޭޓަރެއް އިތުރުކުރައްވާ","Add Indicator")}</button></div></div>${list||`<p class="pct">${LG("އިންޑިކޭޓަރު ނެތް","No indicators yet.")}</p>`}</div>`;}
function aflForm(id){const D=AFL.data,x=id?D.indicators.find(y=>y.id===id):null,v=x||{},c=AFL.cur;
  const m=document.createElement("div");m.id="rgModal";m.className="mdl";
  const f=(k,l,val,tag)=>`<label class="full"><span>${l}</span>${tag==="ta"?`<textarea dir="auto" rows="3" data-f="${k}">${esc(val||"")}</textarea>`:`<input dir="auto" data-f="${k}" value="${esc(val||"")}"${k==="date"?' type="date"':""}>`}</label>`;
  m.innerHTML=`<div class="mdlb" data-rcecancel></div><div class="mdlc" role="dialog" aria-modal="true"><div class="mdlh"><div><b class="h">${id?LG("އިންޑިކޭޓަރު ބަދަލުކުރުން","Edit Indicator"):LG("އާ އިންޑިކޭޓަރެއް","New Indicator")}</b><small>${aflCls(c)}</small></div><button type="button" class="mdlx" data-rcecancel aria-label="Close">${IC("x")}</button></div>
   <div class="mdlbd"><div class="rgg">${f("code",LG("އައުޓްކަމް ކޯޑު","Outcome Code")+" (ICI201)",v.code)}${f("letter",LG("އަކުރު","Letter")+" (A)",v.letter)}</div>${f("outcome",LG("އައުޓްކަމް","Outcome"),v.outcome,"ta")}${f("text",LG("އިންޑިކޭޓަރު","Indicator"),v.text,"ta")}<div class="rgg">${f("strand",LG("ސްޓްރޭންޑް","Strand"),v.strand)}${f("sub",LG("ސަބް ސްޓްރޭންޑް","Sub Strand"),v.sub)}</div>${f("date",LG("ތަޢާރަފްކުރި ތާރީޚު","Assessment Date"),v.date)}</div>
   <div class="mdlf"><div class="msg" role="status" aria-live="polite" id="afFm"></div><button class="btn ghost" data-rcecancel>${LG("ކެންސަލް","Cancel")}</button><button class="btn" data-afformsave="${id||""}">${LG("އިންޑިކޭޓަރު ސޭވްކުރައްވާ","Save Indicator")}</button></div></div>`;
  document.body.appendChild(m);document.body.classList.add("mdl-open");setTimeout(()=>{const e=m.querySelector("input");if(e)e.focus();},50);}
/* ---------- Student paper ---------- */
function aflRows(D,sid,from,to){return D.indicators.filter(x=>x.date&&(!from||x.date>=from)&&(!to||x.date<=to)&&AFL.sc[x.id+"|"+sid]).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0).map(x=>({d:x.date,o:x.outcome,t:x.text,r:AFL.sc[x.id+"|"+sid],code:x.code+" "+x.letter}));}
function aflPaper(D){const S=D.students;if(!S.length)return `<div class="card"><p class="pct">${LG("ކްލާހުގައި ދަރިވަރުން ނެތް.","No students in this class.")}</p></div>`;
  const s=S.find(x=>x.id===AFL.stu)||S[0],R=aflRows(D,s.id,AFL.from,AFL.to),cnt=k=>R.filter(x=>x.r===k).length,und=D.indicators.filter(x=>!x.date&&AFL.sc[x.id+"|"+s.id]).length;
  return `<div class="card"><div class="afpf"><label><span>${LG("ދަރިވަރު","Student")}</span><select data-afstu>${S.map((x,n)=>`<option value="${x.id}"${x.id===s.id?" selected":""}>${n+1}. ${esc(NM(x.name_dv,x.name_en))}</option>`).join("")}</select></label>
   <label><span>${LG("ފެށުން","From")}</span><input type="date" data-afrng="from" value="${esc(AFL.from)}"></label><label><span>${LG("ނިމުން","To")}</span><input type="date" data-afrng="to" value="${esc(AFL.to)}"></label></div>
   <div class="afpb"><button type="button" class="btn" data-afprint="one">${LG("ޕްރިންޓް","Print")}</button><button type="button" class="btn ghost" data-afprint="all">${LG("ހުރިހާ ދަރިވަރުންގެ ޕްރިންޓް","Print All Students")}</button></div>
   ${und?`<p class="afwarn">${LG(`ތާރީޚެއް ނެތް ${und} އިންޑިކޭޓަރު މިތާނގައި ނުދައްކާ.`,`${und} scored indicator${und===1?" has":"s have"} no date and ${und===1?"is":"are"} not shown.`)}</p>`:""}
   <div class="afsum">${AFR.map(x=>`<span class="afp ${x[2]}">${x[1]} <b class="num">${cnt(x[0])}</b></span>`).join("")}<span class="afp t">${LG("ޖުމްލަ","Total")} <b class="num">${R.length}</b></span></div>
   <div class="rctw"><table class="rct afrt"><thead><tr><th>${LG("ތާރީޚު","Date")}</th><th>${LG("އައުޓްކަމް","Outcome")}</th><th>${LG("އިންޑިކޭޓަރު","Indicator")}</th><th>${LG("ސްކޯ","Score")}</th></tr></thead><tbody>${R.map(x=>`<tr><td class="num">${aflD(x.d)}</td><td dir="auto" class="${aflTh(x.o).trim()}">${esc(x.o)}</td><td dir="auto" class="${aflTh(x.t).trim()}">${esc(x.t)}</td><td>${aflPill(x.r)}</td></tr>`).join("")||`<tr><td colspan="4" class="empty">${LG("މި މުއްދަތުގައި ސްކޯ ނެތް","No scores in this date range")}</td></tr>`}</tbody></table></div></div>`;}
function aflPaperHTML(D,ids){const O=location.origin,c=AFL.cur,col={"Fully Achieved":["#DCFCE7","#166534","FA"],"Mostly Achieved":["#FEF3C7","#92400E","MA"],"Achieving":["#FEE2E2","#991B1B","A"],"Not Assessed":["#E0E7FF","#3730A3","NA"]};
  const pages=ids.map(id=>{const s=D.students.find(x=>x.id===id),R=aflRows(D,id,AFL.from,AFL.to);if(!s)return "";
    return `<section class="pg"><header><img src="${O}/logo.png" alt=""><div><b>Kondey School</b><span>Ga. Kondey</span></div><div class="rt">Student Performance Report</div></header>
    <table class="in"><tr><td>Name</td><td><b>${esc(s.name_en||"")}</b>${s.name_dv?`<i class="dv">${esc(s.name_dv)}</i>`:""}</td><td>ID No.</td><td>${esc(s.id_no||"")}</td></tr>
    <tr><td>Grade</td><td>${esc(clsName(c.grade))}</td><td>Subject</td><td>${esc(aflSubT(c.subject))}</td></tr><tr><td>From</td><td>${aflD(AFL.from)}</td><td>To</td><td>${aflD(AFL.to)}</td></tr></table>
    <table class="rs"><thead><tr><th style="width:24mm">Date</th><th style="width:62mm">Outcome</th><th>Indicator</th><th style="width:30mm">Score</th></tr></thead><tbody>${R.map(x=>{const k=col[x.r]||["#eee","#000",""];return `<tr><td>${aflD(x.d)}</td><td class="${aflTh(x.o).trim()}">${esc(x.o)}</td><td class="${aflTh(x.t).trim()}">${esc(x.t)}</td><td><span class="sc" style="background:${k[0]};color:${k[1]}">${esc(x.r)}</span></td></tr>`;}).join("")||'<tr><td colspan="4" style="text-align:center;color:#6b7280">No scores in this date range</td></tr>'}</tbody></table>
    <p class="key">FA = Fully Achieved · MA = Mostly Achieved · A = Achieving · NA = Not Assessed</p></section>`;}).join("");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Student performance report</title><style>
  @font-face{font-family:Faruma;src:url("${O}/Faruma%20V2.0%20(official%20release).ttf")}
  .afdv{font-family:Faruma,sans-serif;direction:rtl;text-align:right;font-size:12pt;line-height:1.9}
  @page{size:A4;margin:12mm 14mm}html,body{margin:0;background:#E5E7EB;font:10pt Arial,sans-serif;color:#111827}
  .bar{position:sticky;top:0;background:#8E0B22;color:#fff;padding:10px 18px;display:flex;justify-content:space-between;align-items:center;font-weight:600}.bar button{background:#fff;color:#8E0B22;border:0;border-radius:8px;padding:8px 18px;font-weight:700;cursor:pointer}
  .pg{background:#fff;width:210mm;min-height:297mm;box-sizing:border-box;margin:14px auto;padding:14mm 14mm 10mm;box-shadow:0 4px 20px rgba(0,0,0,.12)}
  header{display:flex;align-items:center;gap:12px;border-bottom:2px solid #8E0B22;padding-bottom:8px;margin-bottom:10px}header img{width:48px;height:48px}header div b{display:block;font-size:15pt}header div span{color:#6b7280}.rt{margin-inline-start:auto;font-weight:700;color:#8E0B22;text-transform:uppercase;letter-spacing:.06em;font-size:11pt}
  table{width:100%;border-collapse:collapse}.in td{padding:4px 8px;border:1px solid #E5E7EB}.in td:nth-child(odd){background:#F9FAFB;color:#6b7280;width:22mm}.dv{display:block;font-family:Faruma,sans-serif;font-style:normal;direction:rtl;text-align:left;font-size:12pt}
  .rs{margin-top:10px}.rs th{background:#F3F4F6;text-align:left;font-size:8.5pt;text-transform:uppercase;letter-spacing:.05em;color:#6b7280;padding:6px 8px;border:1px solid #E5E7EB}.rs td{padding:5px 8px;border:1px solid #E5E7EB;vertical-align:top;font-size:9pt}.rs tr{break-inside:avoid}
  .sc{display:inline-block;padding:2px 8px;border-radius:6px;font-weight:700;font-size:8.5pt;-webkit-print-color-adjust:exact;print-color-adjust:exact}.key{margin-top:8px;color:#6b7280;font-size:8.5pt}
  @media print{html,body{background:#fff}.bar{display:none}.pg{margin:0;padding:0;width:auto;min-height:0;box-shadow:none;break-after:page}.pg:last-child{break-after:auto}.rs thead{display:table-header-group}}
  </style></head><body><div class="bar"><span>${ids.length} report${ids.length===1?"":"s"}</span><button onclick="print()">Print / Save as PDF</button></div>${pages}</body></html>`;}
function aflPrint(all){const D=AFL.data;if(!D||!D.students.length)return;const ids=all?D.students.map(s=>s.id):[AFL.stu||D.students[0].id],w=window.open("","_blank"),html=aflPaperHTML(D,ids);
  if(w){w.document.open();w.document.write(html);w.document.close();}else{const u=URL.createObjectURL(new Blob([html],{type:"text/html"}));location.href=u;}}

/* ---------- Excel import (admin only) ---------- */
const aflAr=(ws)=>XLSX.utils.sheet_to_json(ws,{header:1,raw:true,defval:null,blankrows:false});
const aflTx=v=>v==null?"":String(v).replace(/\s+/g," ").trim();
function aflIso(v){if(v==null||v==="")return null;if(typeof v==="number"){const d=XLSX.SSF.parse_date_code(v);return d?`${d.y}-${String(d.m).padStart(2,"0")}-${String(d.d).padStart(2,"0")}`:null;}
  if(v instanceof Date)return `${v.getFullYear()}-${String(v.getMonth()+1).padStart(2,"0")}-${String(v.getDate()).padStart(2,"0")}`;
  const m=String(v).match(/^(\d{4})-(\d{2})-(\d{2})/);return m?m[0]:null;}
function aflParse(wb){const warn=[],W=n=>wb.Sheets[wb.SheetNames.find(x=>x.trim().toLowerCase()===n)];
  const ss=W("score sheet");if(!ss)throw new Error(LANG==="en"?"The workbook has no 'Score Sheet' sheet.":"'Score Sheet' ޝީޓް ނުފެނުނު.");
  const A=aflAr(ss),Araw=XLSX.utils.sheet_to_json(ss,{header:1,raw:true,defval:null,blankrows:true});
  const lab=(r)=>aflTx((Araw[r]||[])[3]).toLowerCase();
  let rOut=Araw.findIndex((_,r)=>lab(r)==="outcomes"),rInd=Araw.findIndex((_,r)=>lab(r)==="indicators"),rDate=Araw.findIndex((_,r)=>lab(r)==="date"),rHead=Araw.findIndex(r=>/^(n?id)(\s*(#|no\.?|number))?$/.test(aflTx((r||[])[2]).toLowerCase()));
  if(rOut<0||rInd<0||rHead<0)throw new Error(LANG==="en"?"Could not find the Outcomes, Indicators and ID # rows on the Score Sheet.":"ސްކޯ ޝީޓްގެ ތާވަލު ނުވިއްޔާ.");
  if(rDate<0&&rHead>rInd+2)rDate=rInd+2;
  const oi={},byTxt={};const os=W("outcomeindicator");
  if(os)aflAr(os).slice(1).forEach(r=>{const code=aflTx(r[4]),t=aflTx(r[2]);if(!code||code.startsWith("#"))return;const o={code,strand:aflTx(r[5]),sub:aflTx(r[6]),date:aflIso(r[8])};oi[code]=oi[code]||o;if(t)byTxt[t]=o;});
  const cols=[];const seen={};
  for(let c=4;c<(Araw[rInd]||[]).length;c++){let code=aflTx(Araw[rInd][c]);if(!code)continue;const text=aflTx((Araw[rInd+1]||[])[c]),o=byTxt[text];
    if(o&&o.code!==code){warn.push(`${code} → ${o.code}`);code=o.code;}
    const [oc,...rest]=code.split(" "),letter=rest.join(" ")||"A";
    if(seen[code]){warn.push((LANG==="en"?"Duplicate indicator skipped: ":"ދެފަހަރު ހުރި އިންޑިކޭޓަރު: ")+code);continue;}seen[code]=1;
    const meta=oi[code]||{};cols.push({c,code:oc,letter,outcome:aflTx((Araw[rInd-1]||[])[c]),text,strand:meta.strand||"",sub:meta.sub||"",date:aflIso((Araw[rDate]||[])[c])});}
  if(!cols.length)throw new Error(LANG==="en"?"No indicators found on the Score Sheet.":"އިންޑިކޭޓަރު ނުފެނުނު.");
  const R=["Fully Achieved","Mostly Achieved","Achieving","Not Assessed"],stu=[],scores=[];
  for(let r=rHead+1;r<Araw.length;r++){const row=Araw[r]||[],id=aflTx(row[2]);if(!id)continue;stu.push({id,name:aflTx(row[3]),grade:aflTx(row[0])});
    cols.forEach(k=>{const v=aflTx(row[k.c]),rt=R.find(x=>x.toLowerCase()===v.toLowerCase());if(rt)scores.push({code:k.code,letter:k.letter,id,r:rt});});}
  return {indicators:cols.map((k,n)=>({code:k.code,letter:k.letter,outcome:k.outcome,text:k.text,strand:k.strand,sub:k.sub,date:k.date,sort:n})),scores,stu,warn,grade:(stu[0]||{}).grade};}
async function aflImpPick(file){const D=AFL.data,c=AFL.cur;
  try{await (typeof loadXLSX==="function"?loadXLSX():xlLoad());const wb=XLSX.read(await file.arrayBuffer(),{type:"array"}),P=aflParse(wb),have=new Set((D&&D.students||[]).map(x=>x.id_no)),miss=P.stu.filter(x=>!have.has(x.id));
    AFL.imp={p:{grade:c.grade,subject:c.subject,indicators:P.indicators,scores:P.scores},P,miss};aflImpForm();}
  catch(e){alert(e.message||"Error");}}
function aflImpForm(){const {P,miss}=AFL.imp,c=AFL.cur,en=LANG==="en",nd=P.indicators.filter(x=>!x.date).length;
  const m=document.createElement("div");m.id="rgModal";m.className="mdl";
  m.innerHTML=`<div class="mdlb" data-rcecancel></div><div class="mdlc" role="dialog" aria-modal="true"><div class="mdlh"><div><b class="h">${LG("އެކްސެލް އިމްޕޯޓް","Import Excel")}</b><small>${aflCls(c)}</small></div><button type="button" class="mdlx" data-rcecancel aria-label="Close">${IC("x")}</button></div>
  <div class="mdlbd"><p><b class="num">${P.indicators.length}</b> ${en?"indicators":"އިންޑިކޭޓަރު"} · <b class="num">${P.stu.length-miss.length}</b> ${en?"students matched":"ދަރިވަރުން މެޗްވެއްޖެ"} · <b class="num">${P.scores.length}</b> ${en?"scores":"ސްކޯ"}</p>
  ${miss.length?`<p class="afwarn">${en?`Not found in this class (their scores are skipped): `:`މި ކްލާހުގައި ނެތް: `}${miss.map(x=>esc(x.id+" "+x.name)).join(", ")}</p>`:""}
  ${nd?`<p class="afwarn">${en?`${nd} indicator(s) have no date.`:`ތާރީޚެއް ނެތް އިންޑިކޭޓަރު ${nd}.`}</p>`:""}
  ${P.grade&&P.grade.replace(/\.0$/,"")!==c.grade.replace(/\D/g,"")&&/\d/.test(c.grade)?`<p class="afwarn">${en?`The file says Grade ${esc(P.grade.replace(/\.0$/,""))} but you are importing into ${esc(clsName(c.grade))}.`:`ފައިލުގައި ގްރޭޑް ${esc(P.grade)}.`}</p>`:""}
  ${P.warn.length?`<p class="afwarn">${esc(P.warn.join("; "))}</p>`:""}
  <p class="pct"><b>${en?"This replaces all current outcomes, indicators and scores for this class and subject.":"މި ކްލާހާއި ސަބްޖެކްޓްގެ މިހާރުގެ ހުރިހާ ޑޭޓާއެއް ބަދަލުވާނެ."}</b></p></div>
  <div class="mdlf"><div class="msg" role="status" aria-live="polite" id="afFm"></div><button class="btn ghost" data-rcecancel>${LG("ކެންސަލް","Cancel")}</button><button class="btn" data-afimpgo>${LG("އެކްސެލް އިމްޕޯޓްކުރޭ","Import Excel")}</button></div></div>`;
  document.body.appendChild(m);document.body.classList.add("mdl-open");}

/* ---------- Outcomes & indicators upload (admin only; keeps scores) ---------- */
function aflOiParse(wb){const nm=wb.SheetNames.find(x=>x.trim().toLowerCase()==="outcomeindicator")||wb.SheetNames[0],R=aflAr(wb.Sheets[nm]);
  const hi=R.findIndex(r=>r.some(c=>/^indicator$/i.test(aflTx(c))));if(hi<0)throw new Error(LANG==="en"?"Could not find the header row (Code, Outcomes, Indicator, …).":"ހެޑަރ ނުފެނުނު.");
  const H=R[hi].map(c=>aflTx(c).toLowerCase()),ix=(...k)=>H.findIndex(h=>k.includes(h)),cC=ix("code"),cO=ix("outcomes","outcome"),cI=ix("indicator"),cK=ix("indicator code"),cS=ix("strand"),cB=ix("sub strand","substrand","sub-strand");
  let cL=cI+1;if(cL===cK||H[cL])cL=-1;const out=[],seen={};
  R.slice(hi+1).forEach(r=>{let code=aflTx(r[cC]),text=aflTx(r[cI]);if(!code||!text||code.startsWith("#"))return;
    let letter=cL>=0?aflTx(r[cL]):"";if(!letter&&cK>=0){const k=aflTx(r[cK]).split(" ");letter=k.length>1?k[k.length-1]:"";}
    letter=letter||"A";const key=code+" "+letter;if(seen[key])return;seen[key]=1;
    out.push({code,letter,outcome:aflTx(r[cO]),text,strand:cS>=0?aflTx(r[cS]):"",sub:cB>=0?aflTx(r[cB]):""});});
  if(!out.length)throw new Error(LANG==="en"?"No outcomes or indicators found in the file.":"އައުޓްކަމް ނުވަތަ އިންޑިކޭޓަރު ނުފެނުނު.");return out;}
async function aflOiPick(file){const D=AFL.data;
  try{await (typeof loadXLSX==="function"?loadXLSX():xlLoad());const I=aflOiParse(XLSX.read(await file.arrayBuffer(),{type:"array"})),have=new Set((D.indicators||[]).map(x=>x.code+" "+x.letter)),nw=I.filter(x=>!have.has(x.code+" "+x.letter)).length;
    AFL.oi={p:{grade:AFL.cur.grade,subject:AFL.cur.subject,indicators:I},nw,up:I.length-nw};aflOiForm();}
  catch(e){alert(e.message||"Error");}}
function aflOiForm(){const {nw,up,p}=AFL.oi,en=LANG==="en",m=document.createElement("div");m.id="rgModal";m.className="mdl";
  m.innerHTML=`<div class="mdlb" data-rcecancel></div><div class="mdlc" role="dialog" aria-modal="true"><div class="mdlh"><div><b class="h">${LG("އައުޓްކަމް އަދި އިންޑިކޭޓަރު އަޕްލޯޑް","Upload Outcomes & Indicators")}</b><small>${aflCls(AFL.cur)}</small></div><button type="button" class="mdlx" data-rcecancel aria-label="Close">${IC("x")}</button></div>
  <div class="mdlbd"><p><b class="num">${p.indicators.length}</b> ${en?"indicators in the file":"ފައިލްގައި"} · <b class="num">${nw}</b> ${en?"new":"އާ"} · <b class="num">${up}</b> ${en?"will be updated":"އަދާހަމަވާނެ"}</p>
  <p class="pct">${en?"Existing scores and dates are kept. Indicators that are not in the file are not removed.":"މިހާރު ހުރި ސްކޯއާއި ތާރީޚު ބާކީވާނެ. ފައިލްގައި ނެތް އިންޑިކޭޓަރުތައް ނުފޮހޭނެ."}</p></div>
  <div class="mdlf"><div class="msg" role="status" aria-live="polite" id="afFm"></div><button class="btn ghost" data-rcecancel>${LG("ކެންސަލް","Cancel")}</button><button class="btn" data-afoigo>${LG("އައުޓްކަމް އަޕްލޯޑްކުރޭ","Upload Outcomes")}</button></div></div>`;
  document.body.appendChild(m);document.body.classList.add("mdl-open");}
/* ---------- actions ---------- */
function aflKeep(fn){const t=document.querySelector(".aftw"),l=t?t.scrollLeft:0,y=window.scrollY;fn();render();const n=document.querySelector(".aftw");if(n)n.scrollLeft=l;window.scrollTo(0,y);}
function aflSetCell(b,r){const [i,s]=b.dataset.afcell.split("|"),k=i+"|"+s,x=AFR.find(y=>y[0]===r);
  if((AFL.sc[k]||"")===r)delete AFL.pend[k];else AFL.pend[k]=r;
  b.className="afc "+(x?x[2]:"")+(k in AFL.pend?" ch":"");b.textContent=x?x[1]:"·";b.setAttribute("aria-label",x?x[0]:"");const p=$("#afpc");if(p)p.textContent=aflPc();}
async function aflSave(btn){const D=AFL.data,ch=Object.keys(AFL.pend).map(k=>{const [i,s]=k.split("|");return {i,s,r:AFL.pend[k]};});const m=$("#afmsg");
  if(!ch.length){if(m){m.className="msg";m.textContent=LANG==="en"?"Nothing to save.":"ރައްކާކުރާނެ ބަދަލެއް ނެތް.";}return;}
  btn.disabled=true;if(m){m.className="msg";m.textContent="...";}
  try{await rpc("afl_scores_save",{p:ch});ch.forEach(c=>{const k=c.i+"|"+c.s;if(c.r)AFL.sc[k]=c.r;else delete AFL.sc[k];});AFL.pend={};AFL.msg=`<span class="ok">${LANG==="en"?`Saved (${ch.length} change${ch.length===1?"":"s"}).`:`ރައްކާކުރެވިއްޖެ (${ch.length}).`}</span>`;aflKeep(()=>{});}
  catch(e){btn.disabled=false;if(m){m.className="msg err";m.textContent=e.message;}}}
document.addEventListener("click",async e=>{const t=e.target;let b;
  if(AFL.cur&&AFL.cur.ro&&t.closest("[data-afcell],[data-affill],[data-afsave],[data-afedit],[data-afdel],[data-afformsave]"))return;
  if(b=t.closest("[data-afoi]")){const f=$("#afoif");if(f){f.value="";f.click();}return;}
  if(b=t.closest("[data-afoigo]")){const fm=$("#afFm");b.disabled=true;if(fm){fm.className="msg";fm.textContent="...";}
    try{const r=await rpc("afl_outcomes_import",{p:AFL.oi.p});rgClose();AFL.oi=null;AFL.data=null;AFL.busy=0;AFL.init=0;aflInit();alert(LANG==="en"?`Added ${r.added}, updated ${r.updated}.`:`އިތުރުކުރެވުނު ${r.added}، އަދާހަމަވި ${r.updated}.`);render();}
    catch(x){b.disabled=false;if(fm){fm.className="msg err";fm.textContent=x.message;}}return;}
  if(b=t.closest("[data-afimp]")){const f=$("#afimpf");if(f){f.value="";f.click();}return;}
  if(b=t.closest("[data-afimpgo]")){const fm=$("#afFm");b.disabled=true;if(fm){fm.className="msg";fm.textContent="...";}
    try{const r=await rpc("afl_import",{p:AFL.imp.p});rgClose();AFL.imp=null;AFL.data=null;AFL.busy=0;AFL.init=0;aflInit();alert((LANG==="en"?`Imported ${r.indicators} indicators and ${r.scores} scores.`:`${r.indicators} އިންޑިކޭޓަރާއި ${r.scores} ސްކޯ އިމްޕޯޓްކުރެވިއްޖެ.`));render();}
    catch(x){b.disabled=false;if(fm){fm.className="msg err";fm.textContent=x.message;}}return;}
  if(b=t.closest("[data-afpick]")){AFL.cur=AFL.me[+b.dataset.afpick];AFL.data=null;AFL.busy=0;AFL.pend={};AFL.view="sheet";render();window.scrollTo(0,0);return;}
  if(b=t.closest("[data-afg]")){AFL.g=b.dataset.afg;render();window.scrollTo(0,0);return;}
  if(b=t.closest("[data-afgback]")){AFL.g="";render();return;}
  if(b=t.closest("[data-afback]")){AFL.cur=null;AFL.data=null;AFL.busy=0;AFL.init=0;AFL.pend={};aflInit();render();return;}
  if(b=t.closest("[data-afv]")){AFL.view=b.dataset.afv;AFL.msg="";render();window.scrollTo(0,0);return;}
  if(b=t.closest("[data-afcell]")){const k=b.dataset.afcell.split("|"),cur=aflEff(k[0],k[1]),i=AFR.findIndex(x=>x[0]===cur),nx=i>=AFR.length-1?"":AFR[i+1][0];aflSetCell(b,nx);return;}
  if(b=t.closest("[data-affill]")){const i=b.dataset.affill;AFL.data.students.forEach(s=>{if(!aflEff(i,s.id)){const c=document.querySelector(`[data-afcell="${i}|${s.id}"]`);if(c)aflSetCell(c,b.dataset.affr||"Fully Achieved");}});return;}
  if(b=t.closest("button[data-afsel]")){AFL.sel=b.dataset.afsel;document.querySelectorAll(".afth").forEach(h=>h.classList.toggle("sel",h.dataset.afsel===AFL.sel));const d=$("#afdet");if(d)d.innerHTML=aflDet(AFL.data);return;}
  if(b=t.closest("[data-afsave]")){aflSave(b);return;}
  if(b=t.closest("[data-afrespdf]")){aflResPdf(b);return;}
  if(b=t.closest("[data-afterm]")){AFL.term=b.dataset.afterm;render();return;}
  if(b=t.closest("[data-afedit]")){aflForm(b.dataset.afedit);return;}
  if(b=t.closest("[data-afdel]")){if(!(await uiAsk(LANG==="en"?"Delete this indicator and all its scores?":"މި އިންޑިކޭޓަރާއި އޭގެ ހުރިހާ ސްކޯއެއް ފޮހެލަންވީ ހެއްޔެވެ؟",TX("އިންޑިކޭޓަރު ފޮހެލާ","Delete Indicator"))))return;
    try{await rpc("afl_indicator_delete",{p_id:b.dataset.afdel});AFL.data=null;AFL.busy=0;aflLoad();render();}catch(x){alert(x.message);}return;}
  if(b=t.closest("[data-afformsave]")){const m=$("#rgModal"),p={id:b.dataset.afformsave||null,grade:AFL.cur.grade,subject:AFL.cur.subject},fm=$("#afFm");
    m.querySelectorAll("[data-f]").forEach(el=>{p[el.dataset.f]=el.value.trim();});b.disabled=true;
    try{await rpc("afl_indicator_save",{p});rgClose();AFL.data=null;AFL.busy=0;aflLoad();render();}catch(x){b.disabled=false;if(fm){fm.className="msg err";fm.textContent=x.message;}}return;}
  if(b=t.closest("[data-afprint]")){aflPrint(b.dataset.afprint==="all");return;}
});
document.addEventListener("change",async e=>{const t=e.target;
  if(t.matches("[data-afact]")){const x=AFL.me[+t.dataset.afact];t.disabled=true;
    try{await rpc("afl_active_set",{p_grade:x.grade,p_subject:x.subject,p_on:t.checked});x.active=t.checked;}catch(err){t.checked=!t.checked;alert(err.message);}render();return;}
  if(t.id==="afimpf"&&t.files[0]){aflImpPick(t.files[0]);return;}
  if(t.id==="afoif"&&t.files[0]){aflOiPick(t.files[0]);return;}
  if(t.matches("[data-afcls]")){AFL.cur=AFL.me[+t.value]||AFL.cur;AFL.data=null;AFL.busy=0;AFL.pend={};render();return;}
  if(t.matches("[data-afstu]")){AFL.stu=t.value;render();return;}
  if(t.matches("[data-afrng]")){AFL[t.dataset.afrng]=t.value;render();return;}
  if(t.matches("[data-afdate]")&&AFL.cur&&AFL.cur.ro){render();return;}
  if(t.matches("[data-afdate]")){const id=t.dataset.afdate,x=AFL.data.indicators.find(y=>y.id===id),m=$("#afmsg");
    try{await rpc("afl_date_set",{p_indicator:id,p_date:t.value||null});x.date=t.value||null;t.closest("th").classList.toggle("nodate",!t.value);if(m){m.className="msg ok";m.textContent=LANG==="en"?"Date saved.":"ތާރީޚު ރައްކާކުރެވިއްޖެ.";}}
    catch(err){t.value=x.date||"";if(m){m.className="msg err";m.textContent=err.message;}}return;}
  if(t.matches('#rgModal [data-f="code"]')&&AFL.data){const x=AFL.data.indicators.find(y=>y.code===t.value.trim().toUpperCase()),m=$("#rgModal");
    if(x&&m){const set=(k,v)=>{const el=m.querySelector(`[data-f="${k}"]`);if(el&&!el.value)el.value=v||"";};set("outcome",x.outcome);set("strand",x.strand);set("sub",x.sub);}}
});
