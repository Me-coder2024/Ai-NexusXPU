import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'msedge',headless:true});
const page=await browser.newPage({viewport:{width:390,height:844}});
const origin='https://ainexuspu.vercel.app';
const faults=[];page.on('pageerror',e=>faults.push(e.message));
for(const role of ['admin','core-team','faculty','student']){
 await page.goto(`${origin}/preview?role=${role}`);await page.locator('.role-hero').waitFor();
 const card=page.getByRole('region',{name:'Interview and club updates'});
 assert.equal(await card.count(),role==='student'?1:0,`${role} social card visibility`);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,`${role} mobile width`);
 console.log(`${role}: live role dashboard and mobile layout OK`);
}
for(const path of ['/apply','/login']){const response=await page.goto(origin+path);assert.equal(response.status(),200);console.log(`${path}: HTTP 200`)}
const privateResponse=await page.request.get(origin+'/api/operations?view=users');assert.equal(privateResponse.status(),401);console.log('Private operations require login');
assert.deepEqual(faults,[]);await browser.close();
