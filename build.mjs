import { mkdirSync, writeFileSync, copyFileSync } from "node:fs";
import { tools, money } from "./tools.mjs";
const web = process.argv.includes("--web"),
  base = "https://www.genvorex.com/tools",
  repo = "https://github.com/aliahmad-ai/genvorex-tools";
const link = (id) =>
  web ? "/tools" + (id ? "/" + id : "") : (id || "index") + ".html";
const icons = {
  coins:
    "M4 7a8 4 0 1 0 16 0a8 4 0 1 0 -16 0M4 7v10a8 4 0 0 0 16 0V7M4 12a8 4 0 0 0 16 0",
  spark: "M10 3Q10 12 2 13Q10 14 10 22Q11 14 19 13Q11 12 10 3ZM19 2v6m-3-3h6",
  code: "M7 6l-5 6 5 6m10-12 5 6-5 6M14 3l-4 18",
  trend: "M2 18l7-7 4 4 9-10m-7 0h7v7",
  search: "M18 10a7.5 7.5 0 1 1 -15 0a7.5 7.5 0 1 1 15 0M16 16l6 6",
  compare: "M3 7h17l-4-4M21 17H4l4 4",
  flow: "M3 3h7v7H3zM14 14h7v7h-7zM6 10v5q0 3 3 3h5",
  chat: "M4 4h16q2 0 2 2v10q0 2-2 2H9l-6 4V6q0-2 1-2M8 10h9M8 14h5",
  arrow: "M5 19 19 5M5 5h14v14",
  back: "M20 12H4l7-7M4 12l7 7",
  mark: "M21 12a9 9 0 1 1-3-7M21 12h-8",
};
const icon = (k) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[k]}"/></svg>`;
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
mkdirSync("dist", { recursive: true });
copyFileSync("style.css", "dist/style.css");
function write(id, title, description, html, js) {
  const canonical = base + (id ? "/" + id : "");
  writeFileSync(
    "dist/" + (id || "index") + ".html",
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="connect-src 'none';object-src 'none';form-action 'none';base-uri 'none'"><title>${title} | Genvorex Tools</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${canonical}"><link rel="stylesheet" href="${web ? "/tools/" : ""}style.css"><link rel="icon" href="data:,"></head><body>
<header><nav><a class="brand" href="${link()}">${icon("mark")}Genvorex <span>Tools</span></a><a class="source" href="${repo}">${icon("code")} Source code</a></nav></header>
<main>${html}</main><footer><span>Built by <a href="https://www.genvorex.com/">Genvorex AI</a></span><a href="${repo}/blob/main/LICENSE">MIT license ${icon("arrow")}</a></footer>
<script>${js}</script></body></html>`,
  );
}
const intro =
  "Estimate AI costs, plan a workflow or format JSON. Everything runs in your browser.";
write(
  "",
  "Free AI calculators and developer tools",
  intro,
  `
<section class="hero"><div><strong><i></i> OPEN SOURCE</strong><h1>Small tools. <em>Zero setup.</em></h1><p>${intro}</p></div>
<div class="art" aria-hidden="true"><b></b><b></b><b>${icon("code")}</b></div></section>
<div class="filters" role="group" aria-label="Filter tools">${["All tools", "Costs", "Writing", "Developer"].map((v, i) => `<button aria-pressed="${!i}">${v}</button>`).join("")}</div>
<section aria-label="Tools" class="grid">${tools.map(([id, name, group, ic, desc]) => `<a data-group="${group}" class="tile" href="${link(id)}"><div class="top"><span class="badge">${icon(ic)}</span>${icon("arrow")}</div><h2>${name}</h2><p>${desc}</p></a>`).join("")}</section>`,
  `const buttons=document.querySelectorAll('button')
buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',String(b===x)));document.querySelectorAll('.tile').forEach(a=>a.hidden=i!==0&&a.dataset.group!==b.textContent)})`,
);
for (const [id, name, group, ic, desc, fields, calculate, hint] of tools) {
  const box = fields
    .map(([label, v, area]) => {
      const numeric = typeof v === "number";
      return `<label>${label}${area ? `<textarea spellcheck="false" maxlength="20000">${esc(v)}</textarea>` : `<input ${numeric ? 'type="number" min="0" step="' + (/tokens|Chats/.test(label) ? "1" : "any") + '"' : 'maxlength="500"'} value="${esc(v)}">`}</label>`;
    })
    .join("");
  write(
    id,
    name,
    desc,
    `<a class="back" href="${link()}">${icon("back")} All tools</a><section class="tool"><span class="badge">${icon(ic)}</span><h1>${name}</h1><p>${desc}</p>
<div class="work"><form autocomplete="off"><div class="top"><strong>INPUT</strong><button type="reset">Reset example</button></div>${box}</form>
<section class="result"><div class="top"><strong>RESULT</strong><button id="copy">Copy result</button></div><pre aria-live="polite"></pre><small>${hint}</small></section></div><p class="note">Local only · Your input stays in this tab.</p></section>`,
    `const calculate=${calculate},money=${money},out=document.querySelector('pre'),form=document.querySelector('form'),copy=document.querySelector('#copy')
function update(){
copy.textContent='Copy result'
try{
const vals=Array.from(form.querySelectorAll('input,textarea'),e=>{
if(!e.value.trim()||!e.validity.valid)throw Error('Check '+e.parentNode.firstChild.textContent+'.')
return e.type==='number'?e.valueAsNumber:e.value.trim()
})
out.textContent=calculate(vals,money);out.className='';copy.disabled=false
}catch(error){out.textContent=error.message;out.className='error';copy.disabled=true}
}
form.oninput=update;form.onreset=()=>setTimeout(update);form.onsubmit=e=>e.preventDefault()
copy.onclick=async()=>{try{await navigator.clipboard.writeText(out.textContent);copy.textContent='Copied!'}catch{const s=getSelection();s.selectAllChildren(out);copy.textContent='Select and copy'}}
update()`,
  );
}
