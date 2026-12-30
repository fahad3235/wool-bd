"use strict";
const C=window.WoolCore;
const $=id=>document.getElementById(id);
const store={get(k,d){try{const v=localStorage.getItem("woolbd:"+k);return v?JSON.parse(v):d;}catch(_){return d;}},
             set(k,v){try{localStorage.setItem("woolbd:"+k,JSON.stringify(v));}catch(_){}}};
let lang=store.get("lang","en")==="bn"?"bn":"en";
let favs=new Set(store.get("favs",[]));
let log=store.get("log",[]);
const T={
 en:{tag:"Sheep wool in Bangladesh, honestly: coarse native fleece, imported fine yarn, and the numbers kept apart. Works fully offline.",
  tabs:{guide:"Guide",types:"Types & look-alikes",planner:"Fleece planner",grader:"Micron grader",log:"Shearing log",quiz:"Quiz"},
  search:"Search types…",all:"All",native:"Native",cross:"Cross",not:"Not BD wool",none:"No type matches that search.",
  flock:"Flock size (sheep)",yieldLevel:"Yield level (labelled source)",cleanYield:"Assumed clean yield after scouring (%) — your assumption",
  shearDate:"Last shearing date (optional)",calculate:"Calculate",micron:"Fibre diameter (microns)",grade:"Grade it",
  date:"Date",sheepShorn:"Sheep shorn",greasyKg:"Greasy wool (kg)",note:"Note (optional)",add:"Add entry",
  export:"Export JSON",import:"Import JSON",erase:"Erase all",best:"Best score",
  footer:"Sources are labelled on every card. Planner outputs are estimates from the labelled yield level and your clean-yield assumption — not a market price. No network calls; your log stays in this browser.",
  greasy:"Greasy wool",clean:"Clean wool (at your assumed yield)",perSheep:"Clean per sheep",
  next6:"Six months after shearing",next12:"Twelve months after shearing",
  invalid:"Please check the numbers: flock 1-10,000,000, clean yield 10-95%.",
  gradeInvalid:"Enter a fibre diameter between 1 and 200 microns.",
  inGarole:"This sits inside the reported Garole range (53.02-67.82 µm): carpet-type wool.",
  outsideGarole:"Outside the reported Garole range (53.02-67.82 µm).",
  logEmpty:"No shearing entries yet.",future:"Date cannot be in the future.",logBad:"Check date, sheep (1-100,000) and kg.",
  imported:"Imported",entries:"entries.",importBad:"Import rejected: not a valid shearing-log JSON.",
  eraseConfirm:"Type DELETE to erase the whole shearing log:",erased:"Log erased.",score:"Score",again:"Play again",
  kgPerSheepAvg:"kg greasy per sheep (average)"},
 bn:{tag:"বাংলাদেশে ভেড়ার পশম, সত্যভাবে: মোটা দেশি পশম, আমদানি সূক্ষ্ম সুতা, আর সংখ্যাগুলো আলাদা করে। সম্পূর্ণ অফলাইনে চলে।",
  tabs:{guide:"গাইড",types:"ধরন ও মিল-ভুল",planner:"পশম পরিকল্পনা",grader:"মাইক্রন গ্রেডার",log:"পশম কাটার লগ",quiz:"কুইজ"},
  search:"ধরন খুঁজুন…",all:"সব",native:"দেশি",cross:"সংকর",not:"বাংলাদেশি পশম নয়",none:"এই খোঁজে কোনো ধরন মেলেনি।",
  flock:"পালের আকার (ভেড়া)",yieldLevel:"ফলনের স্তর (সূত্রসহ)",cleanYield:"ধোয়ার পর অনুমিত পরিষ্কার ফলন (%) — আপনার অনুমান",
  shearDate:"শেষ পশম কাটার তারিখ (ঐচ্ছিক)",calculate:"হিসাব করুন",micron:"তন্তুর ব্যাস (মাইক্রন)",grade:"গ্রেড দেখুন",
  date:"তারিখ",sheepShorn:"কাটা ভেড়া",greasyKg:"গ্রিজি পশম (কেজি)",note:"নোট (ঐচ্ছিক)",add:"যোগ করুন",
  export:"JSON রপ্তানি",import:"JSON আমদানি",erase:"সব মুছুন",best:"সেরা স্কোর",
  footer:"প্রতিটি কার্ডে সূত্র দেওয়া আছে। পরিকল্পনার ফল সূত্রসহ ফলন-স্তর ও আপনার পরিষ্কার-ফলনের অনুমান থেকে হিসাব — বাজারদর নয়। কোনো নেটওয়ার্ক কল নেই; লগ এই ব্রাউজারেই থাকে।",
  greasy:"গ্রিজি পশম",clean:"পরিষ্কার পশম (আপনার অনুমিত ফলনে)",perSheep:"ভেড়াপ্রতি পরিষ্কার",
  next6:"কাটার ছয় মাস পর",next12:"কাটার বারো মাস পর",
  invalid:"সংখ্যাগুলো যাচাই করুন: পাল ১-১,০০,০০,০০০, পরিষ্কার ফলন ১০-৯৫%।",
  gradeInvalid:"১ থেকে ২০০ মাইক্রনের মধ্যে তন্তুর ব্যাস দিন।",
  inGarole:"এটি গারোলের রিপোর্ট করা পরিসরের (৫৩.০২-৬৭.৮২ µm) ভেতরে: কার্পেট-ধরনের পশম।",
  outsideGarole:"গারোলের রিপোর্ট করা পরিসরের (৫৩.০২-৬৭.৮২ µm) বাইরে।",
  logEmpty:"এখনো কোনো এন্ট্রি নেই।",future:"তারিখ ভবিষ্যতের হতে পারে না।",logBad:"তারিখ, ভেড়া (১-১,০০,০০০) ও কেজি যাচাই করুন।",
  imported:"আমদানি হয়েছে",entries:"টি এন্ট্রি।",importBad:"আমদানি বাতিল: বৈধ লগ JSON নয়।",
  eraseConfirm:"পুরো লগ মুছতে DELETE লিখুন:",erased:"লগ মুছে গেছে।",score:"স্কোর",again:"আবার খেলুন",
  kgPerSheepAvg:"কেজি গ্রিজি/ভেড়া (গড়)"}
};
const t=()=>T[lang];
const num=v=>{const s=typeof v==="number"?v.toLocaleString("en-US",{maximumFractionDigits:2}):String(v);return lang==="bn"?C.toBnDigits(s):s;};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function renderTabs(active){
  $("tabs").innerHTML=Object.keys(t().tabs).map(k=>
    `<button type="button" role="tab" data-tab="${k}" aria-selected="${k===(active||"guide")}">${esc(t().tabs[k])}</button>`).join("");
  document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>showTab(b.dataset.tab));
}
function showTab(k){
  document.querySelectorAll("#tabs button").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.tab===k)));
  ["guide","types","planner","grader","log","quiz"].forEach(x=>$("panel-"+x).hidden=x!==k);
}
function renderFacts(){
  $("facts").innerHTML=C.FACTS.map(f=>`<article class="card"><h3>${esc(lang==="bn"?f.bnT:f.enT)}</h3>
    <p>${esc(lang==="bn"?f.bn:f.en)}</p><p class="src">${esc(f.src)}</p></article>`).join("");
}
function renderTypes(){
  const list=C.searchTypes($("typeSearch").value,$("typeKind").value);
  $("typesEmpty").hidden=list.length>0; $("typesEmpty").textContent=t().none;
  $("types").innerHTML=list.map(x=>`<article class="card">
    <button type="button" class="fav" data-fav="${x.id}" aria-label="favourite">${favs.has(x.id)?"★":"☆"}</button>
    <span class="badge ${x.kind==="not"?"not":""}">${esc(t()[x.kind==="not"?"not":x.kind])}</span>
    <h3>${esc(lang==="bn"?x.bn:x.en)}</h3><p>${esc(lang==="bn"?x.noteBn:x.noteEn)}</p></article>`).join("");
  document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{
    favs.has(b.dataset.fav)?favs.delete(b.dataset.fav):favs.add(b.dataset.fav);
    store.set("favs",[...favs]); renderTypes();});
}
function renderYieldOptions(){
  $("yieldLevel").innerHTML=C.YIELD_LEVELS.map(y=>
    `<option value="${y.kg}">${esc(lang==="bn"?y.bn:y.en)}</option>`).join("");
  $("yieldLevel").value="0.8539";
}
function renderLog(){
  const box=$("logList");
  if(!log.length){box.innerHTML=`<p class="empty">${esc(t().logEmpty)}</p>`;return;}
  box.innerHTML=log.map((e,i)=>`<div class="logRow"><span>${esc(num(e.date))} · ${num(e.sheep)} 🐑 · ${num(e.kg)} kg
    (${num(+(e.kg/e.sheep).toFixed(3))} ${esc(t().kgPerSheepAvg)})${e.note?" · "+esc(e.note):""}</span>
    <button type="button" data-del="${i}">✕</button></div>`).join("");
  box.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{log.splice(+b.dataset.del,1);store.set("log",log);renderLog();});
}
let quizIdx=0,quizScore=0,quizAnswered=false;
function renderQuiz(){
  const box=$("quizBox");
  if(quizIdx>=C.QUIZ.length){
    const best=Math.max(store.get("best",0),quizScore); store.set("best",best);
    box.innerHTML=`<div class="card"><h3>${esc(t().score)}: ${num(quizScore)}/${num(C.QUIZ.length)}</h3>
      <button type="button" id="quizAgain">${esc(t().again)}</button></div>`;
    $("quizAgain").onclick=()=>{quizIdx=0;quizScore=0;renderQuiz();};
  }else{
    const q=C.QUIZ[quizIdx]; quizAnswered=false;
    box.innerHTML=`<div class="card"><h3>${num(quizIdx+1)}. ${esc(lang==="bn"?q.qBn:q.qEn)}</h3>`+
      (lang==="bn"?q.optsBn:q.optsEn).map((o,i)=>`<button type="button" class="quizOpt" data-i="${i}">${esc(o)}</button>`).join("")+"</div>";
    box.querySelectorAll(".quizOpt").forEach(b=>b.onclick=()=>{
      if(quizAnswered)return; quizAnswered=true;
      const ok=+b.dataset.i===q.a; if(ok)quizScore++;
      b.classList.add(ok?"correct":"wrong");
      box.querySelectorAll(".quizOpt")[q.a].classList.add("correct");
      setTimeout(()=>{quizIdx++;renderQuiz();},900);});
  }
  $("quizBest").textContent=t().best+": "+num(store.get("best",0))+"/"+num(C.QUIZ.length);
}
function applyLang(){
  document.documentElement.lang=lang==="bn"?"bn":"en";
  $("langToggle").textContent=lang==="bn"?"English":"বাংলা";
  $("tagline").textContent=t().tag; $("footer").textContent=t().footer;
  $("typeSearch").placeholder=t().search;
  [...$("typeKind").options].forEach(o=>o.textContent=t()[o.value==="all"?"all":o.value]);
  document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t()[el.dataset.i18n]);
  const active=document.querySelector('#tabs button[aria-selected="true"]')?.dataset.tab||"guide";
  renderTabs(active); showTab(active);
  renderFacts(); renderTypes(); renderYieldOptions(); renderLog(); renderQuiz();
}
$("langToggle").onclick=()=>{lang=lang==="bn"?"en":"bn";store.set("lang",lang);applyLang();};
$("typeSearch").oninput=renderTypes; $("typeKind").onchange=renderTypes;
$("planForm").onsubmit=e=>{e.preventDefault();
  const r=C.planFleece(+$("flock").value,+$("yieldLevel").value,+$("cleanYield").value);
  if(r.error){$("planOut").textContent=t().invalid;return;}
  let html=`${esc(t().greasy)}: <strong>${num(+r.greasyKg.toFixed(1))} kg</strong> (${num(+r.greasyT.toFixed(3))} t)<br>`+
    `${esc(t().clean)}: <strong>${num(+r.cleanKg.toFixed(1))} kg</strong> (${num(+r.cleanT.toFixed(3))} t)<br>`+
    `${esc(t().perSheep)}: ${num(Math.round(r.perSheepCleanG))} g`;
  const d=$("shearDate").value;
  if(d&&C.addMonthsISO(d,6)) html+=`<br>${esc(t().next6)}: ${esc(num(C.addMonthsISO(d,6)))}<br>${esc(t().next12)}: ${esc(num(C.addMonthsISO(d,12)))}`;
  $("planOut").innerHTML=html;};
$("gradeForm").onsubmit=e=>{e.preventDefault();
  const r=C.micronGrade(+$("micron").value);
  if(r.error){$("gradeOut").textContent=t().gradeInvalid;return;}
  $("gradeOut").innerHTML=`<strong>${esc(lang==="bn"?r.bn:r.en)}</strong><br>${esc(r.garoleRange?t().inGarole:t().outsideGarole)}`;};
$("logForm").onsubmit=e=>{e.preventDefault();
  const entry={date:$("logDate").value,sheep:+$("logSheep").value,kg:+$("logKg").value,note:$("logNote").value.trim()};
  const today=new Date().toISOString().slice(0,10);
  const bad=C.validateLogEntry(entry,today);
  if(bad){$("logMsg").textContent=bad==="future"?t().future:t().logBad;return;}
  log.push(entry); log.sort((a,b)=>a.date<b.date?-1:1); store.set("log",log);
  $("logMsg").textContent=""; e.target.reset(); renderLog();};
$("exportBtn").onclick=()=>{
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([JSON.stringify(log,null,2)],{type:"application/json"}));
  a.download="wool-bd-shearing-log.json"; a.click(); URL.revokeObjectURL(a.href);};
$("importFile").onchange=async e=>{
  const f=e.target.files[0]; if(!f)return;
  const r=C.parseLogImport(await f.text(),new Date().toISOString().slice(0,10));
  if(r.error){$("logMsg").textContent=t().importBad;return;}
  log=r.entries; store.set("log",log); renderLog();
  $("logMsg").textContent=t().imported+" "+num(log.length)+" "+t().entries; e.target.value="";};
$("eraseBtn").onclick=()=>{
  if(prompt(t().eraseConfirm)==="DELETE"){log=[];store.set("log",log);renderLog();$("logMsg").textContent=t().erased;}};
applyLang();
