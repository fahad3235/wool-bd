"use strict";
const C=require("../js/core.js");
let pass=0,fail=0;
const ok=(n,c)=>{c?pass++:fail++;console.log(c?"ok":"FAIL",n);};
const eq=(n,a,b)=>ok(n+" ("+a+"==="+b+")",a===b);
const near=(n,a,b)=>ok(n+" ("+a+"~"+b+")",Math.abs(a-b)<1e-9);

eq("8 facts",C.FACTS.length,8);
eq("9 types",C.TYPES.length,9);
eq("4 yield levels",C.YIELD_LEVELS.length,4);
eq("8 quiz",C.QUIZ.length,8);
ok("fact ids unique",new Set(C.FACTS.map(f=>f.id)).size===8);
ok("type ids unique",new Set(C.TYPES.map(t=>t.id)).size===9);
ok("every fact bilingual+sourced",C.FACTS.every(f=>f.en&&f.bn&&f.enT&&f.bnT&&f.src));
ok("every type bilingual",C.TYPES.every(t=>t.en&&t.bn&&t.noteEn&&t.noteBn));
ok("quiz answers in range",C.QUIZ.every(q=>q.a>=0&&q.a<3&&q.optsEn.length===3&&q.optsBn.length===3));
ok("flock disagreement shown",C.FACTS[0].en.includes("40.60 lakh")&&C.FACTS[0].en.includes("952,173"));
ok("arithmetic flag present",C.FACTS[4].en.includes("3,900 tons"));
ok("garole micron range",C.FACTS[3].en.includes("53.02-67.82"));

let r=C.planFleece(100,0.8539,60);
near("greasy 100 coastal",r.greasyKg,85.39);
near("clean 60%",r.cleanKg,51.234);
near("greasy tonnes",r.greasyT,0.08539);
near("per sheep clean g",r.perSheepCleanG,512.34);
r=C.planFleece(3900000,1,100-40); near("3.9M sheep x1kg",r.greasyT,3900);
eq("flock 0 rejected",C.planFleece(0,0.4,60).error,"flock");
eq("flock huge rejected",C.planFleece(10000001,0.4,60).error,"flock");
eq("yield 0 rejected",C.planFleece(10,0,60).error,"yield");
eq("clean 5 rejected",C.planFleece(10,0.4,5).error,"clean");
eq("clean 99 rejected",C.planFleece(10,0.4,99).error,"clean");
eq("NaN rejected",C.planFleece(NaN,0.4,60).error,"flock");

eq("15um superfine",C.micronGrade(15).id,"superfine");
eq("16um fine boundary",C.micronGrade(16).id,"fine");
eq("18.9 fine",C.micronGrade(18.9).id,"fine");
eq("19 medium boundary",C.micronGrade(19).id,"medium");
eq("23 strong boundary",C.micronGrade(23).id,"strong");
eq("32 coarse boundary",C.micronGrade(32).id,"coarse");
eq("45 carpet boundary",C.micronGrade(45).id,"carpet");
ok("60 in garole range",C.micronGrade(60).garoleRange===true);
ok("53.02 garole low edge",C.micronGrade(53.02).garoleRange===true);
ok("67.82 garole high edge",C.micronGrade(67.82).garoleRange===true);
ok("70 outside garole",C.micronGrade(70).garoleRange===false);
eq("0 micron rejected",C.micronGrade(0).error,"micron");
eq("201 micron rejected",C.micronGrade(201).error,"micron");

eq("add 6 months",C.addMonthsISO("2026-01-15",6),"2026-07-15");
eq("add 12 months",C.addMonthsISO("2026-01-15",12),"2027-01-15");
eq("bad date null",C.addMonthsISO("15/01/2026",6),null);
eq("empty date null",C.addMonthsISO("",6),null);

eq("valid entry",C.validateLogEntry({date:"2026-12-01",sheep:20,kg:8.5,note:""}, "2026-12-29"),null);
eq("future rejected",C.validateLogEntry({date:"2027-01-01",sheep:20,kg:8.5},"2026-12-29"),"future");
eq("sheep 0 rejected",C.validateLogEntry({date:"2026-12-01",sheep:0,kg:8},"2026-12-29"),"sheep");
eq("kg negative rejected",C.validateLogEntry({date:"2026-12-01",sheep:5,kg:-1},"2026-12-29"),"kg");
eq("long note rejected",C.validateLogEntry({date:"2026-12-01",sheep:5,kg:1,note:"x".repeat(201)},"2026-12-29"),"note");
eq("bad date rejected",C.validateLogEntry({date:"Dec 1",sheep:5,kg:1},"2026-12-29"),"date");

let imp=C.parseLogImport('[{"date":"2026-12-01","sheep":20,"kg":8.5}]',"2026-12-29");
eq("import ok count",imp.entries.length,1);
eq("import note default",imp.entries[0].note,"");
eq("import bad json",C.parseLogImport("nope","2026-12-29").error,"json");
eq("import not array",C.parseLogImport('{"a":1}',"2026-12-29").error,"shape");
eq("import future entry",C.parseLogImport('[{"date":"2027-01-01","sheep":1,"kg":1}]',"2026-12-29").error,"future");

eq("search garole",C.searchTypes("garole","all").length,1);
eq("search bangla",C.searchTypes("গারোল","all").length,1);
eq("filter native",C.searchTypes("","native").length,4);
eq("filter not",C.searchTypes("","not").length,4);
eq("filter cross",C.searchTypes("","cross").length,1);
eq("search no match",C.searchTypes("zzzz","all").length,0);
eq("bn digits",C.toBnDigits("2026"),"২০২৬");
eq("bn digits mixed",C.toBnDigits("a1b2"),"a১b২");

console.log(`\n${pass}/${pass+fail} unit tests passed`);
process.exit(fail?1:0);
