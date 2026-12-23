import fs from 'node:fs';
import {resolve,extname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {chromium} from 'playwright';
import assert from 'node:assert/strict';

import {build} from 'esbuild';
import {content, type Guide, type Step} from '../src/guides.js';

const base='https://drlechk.github.io/smartrosary-case/';
const landing='https://drlechk.github.io/smartrosary/';
const guides = Object.values(content);
const out='dist/';
fs.rmSync(out,{force:true,recursive:true});
fs.mkdirSync(out+'pdf',{recursive:true});
for(const f of ['design','models','style.css'])fs.cpSync(f,out+f,{
  recursive:true,
  filter:path=>!['design/pins.svg','design/Drucklage.png','design/Mari-Ansicht.png'].includes(path)
});
await build({
  entryPoints: ['src/main.ts'], bundle: true, format: 'iife', target: 'es2022',
  outfile: out + 'design/site.js'
});
const alternate=guides.map(g=>`<link rel="alternate" hreflang="${g.code}" href="${base}${g.code}.html">`).join('');
const image=(name:string,alt='')=>`<img src="design/${name}" alt="${alt}">`;
const screens=['parts','inlay','plate','bridge','hinge','align','secure','open'];
const assembly=['align','insert','fold'];
const link=(file:string,label:string)=>`<a download href="models/${file}"><span>${label}</span><b>${extname(file).slice(1).toUpperCase()} ↓</b></a>`;
function page({code,t,intro,service,steps}:Guide,auto=false){
  const home=landing+(['it','la'].includes(code)?'en':code)+'.html';
  const options=guides.map(g=>`<option value="${g.code}" ${g.code===code?'selected':''}>${g.t.name}</option>`).join('');
  const pdf=`<a class="pdf" download href="pdf/smartrosary-case-${code}.pdf">${t.pdf} ↓</a>`;
  const step=(s:Step,i:number,print:boolean)=>`<article ${print?'':'class="step"'}><h3><span>${String(i+1).padStart(2,'0')}</span>${s.title}</h3>
    ${i===1&&!print?`<div id="colours"><button>${t.mono}</button><button>${t.dual}</button></div>`:''}
    ${(s.alternative ? [s.body,s.alternative] : [s.body]).map((text,j)=>`<p>${i===1&&print?`<strong>${(j===0?t.mono:t.dual)} · </strong>`:''}${text}</p>`).join('')}</article>`;
  const help=`<aside><h3>${t.noPrinter}</h3><p>${service}</p></aside>`;
  return `<!doctype html><html lang="${code}" data-site="case"${auto?' data-auto':''}><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t.title} · Smart Rosary</title><meta name="description" content="${intro}">
<link rel="canonical" href="${base}${code}.html">${alternate}<link rel="alternate" hreflang="x-default" href="${base}">
<link rel="icon" href="design/favicon.svg"><link rel="stylesheet" href="design/base.css"><link rel="stylesheet" href="style.css">
<script src="design/site.js" defer></script></head><body>
<header class="sr-mast"><a href="${home}" class="sr-home">${image('favicon.svg')}Smart Rosary</a>
<nav><a href="#guide">${t.guide}</a><a href="#files">${t.files}</a></nav>
<div class="sr-tools"><button id="sr-mode" aria-label="${t.theme}">☾</button><label for="lang">${t.language}</label><select class="sr-language" id="lang">${options}</select></div></header>
<main><section class="intro sr-sky"><div><small>SMART ROSARY &nbsp; / &nbsp; 1.8 V2</small><h1>${t.title}</h1><p>${intro}</p>
<div class="buttons"><a class="start" href="#guide">${t.guide} →</a>${pdf}</div></div>
<button id="preview" data-open="${t.open}" data-close="${t.close}">${image('case.png',t.title)}<span>${t.open}</span></button></section>
<section id="guide"><div class="row"><h2>${t.guide}</h2><output id="counter"></output></div>
<div class="panel"><div id="track"></div><div class="layout"><div id="picture">
    ${screens.map((x,i)=>image(x+'.png',steps[i]!.title)).join('')}
    <div id="assembly" hidden>${assembly.map((view,i)=>`<button data-view="${view}">${i+1} · ${t.assembly[i]}</button>`).join('')}</div>
  </div>
<div id="instructions" aria-live="polite">${steps.map((s,i)=>step(s,i,false)).join('')}
<h3 id="complete" hidden>${t.done}</h3>
<div class="buttons"><button id="back">← ${t.back}</button><button class="primary" id="next" data-next="${t.next}" data-done="${t.done}" data-reset="${t.reset}">${t.next} →</button></div></div></div></div></section>
<section id="files"><h2>${t.files}</h2><div class="files">${link('Reiseetui.3mf',t.plate)}${link('Boden.stl',t.base)}${link('Deckel.stl',t.lid)}${link('Lasche.stl',t.latch+' · Ø 2.15 mm')}</div>
<details><summary>${t.dual} · ${t.lid} + ${t.logo}</summary><p>${steps[1].alternative}</p><div class="files">${link('Deckel-Grundkoerper.stl',t.lid+' − '+t.logo)}${link('Mari-Logo.stl',t.logo)}${link('Deckel-Bambu.3mf','Bambu Lab A1 · PETG')}</div></details>
${help}</section></main>
<footer><a href="${home}">Smart Rosary</a>${pdf}<a href="https://github.com/drlechk/smartrosary-case">GitHub</a></footer>
<div id="print">${[0,1].map(n=>`<section class="sheet"><div class="printhead">${image('favicon.svg')} Smart Rosary · Waveshare AMOLED 1.8 V2 <b>0${n+1} / 02</b></div>
<h1>${n?t.guide:t.title}</h1>
<div class="figures">${n?assembly.map((view,i)=>`<figure>${image(view+'.png',t.assembly[i])}<figcaption>06${'abc'[i]} · ${t.assembly[i]}</figcaption></figure>`).join(''):image('case.png')+image('plate.png')}</div>
${steps.slice(n*4,n*4+4).map((s,i)=>step(s,i+n*4,true)).join('')}
${n?help:`<p class="list">Boden.stl &nbsp; · &nbsp; Deckel.stl &nbsp; · &nbsp; Lasche.stl &nbsp; / &nbsp; Reiseetui.3mf</p>`}
<a class="source" href="${base}${code}.html#files">${base}${code}.html#files</a></section>`).join('')}</div>
</body></html>`;
}
fs.writeFileSync(out+'index.html',page(content.en,true));
const browser=await chromium.launch();
try {
  const tab=await browser.newPage();
  await tab.emulateMedia({media:'print',colorScheme:'light'});
  for(const g of guides) {
    const file=out+g.code+'.html';
    fs.writeFileSync(file,page(g));
    await tab.goto(pathToFileURL(resolve(file)).href);
    await tab.evaluate(()=>document.fonts.ready);
    assert.ok(await tab.locator('.sheet').evaluateAll(s=>s.every(el=>el.scrollHeight<=el.clientHeight+1 && el.querySelector("a")!.getBoundingClientRect().top > el.querySelector("a")!.previousElementSibling!.getBoundingClientRect().bottom)),g.code+' overflow');
    await tab.pdf({path:out+'pdf/smartrosary-case-'+g.code+'.pdf',preferCSSPageSize:true,printBackground:true,tagged:true});
    console.log(g.code,'✓');
  }
} finally { await browser.close(); }
