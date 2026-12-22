import { createRequire } from "module";
import fs from "fs";
import path from "path";

const require = createRequire(import.meta.url);
const WebSocket = require(path.resolve("node_modules/next/dist/compiled/ws"));

const OUT = path.resolve(".workbuddy-ai/shots");
fs.mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const targets = await (await fetch("http://127.0.0.1:9333/json")).json();
  const page = targets.find((t) => t.type === "page");
  const ws = new WebSocket(page.webSocketDebuggerUrl, { maxPayload: 512 * 1024 * 1024 });
  let id = 0;
  const pending = new Map();
  const events = [];
  ws.on("message", (data) => {
    const msg = JSON.parse(data.toString());
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(JSON.stringify(msg.error)));
      else resolve(msg.result);
    } else if (msg.method) {
      events.push(msg.method);
    }
  });
  await new Promise((res, rej) => {
    ws.on("open", res);
    ws.on("error", rej);
  });
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const mid = ++id;
      pending.set(mid, { resolve, reject });
      ws.send(JSON.stringify({ id: mid, method, params }));
    });

  await send("Page.enable");
  await send("Runtime.enable");
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send("Page.navigate", { url: "http://localhost:3000/" });
  await sleep(3500);

  // scroll step by step to trigger reveal + counters
  const height = await send("Runtime.evaluate", {
    expression: "document.documentElement.scrollHeight",
    returnByValue: true,
  });
  const total = height.result.value;
  console.log("page height", total);

  for (let y = 0; y < total; y += 450) {
    await send("Runtime.evaluate", {
      expression: `window.scrollTo({top:${y},behavior:'instant'})`,
    });
    await sleep(220);
  }
  await sleep(1200);
  await send("Runtime.evaluate", { expression: "window.scrollTo({top:0,behavior:'instant'})" });
  await sleep(800);

  const metrics = await send("Page.getLayoutMetrics");
  const cs = metrics.cssContentSize;
  const shot = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    clip: { x: 0, y: 0, width: 1440, height: Math.ceil(cs.height), scale: 1 },
  });
  const fullPath = path.join(OUT, "site-full.png");
  fs.writeFileSync(fullPath, Buffer.from(shot.data, "base64"));
  console.log("saved", fullPath, "height", cs.height);

  // viewport sections
  const sections = Math.ceil(cs.height / 900);
  for (let i = 0; i < sections; i++) {
    const y = i * 900;
    await send("Runtime.evaluate", { expression: `window.scrollTo({top:${y},behavior:'instant'})` });
    await sleep(350);
    const s = await send("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(path.join(OUT, `part-${String(i + 1).padStart(2, "0")}.png`), Buffer.from(s.data, "base64"));
  }
  console.log("parts", sections);
  ws.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
