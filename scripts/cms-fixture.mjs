import http from 'node:http';
import { Buffer } from 'node:buffer';
const api='http://127.0.0.1:4571';
const image={src:api+'/api/v1/media/asset-1',alt:'Fixture diagram',isHero:true};
const base={id:'sample-1',slug:'poly-event',state:'published',verification:'VERIFIED',institution:'polytechnic',kind:'event',title:'Synthetic Polytechnic Event',summary:'Approved sample event',body:['Sample text','<script>alert("not javascript")</script>'],eventDate:'2026-12-01',publishedAt:'2026-12-02T00:00:00Z',updatedAt:'2026-12-02T00:00:00Z',images:[image,{src:'https://example.invalid/evil.png',alt:'External raw evidence'}],sources:[{label:'Source',url:'javascript:alert(1)',note:'PRIVATE EVIDENCE'}],reviewNote:'PRIVATE REVIEW'};
const todayIST=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const notice={id:'notice-1',slug:'fixture-circular',state:'published',verification:'VERIFIED',institution:'polytechnic',kind:'circular',title:'Synthetic Circular',summary:'A sample public circular',body:['Fixture circular body'],publishedAt:'2026-12-02T00:00:00Z',updatedAt:'2026-12-02T00:00:00Z',endsAt:todayIST,attachments:[{src:api+'/api/v1/media/asset-2',name:'Sample circular',mimeType:'application/pdf'},{src:api+'/api/v1/media/asset-1',name:'Sample image circular',mimeType:'image/png'},{src:api+'/api/v1/media/asset-3',name:'Private unsupported file',mimeType:'application/octet-stream'}]};
const sharedEvent={...base,id:'shared-event',slug:'shared-event',institution:'group',distribution:'shared',title:'Shared event across all websites'};
const sharedNotice={...notice,id:'shared-notice',slug:'shared-notice',institution:'group',distribution:'shared',title:'Shared notice across all websites'};
const person={state:'published',verification:'VERIFIED',id:'person-1',institution:'polytechnic',role:'Principal',name:'Synthetic Principal',message:['Sample message'],photo:image};
const trust={state:'published',verification:'VERIFIED',id:'trust-1',institution:'group',role:'Chairman',name:'Synthetic Trust Chair',displayOrder:1};
let mode='published';
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+XcMIAAAAASUVORK5CYII=','base64');
http.createServer((req,res)=>{
 const u=new URL(req.url,api);
 if (u.pathname.startsWith('/mode/')) {mode=u.pathname.split('/').at(-1);res.end(mode);return;}
 if (u.pathname==='/api/v1/media/asset-1') {res.writeHead(200,{'Content-Type':'image/png'});res.end(png);return;}
 if (mode==='outage') {res.writeHead(503);res.end();return;}
 if (mode==='auth') {res.writeHead(401);res.end();return;}
 const send=(body,status=200)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(body));};
 const current=mode==='edited'?{...base,title:'Edited Polytechnic Event',updatedAt:'2026-12-03T00:00:00Z'}:base;
 if (u.pathname==='/api/v1/articles/poly-event') {
   if (mode==='withdrawn')return send({},404);
   return send({item:current});
 }
 if (u.pathname==='/api/v1/articles/school-story')return send({item:{...base,slug:'school-story',institution:'school',title:'Private wrong institution'}});
 if (u.pathname==='/api/v1/articles/draft-story')return send({item:{...base,slug:'draft-story',state:'draft',title:'Private draft'}});
 if (u.pathname==='/api/v1/articles/shared-event')return mode==='withdrawn'?send({},404):send({item:sharedEvent});
 if (u.pathname==='/api/v1/notices/shared-notice')return mode==='withdrawn'?send({},404):send({item:sharedNotice});
 if (u.pathname==='/api/v1/articles/group-only')return send({item:{...sharedEvent,slug:'group-only',distribution:'single'}});
 if (u.pathname==='/api/v1/notices/expired-circular')return send({item:{...notice,id:'expired-notice',slug:'expired-circular',endsAt:'2020-01-01',title:'Expired circular'}});
 if (u.pathname==='/api/v1/notices/fixture-circular')return mode==='withdrawn'?send({},404):send({item:notice});
 let records;
 if(u.pathname==='/api/v1/articles')records=mode==='withdrawn'?[]:[current,...(u.searchParams.get('includeShared')==='1'?[sharedEvent]:[]),{...base,id:'draft-1',state:'draft',title:'Private draft'},{...base,institution:'school',id:'wrong',title:'Private wrong institution'}];
 if(u.pathname==='/api/v1/notices')records=mode==='withdrawn'?[]:[notice,{...notice,id:'expired-notice',slug:'expired-circular',endsAt:'2020-01-01',title:'Expired circular'},...(u.searchParams.get('includeShared')==='1'?[sharedNotice]:[])];
 if(u.pathname==='/api/v1/leadership')records=mode==='withdrawn'?[]:(u.searchParams.get('institution')==='group'?[trust]:[person,{...person,id:'past',name:'Outgoing fixture principal',activeTo:'2020-01-01'}]);
 if (!records)return send({},404);
 return send({items:records,total:records.length,limit:100,offset:0});
}).listen(4571,'127.0.0.1',()=>console.log('Fixture ready'));
