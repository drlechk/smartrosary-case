import {test} from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

const codes=['de','en','es','fr','it','la','pl','pt'];
const url=(f:string)=>pathToFileURL(resolve('dist',f)).href;
test('Eight complete guides, local downloads, both themes and print options',async t=>{
  const browser=await chromium.launch();
  t.after(()=>browser.close());
  const page=await browser.newPage({colorScheme:'light',reducedMotion:'reduce'});
  const errors:string[]=[];
  page.on('pageerror',e=>errors.push(e.message));
  for (const code of codes) {
    await page.goto(url(code+'.html'));
    await page.evaluate(()=>localStorage.removeItem('dashboard-theme'));
    await page.reload();
    assert.equal(await page.locator('html').getAttribute('lang'),code);
    assert.equal(await page.locator('#lang').inputValue(),code);
    const files=await page.locator('a[download]').evaluateAll(nodes=>nodes.map(a=>a.getAttribute('href')!));
    for(const file of files)assert.ok(fs.statSync(resolve('dist',file)).size>500);
    assert.equal(new Set(files.filter(f=>f.endsWith('.stl'))).size,5);
    const pdf='pdf/smartrosary-case-'+code+'.pdf';
    assert.ok(files.includes(pdf));
    const text=execFileSync('pdftotext',['dist/'+pdf,'-'],{encoding:'utf8'});
    assert.equal(text.split('\f').filter(s=>s.trim()).length,2);
    for(const word of ['Google','PETG','microSD','Lasche.stl','Bambu','2,15','42','33'])
      assert.ok(text.includes(word)||(word==='2,15'&&text.includes('2.15')),code+' '+word);
    await page.locator('#preview').click();
    assert.equal(await page.locator('#preview img').getAttribute('src'),'design/open.png');
    assert.equal(await page.locator('#preview canvas').count(),0);
    for(const width of [320,1280]){
      await page.setViewportSize({width,height:820});
      await page.locator('#sr-mode').click();
      for (const pose of ['case','open']) {
        await page.locator('#preview').click();
        assert.equal(await page.locator('#preview img').getAttribute('src'),'design/'+pose+'.png');
        for (const selector of ['#preview','#preview img']) {
          assert.equal(await page.locator(selector).evaluate(el=>getComputedStyle(el).backgroundColor),'rgba(0, 0, 0, 0)');
        }
      }
      for(let i=0;i<8;i++){
        assert.equal(await page.locator('.step:visible').count(),1);
        assert.equal(await page.locator('#track [aria-current=step]').textContent(),String(i+1));
        if (i===6) {
          const methods = page.locator('.step:visible p:visible');
          assert.equal(await methods.count(),2,code+' pin retention options');
          const glue = await methods.last().innerText();
          assert.ok(text.split('\f')[1]!.replace(/\s/g,'').includes(glue.replace(/\s/g,'')),code+' printed glue option');
        }
        if (i===5) {
          for (const [j,view] of ['align','insert','fold'].entries()) {
            await page.locator('#assembly button').nth(j).click();
            const image=page.locator('#picture img:visible');
            assert.equal(await image.getAttribute('src'),'design/'+view+'.png');
            await image.evaluate(el=>(el as HTMLImageElement).decode());
            assert.equal(await image.evaluate(el=>getComputedStyle(el).backgroundColor),
              width===320?'rgb(45, 65, 87)':'rgb(237, 240, 243)');
          }
        }
        if(i===1)await page.locator('#colours button').last().click();
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),code+' '+width+' '+i);
        await page.locator('#next').click();
      }
      assert.ok(await page.locator('#complete').isVisible());
      assert.equal(await page.locator('#complete *').count(),0);
      assert.ok(await page.evaluate(()=>document.querySelector('#back')!.getBoundingClientRect().top -
        document.querySelector('#complete')!.getBoundingClientRect().bottom >= 24));
      await page.locator('#next').click();
    }
  }
  await page.locator('#next').click();
  await page.locator('#colours button').last().click();
  await page.locator('#lang').selectOption('fr');
  await page.waitForURL(/fr\.html/);
  assert.equal(await page.locator('#track [aria-current=step]').textContent(),'2');
  assert.equal(await page.locator('#colours button').last().getAttribute('aria-pressed'),'true');
  await page.goto(url('index.html')+'?lang=it');
  await page.waitForURL(/it\.html/);
  assert.deepEqual(errors,[]);
});

test('Case motion follows the hinge, reverses in place and preserves static previews', async t => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ reducedMotion: 'no-preference' });
  page.setDefaultTimeout(5000);
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(url('de.html'));
  const button = page.locator('#preview');
  const img = button.locator('img');
  const layer = button.locator('canvas');
  await button.click();
  await layer.waitFor();
  assert.equal(await layer.getAttribute('aria-hidden'), 'true');
  await page.waitForTimeout(260);
  await button.click();
  await layer.waitFor({state:'detached'});
  assert.equal(await img.getAttribute('src'), 'design/case.png');
  assert.equal(await img.evaluate(el => getComputedStyle(el).opacity), '1');
  await button.press('Enter');
  await layer.waitFor();
  await layer.waitFor({state:'detached'});
  assert.equal(await img.getAttribute('src'), 'design/open.png');
  // A file:// preview may reuse a decoded sheet without a network request.
  await page.addInitScript(() => {
    const decode = HTMLImageElement.prototype.decode;
    HTMLImageElement.prototype.decode = function () {
      return this.src.endsWith('/case-motion.webp') ? Promise.reject(new Error('missing sheet')) : decode.call(this);
    };
  });
  await page.reload();
  await button.click();
  await page.waitForFunction(() => document.querySelector('#preview img')?.getAttribute('src') === 'design/open.png');
  assert.equal(await layer.count(), 0);
  assert.deepEqual(errors, []);
});
