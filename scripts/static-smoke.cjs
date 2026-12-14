const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const os=require('node:os');
const path=require('node:path');
const {spawn}=require('node:child_process');
const {chromium}=require('@playwright/test');
(async()=>{const root=await fs.mkdtemp(path.join(os.tmpdir(),'scholars-smoke-'));await fs.cp('out',path.join(root,'scholars'),{recursive:true});const server=spawn('python3',['-m','http.server','3000','--bind','127.0.0.1','--directory',root],{stdio:'ignore'});let browser;
try{for(let i=0;i<60;i++){try{if((await fetch('http://127.0.0.1:3000/scholars/')).ok)break;}catch{}await new Promise(r=>setTimeout(r,500));}
browser=await chromium.launch({headless:true});const page=await browser.newPage(),errors=[];let js=0;
page.on('pageerror',()=>errors.push('runtime error'));page.on('response',r=>{if(r.url().includes('/_next/')){if(r.status()>=400)errors.push('asset load failure');if(r.url().endsWith('.js'))js++;}});
const response=await page.goto('http://127.0.0.1:3000/scholars/');assert.equal(response.status(),200);await page.locator('h1').first().waitFor();assert.ok((await page.locator('body').innerText()).length>100);await page.waitForLoadState('networkidle');assert.ok(js>0);assert.deepEqual(errors,[]);console.log('PASS: exported page, base-path assets and browser hydration');
}finally{if(browser)await browser.close();server.kill('SIGTERM');await fs.rm(root,{recursive:true,force:true});}})().catch(()=>{console.error('Static site regression failed');process.exitCode=1;});
