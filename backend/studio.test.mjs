import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import worker,{UsageGate} from './worker.mjs';
const code='ü'.repeat(26),auth='Gulden '+Buffer.from(code).toString('base64');
const origin='https://mehmet604.github.io';
const data={mood:'Doğa',level:'orta',detail:'Yaprak vazo'};
function setup(){
 const gates=new Map();
 const env={ACCESS_CODE:code,OPENAI_API_KEY:'fake-only',USAGE_GATE:{idFromName:x=>x,get(name){
 if(!gates.has(name)){
 const db=new DatabaseSync(':memory:');
 const gate=new UsageGate({storage:{sql:{exec(q,...args){const rows=db.prepare(q).all(...args);return {toArray:()=>rows}}}}});
 gates.set(name,{fetch:url=>gate.fetch(new Request(url)),db});
 }
 return gates.get(name);
 }}};
 const send=(body=data,path='/image',headers={},method='POST')=>worker.fetch(new Request('https://example.org'+path,{method,headers:{Origin:origin,Authorization:auth,'Content-Type':'application/json',...headers},body:method==='POST'?JSON.stringify(body):undefined}),env);
 return {send,gates,env};
}
let calls=[];
globalThis.fetch=async(url,opt)=>{
 calls.push([url,JSON.parse(opt.body)]);
 return Response.json(url.endsWith('/responses')?{output:[{type:'message',content:[{type:'output_text',text:'Merhaba'}]}]}:{data:[{b64_json:'/9j/2Q=='}]});
};
for(const [name,args,status] of [
 ['origin',[data,'/image',{Origin:'https://example.org'}],403],
 ['auth',[data,'/image',{Authorization:'Bearer wrong'}],401],
 ['type',[data,'/image',{'Content-Type':'text/plain'}],415],
 ['OPTIONS',[data,'/image',{},'OPTIONS'],204],
 ['GET',[data,'/image',{},'GET'],405],
 ['route',[data,'/wrong'],404],
 ['model override',[{...data,model:'other'}],400],
 ['level',[{...data,level:'bad'}],400],
 ['length',[{...data,detail:'x'.repeat(401)}],400],
 ['body',[{...data,detail:'x'.repeat(5000)}],400]
])test(name,async()=>{const n=calls.length;assert.equal((await setup().send(...args)).status,status);assert.equal(calls.length,n)});
test('image, daily limit and independent chat',async()=>{
 const {send}=setup();const r=await send();
 assert.equal(r.headers.get('Cache-Control'),'no-store');
 assert.deepEqual(await r.json(),{image:'/9j/2Q=='});
 assert.equal(calls.at(-1)[1].n,1);
 assert.equal(JSON.stringify(calls).includes(code),false);
 for(let i=1;i<13;i++)assert.equal((await send()).status,200);
 assert.deepEqual(await Promise.all([send(),send(),send()].map(async p=>(await p).status)).then(a=>a.sort()),[200,200,429]);
 assert.deepEqual(await (await send({teacher:0,messages:[{role:'user',text:'Selam'}]},'/chat')).json(),{reply:'Merhaba'});
});
test('month',async()=>{const {send,gates}=setup();await send();gates.get('gulden-images-v1').db.exec('UPDATE counts SET n=149 WHERE length(period)=7');assert.equal((await send()).status,200);assert.equal((await send()).status,429)});
test('missing configuration',async()=>{const {send,env}=setup();delete env.OPENAI_API_KEY;assert.equal((await send()).status,503)});
test('provider failures stay private',async()=>{
 const original=globalThis.fetch;
 try{for(const response of [new Response('fake-only',{status:401}),Response.json({data:[{b64_json:'bad'}]}),null]){
 globalThis.fetch=async()=>{if(!response)throw Error('fake-only');return response};
 const r=await setup().send();assert.ok(r.status>=500);assert.ok(!(await r.text()).includes('fake-only'));
 }}finally{globalThis.fetch=original}
});
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
function studioFixture(){
 const source=readFileSync(new URL('../app.js',import.meta.url),'utf8');
 const nodes=[],requests=[];
 function el(tag,textContent){
 const node={tag,textContent,style:{},value:'',classList:{toggle(){}},append(){},setAttribute(){},replaceChildren(){},decode:async()=>{}};
 nodes.push(node);return node;
 }
 const context={requestAnimationFrame:fn=>fn(),el,panel:()=>el('div'),btn:(label,click)=>Object.assign(el('button',label),{click}),readCode:()=>code,rememberedCode:()=>false,writeCode(){},CHAT_DEFAULT_ENDPOINT:'https://example.org',AbortController,setTimeout,clearTimeout,btoa,TextEncoder,fetch:async(url,opt)=>{requests.push([url,opt]);return Response.json({image:'/9j/2Q=='})}};
 runInNewContext(source.slice(source.indexOf('function renderInspiration'),source.indexOf('function choose('))+';renderInspiration()',context);
 const button=nodes.find(n=>n.textContent==='Bir görsel oluştur');
 nodes.find(n=>n.tag==='textarea').value=data.detail;
 return {nodes,button,requests,context};
}
test('studio button sends only selections, blocks duplicate, supports download',async()=>{
 const {nodes,button,requests}=studioFixture();
 await Promise.all([button.click(),button.click()]);
 assert.equal(requests.length,1);assert.equal(requests[0][0],'https://example.org/image');
 assert.deepEqual(JSON.parse(requests[0][1].body),data);
 assert.equal(requests[0][1].headers.Authorization,auth);
 assert.equal(button.disabled,false);assert.equal(nodes.find(n=>n.tag==='a').download,'guldenish.jpg');
});

test('image provider errors use safe messages and never echo provider data',async t=>{
 for(const [status,expected] of [[400,/kabul/],[401,/kimliği/],[403,/iznini/],[404,/erişilemiyor/],[429,/bakiye/],[500,/tamamlayamadı/]]){
   const {send}=setup();
   const stub=t.mock.method(globalThis,'fetch',async()=>new Response('private-provider-data',{status}));
   const res=await send();
   stub.mock.restore();
   assert.equal(res.status,502);
   const body=await res.json();
   assert.match(body.error,expected);
   assert.doesNotMatch(JSON.stringify(body),/private-provider-data|fake-only/);
 }
});

test('concurrent image attempts cannot exceed daily allowance',async()=>{
 const {send}=setup();
 const results=await Promise.all(Array.from({length:55},()=>send()));
 assert.deepEqual(results.map(r=>r.status).sort(),[...Array(50).fill(200),...Array(5).fill(429)]);
});

test('quota storage failure stops before provider',async()=>{
 const {env,send}=setup();
 env.USAGE_GATE.get=()=>{throw Error('private')};
 const before=calls.length;
 const r=await send();
 assert.equal(r.status,503);
 assert.equal((await r.json()).error,'Görsel kotası kontrol edilemedi.');
 assert.equal(calls.length,before);
});
for(const [name,response,match] of [
 ['timeout',()=>{throw new DOMException('private','TimeoutError')},/zaman aşımı/],
 ['network',()=>{throw Error('private')},/bağlanılamadı/],
 ['bad JPEG',()=>Response.json({data:[{b64_json:'private'}]}),/JPEG/],
 ['provider billing',()=>Response.json({error:{code:'billing_hard_limit_reached',message:'private'}},{status:400}),/harcama/],
 ['unknown provider code',()=>Response.json({error:{code:'private',message:'private'}},{status:400}),/kabul/]
])test(name,async t=>{
 t.mock.method(globalThis,'fetch',async()=>response());
 const r=await setup().send();
 assert.ok(r.status>=500);
 const body=await r.text();
 assert.match(body,match);
 assert.doesNotMatch(body,/private|fake-only/);
});
test('studio displays quota storage error and enables retry without automatic resubmission',async()=>{
 const {nodes,button,context}=studioFixture();
 const {send,env}=setup();
 env.USAGE_GATE.get=()=>{throw Error('private')};
 let count=0;
 context.fetch=()=>{count++;return send()};
 await button.click();
 assert.ok(nodes.some(n=>n.textContent==='Görsel kotası kontrol edilemedi. (503)'));
 assert.equal(button.disabled,false);
 assert.equal(count,1);
});
test('studio handles non-JSON gateway error without rendering response body',async()=>{
 const {nodes,button,context}=studioFixture();
 context.fetch=async()=>new Response('private',{status:504});
 await button.click();
 assert.ok(nodes.some(n=>n.textContent==='Görsel servisi yanıt vermedi. (504)'));
 assert.equal(button.disabled,false);
});

test('image request works with the December 1 Worker redirect modes',async t=>{
 let mode;
 t.mock.method(globalThis,'fetch',async(url,options)=>{
   mode=options.redirect;
   if(mode==='error')throw new TypeError('unsupported redirect');
   return Response.json({data:[{b64_json:'/9j/2Q=='}]});
 });
 const res=await setup().send();
 assert.equal(mode,'manual');
 assert.equal(res.status,200);
});
for(const status of [301,302,303,307,308])test('image redirect blocked '+status,async t=>{
 const mock=t.mock.method(globalThis,'fetch',async()=>new Response('private',{status,headers:{Location:'https://example.invalid/private'}}));
 const res=await setup().send();
 assert.equal(mock.mock.callCount(),1);
 assert.equal(mock.mock.calls[0].arguments[0],'https://api.openai.com/v1/images/generations');
 assert.equal(mock.mock.calls[0].arguments[1].redirect,'manual');
 assert.equal(res.status,502);
 assert.equal((await res.json()).error,'Görsel servisinin yönlendirmesi güvenlik için engellendi.');
});


const trio=['Yaprak','Kıvrım','Dalga'].map(title=>({title,detail:title+' vazo',steps:'Şekillendir, kurut, sırla'}));
test('three cards, three automatic images, no duplication',async t=>{
 const {nodes,context}=studioFixture(),{send}=setup();
 const paths=[];
 context.fetch=(url,opt)=>{
   const path=new URL(url).pathname;
   paths.push(path);
   return send(JSON.parse(opt.body),path,opt.headers);
 };
 const prompts=[];
 t.mock.method(globalThis,'fetch',async(url,opt)=>{
   if(url.endsWith('/responses'))return Response.json({output:[{type:'message',content:[{type:'output_text',text:JSON.stringify({ideas:trio})}]}]});
   prompts.push(JSON.parse(opt.body).prompt);
   return Response.json({data:[{b64_json:'/9j/2Q=='}]});
 });
 const button=nodes.find(n=>n.textContent==='✧ Üç görsel ve tarif hazırla');
 await Promise.all([button.click(),button.click()]);
 assert.deepEqual(paths,['/chat','/image','/image','/image']);
 for(const idea of trio)assert.equal(prompts.filter(p=>p.includes(idea.detail)).length,1);
 assert.equal(nodes.filter(n=>n.download==='guldenish.jpg').length,3);
});
test('partial quota failure preserves two images and retries only one',async()=>{
 const {nodes,context}=studioFixture();let count=0;
 context.fetch=async url=>url.endsWith('/chat')?Response.json({reply:JSON.stringify({ideas:trio})}):++count===2?new Response(null,{status:429}):Response.json({image:'/9j/2Q=='});
 await nodes.find(n=>n.textContent==='✧ Üç görsel ve tarif hazırla').click();
 const retry=nodes.filter(n=>n.textContent==='Bu görseli tekrar dene'&&!n.hidden);
 assert.equal(retry.length,1);assert.equal(count,3);
 await retry[0].click();assert.equal(count,4);assert.ok(retry[0].hidden);
});
for(const reply of ['bozuk',JSON.stringify({ideas:trio.slice(1)}),JSON.stringify({ideas:trio.map(()=>trio[0])})]){
 test('invalid ideas fail safely '+reply.length,async()=>{
  const {nodes,context}=studioFixture();
  context.fetch=async()=>Response.json({reply});
  const button=nodes.find(n=>n.textContent==='✧ Üç görsel ve tarif hazırla');
  await button.click();
  assert.equal(button.disabled,false);
  assert.ok(!nodes.some(n=>n.textContent==='Bu eserin görselini üret'));
 });
}
test('chat limits stay at 30 daily and 300 monthly',async()=>{
 for(const [length,used] of [[10,29],[7,299]]){
  const {send,gates}=setup();
  const chat=()=>send({teacher:0,messages:[{role:'user',text:'Merhaba'}]},'/chat');
  await chat();
  gates.get('gulden-single-user').db.prepare('UPDATE counts SET n=? WHERE length(period)=?').run(used,length);
  assert.equal((await chat()).status,200);
  assert.equal((await chat()).status,429);
  assert.equal((await send()).status,200);
 }
});

for(const action of ['Bir görsel oluştur','✧ Üç görsel ve tarif hazırla']){
 test(action+' hides credentials until needed',async()=>{
  const {nodes,context}=studioFixture();
  const field=nodes.find(n=>n.type==='password');
  const box=nodes.find(n=>n.tag==='label'&&n.textContent==='Kişisel erişim kodu');
  const run=nodes.find(n=>n.textContent===action).click;
  assert.equal(box.hidden,true);
  context.fetch=async()=>new Response(null,{status:401});
  await run();
  assert.equal(box.hidden,false);
  field.value=code;
  context.fetch=async()=>Response.json({image:'/9j/2Q==',reply:JSON.stringify({ideas:trio})});
  await run();
  assert.equal(box.hidden,true);
  field.value='';
  await run();
  assert.equal(box.hidden,false);
 });
}

for(const status of [200,429])test('Canım ben / Huzurluyum / vazo '+status,async()=>{
 const src=readFileSync(new URL('../app.js',import.meta.url),'utf8');
 const nodes=[],requests=[];
 function el(tag,textContent){
  const n={tag,textContent,style:{},isConnected:true,insertBefore(){},append(){},prepend(){},replaceChildren(){},setAttribute(){},removeAttribute(){},scrollIntoView(){},decode:async()=>{}};
  nodes.push(n);return n;
 }
 const ctx={requestAnimationFrame:fn=>fn(),el,btn:(label,click)=>Object.assign(el('button',label),{click}),panel:()=>el('section'),
 tasks:{color:['','','renk'],decor:['','','ev'],gallery:['','','galeri']},teachers:[['Canım ben','','','Ruh halin nasıl?']],settings:{teacher:0},selectedPhoto:null,chatSession:null,
 document:{createTextNode:x=>x,querySelector:()=>null},readCode:()=>code,writeCode(){},rememberedCode:()=>true,
 chatEndpoint:()=>origin,CHAT_DEFAULT_ENDPOINT:origin,AbortController,setTimeout,clearTimeout,TextEncoder,btoa,
 fetch:async(url,opt)=>{requests.push([url,JSON.parse(opt.body)]);return url.endsWith('/chat')?Response.json({reply:'Benekli beyaz vazo'}):Response.json({image:'/9j/2Q=='},{status})}};
 const fn=name=>src.slice(src.indexOf('function '+name+'(')).split('\nfunction ')[0];
 runInNewContext([fn('followup').split('const CHAT_DEFAULT_ENDPOINT')[0],fn('prepare').split('\n')[0],fn('imageRequest'),fn('illustrationPlan'),fn('illustratedParts'),fn('showArtwork'),fn('vasePreview'),fn('renderChat'),"followup(0,'Huzurluyum')"].join('\n'),ctx);
 nodes.find(n=>n.textContent==='Sıra dışı bir vazo').click();
 const formNode=nodes.find(n=>n.tag==='form');
 const panelNode=nodes.find(n=>n.tag==='details');
 assert.equal(panelNode.hidden,true);
 const submit=()=>nodes.filter(n=>n.tag==='form').at(-1).onsubmit({preventDefault(){}});
 const authField=nodes.find(n=>n.type==='password');
 authField.value='';
 await submit();assert.equal(panelNode.hidden,false);assert.equal(requests.length,0);
 authField.value=code;
 await submit();await new Promise(r=>setImmediate(r));
 assert.equal(nodes.filter(n=>n.tag==='details').at(-1).hidden,true);
 assert.deepEqual(requests.map(r=>r[0]),[origin+'/chat',origin+'/image']);
 assert.equal(requests[1][1].mood,'Huzur');
 assert.match(requests[1][1].detail,/Benekli beyaz vazo/);
 assert.ok(nodes.some(n=>status===200?n.download==='guldenish-vazo.jpg':n.textContent?.includes('kotası doldu')));
 nodes.filter(n=>n.tag==='textarea').at(-1).value='Nasıl kurutayım?';
 await submit();
 assert.equal(requests.length,3);assert.equal(requests[2][0],origin+'/chat');

 const draft=nodes.filter(n=>n.tag==='textarea').at(-1);
 draft.value='Görsel üret';
 await Promise.all([submit(),submit()]);
 await new Promise(r=>setImmediate(r));
 assert.equal(requests.length,4);assert.equal(requests[3][0],origin+'/image');
 assert.match(requests[3][1].detail,/Benekli beyaz vazo/);
 draft.value='turkuaz yaprak kase';
 nodes.filter(n=>n.textContent==='Görsel üret').at(-1).click();
 assert.match(requests[4][1].detail,/turkuaz yaprak kase/);
});
test('Turkish image commands',()=>{
 const src=readFileSync(new URL('../app.js',import.meta.url),'utf8');
 const match=runInNewContext(src.slice(src.indexOf('function imageRequest('),src.indexOf('function illustrationPlan('))+';imageRequest');
 for(const msg of ['GÖRSEL ÜRET','gorsel uret','görselini oluştur','bunun resmini yap','görsel üretir misin?'])assert.ok(match(msg),msg);
 for(const msg of ['Görsel üretme','nasıl görsel üretirim','Sır rengi ne olsun?'])assert.ok(!match(msg));
});

test('show artwork after layout, skip stale screens',()=>{
 const source=readFileSync(new URL('../app.js',import.meta.url),'utf8');
 let frame,scrolls=0;
 const show=runInNewContext(source.slice(source.indexOf('function showArtwork'),source.indexOf('function choose('))+';showArtwork',{requestAnimationFrame:f=>frame=f});
 const img={isConnected:true,style:{},scrollIntoView(o){assert.equal(o.block,'start');scrolls++}};
 const link={style:{}},box={replaceChildren(a,b){assert.equal(a,img);assert.equal(b,link)}};
 show(box,img,link);assert.equal(scrolls,0);frame();assert.equal(scrolls,1);
 assert.equal(img.style.objectFit,'contain');
 show(box,img,link);img.isConnected=false;frame();assert.equal(scrolls,1);
});

test('all five teachers and studio requests use shared illustration planning',()=>{
 const src=readFileSync(new URL('../app.js',import.meta.url),'utf8');
 const {plan,parts}=runInNewContext(src.slice(src.indexOf('function illustrationPlan('),src.indexOf('function vasePreview('))+';({plan:illustrationPlan,parts:illustratedParts})');
 for(const form of ['Modern bir heykel','Küçük bir kase','Dokulu obje','Kase','Soyut obje'])assert.equal(plan(form,{form}),1);
 for(const msg of ['Üç tasarım öner','üç sır ve renk alternatifi öner','Bana 3 farklı eser tasarla'])assert.equal(plan(msg),3);
 for(const msg of ['Fırın derecesi öner','Bana teknik yardım et','Sadece metin, vazo tasarla','Nasıl kurutayım?','Merhaba'])assert.equal(plan(msg),0);
 for(const msg of ['Bir pano tasarla','Vazo öner','Yeni bir heykel yapmak istiyorum'])assert.equal(plan(msg),1);
 assert.deepEqual([...parts('1. Kase\n2. Vazo\n3. Pano',3)],['Kase','Vazo','Pano']);
});
