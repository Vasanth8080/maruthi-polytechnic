import assert from 'node:assert/strict';
import { parseDirectory, formatValue, linkValue, endpointFor, readDirectory, startContactDirectory } from '../src/lib/contact-directory.mjs';
const response = items => ({version:1,ready:true,items});
const general = value => ({key:'group-general',institution:'group',label:'General enquiries',channel:'phone',value});
const endpoint = endpointFor('https://example.test');
const cache = new Map();
const storage = {getItem:k=>cache.get(k),setItem:(k,v)=>cache.set(k,v),removeItem:k=>cache.delete(k)};
const fetcher = payload => async () => ({ok:true,json:async()=>payload});
const failed = async () => {throw new Error('network')};
assert.equal(endpoint,'https://example.test/api/v1/contacts');
assert.throws(()=>endpointFor('https://user:pw@example.test'));
assert.throws(()=>parseDirectory({version:1,ready:false,items:[]}));
assert.throws(()=>parseDirectory(response([general('javascript:alert(1)')])));
assert.throws(()=>parseDirectory(response([general('+919000000001'),general('+919000000002')])));
const first = await readDirectory(endpoint,fetcher(response([general('+919000000001')])),storage);
assert.equal(formatValue(first['group-general']),'+91 90000 00001');
assert.equal(linkValue(first['group-general'],'whatsapp','?text=Hello'),'https://wa.me/919000000001?text=Hello');
assert.equal(linkValue(first['group-general'],'phone'),'tel:+919000000001');
const second = await readDirectory(endpoint,fetcher(response([general('+919000000002')])),storage);
assert.equal(linkValue(second['group-general'],'phone'),'tel:+919000000002');
assert.deepEqual(await readDirectory(endpoint,failed,storage),second);
assert.deepEqual(await readDirectory(endpoint,fetcher({version:1,ready:false,items:[]}),storage),second);
assert.deepEqual(await readDirectory(endpoint,fetcher(response([])),storage),{});
assert.deepEqual(await readDirectory(endpoint,failed,storage),{});
const cleanStorage = {getItem:()=>null};
assert.deepEqual(await readDirectory(endpoint,failed,cleanStorage),{});
console.log('Contacts: strict payload, ready gate, live update, WA prefill, cached failure and authoritative withdrawal verified.');

/** Minimal DOM fixture tests production updater without a site rebuild. */
class FixtureElement {
  constructor(key, text = '', href = '') {
    this.dataset = {contactKey:key}; this.hidden = false; this.href = href;
    this.textNode = {textContent:text,parentElement:{closest:()=>this}};
  }
  getAttribute() { return this.href; }
  setAttribute(_name,value) { this.href = value; }
  removeAttribute() { this.href = ''; }
}
const anchor = new FixtureElement('group-general','+91 98438 08104','tel:+919843808104');
const waAnchor = new FixtureElement('group-general','WhatsApp','https://wa.me/919843808104?text=Hello%20there');
const button = {disabled:false}, notice = {hidden:true};
const form = {dataset:{contactForm:'group-general',wa:'919843808104'},hasAttribute:k=>k==='data-ask',querySelectorAll:()=>[button],querySelector:()=>notice};
let fixtureItems = response([general('+919000000003')]), fixtureRefresh;
const fixtureDoc = {
  documentElement:{dataset:{contactDirectory:'enabled',contactOrigin:'https://example.test'}},hidden:false,
  querySelectorAll:s=>s.startsWith('form')?[form]:[anchor,waAnchor],
  createTreeWalker:el=>{let done=false;return {currentNode:el.textNode,nextNode:()=>!done&&(done=true)}},
  addEventListener:()=>{},
};
const fixtureWin = {
  HTMLAnchorElement:FixtureElement, NodeFilter:{SHOW_TEXT:4},localStorage:storage,
  fetch:async()=>({ok:true,json:async()=>fixtureItems}),
  setInterval:fn=>{fixtureRefresh=fn;},
};
startContactDirectory(fixtureDoc,fixtureWin);
assert.equal(anchor.href,''); assert.equal(button.disabled,true);
await new Promise(resolve=>setTimeout(resolve,0));
assert.equal(anchor.href,'tel:+919000000003'); assert.equal(anchor.textNode.textContent,'+91 90000 00003');
assert.equal(waAnchor.href,'https://wa.me/919000000003?text=Hello%20there'); assert.equal(form.dataset.wa,'919000000003');
fixtureItems=response([general('+919000000004')]); fixtureRefresh(); await new Promise(resolve=>setTimeout(resolve,0));
assert.equal(anchor.href,'tel:+919000000004'); assert.equal(form.dataset.wa,'919000000004');
fixtureItems=response([]); fixtureRefresh(); await new Promise(resolve=>setTimeout(resolve,0));
assert.equal(anchor.href,''); assert.equal(anchor.hidden,true); assert.equal(anchor.textNode.textContent,''); assert.equal(form.dataset.wa,''); assert.equal(button.disabled,true);
console.log('Live updater: label, telephone, WhatsApp prefill, form route, and withdrawal updated in one fixture without rebuild.');

const quotaCache = new Map();
let failWrites = false;
const quotaStorage = {getItem:k=>quotaCache.get(k),removeItem:k=>quotaCache.delete(k),setItem:(k,v)=>{if(failWrites) throw new Error('quota');quotaCache.set(k,v)}};
const memory = new Map();
await readDirectory(endpoint,fetcher(response([general('+919000000008')])),quotaStorage,memory);
failWrites = true;
assert.deepEqual(await readDirectory(endpoint,fetcher(response([])),quotaStorage,memory),{});
assert.equal(quotaCache.size,0);
assert.deepEqual(await readDirectory(endpoint,failed,quotaStorage,new Map()),{});
const blocked = {getItem:()=>{throw new Error('blocked')},setItem:()=>{throw new Error('blocked')},removeItem:()=>{throw new Error('blocked')}};
const pageMemory = new Map();
const approved = await readDirectory(endpoint,fetcher(response([general('+919000000009')])),blocked,pageMemory);
assert.deepEqual(await readDirectory(endpoint,failed,blocked,pageMemory),approved);
await readDirectory(endpoint,fetcher(response([])),blocked,pageMemory);
assert.deepEqual(await readDirectory(endpoint,failed,blocked,pageMemory),{});
console.log('Blocked storage and quota failure after withdrawal cannot revive cached contacts.');
