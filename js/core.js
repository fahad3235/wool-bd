"use strict";
/* Wool BD core: data + pure logic. Works in browser (window.WoolCore) and Node (module.exports). */
const FACTS = [
 {id:"flock", enT:"A flock nobody counts the same way twice", bnT:"ভেড়ার সংখ্যা নিয়ে দুই হিসাব",
  en:"DLS puts the national flock at 40.60 lakh (about 4.06 million) in 2025-26, up from 39.81 lakh and 39.03 lakh in the two years before. BBS counted far fewer: 952,173 sheep in Agriculture Census 2019 and 1,341,619 in the 2020 sample census. The gap is unexplained in the sources read — this app shows both, apart.",
  bn:"DLS-এর হিসাবে ২০২৫-২৬ সালে ভেড়া ৪০.৬০ লাখ (প্রায় ৪০.৬ লাখ)। কিন্তু BBS-এর কৃষি শুমারি ২০১৯-এ গণনা ৯,৫২,১৭৩টি এবং ২০২০ নমুনা শুমারিতে ১৩,৪১,৬১৯টি। এই ব্যবধানের ব্যাখ্যা সূত্রে মেলেনি — অ্যাপে দুটোই আলাদা করে দেখানো হয়েছে।",
  src:"DLS Livestock Statistics at a Glance 2025-26 via Agro News Today; BBS Agriculture Census 2019 / Sample Census 2020"},
 {id:"types", enT:"Three native types, by river and coast", bnT:"তিন ধরনের দেশি ভেড়া",
  en:"Most Bangladeshi sheep are non-descript natives, sorted by researchers into Coastal (Noakhali, chars, coastal plains), Jamuna River Basin (Tangail, Sirajganj, Gaibandha, Sherpur, Jamalpur, Mymensingh, Dhaka) and Barind (Naogaon, Rajshahi, Chapai Nawabganj) types. Sheep rank third among ruminants after cattle and goats.",
  bn:"বাংলাদেশের বেশিরভাগ ভেড়া অনির্দিষ্ট দেশি ধরনের। গবেষকরা এদের তিন ভাগে ভাগ করেন: উপকূলীয় (নোয়াখালী, চর, উপকূলীয় সমভূমি), যমুনা অববাহিকা (টাঙ্গাইল, সিরাজগঞ্জ, গাইবান্ধা, শেরপুর, জামালপুর, ময়মনসিংহ, ঢাকা) ও বরেন্দ্র (নওগাঁ, রাজশাহী, চাঁপাইনবাবগঞ্জ)। গরু ও ছাগলের পর ভেড়া তৃতীয়।",
  src:"BLRI review, J. Adv. Vet. Anim. Res. 2022;9(4):649-662"},
 {id:"garole", enT:"Garole: the Sundarbans micro-sheep", bnT:"গারোল: সুন্দরবনের ছোট ভেড়া",
  en:"Garole, the Bengal sheep of the Sundarbans delta (both sides of the border), is a highly prolific micro-sheep linked to the Booroola (FecB) gene. It grazes low, wet ground and resists foot rot and internal parasites better than many breeds — but it is small, so wool was never its point.",
  bn:"গারোল সুন্দরবন বদ্বীপের (সীমান্তের দুই পাশেই) বাংলা ভেড়া — বুরুলা (FecB) জিনের জন্য অতি প্রজননশীল ছোট ভেড়া। নিচু ভেজা জমিতে চরে, পায়ের পচন ও অন্তঃপরজীবীতে তুলনামূলক সহনশীল — কিন্তু ছোট বলে পশম কখনোই এর মূল উদ্দেশ্য ছিল না।",
  src:"J. Indian Soc. Coastal Agric. Res. 2023;41(1):64-70; FAO Animal Genetic Resources Bull. 26 (1999)"},
 {id:"fleece", enT:"Coarse, hairy, carpet-grade fleece", bnT:"মোটা, লোমশ, কার্পেট-মানের পশম",
  en:"Garole wool is extremely coarse and hairy: fibre diameter 53.02-67.82 microns, medullation 75.17-78.70%, staple 4.99-7.13 cm, crimp 2.08-2.86 per cm. Annual greasy fleece is only about 150-400 g per sheep. For scale, fine apparel wool is under ~19 microns — Garole fibre is roughly three times thicker.",
  bn:"গারোলের পশম অত্যন্ত মোটা ও লোমশ: তন্তুর ব্যাস ৫৩.০২-৬৭.৮২ মাইক্রন, মেডুলেশন ৭৫.১৭-৭৮.৭০%, স্ট্যাপল ৪.৯৯-৭.১৩ সেমি, ক্রিম্প প্রতি সেমিতে ২.০৮-২.৮৬। বছরে গ্রিজি পশম মাত্র প্রায় ১৫০-৪০০ গ্রাম/ভেড়া। তুলনায় সূক্ষ্ম পোশাকি পশম ~১৯ মাইক্রনের নিচে — গারোল তন্তু প্রায় তিন গুণ মোটা।",
  src:"Garole reviews: Ghalsasi & Nimbkar 1993; Bose et al. 1999; Pan et al. 2004, summarised 2023"},
 {id:"yield", enT:"How much wool per sheep? Estimates apart", bnT:"ভেড়াপ্রতি পশম কত? হিসাব আলাদা",
  en:"Coastal sheep were reported at about 853.9 g wool per sheep per year (Hassan & Talukder 2011). A trade article claims 900-1000 g per sheep and 'more than 3 thousand tons' nationally — but its '0.25 million tons possible' does not follow: 3.9 million sheep x 1 kg is about 3,900 tons, not 250,000. This app flags that arithmetic instead of repeating it.",
  bn:"উপকূলীয় ভেড়ায় বছরে ভেড়াপ্রতি প্রায় ৮৫৩.৯ গ্রাম পশমের রিপোর্ট আছে (Hassan ও Talukder ২০১১)। একটি বাণিজ্য-প্রবন্ধে ৯০০-১০০০ গ্রাম/ভেড়া ও জাতীয়ভাবে '৩ হাজার টনের বেশি' বলা হলেও এর '০.২৫ মিলিয়ন টন সম্ভব' হিসাব মেলে না: ৩৯ লাখ ভেড়া × ১ কেজি ≈ ৩,৯০০ টন, ২,৫০,০০০ নয়। অ্যাপে এই ভুলটি চিহ্নিত করা হয়েছে।",
  src:"Hassan & Talukder 2011 via coastal grazing study 2023; Textile Focus wool article (checked 2026-12-29)"},
 {id:"fibre-mix", enT:"What is in a Bangladeshi fleece", bnT:"বাংলাদেশি পশমে কী থাকে",
  en:"Local fleece is described as roughly 50% true wool fibre, 30% kemp and 20% medullated fibre, with staple length 40-80 mm — suited to carpets, blankets and mats rather than fine knitwear. In September 2016 BLRI and the Bangladesh Jute Research Institute signed an MoU to develop commercial textiles from deshi sheep wool.",
  bn:"দেশি পশমে প্রায় ৫০% প্রকৃত উল তন্তু, ৩০% কেম্প ও ২০% মেডুলেটেড তন্তু থাকে বলে বর্ণনা করা হয়; স্ট্যাপল ৪০-৮০ মিমি — সূক্ষ্ম নিটওয়্যারের বদলে কার্পেট, কম্বল ও মাদুরের উপযোগী। ২০১৬ সালের সেপ্টেম্বরে BLRI ও বাংলাদেশ পাট গবেষণা ইনস্টিটিউট দেশি ভেড়ার পশম থেকে বাণিজ্যিক বস্ত্র তৈরির সমঝোতা সই করে।",
  src:"Textile Focus wool article (checked 2026-12-29)"},
 {id:"imports", enT:"The sweaters are knitted here; the wool is not", bnT:"সোয়েটার এখানে বোনা, পশম এখানকার নয়",
  en:"Bangladesh knits wool sweaters for export but grows almost no apparel wool: commercial wool-yarn supply is overwhelmingly imported, mainly from China, with India and others behind. Domestic coarse fleece and imported fine yarn are two different industries that share one word.",
  bn:"বাংলাদেশ রপ্তানির জন্য উলের সোয়েটার বোনে, কিন্তু পোশাকি পশম প্রায় উৎপাদন করে না: বাণিজ্যিক উল সুতার প্রায় পুরোটাই আমদানি, প্রধানত চীন থেকে, পরে ভারতসহ অন্যান্য দেশ। দেশি মোটা পশম আর আমদানি সূক্ষ্ম সুতা — এক নামের দুই আলাদা শিল্প।",
  src:"Trade reporting on BD wool-yarn imports, checked 2026-12-29 (commercial estimates, labelled as such)"},
 {id:"meat-first", enT:"Meat first, wool as by-product", bnT:"আগে মাংস, পশম উপজাত",
  en:"Bangladeshi sheep are reared mainly for meat, by small and landless farmers above all, and many keepers do not shear at all — Garole farmers traditionally did not shear and were unaware of wool use. Wool here is a by-product looking for a market, not a clip looking for a buyer.",
  bn:"বাংলাদেশে ভেড়া পালন মূলত মাংসের জন্য, প্রধানত ক্ষুদ্র ও ভূমিহীন খামারিদের হাতে; অনেকেই পশম কাটেনই না — গারোল পালনকারীরা ঐতিহ্যগতভাবে পশম কাটতেন না, ব্যবহারও জানতেন না। এখানে পশম বাজারের খোঁজে থাকা উপজাত, ক্রেতার খোঁজে থাকা ফসল নয়।",
  src:"BLRI review 2022; Garole wool reviews summarised 2023"}
];
const TYPES = [
 {id:"coastal", kind:"native", en:"Coastal sheep", bn:"উপকূলীয় ভেড়া", noteEn:"Noakhali, chars and coastal plains; reported ~853.9 g wool/sheep/year; wool per cutting and per year higher than Barind and Jamuna types.", noteBn:"নোয়াখালী, চর ও উপকূলীয় সমভূমি; বছরে ভেড়াপ্রতি ~৮৫৩.৯ গ্রাম পশমের রিপোর্ট; বরেন্দ্র ও যমুনা ধরনের চেয়ে বেশি।"},
 {id:"jamuna", kind:"native", en:"Jamuna River Basin sheep", bn:"যমুনা অববাহিকার ভেড়া", noteEn:"Tangail, Sirajganj, Gaibandha, Sherpur, Jamalpur, Mymensingh, Dhaka. Locally called Vera-Veri / Mera-Meri with the other natives.", noteBn:"টাঙ্গাইল, সিরাজগঞ্জ, গাইবান্ধা, শেরপুর, জামালপুর, ময়মনসিংহ, ঢাকা। অন্য দেশিদের মতো স্থানীয় নাম ভেড়া-ভেড়ি / মেরা-মেরি।"},
 {id:"barind", kind:"native", en:"Barind sheep", bn:"বরেন্দ্র ভেড়া", noteEn:"Naogaon, Rajshahi, Chapai Nawabganj — the dry north-west tract.", noteBn:"নওগাঁ, রাজশাহী, চাঁপাইনবাবগঞ্জ — শুষ্ক উত্তর-পশ্চিম অঞ্চল।"},
 {id:"garole", kind:"native", en:"Garole (Bengal sheep)", bn:"গারোল (বাংলা ভেড়া)", noteEn:"Sundarbans delta micro-sheep; 150-400 g greasy fleece/year, 53-68 micron carpet-type wool; famous for prolificacy, not fleece.", noteBn:"সুন্দরবন বদ্বীপের ছোট ভেড়া; বছরে ১৫০-৪০০ গ্রাম গ্রিজি পশম, ৫৩-৬৮ মাইক্রন কার্পেট-ধরনের; খ্যাতি প্রজননে, পশমে নয়।"},
 {id:"muzaffarbadi", kind:"cross", en:"Muzaffarbadi crosses", bn:"মুজাফফরাবাদী সংকর", noteEn:"Exotic crosses reared near the western border (Meherpur, Chuadanga, Chapai Nawabganj); larger-framed than natives.", noteBn:"পশ্চিম সীমান্তের কাছে (মেহেরপুর, চুয়াডাঙ্গা, চাঁপাইনবাবগঞ্জ) পালিত বিদেশি সংকর; দেশিদের চেয়ে বড় গড়ন।"},
 {id:"merino", kind:"not", en:"Merino — NOT a Bangladeshi sheep", bn:"মেরিনো — বাংলাদেশি ভেড়া নয়", noteEn:"Fine apparel wool (<~19 micron) knitted in BD arrives as imported yarn, mainly from China. No merino flock underpins it here.", noteBn:"সূক্ষ্ম পোশাকি পশম (~১৯ মাইক্রনের নিচে) আমদানি সুতা হিসেবে আসে, প্রধানত চীন থেকে। এখানে এর পেছনে কোনো মেরিনো পাল নেই।"},
 {id:"cashmere", kind:"not", en:"Cashmere — goat, NOT sheep wool", bn:"কাশ্মির — ছাগলের, ভেড়ার পশম নয়", noteEn:"Cashmere is the fine undercoat of cashmere goats. A 'wool' sweater label and a cashmere label are different fibres.", noteBn:"কাশ্মির কাশ্মির ছাগলের সূক্ষ্ম অন্তঃলোম। 'উল' সোয়েটারের লেবেল আর কাশ্মির লেবেল আলাদা তন্তু।"},
 {id:"alpaca", kind:"not", en:"Alpaca — NOT sheep wool", bn:"আলপাকা — ভেড়ার পশম নয়", noteEn:"Alpaca fibre comes from the South American alpaca (camel family), not from any sheep, Bangladeshi or otherwise.", noteBn:"আলপাকা তন্তু দক্ষিণ আমেরিকার আলপাকা (উট পরিবার) থেকে আসে, কোনো ভেড়া থেকে নয়।"},
 {id:"acrylic", kind:"not", en:"Acrylic 'wool' — synthetic, NOT wool", bn:"অ্যাক্রিলিক 'উল' — কৃত্রিম, পশম নয়", noteEn:"Much winter knitwear sold as 'wool' is acrylic yarn. It is a plastic fibre; check the fibre-content label, not the shop name.", noteBn:"'উল' বলে বিক্রি হওয়া অনেক শীতের পোশাক আসলে অ্যাক্রিলিক সুতার। এটি প্লাস্টিক তন্তু; দোকানের নাম নয়, তন্তুর লেবেল দেখুন।"}
];
const YIELD_LEVELS = [
 {id:"garole-low", kg:0.15, en:"Garole low report (150 g/yr)", bn:"গারোল নিম্ন রিপোর্ট (১৫০ গ্রাম/বছর)"},
 {id:"garole-high", kg:0.40, en:"Garole high report (400 g/yr)", bn:"গারোল উচ্চ রিপোর্ট (৪০০ গ্রাম/বছর)"},
 {id:"coastal", kg:0.8539, en:"Coastal reported (853.9 g/yr)", bn:"উপকূলীয় রিপোর্ট (৮৫৩.৯ গ্রাম/বছর)"},
 {id:"trade-claim", kg:0.95, en:"Trade-article claim (900-1000 g/yr, midpoint)", bn:"বাণিজ্য-প্রবন্ধের দাবি (৯০০-১০০০ গ্রাম/বছর, মধ্যমান)"}
];
const QUIZ = [
 {qEn:"How many sheep does DLS put in Bangladesh in 2025-26?", qBn:"DLS-এর হিসাবে ২০২৫-২৬ সালে বাংলাদেশে ভেড়া কত?", optsEn:["About 9.5 lakh","About 40.60 lakh","About 2.7 crore"], optsBn:["প্রায় ৯.৫ লাখ","প্রায় ৪০.৬০ লাখ","প্রায় ২.৭ কোটি"], a:1},
 {qEn:"Which count is BBS Agriculture Census 2019?", qBn:"BBS কৃষি শুমারি ২০১৯-এর সংখ্যা কোনটি?", optsEn:["952,173 sheep","4.06 million sheep","19.4 million sheep"], optsBn:["৯,৫২,১৭৩টি ভেড়া","৪০.৬ লাখ ভেড়া","১.৯৪ কোটি ভেড়া"], a:0},
 {qEn:"Garole sheep come from which tract?", qBn:"গারোল ভেড়া কোন অঞ্চলের?", optsEn:["Barind","Sundarbans delta","Jamuna basin"], optsBn:["বরেন্দ্র","সুন্দরবন বদ্বীপ","যমুনা অববাহিকা"], a:1},
 {qEn:"Garole fibre diameter is about…", qBn:"গারোল তন্তুর ব্যাস প্রায়…", optsEn:["Under 19 microns","53-68 microns","5 microns"], optsBn:["১৯ মাইক্রনের নিচে","৫৩-৬৮ মাইক্রন","৫ মাইক্রন"], a:1},
 {qEn:"Annual greasy fleece per Garole sheep is about…", qBn:"গারোল ভেড়াপ্রতি বার্ষিক গ্রিজি পশম প্রায়…", optsEn:["150-400 g","5 kg","15 kg"], optsBn:["১৫০-৪০০ গ্রাম","৫ কেজি","১৫ কেজি"], a:0},
 {qEn:"3.9 million sheep x 1 kg wool each is…", qBn:"৩৯ লাখ ভেড়া × ১ কেজি পশম = …", optsEn:["250,000 tons","About 3,900 tons","39 tons"], optsBn:["২,৫০,০০০ টন","প্রায় ৩,৯০০ টন","৩৯ টন"], a:1},
 {qEn:"Cashmere comes from…", qBn:"কাশ্মির আসে…", optsEn:["Garole sheep","Cashmere goats","Alpacas"], optsBn:["গারোল ভেড়া থেকে","কাশ্মির ছাগল থেকে","আলপাকা থেকে"], a:1},
 {qEn:"Fine wool yarn knitted in Bangladesh is mostly…", qBn:"বাংলাদেশে বোনা সূক্ষ্ম উল সুতা বেশিরভাগই…", optsEn:["From Barind sheep","Imported, mainly from China","From cashmere goats"], optsBn:["বরেন্দ্র ভেড়ার","আমদানি, প্রধানত চীন থেকে","কাশ্মির ছাগলের"], a:1}
];
function planFleece(flock, kgPerSheep, cleanYieldPct){
  if(!Number.isFinite(flock)||flock<=0||flock>10000000) return {error:"flock"};
  if(!Number.isFinite(kgPerSheep)||kgPerSheep<=0||kgPerSheep>20) return {error:"yield"};
  if(!Number.isFinite(cleanYieldPct)||cleanYieldPct<10||cleanYieldPct>95) return {error:"clean"};
  const greasyKg = flock*kgPerSheep;
  const cleanKg = greasyKg*cleanYieldPct/100;
  return {greasyKg, cleanKg, greasyT:greasyKg/1000, cleanT:cleanKg/1000,
          perSheepCleanG: kgPerSheep*1000*cleanYieldPct/100};
}
function micronGrade(m){
  if(!Number.isFinite(m)||m<=0||m>200) return {error:"micron"};
  let band;
  if(m<16) band={id:"superfine",en:"Superfine apparel (<16 µm)",bn:"অতি সূক্ষ্ম পোশাকি (<১৬ µm)"};
  else if(m<19) band={id:"fine",en:"Fine apparel (16-<19 µm)",bn:"সূক্ষ্ম পোশাকি (১৬-<১৯ µm)"};
  else if(m<23) band={id:"medium",en:"Medium apparel (19-<23 µm)",bn:"মাঝারি পোশাকি (১৯-<২৩ µm)"};
  else if(m<32) band={id:"strong",en:"Strong / crossbred (23-<32 µm)",bn:"শক্ত / সংকর (২৩-<৩২ µm)"};
  else if(m<45) band={id:"coarse",en:"Coarse (32-<45 µm)",bn:"মোটা (৩২-<৪৫ µm)"};
  else band={id:"carpet",en:"Carpet / hairy (45+ µm) — Garole range",bn:"কার্পেট / লোমশ (৪৫+ µm) — গারোলের পরিসর"};
  return {...band, micron:m, garoleRange: m>=53.02&&m<=67.82};
}
function addMonthsISO(iso, months){
  const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(iso||""); if(!m) return null;
  const d=new Date(Date.UTC(+m[1],+m[2]-1,+m[3])); if(isNaN(d)) return null;
  d.setUTCMonth(d.getUTCMonth()+months);
  return d.toISOString().slice(0,10);
}
function validateLogEntry(e, todayISO){
  if(!e||typeof e!=="object") return "entry";
  if(!/^\d{4}-\d{2}-\d{2}$/.test(e.date||"")) return "date";
  if(todayISO && e.date>todayISO) return "future";
  if(!Number.isFinite(e.sheep)||e.sheep<=0||e.sheep>100000) return "sheep";
  if(!Number.isFinite(e.kg)||e.kg<=0||e.kg>100000) return "kg";
  if(e.note!=null && (typeof e.note!=="string"||e.note.length>200)) return "note";
  return null;
}
function parseLogImport(text, todayISO){
  let data; try{ data=JSON.parse(text); }catch(_){ return {error:"json"}; }
  if(!Array.isArray(data)||data.length>5000) return {error:"shape"};
  for(const e of data){ const bad=validateLogEntry(e,todayISO); if(bad) return {error:bad}; }
  return {entries:data.map(e=>({date:e.date,sheep:e.sheep,kg:e.kg,note:e.note||""}))};
}
function searchTypes(query, kind){
  const q=(query||"").trim().toLowerCase();
  return TYPES.filter(t=>(!kind||kind==="all"||t.kind===kind) &&
    (!q || (t.en+" "+t.bn+" "+t.noteEn+" "+t.noteBn).toLowerCase().includes(q)));
}
const BN_DIGITS="০১২৩৪৫৬৭৮৯";
function toBnDigits(s){ return String(s).replace(/[0-9]/g,d=>BN_DIGITS[+d]); }
const api={FACTS,TYPES,YIELD_LEVELS,QUIZ,planFleece,micronGrade,addMonthsISO,validateLogEntry,parseLogImport,searchTypes,toBnDigits};
if(typeof module!=="undefined"&&module.exports) module.exports=api;
if(typeof window!=="undefined") window.WoolCore=api;
