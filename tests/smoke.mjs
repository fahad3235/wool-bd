import { spawn } from "node:child_process"; import fs from "node:fs"; import os from "node:os"; import path from "node:path";
const shell = fs.readdirSync(path.join(os.homedir(), ".cache/ms-playwright")).find((d) => d.startsWith("chromium_headless_shell"));
const bin = path.join(os.homedir(), ".cache/ms-playwright", shell, "chrome-linux", "headless_shell");
const url = "file://" + path.resolve("index.html"); let pass = 0, fail = 0;
const check = (n, ok) => { ok ? pass++ : fail++; console.log(ok ? "ok" : "FAIL", n); };
for (const width of [1280, 390]) {
  const port = width === 1280 ? 9993 : 9994;
  const chrome = spawn(bin, ["--headless", "--no-sandbox", "--disable-gpu", `--remote-debugging-port=${port}`, "about:blank"], { stdio: "ignore" });
  try {
    let targets; for (let i = 0; i < 50; i++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await new Promise((r) => setTimeout(r, 200)); } }
    const ws = new WebSocket(targets[0].webSocketDebuggerUrl); await new Promise((r) => ws.onopen = r);
    let id = 0; const pending = new Map(), errors = [], net = [];
    ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
      if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.text);
      if (m.method === "Network.requestWillBeSent" && /^https?:/.test(m.params.request.url)) net.push(m.params.request.url); };
    const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
    await send("Runtime.enable"); await send("Network.enable"); await send("Page.enable");
    await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 500 });
    await send("Page.navigate", { url }); await new Promise((r) => setTimeout(r, 700));
    const ev = async (expr) => { const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true }); return r.result?.result?.value; };
    await ev(`localStorage.clear();location.reload()`); await new Promise((r) => setTimeout(r, 500));
    check(`${width} title`, await ev(`document.title.includes("Wool BD")`));
    check(`${width} 6 tabs`, await ev(`document.querySelectorAll("#tabs button").length===6`));
    check(`${width} bangla visible`, await ev(`document.body.textContent.includes("পশম")`));
    check(`${width} 8 fact cards`, await ev(`document.querySelectorAll("#facts .card").length===8`));
    check(`${width} flock stat shown`, await ev(`document.getElementById("facts").textContent.includes("40.60")`));
    check(`${width} no overflow`, await ev(`document.documentElement.scrollWidth<=${width}+1`));
    await ev(`document.querySelector('[data-tab="types"]').click()`);
    check(`${width} types 9 cards`, await ev(`document.querySelectorAll("#types .card").length===9`));
    await ev(`document.getElementById("typeSearch").value="garole";document.getElementById("typeSearch").dispatchEvent(new Event("input"))`);
    check(`${width} search narrows to 1`, await ev(`document.querySelectorAll("#types .card").length===1`));
    await ev(`document.getElementById("typeSearch").value="";document.getElementById("typeSearch").dispatchEvent(new Event("input"));document.getElementById("typeKind").value="not";document.getElementById("typeKind").dispatchEvent(new Event("change"))`);
    check(`${width} not-wool filter 4`, await ev(`document.querySelectorAll("#types .card").length===4`));
    await ev(`document.querySelector('[data-tab="planner"]').click();document.getElementById("planForm").requestSubmit()`);
    check(`${width} planner output`, await ev(`document.getElementById("planOut").textContent.includes("85.4")`));
    await ev(`document.querySelector('[data-tab="grader"]').click();document.getElementById("gradeForm").requestSubmit()`);
    check(`${width} grader garole range`, await ev(`document.getElementById("gradeOut").textContent.includes("Garole")`));
    await ev(`document.querySelector('[data-tab="log"]').click();document.getElementById("logDate").value="2026-12-20";document.getElementById("logSheep").value="20";document.getElementById("logKg").value="8.5";document.getElementById("logForm").requestSubmit()`);
    check(`${width} log persisted`, await ev(`JSON.parse(localStorage.getItem("woolbd:log")).length===1`));
    await ev(`document.getElementById("logDate").value="2099-01-01";document.getElementById("logSheep").value="20";document.getElementById("logKg").value="8.5";document.getElementById("logForm").requestSubmit()`);
    check(`${width} log future rejected`, await ev(`JSON.parse(localStorage.getItem("woolbd:log")).length===1&&document.getElementById("logMsg").textContent.length>0`));
    await ev(`document.querySelector('[data-tab="quiz"]').click()`);
    check(`${width} quiz first question`, await ev(`document.querySelectorAll(".quizOpt").length===3`));
    await ev(`document.getElementById("langToggle").click()`);
    check(`${width} bangla UI`, await ev(`document.getElementById("tagline").textContent.includes("বাংলাদেশে")`));
    check(`${width} no overflow bangla`, await ev(`document.documentElement.scrollWidth<=${width}+1`));
    check(`${width} zero network`, net.length === 0);
    check(`${width} zero page errors`, errors.length === 0);
    ws.close();
  } finally { chrome.kill(); }
}
console.log(`\n${pass}/${pass + fail} smoke checks passed`);
process.exit(fail ? 1 : 0);
