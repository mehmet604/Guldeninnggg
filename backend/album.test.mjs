import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const source=readFileSync(new URL('../album.js',import.meta.url),'utf8');
const jpeg='data:image/jpeg;base64,/9j/2Q==';
function fixture(){
 const db=new Map(),nodes=[],calls=[];
 const store={add:r=>db.set(r.id,structuredClone(r)),put:r=>db.set(r.id,structuredClone(r)),get:id=>{
   const q={result:structuredClone(db.get(id))};queueMicrotask(()=>q.onsuccess?.());return q;
 },getAll:()=>({result:structuredClone([...db.values()])})};
 const indexedDB={open(){
   const req={result:{close(){},transaction(){const tx={objectStore:()=>store};setImmediate(()=>tx.oncomplete());return tx}}};
   queueMicrotask(()=>req.onsuccess());return req;
 }};
 function el(tag,textContent){
   const n={tag,textContent,children:[],value:'',append(...a){this.children.push(...a);this.lastElementChild=a.at(-1)},setAttribute(){},replaceChildren(){this.children=[]},scrollIntoView(){},focus(){}};
   nodes.push(n);return n;
 }
 const context={indexedDB,crypto,TextEncoder,TextDecoder,Blob,AbortController,setTimeout,clearTimeout,btoa,el,panel:()=>Object.assign(el('div'),{isConnected:true}),
   btn:(txt,act)=>Object.assign(el('button',txt),{onclick:act}),teachers:[['Canım ben']],settings:{teacher:0},rememberedCode:()=>false,writeCode(){},readCode:()=>'a'.repeat(26),CHAT_DEFAULT_ENDPOINT:'https://example.test',Image:class{async decode(){}},
   fetch:async(url,opt)=>{calls.push([url,JSON.parse(opt.body)]);return Response.json(url.endsWith('/chat')?{reply:'Kaseyi elle şekillendir.'}:{image:'/9j/2Q=='})}};
 const api=runInNewContext(source.replace('return {list,saveButton,fromPhoto};','return {list,saveButton,open,read,add,all,save,clean,pack,unpack};')+';album',context);
 return {api,calls,nodes,click:t=>nodes.filter(n=>n.textContent===t).at(-1).onclick()};
}
test('local save, reopen, recipe reuse and alternative',async()=>{
 const {api,calls,click}=fixture();
 const r=await api.add(jpeg,'Kase');await api.open(r.id);
 assert.equal(calls.length,0);
 await click('Bunu nasıl yaparım?');await click('Bunu nasıl yaparım?');
 assert.equal(calls.length,1);assert.equal(calls[0][1].messages[0].image,jpeg);
 await click('Benim tarzıma uyarla');
 assert.equal(calls.length,3);assert.equal(calls[2][1].detail,'Kaseyi elle şekillendir.');
 const saved=await api.read(r.id);
 assert.equal(saved.recipe,'Kaseyi elle şekillendir.');assert.equal(saved.alt,jpeg);
});
test('stale writer cannot overwrite a newer entry',async()=>{
 const {api}=fixture();const r=await api.add(jpeg,'A');const old=await api.read(r.id);
 r.name='B';await api.save(r);await assert.rejects(api.save(old),/conflict/);assert.equal((await api.read(r.id)).name,'B');
});
test('protected backup round trip and wrong password',async()=>{
 const {api}=fixture();const r=await api.add(jpeg,'Tohum');
 const file=await api.pack([{...r,token:'secret'}],'demo-password');
 assert.ok(!(await file.text()).includes('Tohum'));
 const [back]=await api.unpack(file,'demo-password');
 assert.equal(back.name,r.name);assert.equal(back.image,jpeg);assert.equal(back.token,undefined);
 await assert.rejects(api.unpack(file,'wrong-password'));
 assert.throws(()=>api.clean({...r,image:'https://example.com/image.jpg'}));
});
test('generated image and instructions saved together',async()=>{
 const {api,click}=fixture();
 api.saveButton({append(){}},{src:jpeg},'Vazo','Fitille yap');
 await click('♡ İlham Aldıklarıma kaydet');
 const [r]=await api.all();assert.equal(r.recipe,'Fitille yap');assert.equal(r.image,jpeg);
});
test('app and offline shell include album',()=>{
 const get=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
 for(const p of ['sw.js','index.html'])assert.match(get(p),/album.js\?v=171/);
 assert.match(get('app.js'),/İlham Aldıklarım/);
});
