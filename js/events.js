document.addEventListener("click",async e=>{const t=e.target;let b;
  if(b=t.closest("[data-tsel]")){const l=b.parentNode.querySelector(".tsl");l.hidden=!l.hidden;return;}
  if(b=t.closest("[data-tsv]")){RC.term=b.dataset.tsv;RC.ret=null;rcRet().then(render);if(RC.cls)rcOpen(RC.cls,RC.view);else render();return;}
  document.querySelectorAll(".tsl").forEach(l=>l.hidden=true);
  if(b=t.closest("[data-rccls]")){rcOpen(b.dataset.rccls,"");return;}
  if(b=t.closest("[data-rcv]")){RC.view=b.dataset.rcv;RC.msg="";render();return;}
  if(t.closest("[data-rcback]")){RC.sumT="";RC.cls="";RC.view="";RC.rows=null;render();return;}
  if(b=t.closest("[data-rcstu]")){RC.stu=Math.max(0,Math.min((RC.rows||[]).length-1,RC.stu+(+b.dataset.rcstu)));RC.msg="";render();return;}
  if(b=t.closest("[data-rcdraft]")){rcDraftSave(b);return;}
  if(b=t.closest("[data-rcsave]")){rcSave(b);return;}
  if(b=t.closest("[data-rvok]")){rcRev(b.dataset.rvok,"approved");return;}
  if(b=t.closest("[data-rvver]")){rcRev(b.dataset.rvver,"verified");return;}
  if(b=t.closest("[data-rvback]")){RC.rvNote=b.dataset.rvback;render();const n=$("#rvN");if(n)n.focus();return;}
  if(t.closest("[data-rvcancel]")){RC.rvNote="";render();return;}
  if(b=t.closest("[data-rvsend]")){rcRev(b.dataset.rvsend,"returned",($("#rvN")||{}).value);return;}
  if(b=t.closest("[data-rvundo]")){rcRev(b.dataset.rvundo,"");return;}
  if(b=t.closest("[data-rvs]")){RC.rs=b.dataset.rvs;render();return;}
  if(b=t.closest("[data-rcgo]")){const [c,f,sn]=b.dataset.rcgo.split("|");TAB="report";const v=f==="key_comment"||f==="general_comment"?"class":"s:"+f.replace("_comment","");RC.ct=f==="key_comment"?"kc":f==="general_comment"?"gc":"att";await rcOpen(c,v);const i=(RC.rows||[]).findIndex(x=>x.name_en===sn);if(i>=0){RC.stu=i;render();setTimeout(()=>{const el=document.querySelector(`.rcs[data-sid="${RC.rows[i].id}"]`);if(el)el.scrollIntoView({behavior:"smooth",block:"center"});},60);}return;}
  if(b=t.closest("[data-ct]")){RC.ct=b.dataset.ct;RC.view="class";RC.msg="";render();return;}
  if(b=t.closest("[data-chip]")){const w=b.parentNode,h=w.querySelector("input"),on=b.classList.contains("on");w.querySelectorAll(".chp").forEach(x=>x.classList.remove("on"));if(!on)b.classList.add("on");h.value=on?"":b.dataset.chip;return;}
  if(b=t.closest("[data-rcprint]")){rcPrint(b.dataset.rcprint);return;}
  if(b=t.closest("[data-shsave]")){const m=$("#shMsg");try{await rpc("sched_shift_save",{p:{id:b.dataset.shsave||null,name:$("#shN").value,start:tGet("shS"),end:tGet("shE"),grace:+$("#shG").value,brk:$("#shBk").checked?$("#shBM").value:""}});SA.data=null;SA.hdata=null;SA.sc=await rpc("sched_get");render();shListModal();}catch(er){m.className="msg err";m.textContent=er.message;}return;}
  if(b=t.closest("[data-shedit]")){shModal((SA.sc.shifts||[]).find(x=>String(x.id)===b.dataset.shedit));return;}
  if(t.closest("[data-shnew]")){shModal({});return;}
  if(t.closest("[data-shlist]")){shListModal();return;}
  if(t.closest("[data-shcancel]")){SA.scEdit=null;render();return;}
  if(b=t.closest("[data-shdel]")){if(!(await uiAsk(LANG==="en"?"Delete this shift? Staff on it will have no schedule on those days.":"މި ޝިފްޓް ފޮހެލަންތޯ؟",TX("ޝިފްޓް ފޮހެލާ","Delete Shift"))))return;try{await rpc("sched_shift_delete",{p_id:+b.dataset.shdel});SA.data=null;SA.hdata=null;SA.sc=await rpc("sched_get");render();shListModal();}catch(er){alert(er.message);}return;}
  if(b=t.closest("[data-scp]")){SA.scp=b.dataset.scp||null;render();return;}
  if(t.closest("[data-scpnew]")){scpModal({});return;}
  if(b=t.closest("[data-scpedit]")){scpModal(scpCur()||{});return;}
  if(b=t.closest("[data-scpsave]")){const m=$("#shMsg");try{const r=await rpc("sched_period_save",{p:{id:b.dataset.scpsave||null,name:$("#scpN").value,from:$("#scpF").value||null,to:$("#scpT").value||null}});SA.data=null;SA.hdata=null;SA.sc=await rpc("sched_get");SA.scp=r&&r.id?r.id:SA.scp;rgClose();render();}catch(er){if(m){m.className="msg err";m.textContent=er.message;}}return;}
  if(b=t.closest("[data-scpdel]")){if(!(await uiAsk(LANG==="en"?"Delete this dated schedule? Staff go back to the regular schedule for these dates.":"މި ޝެޑިއުލް ފޮހެލަންތޯ؟ މި ތާރީޚުތަކަށް އާންމު ޝެޑިއުލް ހިނގާނެ.",TX("ޝެޑިއުލް ފޮހެލާ","Delete Schedule"))))return;try{await rpc("sched_period_delete",{p_id:+b.dataset.scpdel});SA.scp=null;SA.data=null;SA.hdata=null;SA.sc=await rpc("sched_get");render();}catch(er){alert(er.message);}return;}
  if(t.closest("[data-scall]")&&scpCur()){const v=$("#scAll").value;if(!(await uiAsk(LANG==="en"?"Set this for Sunday to Thursday for every staff member, for these dates only?":"ހުރިހާ މުވައްޒަފުންނަށް، މި ތާރީޚުތަކަށް އެކަނި، އާދިއްތަ–ބުރާސްފަތި މިގޮތަށް ލާންތޯ؟",TX("ހުރިހާ މީހުންނަށް ލާ","Set For Everyone"))))return;await scpSet((SA.sc.staff||[]).map(p=>p.emp_code),{0:v,1:v,2:v,3:v,4:v});return;}
  if(t.closest("[data-scall]")){const v=$("#scAll").value;if(!v)return;if(!(await uiAsk(LANG==="en"?"Set this shift Sunday to Thursday for every staff member?":"ހުރިހާ މުވައްޒަފުންނަށް އާދިއްތަ–ބުރާސްފަތި މި ޝިފްޓް ލާންތޯ؟",TX("ހުރިހާ މީހުންނަށް ލާ","Set For Everyone"))))return;for(const p of (SA.sc.staff||[])){await rpc("sched_set",{p_emp:p.emp_code,p_days:{0:v,1:v,2:v,3:v,4:v}});}SA.sc=null;SA.data=null;SA.hdata=null;render();return;}
  if(t.closest("[data-mylv]")){lvModal();return;}
  if(t.closest("[data-lvsend]")){const msg=$("#lvMsg"),p=lvRead();if(!p.p_reason){msg.className="msg err";msg.textContent=LANG==="en"?"Please write a reason.":"ސަބަބު ލިޔުއްވާ.";return;}
    const opt=$("#lvT").selectedOptions[0],fi=$("#lvDoc"),file=fi&&fi.files[0];if(opt&&opt.dataset.doc&&!opt.dataset.later&&!file){msg.className="msg err";msg.textContent=LANG==="en"?"Please choose the document to upload for this leave.":"މި ޗުއްޓީއަށް ޑޮކިއުމަންޓް އަޕްލޯޑް ކުރައްވާ.";return;}
    const sb=t.closest("[data-lvsend]");sb.disabled=true;try{if(file&&opt&&opt.dataset.doc){msg.className="msg";msg.textContent=LANG==="en"?"Uploading":"އަޕްލޯޑް ކުރަނީ";p.p_doc=await lvUpload(file);}
    const r=await rpc("leave_request",p);msg.className="msg ok";msg.textContent=(LANG==="en"?"Request Sent for ":"ފޮނުވިއްޖެ: ")+dnum(r.days)+(LANG==="en"?" day(s). A supervisor will review it.":" ދުވަސް")+(opt&&opt.dataset.later&&!file?(LANG==="en"?" Upload the MC from My Leave Requests: it can be approved only after that.":" · އެމްސީ އަޕްލޯޑް ކުރުމަށްފަހު ނޫނީ އެޕްރޫވް ނުކުރެވޭނެ."):"");if($("#lvBody"))setTimeout(lvMine,900);else{DB.lv=null;setTimeout(()=>{rgClose();render();},1200);}}catch(er){msg.className="msg err";msg.textContent=er.message;}sb.disabled=false;return;}
  if(b=t.closest("[data-lvcancel]")){try{await rpc("leave_cancel",{p_id:+b.dataset.lvcancel});lvMine();}catch(er){alert(er.message);}return;}
  if(b=t.closest("[data-lvf]")){SA.lvf=b.dataset.lvf;SA.lv=null;render();return;}
  if(t.closest("[data-lvadd]")){lvAddModal();return;}
  if(b=t.closest("[data-lvdoc]")){lvDocOpen(b.dataset.lvdoc);return;}
  if(b=t.closest("[data-lvdocadd]")){lvDocAdd(+b.dataset.lvdocadd);return;}
  if(b=t.closest("[data-lvedit]")){lvEditModal(b.dataset.lvedit);return;}
  if(b=t.closest("[data-lvedsave]")){const msg=$("#lvMsg"),p=lvRead(),fi=$("#lvDocE"),file=fi&&fi.files[0];b.disabled=true;
    try{let doc=null;if(file){msg.className="msg";msg.textContent=LANG==="en"?"Uploading":"އަޕްލޯޑް ކުރަނީ";doc=await lvUpload(file);}
      await rpc("leave_edit",{p_id:+b.dataset.lvedsave,p_type:p.p_type,p_from:p.p_from,p_to:p.p_to,p_half:p.p_half,p_reason:p.p_reason,p_doc:doc});
      rgClose();SA.lv=null;SA.lvb=null;SA.data=null;SA.hdata=null;render();}catch(er){b.disabled=false;msg.className="msg err";msg.textContent=er.message;}return;}
  if(t.closest("[data-salmodal]")){salModal();return;}
  if(t.closest("[data-otcfg]")){otCfgModal();return;}
  if(b=t.closest("[data-ocsave]")){const m=$("#ocMsg");const p={r_norm:+$("#ocN").value,r_hol:+$("#ocH").value,hpw:+$("#ocW").value,aa_day:$("#ocA").value===""?null:+$("#ocA").value,aa_min_h:+$("#ocAH").value||4,holidays:(OT.cfg&&OT.cfg.holidays)||[]};try{await rpc("ot_settings_set",{p});OT.cfg=p;rgClose();render();}catch(er){m.className="msg err";m.textContent=er.message;}return;}
  if(b=t.closest("[data-otpdf]")){e.stopPropagation();otSheet(b.dataset.otpdf);return;}
  if(b=t.closest("[data-otdet]")){otDetail(b.dataset.otdet);return;}
  if(t.closest("[data-jobmodal]")){jobModal();return;}
  if(b=t.closest("[data-lsedit]")){lsModal(b.dataset.lsedit);return;}
  if(b=t.closest("[data-lssave]")){const m=$("#lsMsg"),emp=b.dataset.lssave;b.disabled=true;try{for(const tr of document.querySelectorAll("[data-lsrow]")){const a=tr.querySelector(".lsA"),o=tr.querySelector(".lsO");if(a.value===a.dataset.old&&o.value===o.dataset.old)continue;
      await rpc("leave_staff_set",{p_emp:emp,p_type:+tr.dataset.lsrow,p_allow:a.value,p_opening:o.value===""?0:+o.value});}
    SA.lvb=null;rgClose();lvLoad();}catch(er){b.disabled=false;m.className="msg err";m.textContent=er.message;}return;}
  if(t.closest("[data-ltmodal]")||t.closest("[data-ltlist]")){ltModal();return;}
  if(b=t.closest("[data-ltmv]")){const[i,d]=b.dataset.ltmv.split(":");try{await rpc("leave_type_move",{p_id:+i,p_dir:+d});SA.lv=null;SA.lvb=null;DB.lv=null;ltModal();}catch(er){alert(er.message);}return;}
  if(b=t.closest("[data-ltedit]")){ltEdit(b.dataset.ltedit);return;}
  if(b=t.closest("[data-ltsave]")){const m=$("#ltMsg");try{await rpc("leave_type_save",{p:{id:b.dataset.ltsave||null,name_dv:$("#ltDv").value,name_en:$("#ltEn").value,allow:$("#ltA").value,months:$("#ltM").value,cal:$("#ltC").checked,short:$("#ltS").value,doc:$("#ltD").checked,active:$("#ltOn").checked,gender:$("#ltG").value,muslim:$("#ltMu").checked}});SA.lv=null;ltModal();render();}catch(er){m.className="msg err";m.textContent=er.message;}return;}
  if(b=t.closest("[data-ltdel]")){if(!(await uiAsk(LANG==="en"?"Delete this leave type?":"މި ބާވަތް ފޮހެލަންތޯ؟",TX("ބާވަތް ފޮހެލާ","Delete Leave Type"))))return;try{await rpc("leave_type_delete",{p_id:+b.dataset.ltdel});SA.lv=null;ltModal();render();}catch(er){const m=$("#ltMsg");if(m){m.className="msg err";m.textContent=er.message;}}return;}
  if(t.closest("[data-lvaddsave]")){const msg=$("#lvMsg"),p=lvRead();if(!$("#lvS").value){msg.className="msg err";msg.textContent=LANG==="en"?"Choose a staff member.":"މުވައްޒަފު ހޮއްވަވާ.";return;}try{await rpc("leave_add_for",{p_emp:$("#lvS").value,p_type:p.p_type,p_from:p.p_from,p_to:p.p_to,p_half:p.p_half,p_reason:p.p_reason});DB.paForce=1;paLoad();rgClose();SA.lv=null;SA.data=null;SA.hdata=null;render();}catch(er){msg.className="msg err";msg.textContent=er.message;}return;}
  if(b=t.closest("[data-lvok]")){lvDecide(+b.dataset.lvok,true);return;}
  if(b=t.closest("[data-lvrej]")){SA.lvNote=+b.dataset.lvrej;render();const n=$("#lvN");if(n)n.focus();return;}
  if(b=t.closest("[data-lvwdask]")){SA.lvNote="w"+b.dataset.lvwdask;render();const n=$("#lvN");if(n)n.focus();return;}
  if(t.closest("[data-lvnocancel]")){SA.lvNote=null;render();return;}
  if(b=t.closest("[data-lvno]")){lvDecide(+b.dataset.lvno,false,($("#lvN")||{}).value);return;}
  if(b=t.closest("[data-lvwd]")){const id=+b.dataset.lvwd;try{await rpc("leave_withdraw",{p_id:id,p_note:($("#lvN")||{}).value||""});DB.paForce=1;paLoad();SA.lvNote=null;SA.lv=null;SA.data=null;SA.hdata=null;render();}catch(er){const m=document.getElementById("lvm-"+id);if(m){m.className="msg err";m.textContent=er.message;}}return;}
  if(t.closest("[data-myman]")){manModal();return;}
  if(b=t.closest("[data-mrdd]")){const d=$("#mrD");if(d){d.value=addDays(todayMV(),-(+b.dataset.mrdd));mrDsync();}return;}
  if(b=t.closest("[data-mrk]")){const k=$("#mrK");if(k){k.value=b.dataset.mrk;mrSync();}return;}
  if(b=t.closest("[data-mrr]")){const r=$("#mrR");if(r){r.value=b.dataset.mrr;}return;}
  if(t.closest("[data-mrsend]")){const msg=$("#mrMsg"),d=$("#mrD").value,tm=tGet("mrT"),rs=$("#mrR").value.trim();if(!d||!tm||!rs){msg.className="msg err";msg.textContent=LANG==="en"?"Fill in the date, time and reason.":"ތާރީޚު، ގަޑި އަދި ސަބަބު ލިޔުއްވާ.";return;}
    try{await rpc("manual_request",{p_kind:$("#mrK").value,p_time:d+"T"+tm+":00",p_reason:rs});msg.className="msg ok";msg.textContent=LANG==="en"?"Request sent. A supervisor will review it.":"ރިކުއެސްޓް ފޮނުވިއްޖެ. ސުޕަވައިޒަރަކު ބައްލަވާނެ.";$("#mrR").value="";manMine();}catch(er){msg.className="msg err";msg.textContent=er.message;}return;}
  if(b=t.closest("[data-mrcancel]")){try{await rpc("manual_cancel",{p_id:+b.dataset.mrcancel});manMine();}catch(er){alert(er.message);}return;}
  if(b=t.closest("[data-mlf]")){SA.mlf=b.dataset.mlf;SA.ml=null;render();return;}
  if(b=t.closest("[data-mlok]")){mlDecide(+b.dataset.mlok,true);return;}
  if(b=t.closest("[data-mlrej]")){SA.mlNote=+b.dataset.mlrej;render();const n=$("#mlN");if(n)n.focus();return;}
  if(t.closest("[data-mlnocancel]")){SA.mlNote=null;render();return;}
  if(b=t.closest("[data-mlno]")){mlDecide(+b.dataset.mlno,false,($("#mlN")||{}).value);return;}
  if(b=t.closest("[data-stmode]")){SA.mode=b.dataset.stmode;render();return;}
  if(b=t.closest("[data-hgpdf]")){hgPdf(b);return;}
  if(b=t.closest("[data-sthist]")){shDetail(b.dataset.sthist);return;}
  if(t.closest("[data-myhist]")){TAB="myatt";MA.m=maCycle(DB.sel||todayMV());render();window.scrollTo(0,0);return;}
  if(t.closest("[data-newkey]")){if(SA.sync&&SA.sync.has_key&&!(await uiAsk(LANG==="en"?"Replace the sync key? The sync program will stop until you paste the new key into its config.txt.":"އާ ކީއެއް ހެދުމުން ސިންކް ޕްރޮގްރާމް ހުއްޓޭނެ، އާ ކީ config.txt ގައި ލުމަށްދާންދެން. ކުރިއަށް ދާންތޯ؟",TX("ކީ ބަދަލުކުރޭ","Replace Key"))))return;try{SA.newKey=await rpc("sync_key_create");SA.sync=null;}catch(er){alert(er.message);}render();return;}
  if(t.closest("[data-copykey]")){try{await navigator.clipboard.writeText(SA.newKey);t.closest("[data-copykey]").textContent=TX("ކޮޕީކުރެވިއްޖެ","Copied");}catch(er){}return;}
  if(b=t.closest("[data-rgg]")){RC.rg=b.dataset.rgg;render();return;}
  if(t.closest("[data-auload]")){RC.auq=($("#auQ")||{}).value||"";rcAudit();return;}
  if(b=t.closest("[data-aumore]")){rcAudit(+b.dataset.aumore);return;}
  if(t.closest("[data-rcadmin]")){RC.view="admin";RC.cls="";await rcStaff();render();return;}
  if(t.closest("[data-rcreg]")){try{RC.reg=await rpc("rc_registry");}catch(er){alert(er.message);}render();return;}
  if(b=t.closest("[data-rgpdf]")){rgPrint();return;}
  if(b=t.closest("[data-vhprint]")){vhPrint();return;}
  if(b=t.closest("[data-vcprint]")){vcPrint();return;}
  if(b=t.closest("[data-rcedit]")){rcEditForm(b.dataset.rcedit);return;}
  if(t.closest("[data-rcecancel]")){rgClose();return;}
  if(b=t.closest("[data-rcssave]")){const p={id:b.dataset.rcssave||null},m=$("#rcEMsg");document.querySelectorAll("[data-r]").forEach(el=>p[el.dataset.r]=el.type==="checkbox"?el.checked:(el.value.trim()||null));if(p.sex_en)p.sex_dv=p.sex_en==="Boy"?"ފިރިހެން":"އަންހެން";
    b.disabled=true;try{await rpc("rc_student_save",{p});rgClose();RC.reg=await rpc("rc_registry");RC.me=await rpc("rc_me");try{ME=await rpc("staff_me");ROST={};}catch(e){}render();}catch(er){b.disabled=false;m.className="msg err";m.textContent=er.message;}return;}
  if(b=t.closest("[data-rctsave]")){const T=rcTerm(),p={...T,id:b.dataset.rctsave||null},m=$("#rcTMsg");document.querySelectorAll("[data-t]").forEach(el=>p[el.dataset.t]=el.type==="checkbox"?el.checked:(el.value.trim()||null));
    p.leads={};document.querySelectorAll("[data-lead]").forEach(el=>{if(el.value.trim())p.leads[el.dataset.lead]=el.value.trim();});if(!p.id){p.name_en=(p.name_en||"")+(p.name_en===T.name_en?" (new)":"");p.class_teachers={};}
    b.disabled=true;try{const r=await rpc("rc_term_save",{p});RC.me=await rpc("rc_me");RC.term=r.id;m.className="msg ok";render();}catch(er){b.disabled=false;m.className="msg err";m.textContent=er.message;}return;}
});
document.addEventListener("input",e=>{const t=e.target;if(t.id==="rgQ"){RC.rq=t.value;clearTimeout(RC.rqT);RC.rqT=setTimeout(()=>{render();const q=$("#rgQ");if(q){q.focus();q.setSelectionRange(q.value.length,q.value.length);}},300);return;}if(t.dataset&&t.dataset.abs!=null){const tr=t.closest("tr"),TD=+(rcTerm().teaching_days||0),v=t.value.trim(),a=v!==""&&TD?String(TD-(+v)):"";tr.querySelector(".atd").textContent=a;tr.querySelector('[data-k="att_days"]').value=a;}});
document.addEventListener("change",async e=>{const t=e.target;
  if(t.id==="rcTerm"){RC.term=t.value;RC.ret=null;rcRet().then(render);if(RC.cls)rcOpen(RC.cls,RC.view);else render();return;}
  if(t.dataset&&t.dataset.scpday){const [emp,wd]=t.dataset.scpday.split("|");scpSet([emp],{[wd]:t.value});return;}
  if(t.dataset&&t.dataset.scprow){if(t.value==="-")return;const v=t.value;scpSet([t.dataset.scprow],{0:v,1:v,2:v,3:v,4:v});return;}
  if(t.dataset&&t.dataset.scday){const [emp,wd]=t.dataset.scday.split("|");scSet(emp,{[wd]:t.value||null});return;}
  if(t.dataset&&t.dataset.scrow){const v=t.value||null;scSet(t.dataset.scrow,{0:v,1:v,2:v,3:v,4:v});return;}
  if(t.id==="otFrom"||t.id==="otTo"){OT.from=$("#otFrom").value||OT.from;OT.to=$("#otTo").value||OT.to;if(OT.to<OT.from)OT.to=OT.from;OT.preset=null;OT.err=null;otLoad();return;}
  if(t.id==="arFrom"||t.id==="arTo"||t.id==="arCls"){AR.from=$("#arFrom").value||AR.from;AR.to=$("#arTo").value||AR.to;AR.cls=$("#arCls").value;AR.preset=null;AR.all=0;arLoad();return;}
  if(t.id==="arKs"||t.id==="arSx"){AR.ks=$("#arKs").value;AR.sx=$("#arSx").value;AR.open="";render();return;}
  if(t.id==="shBk"){const f=$("#shBkF");if(f)f.hidden=!t.checked;return;}
  if(t.id==="lvT"){lvDocSync();return;}
  if(t.dataset&&t.dataset.aaset!=null){const m=$("#salMsg"),v=t.value===""?null:+t.value;try{await rpc("aa_set",{p_emp:t.dataset.aaset,p_amount:v});if(v==null)delete OT.aa[t.dataset.aaset];else OT.aa[t.dataset.aaset]=v;const x=(OT.slist||[]).find(y=>y.emp_code===t.dataset.aaset);if(x)x.aa_day=v;if(m){m.className="msg ok";m.textContent=LANG==="en"?"Saved":"ރައްކާވެއްޖެ";}render();}catch(er){if(m){m.className="msg err";m.textContent=er.message;}}return;}
  if(t.dataset&&t.dataset.salset!=null){const m=$("#salMsg"),v=t.value===""?null:+t.value;try{await rpc("salary_set",{p_emp:t.dataset.salset,p_basic:v});if(v==null)delete OT.sal[t.dataset.salset];else OT.sal[t.dataset.salset]=v;const x=(OT.slist||[]).find(y=>y.emp_code===t.dataset.salset);if(x)x.basic=v;if(m){m.className="msg ok";m.textContent=LANG==="en"?"Saved":"ރައްކާވެއްޖެ";}render();}catch(er){if(m){m.className="msg err";m.textContent=er.message;}}return;}
  if(t.dataset&&t.dataset.jobmore){const m=$("#jobMsg");try{await rpc("job_set_more",{p_emp:t.dataset.emp,p_field:t.dataset.jobmore,p_value:t.value});if(m){m.className="msg ok";m.textContent=LANG==="en"?"Saved":"ރައްކާވެއްޖެ";}SA.lvb=null;SA.lv=null;PPL.d=null;}catch(er){if(m){m.className="msg err";m.textContent=er.message;}}return;}
  if(t.dataset&&t.dataset.jobgender!=null){const m=$("#jobMsg");try{await rpc("job_set_gender",{p_emp:t.dataset.jobgender,p_gender:t.value});if(m){m.className="msg ok";m.textContent=LANG==="en"?"Saved":"ރައްކާވެއްޖެ";}SA.lvb=null;SA.lv=null;}catch(er){if(m){m.className="msg err";m.textContent=er.message;}}return;}
  if(t.dataset&&t.dataset.jobtype!=null){const m=$("#jobMsg");try{await rpc("job_set_type",{p_emp:t.dataset.jobtype,p_type:t.value});t.className="jtsel "+t.value;if(m){m.className="msg ok";m.textContent=LANG==="en"?"Saved":"ރައްކާވެއްޖެ";}SA.lvb=null;}catch(er){if(m){m.className="msg err";m.textContent=er.message;}}return;}
  if(t.dataset&&t.dataset.jobset!=null){const m=$("#jobMsg");try{await rpc("job_set",{p_emp:t.dataset.jobset,p_start:t.value||null});if(m){m.className="msg ok";m.textContent=LANG==="en"?"Saved":"ރައްކާވެއްޖެ";}SA.lv=null;}catch(er){if(m){m.className="msg err";m.textContent=er.message;}}return;}
  if(t.id==="mrD"){mrDsync();return;}
  if(t.id==="stMonth"){SA.month=t.value||maCycle(todayMV());SA.hdata=null;render();return;}
  if(t.id==="stDate"){SA.date=t.value||todayMV();SA.data=null;render();return;}
  if(t.id==="rgG"){RC.rg=t.value;render();return;}if(t.id==="rgS"){RC.rst=t.value;render();return;}
  if(t.id==="rvF"){RC.rf=t.value;render();return;}
  if(t.id==="rcStu"){RC.stu=+t.value;RC.msg="";render();return;}
  if(t.dataset&&t.dataset.asg){const [c,s]=t.dataset.asg.split("|"),m=$("#rcAMsg");try{RC.me.assign=await rpc("rc_assign_set",{p_class:c,p_subject:s,p_email:t.value});m.className="msg ok";m.textContent=LANG==="en"?"Saved.":"ރައްކާކުރެވިއްޖެ.";}catch(er){m.className="msg err";m.textContent=er.message;}return;}
  if(t.id==="rcXlsx"&&t.files[0]){const m=$("#rcIMsg");m.className="msg";m.textContent="...";
    try{await loadXLSX();const wb=XLSX.read(await t.files[0].arrayBuffer(),{type:"array",cellDates:true});const {S,E}=rcParse(wb);
      if(!(await uiAsk(LANG==="en"?`Import ${S.length} students and ${E.length} report card rows into "${rcTerm().name_en}"?`:`${S.length} ދަރިވަރުންނާއި ${E.length} ރިޕޯޓް ކާޑު "${rcTerm().name_dv||rcTerm().name_en}" އަށް އިމްޕޯޓް ކުރަންތަ؟`,TX("އިމްޕޯޓްކުރޭ","Import Students")))){m.textContent="";return;}
      const r=await rpc("rc_import",{p_term:RC.term,p_students:S,p_entries:E});RC.reg=await rpc("rc_registry");RC.me=await rpc("rc_me");render();const m2=$("#rcIMsg");if(m2){m2.className="msg ok";m2.textContent=(LANG==="en"?"Imported: ":"އިމްޕޯޓް ވެއްޖެ: ")+`${r.students} / ${r.entries}`;}}
    catch(er){m.className="msg err";m.textContent=er.message;}t.value="";}
});

if(S)start();else document.documentElement.classList.remove("boot");
if(!S){hoWatch();hoTry();}
if(HO_DONE)HO_DONE.then(ok=>{if(!ok)return;const d=document.createElement("div");d.className="hoban";d.innerHTML=`<b>${IC("check")} ${LANG==="en"?"Signed In":"ލޮގިން ވެއްޖެ"}</b><span>${LANG==="en"?"Tap Done at the top to go back to the Staff Portal app.":"އެޕަށް އެނބުރި ދިއުމަށް މަތީގައިވާ Done އަށް ފިތާލައްވާ."}</span>`;document.body.appendChild(d);setTimeout(()=>d.remove(),15000);});

/* ---- Modal accessibility: label, focus trap, Escape, focus return ---- */
