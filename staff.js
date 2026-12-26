const SB_URL="https://tmjjrhdwuoencmtmolvs.supabase.co",SB_KEY="sb_publishable_BG4KiDiwGlQUmMb9vDqG2g_KvrRmhdx";
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const DVM=["ޖަނަވަރީ","ފެބުރުވަރީ","މާޗް","އޭޕްރިލް","މެއި","ޖޫން","ޖުލައި","އޯގަސްޓް","ސެޕްޓެމްބަރު","އޮކްޓޫބަރު","ނޮވެމްބަރު","ޑިސެމްބަރު"],DVD=["އާދިއްތަ","ހޯމަ","އަންގާރަ","ބުދަ","ބުރާސްފަތި","ހުކުރު","ހޮނިހިރު"];
const todayMV=()=>{const d=new Date(Date.now()+(5*60+new Date().getTimezoneOffset())*60000);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;};
let LANG="dv";try{LANG=localStorage.getItem("ks_lang")==="en"?"en":"dv"}catch(e){}
const NM=(d,e)=>LANG==="en"?(e||d):(d||e);
const LG=(d,e)=>`<span class="dv">${d}</span><span class="en">${e}</span>`;
const ENM=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],END=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const fullDate=s=>{const d=new Date(s+"T00:00:00");return LG(`${DVD[d.getDay()]}، <span class="num">${d.getDate()}</span> ${DVM[d.getMonth()]} <span class="num">${d.getFullYear()}</span>`,`${END[d.getDay()]}, ${d.getDate()} ${ENM[d.getMonth()]} ${d.getFullYear()}`);};
const dateBox=()=>`<div class="card datec"><label class="u1">${LG("ތާރީޚު","Date")}</label><label class="dpick"><span>${fullDate(DATE)}</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg><input type="date" id="dt" value="${DATE}" max="${todayMV()}" aria-label="Date"></label></div>`;
const dvDate=s=>{const d=new Date(s+"T00:00:00");return LG(`${DVD[d.getDay()]}، <span class="num">${d.getDate()}</span> ${DVM[d.getMonth()]}`,`${END[d.getDay()]}, ${d.getDate()} ${ENM[d.getMonth()]}`);};
function setLang(l){LANG=l;const H=document.documentElement;H.lang=l;H.dir=l==="en"?"ltr":"rtl";try{localStorage.setItem("ks_lang",l)}catch(e){}try{if(ME)render();}catch(e){}}
setLang(LANG);
let S=null;try{S=JSON.parse(localStorage.getItem("kc_staff_session")||"null")}catch(e){}
const saveS=x=>{S=x;try{x?localStorage.setItem("kc_staff_session",JSON.stringify(x)):localStorage.removeItem("kc_staff_session")}catch(e){}};
async function authCall(p,b){const r=await fetch(`${SB_URL}/auth/v1/${p}`,{method:"POST",headers:{apikey:SB_KEY,"Content-Type":"application/json"},body:JSON.stringify(b)});const j=await r.json().catch(()=>({}));if(!r.ok){const e=new Error(j.msg||j.error_description||j.message||("Error "+r.status));e.auth=r.status>=400&&r.status<500;throw e;}return j;}
let REFP=null;
function authErr(m){const e=new Error(m);e.auth=true;return e;}
async function refreshS(){if(REFP)return REFP;const rt=S&&S.refresh_token;REFP=(async()=>{try{const j=await authCall("token?grant_type=refresh_token",{refresh_token:rt});saveS({...j,expires_at:Date.now()/1000+j.expires_in});}
    catch(e){let L=null;try{L=JSON.parse(localStorage.getItem("kc_staff_session")||"null")}catch(_){}
      if(L&&L.refresh_token&&L.refresh_token!==rt){S=L;return;}throw e;}})().finally(()=>{REFP=null;});return REFP;}
async function token(force){if(!S)throw authErr("signed out");if(force||(S.expires_at&&S.expires_at-60<Date.now()/1000))await refreshS();return S.access_token;}
async function rpc(fn,body){let r,f=false;for(let i=0;;i++){try{const tk=await token(f);r=await fetch(`${SB_URL}/rest/v1/rpc/${fn}`,{method:"POST",headers:{apikey:SB_KEY,Authorization:"Bearer "+tk,"Content-Type":"application/json"},body:JSON.stringify(body||{})});if(r.status===401&&!f){f=true;i--;continue;}break;}catch(e){if(e.auth)throw e;if(i>=2)throw new Error(LANG==="en"?"Could not connect. Check your internet and try again.":"ކަނެކްޓް ނުވި. އިންޓަނެޓް ބައްލަވާފައި އަލުން މަސައްކަތް ކުރައްވާ.");await new Promise(z=>setTimeout(z,800*(i+1)));}}const t=await r.text();if(!r.ok){let m=t;try{m=JSON.parse(t).message||t}catch(e){}if(r.status===401)throw authErr(m);throw new Error(m);}return t?JSON.parse(t):null;}
document.addEventListener("click",e=>{if(e.target.closest("[data-otretry]")){OT.err=null;otLoad();}});

const BDOCS=[["invoice","Invoice","އިންވޮއިސް"],["delivery","Delivery note","ޑެލިވަރީ ނޯޓް"]];
async function blUpload(id,key,file){if(file.size>10485760)throw new Error(TX("ފައިލް ވަރަށް ބޮޑު (އެންމެ ގިނަވެގެން 10 MB).","The file is too big (max 10 MB)."));
  if(!["application/pdf","image/jpeg","image/png","image/heic","image/webp"].includes(file.type))throw new Error(TX("PDF ނުވަތަ ފޮޓޯއެއް އަޕްލޯޑް ކުރައްވާ.","Please upload a PDF or a photo (JPG/PNG)."));
  const ext=(file.name.split(".").pop()||"").toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,5)||"pdf",path=`${id}/${key}-${Date.now()}.${ext}`;
  const r=await fetch(`${SB_URL}/storage/v1/object/bill-docs/${path}`,{method:"POST",headers:{apikey:SB_KEY,Authorization:"Bearer "+await token(),"Content-Type":file.type,"x-upsert":"false"},body:file});
  if(!r.ok){let m="";try{m=(await r.json()).message;}catch(e){}throw new Error(TX("އަޕްލޯޑް ނުވި. ","Upload failed. ")+(m||""));}
  await rpc("bill_doc_set",{p_id:id,p_key:key,p_path:path});}
async function blDocOpen(path){const w=window.open("","_blank");try{const r=await fetch(`${SB_URL}/storage/v1/object/sign/bill-docs/${path}`,{method:"POST",headers:{apikey:SB_KEY,Authorization:"Bearer "+await token(),"Content-Type":"application/json"},body:JSON.stringify({expiresIn:300})});
  const j=await r.json();if(!r.ok||!j.signedURL)throw new Error(j.message||"not found");const u=`${SB_URL}/storage/v1${j.signedURL}`;if(w)w.location=u;else location.href=u;}catch(e){if(w)w.close();alert(TX("ޑޮކިއުމަންޓް ހުޅުވޭނެ ނުވި: ","Could not open the document: ")+e.message);}}
document.addEventListener("click",e=>{const b=e.target.closest("[data-bldoc]");if(b){e.stopPropagation();e.preventDefault();blDocOpen(b.dataset.bldoc);}},true);
/* ---------- uniform orders (public order portal management) ---------- */
/* the one loading placeholder used on every page */
const SKELI=`<div class="sk" aria-busy="true">${`<i class="skr"><b></b><b></b></i>`.repeat(5)}</div>`,SKEL=`<div class="card">${SKELI}</div>`;

/* one icon set for the whole portal (no emoji or typed symbols as icons); drawn in the text colour at the text size */
const ICP={check:"M5 12.5l4.5 4.5L19 7.5",x:"M6 6l12 12M18 6L6 18",plus:"M12 5v14M5 12h14",minus:"M5 12h14",down:"M12 4v11M7 10.5l5 5 5-5M5 20h14",print:"M7 9V4h10v5M7 17H4v-7h16v7h-3M7 14h10v6H7z",edit:"M4 20l1-4L16 5l3 3L8 19zM14 7l3 3",up:"M12 19V6M6 11.5L12 5.5l6 6",dn:"M12 5v13M6 12.5l6 6 6-6",left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",chev:"M6 9l6 6 6-6",back:"M9 7l-5 5 5 5M4 12h11a5 5 0 0 1 0 10h-2",lock:"M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",sync:"M20 11a8 8 0 0 0-14.5-3.5L4 9M4 4v5h5M4 13a8 8 0 0 0 14.5 3.5L20 15M20 20v-5h-5",cal:"M4 6h16v15H4zM4 10h16M8 3v4M16 3v4",ring:"M12 5a7 7 0 1 0 0 14a7 7 0 0 0 0-14",bang:"M12 6v8M12 18v.01"};
const IC=n=>`<svg class="ei" width="1.15em" height="1.15em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICP[n]}"/></svg>`;
/* back / forward arrows follow the reading direction (Dhivehi runs right to left) */
const ICB=()=>IC(LANG==="en"?"left":"right"),ICF=()=>IC(LANG==="en"?"right":"left");
const BUSY=`<span class="bsy" role="status" aria-label="Please wait"></span>`;
