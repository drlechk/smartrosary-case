import fs from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {chromium} from 'playwright';
import assert from 'node:assert/strict';

const base='https://drlechk.github.io/smartrosary-case/';
const landing='https://drlechk.github.io/smartrosary/';
const guides=fs.readFileSync('guide.txt','utf8').trim().split(/\r?\n\r?\n/).map(group=>{
  const [header,intro,service,...lines]=group.split(/\r?\n/);
  const t=header.split('|'),steps=lines.map(line=>line.split('|'));
  assert.equal(t.length,22);
  assert.deepEqual(steps.map(s=>s.length),[2,3,2,2,2,2,2,2]);
  return {code:t[0],name:t[1],t,intro,service,steps};
});
const out='dist/';
fs.rmSync(out,{force:true,recursive:true});
fs.mkdirSync(out+'pdf',{recursive:true});
for(const f of ['design','models','guide.js','style.css'])fs.cpSync(f,out+f,{recursive:true});
const codes=guides.map(g=>g.code);
const alternate=guides.map(g=>`<link rel="alternate" hreflang="${g.code}" href="${base}${g.code}.html">`).join('');
const image=(name,alt='')=>`<img src="design/${name}" alt="${alt}">`;
const screens=['Drucklage.png','Mari-Ansicht.png','Drucklage.png','pins.svg','pins.svg','pins.svg','pins.svg','open.png'];
const link=(file,label)=>`<a download href="models/${file}"><span>${label}</span><b>${file.split('.').pop().toUpperCase()} ↓</b></a>`;
function page({code,t,intro,service,steps},auto=false){
  const home=landing+(['it','la'].includes(code)?'en':code)+'.html';
  const options=guides.map(g=>`<option value="${g.code}" ${g.code===code?'selected':''}>${g.name}</option>`).join('');
  const pdf=`<a class="pdf" download href="pdf/smartrosary-case-${code}.pdf">${t[5]} ↓</a>`;
  const step=(s,i,print)=>`<article ${print?'':'class="step"'}><h3><span>${String(i+1).padStart(2,'0')}</span>${s[0]}</h3>
    ${i===1&&!print?`<div id="colours"><button>${t[10]}</button><button>${t[11]}</button></div>`:''}
    ${s.slice(1).map((text,j)=>`<p>${i===1&&print?`<strong>${t[10+j]} · </strong>`:''}${text}</p>`).join('')}</article>`;
  const help=`<aside><h3>${t[12]}</h3><p>${service}</p></aside>`;
  return `<!doctype html><html lang="${code}" data-site="case"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t[2]} · Smart Rosary</title><meta name="description" content="${intro}">
<link rel="canonical" href="${base}${code}.html">${alternate}<link rel="alternate" hreflang="x-default" href="${base}">
<link rel="icon" href="design/favicon.svg"><link rel="stylesheet" href="design/base.css"><link rel="stylesheet" href="style.css">
${auto?`<script>const languages=${JSON.stringify(codes)};const lang=[new URLSearchParams(location.search).get('lang'),...navigator.languages].map(x=>x?.split('-')[0]).find(x=>languages.includes(x))||'en';location.replace(lang+'.html'+location.hash)</script>`:''}
<script src="guide.js" defer></script></head><body>
<header class="sr-mast"><a href="${home}" class="sr-home">${image('favicon.svg')}Smart Rosary</a>
<nav><a href="#guide">${t[4]}</a><a href="#files">${t[3]}</a></nav>
<div class="sr-tools"><button id="sr-mode" aria-label="${t[19]}">☾</button><label for="lang">${t[18]}</label><select class="sr-language" id="lang">${options}</select></div></header>
<main><section class="intro sr-sky"><div><small>SMART ROSARY &nbsp; / &nbsp; 1.8 V2</small><h1>${t[2]}</h1><p>${intro}</p>
<div class="buttons"><a class="start" href="#guide">${t[4]} →</a>${pdf}</div></div>
<button id="preview" data-open="${t[20]}" data-close="${t[21]}">${image('case.png',t[2])}<span>${t[20]}</span></button></section>
<section id="guide"><div class="row"><h2>${t[4]}</h2><output id="counter"></output></div>
<div class="panel"><div id="track"></div><div class="layout"><div id="picture" aria-hidden="true">${screens.map(x=>image(x)).join('')}</div>
<div id="instructions" aria-live="polite">${steps.map((s,i)=>step(s,i,false)).join('')}
<div id="complete" hidden>${image('favicon.svg')}<h3>✓ ${t[8]}</h3>${pdf}</div>
<div class="buttons"><button id="back">← ${t[6]}</button><button class="primary" id="next" data-next="${t[7]}" data-done="${t[8]}" data-reset="${t[9]}">${t[7]} →</button></div></div></div></div></section>
<section id="files"><h2>${t[3]}</h2><div class="files">${link('Reiseetui.3mf',t[17])}${link('Boden.stl',t[13])}${link('Deckel.stl',t[14])}${link('Lasche.stl',t[15]+' · Ø 2.15 mm')}</div>
<details><summary>${t[11]} · ${t[14]} + ${t[16]}</summary><p>${steps[1][2]}</p><div class="files">${link('Deckel-Grundkoerper.stl',t[14]+' − '+t[16])}${link('Mari-Logo.stl',t[16])}${link('Deckel-Bambu.3mf','Bambu Lab A1 · PETG')}</div></details>
${help}</section></main>
<footer><a href="${home}">Smart Rosary</a>${pdf}<a href="https://github.com/drlechk/smartrosary-case">GitHub</a></footer>
<div id="print">${[0,1].map(n=>`<section class="sheet"><div class="printhead">${image('favicon.svg')} Smart Rosary · Waveshare AMOLED 1.8 V2 <b>0${n+1} / 02</b></div>
<h1>${n?t[4]:t[2]}</h1>
<div class="figures">${n?image('pins.svg')+image('open.png'):image('case.png')+image('Drucklage.png')}</div>
${steps.slice(n*4,n*4+4).map((s,i)=>step(s,i+n*4,true)).join('')}
${n?help:`<p class="list">Boden.stl &nbsp; · &nbsp; Deckel.stl &nbsp; · &nbsp; Lasche.stl &nbsp; / &nbsp; Reiseetui.3mf</p>`}
<a class="source" href="${base}${code}.html#files">${base}${code}.html#files</a></section>`).join('')}</div>
</body></html>`;
}
fs.writeFileSync(out+'index.html',page(guides.find(g=>g.code==='en'),true));
const browser=await chromium.launch();
try {
  const tab=await browser.newPage();
  await tab.emulateMedia({media:'print'});
  for(const g of guides) {
    const file=out+g.code+'.html';
    fs.writeFileSync(file,page(g));
    await tab.goto(pathToFileURL(resolve(file)).href);
    await tab.evaluate(()=>document.fonts.ready);
    assert.ok(await tab.locator('.sheet').evaluateAll(s=>s.every(el=>el.scrollHeight<=el.clientHeight+1)),g.code+' overflow');
    await tab.pdf({path:out+'pdf/smartrosary-case-'+g.code+'.pdf',preferCSSPageSize:true,printBackground:true,tagged:true});
    console.log(g.code,'✓');
  }
} finally { await browser.close(); }
