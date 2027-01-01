import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
const root=fileURLToPath(new URL('..',import.meta.url));
const api='http://127.0.0.1:4571';
const base='http://127.0.0.1:4572';
const children=[];
function run(command,args,env={}) {
  const proc=spawn(command,args,{cwd:root,env:{...process.env,...env},stdio:['ignore','inherit','inherit']}); children.push(proc);return proc;
}
async function ready(url) { for(let i=0;i<100;i++){try{const res=await fetch(url);if(res.ok)return;}catch{};await delay(500);}throw new Error('Server not ready: '+url); }
async function html(url,status=200) {let r=await fetch(base+url);assert.equal(r.status,status,url);return await r.text();}
const mode=async m=>{assert.equal((await fetch(api+'/mode/'+m)).status,200)};
try {
 run('node',[root+'/scripts/cms-fixture.mjs']);
 run(root+'/node_modules/.bin/astro',['dev','--host','127.0.0.1','--port','4572','--ignore-lock'],{MARUTHI_CONTENT_API_URL:api});
 await ready(api+'/mode/published');
 await ready(base+'/news/');
 let page=await html('/news/');
 assert.match(page,/Synthetic Polytechnic Event/);assert.match(page,/Synthetic Circular/);
 assert.doesNotMatch(page,/Private draft|Private wrong institution|PRIVATE EVIDENCE|PRIVATE REVIEW|example.invalid/);
 let detail=await html('/news/poly-event/');
 assert.match(detail,/Synthetic Polytechnic Event/);assert.match(detail,/&lt;script&gt;/);assert.doesNotMatch(detail,/javascript:alert|PRIVATE REVIEW|PRIVATE EVIDENCE|example.invalid/);
 const circular=await html('/news/notices/fixture-circular/');assert.match(circular,/Sample circular \(Download PDF\)/);assert.match(circular,/Sample image circular \(View image\)/);assert.doesNotMatch(circular,/Private unsupported file/);assert.doesNotMatch(await html('/news/'),/Expired circular/);await html('/news/notices/expired-circular/',404);
 assert.match(await html('/about/leadership/'),/Synthetic Principal/);
 assert.match(await html('/about/leadership/'),/Synthetic Trust Chair/);
 assert.doesNotMatch(await html('/about/leadership/'),/Outgoing fixture principal/);
 assert.match(await html('/news/'),/Shared event across all websites/);assert.match(await html('/news/'),/Shared notice across all websites/);assert.match(await html('/news/shared-event/'),/https:\/\/maruthiinstitutions.org\/news\/shared-event\//);assert.match(await html('/news/notices/shared-notice/'),/https:\/\/maruthiinstitutions.org\/notices\/shared-notice\//);await html('/news/group-only/',404);
 const map=await html('/sitemap-news.xml');assert.doesNotMatch(map,/shared-event|shared-notice/);assert.match(map,/\/news\/poly-event\//);assert.match(map,/\/news\/notices\/fixture-circular\//);
 await html('/news/school-story/',404);await html('/news/draft-story/',404);await html('/news/unknown/',404);
 await mode('edited');assert.match(await html('/news/'),/Edited Polytechnic Event/);assert.match(await html('/news/poly-event/'),/Edited Polytechnic Event/);
 await mode('withdrawn');await html('/news/shared-event/',404);await html('/news/notices/shared-notice/',404);assert.doesNotMatch(await html('/news/'),/Synthetic Polytechnic Event|Edited Polytechnic Event|Synthetic Circular/);await html('/news/poly-event/',404);await html('/news/notices/fixture-circular/',404);assert.doesNotMatch(await html('/sitemap-news.xml'),/poly-event|fixture-circular/);assert.doesNotMatch(await html('/about/leadership/'),/Synthetic Principal|Synthetic Trust Chair/);
 for(const m of ['outage','auth']){await mode(m);assert.doesNotMatch(await html('/news/',503),/Synthetic Polytechnic Event/);await html('/news/poly-event/',503);await html('/news/notices/fixture-circular/',503);await html('/about/leadership/',503);await html('/sitemap-news.xml',503);}
 console.log('Publish/edit/withdraw/scope/draft/outage/auth/sitemap checks passed');
 const disabled='http://127.0.0.1:4573';
 run(root+'/node_modules/.bin/astro',['dev','--host','127.0.0.1','--port','4573','--ignore-lock'],{MARUTHI_CONTENT_API_URL:''});
 await ready(disabled+'/news/');
 let r=await fetch(disabled+'/news/');assert.equal(r.status,200);assert.match(await r.text(),/Maruthi Institutions news page/);
 r=await fetch(disabled+'/about/leadership/');assert.equal(r.status,200);assert.match(await r.text(),/College leadership and the Trust/);
 r=await fetch(disabled+'/news/poly-event/');assert.equal(r.status,404);
 console.log('No-env existing leadership and new group news link verified');
} finally { for(const child of children)child.kill('SIGTERM'); }
