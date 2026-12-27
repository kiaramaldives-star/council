/* ===== Navigation hubs (Classes / Requests / Me) and the home "Needs You" list ===== */
const HUBR=["myleave","print","otw"],HUBM=["myatt","mypay","meet","hol"],HUBT=["all","mark","attrep","stuatt","tt","unit","extra","dayplan","actcal"],HUBRC=["report","afl","bookmark","coord","bookhand"];
const HUBN={hubc:["ކްލާސްތައް","Classes"],hubr:["ރިކުއެސްޓް","Requests"],hubm:["އަހަރެން","Me"]};
const HN={d:null,at:0,busy:0};
function hubOf(t){return t==="home"?"home":t==="hubr"||HUBR.includes(t)?"hubr":t==="hubm"||HUBM.includes(t)?"hubm":"hubc";}
async function hnLoad(){if(HN.busy)return;HN.busy=1;try{HN.d=await rpc("home_needs");}catch(e){HN.d=HN.d||{};}HN.at=Date.now();HN.busy=0;if(TAB==="home"||TAB in HUBN)render();}
function hnGet(){if(ME&&ME.staff&&!extUser()&&Date.now()-HN.at>120000&&!HN.busy)hnLoad();return HN.d||{};}
function hubItems(tabsHtml){const d=document.createElement("div");d.innerHTML=tabsHtml;const seen={},out=[],proc=CAN("po")||CAN("vendor")||CAN("bill");
  const add=(key,svg,label,bdg)=>{if(seen[key]||key==="home")return;seen[key]=1;out.push({key,svg,label,bdg:bdg||""});};
  d.querySelectorAll(".tabs>button").forEach(b=>{if(b.classList.contains("psub"))return;const k=b.dataset.tab,sv=b.querySelector("svg"),svg=sv?sv.outerHTML:"",bd=b.querySelector(".bdg"),c=b.cloneNode(true);
    c.querySelectorAll("svg,.bdg").forEach(x=>x.remove());
    if(k==="ot"&&CAN("pay")){add("ot",svg,LG("އޯވަޓައިމް","Overtime"));add("aa",svg,LG("ހާޒިރީ އެލަވަންސް","Attendance Allowance"));add("payslip",svg,LG("ޕޭސްލިޕް އުފެއްދުން","Payslips (All Staff)"));return;}
    if(proc&&["po","vendor","stock","bill"].includes(k)){if(CAN("po"))add("po",svg,LG("ޕާޗޭސް އޯޑަރު","Purchase Orders"));if(CAN("vendor"))add("vendor",svg,LG("ވެންޑަރުން","Vendors"));add("stock",svg,LG("ސްޓޮކް","Stock"),bd?bd.outerHTML:"");if(CAN("bill"))add("bill",svg,LG("ބިލު ރަޖިސްޓަރީ","Bill Registry"));return;}
    add(k,svg,c.innerHTML,bd?bd.outerHTML:"");});
  return out;}
function hubBadge(k){const n=hnGet(),L=(typeof DB!=="undefined"&&DB.lv&&DB.lv.requests)||[];
  const v=k==="coord"?(+n.coord_pending||0)+(+n.coord_returned||0):k==="bookmark"?(+n.book_pending||0)+(+n.book_returned||0):k==="print"?(+n.print_approve||0)+(+n.print_todo||0):k==="myleave"?L.filter(r=>r.status==="pending").length:0;
  return v?`<i class="bdg num">${v}</i>`:"";}
function hubView(hub,tabsHtml){const IT=hubItems(tabsHtml),by=k=>IT.find(x=>x.key===k),pick=a=>a.map(by).filter(Boolean);
  const tile=x=>`<button type="button" data-tab="${x.key}" class="hbt"><span class="hbi">${x.svg}</span><span class="hbl">${x.label}</span>${x.bdg||hubBadge(x.key)}</button>`;
  const grp=(t,a)=>a.length?`<section class="hbg">${t?`<h3 class="hbh">${t}</h3>`:""}<div class="hbgr">${a.map(tile).join("")}</div></section>`:"";
  let body="";
  if(hub==="hubr")body=grp("",pick(HUBR));
  else if(hub==="hubm"){
    body=grp("",pick(HUBM))+`<div class="hbacts"><button type="button" class="btn ghost" data-slang>${LG("English","ދިވެހި")}</button><button type="button" class="btn ghost" data-sout>${LG("ނުކުމޭ","Sign Out")}</button></div>`;}
  else{const used=HUBR.concat(HUBM,HUBT,HUBRC);
    body=grp(LG("ކިޔަވައިދިނުން","Teaching"),pick(HUBT))+grp(LG("ރެކޯޑުތައް","Records"),pick(HUBRC))+grp(LG("އޮފީސް","Office"),IT.filter(x=>!used.includes(x.key)));}
  return `<div class="hub"><h2 class="h hubt srh">${LG(HUBN[hub][0],HUBN[hub][1])}</h2>${body||`<div class="card empty">-</div>`}</div>`;}
/* home: everything waiting on this person, in one list */
function needsCard(tasks){const n=hnGet(),R=[],num=v=>`<span class="num">${v}</span>`;
  const row=(cls,attr,t,s)=>R.push(`<button type="button" class="dtask ${cls}" ${attr}><b>${t}</b>${s?`<small>${s}</small>`:""}</button>`);
  const SAo=typeof SA!=="undefined"?SA:{},DL=(typeof DB!=="undefined"&&DB.dl)||{},wait=(DL.rc_wait||[]).reduce((t,x)=>t+(+x.n||0),0);
  if(+n.coord_returned)row("bad",'data-tab="coord"',`${num(n.coord_returned)} ${LG("ކޯޑިނޭޝަން ބައްދަލުވުން ރައްދުކުރެވިފައި","coordination meeting(s) returned to you")}`,LG("ބަދަލުކޮށް އަލުން ހުށަހަޅާ","Edit and resubmit"));
  if(+n.book_returned)row("bad",'data-tab="bookmark"',`${num(n.book_returned)} ${LG("ފޮތް ޗެކް ރައްދުކުރެވިފައި","book check(s) returned to you")}`,LG("އަލުން ޗެކްކޮށް ހުށަހަޅާ","Recheck and resubmit"));
  if(SAo.lpend&&CAN("leave"))row("warn",'data-dgo="staff:leave"',`${num(SAo.lpend)} ${LG("ޗުއްޓީ ރިކުއެސްޓް","leave request(s) to approve")}`);
  if(SAo.pend&&CAN("staffatt"))row("warn",'data-dgo="staff:req"',`${num(SAo.pend)} ${LG("މެނުއަލް ޗެކް-އިން ރިކުއެސްޓް","manual check-in request(s) to review")}`);
  if(wait&&ME.lead)row("warn",'data-tab="report"',`${num(wait)} ${LG("ރިޕޯޓް ކާޑު ކޮމެންޓް ބަލަން","report card comment(s) to review")}`);
  if(+n.coord_pending)row("warn",'data-tab="coord"',`${num(n.coord_pending)} ${LG("ކޯޑިނޭޝަން ބައްދަލުވުން އެޕްރޫވްކުރަން","coordination meeting(s) to approve")}`);
  if(+n.book_pending)row("warn",'data-tab="bookmark"',`${num(n.book_pending)} ${LG("ފޮތް ޗެކް ބަލަން","book check(s) to check")}`);
  if(+n.print_approve)row("warn",'data-tab="print"',`${num(n.print_approve)} ${LG("ޕްރިންޓިންގ ރިކުއެސްޓް އެޕްރޫވްކުރަން","printing request(s) to approve")}`);
  if(+n.print_todo)row("warn",'data-tab="print"',`${num(n.print_todo)} ${LG("ޕްރިންޓްކުރަން","job(s) to print")}`);
  const all=(tasks||[]).concat(R);if(!all.length)return "";
  return `<div class="card dcard dtop needs"><div class="ndh"><h3 class="h">${LG("ބަލަންޖެހޭ ކަންކަން","Needs You")}</h3><span class="mcnt num">${all.length}</span></div><div class="dtasks">${all.join("")}</div></div>`;}
function quickRow(){const q=(k,p,dv,en)=>`<button type="button" class="qkb" data-tab="${k}"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${p}</svg><span>${LG(dv,en)}</span></button>`;
  return `<div class="qkr">${q("myleave",'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',"ޗުއްޓީ","Leave")}${q("print",'<path d="M7 9V4h10v5M7 17H5v-6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6h-2"/><rect x="7" y="14" width="10" height="6"/>',"ޕްރިންޓިންގ","Printing")}${q("unit",'<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h7M14 3v5h5"/>',"ޔުނިޓް ޕްލޭން","Unit Plan")}${q("mypay",'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>',"ޕޭސްލިޕް","Payslip")}</div>`;}
/* phone: module pages get a back bar to their hub in place of the welcome banner */
function hubBack(){const v=$("#appView"),sub=!!(ME&&ME.staff)&&!extUser()&&TAB!=="home"&&!(TAB in HUBN);document.body.classList.toggle("modpg",sub);
  if(!v||!sub)return;const hk=hubOf(TAB),b=document.createElement("button");b.type="button";b.className="hback";b.dataset.tab=hk;
  b.innerHTML=`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>${LG(HUBN[hk][0],HUBN[hk][1])}`;v.prepend(b);}
document.addEventListener("click",e=>{const t=e.target;if(!t.closest)return;let b;
  if(b=t.closest("[data-ttday]")){TT.day=+b.dataset.ttday;render();return;}
  if(t.closest("[data-ttfull]")){TT.full=!TT.full;render();}});
