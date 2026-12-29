'use strict';
const album=(()=>{
 const dbName='guldenish-inspiration-v1',table='works';
 const busy=new Set();
 const encode=s=>new TextEncoder().encode(s);
 const photoOK=s=>typeof s==='string'&&s.length<=8000000&&/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+=*$/.test(s);
 function clean(x){
   if(!x||!/^[_a-zA-Z0-9-]{1,60}$/.test(x.id)||typeof x.id!=='string'||!Number.isSafeInteger(x.time)||!photoOK(x.image)||x.alt&&!photoOK(x.alt))throw Error('Geçersiz kayıt');
   const r={id:x.id,time:x.time,image:x.image,alt:x.alt||''};
   for(const k of ['name','recipe','idea','note']){
     if(typeof x[k]!=='string'||x[k].length>16000)throw Error('Geçersiz içerik');
     r[k]=x[k];
   }
   return r;
 }
 function transact(mode,run){
   return new Promise((ok,no)=>{
     const req=indexedDB.open(dbName,1);
     req.onupgradeneeded=()=>req.result.createObjectStore(table,{keyPath:'id'});
     req.onerror=req.onblocked=()=>no(Error('Depolama açılamadı'));
     req.onsuccess=()=>{
       const db=req.result;
       try{
         const tx=db.transaction(table,mode),store=tx.objectStore(table);
         let result;
         tx.oncomplete=()=>{db.close();ok(result?.result)};
         tx.onabort=()=>{db.close();no(Error('Depolama işlemi başarısız'))};
         try{result=run(store)}catch(e){tx.abort();no(e)}
       }catch(e){db.close();no(e)}
     };
   });
 }
 const all=()=>transact('readonly',s=>s.getAll());
 const read=id=>transact('readonly',s=>s.get(id));
 async function save(r){
   const data=clean(r),revision=r.rev||0;
   let conflict=false;
   await transact('readwrite',store=>{
     const q=store.get(r.id);
     q.onsuccess=()=>{
       if(!q.result||(q.result.rev||0)!==revision){conflict=true;return}
       store.put({...data,rev:revision+1});
     };
   });
   if(conflict)throw Error('conflict');
   r.rev=revision+1;
 }
 async function add(image,name,recipe=''){
   const r={id:crypto.randomUUID(),time:Date.now(),image,name:name.trim().slice(0,90)||'Yeni ilham',recipe,note:'',idea:'',alt:''};
   await transact('readwrite',s=>s.add(clean(r)));return r;
 }
 async function key(password,salt){
   const raw=await crypto.subtle.importKey('raw',encode(password),'PBKDF2',false,['deriveKey']);
   return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},raw,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
 }
 async function pack(rows,password){
   const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
   const bytes=await crypto.subtle.encrypt({name:'AES-GCM',iv},await key(password,salt),encode(JSON.stringify(rows.map(clean))));
   return new Blob(['GUL1',salt,iv,bytes],{type:'application/octet-stream'});
 }
 async function unpack(file,password){
   const bytes=new Uint8Array(await file.arrayBuffer());
   if(new TextDecoder().decode(bytes.slice(0,4))!=='GUL1')throw Error('Biçim');
   const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(20,32)},await key(password,bytes.slice(4,20)),bytes.slice(32));
   const rows=JSON.parse(new TextDecoder().decode(plain));
   if(!Array.isArray(rows)||!rows.length)throw Error('Boş');
   return rows.map(clean);
 }
 function picture(src,alt){
   const img=el('img','','book-photo');img.src=src;img.alt=alt;img.loading='lazy';return img;
 }
 function picker(label,accept,handle,camera=false){
   const input=el('input');input.type='file';input.accept=accept;input.hidden=true;
   if(camera)input.setAttribute('capture','environment');
   input.onchange=()=>{const file=input.files?.[0];input.value='';if(file)handle(file)};
   const b=btn(label,()=>input.click(),'secondary');const div=el('div');div.append(input,b);return div;
 }
 function saveButton(container,img,name,recipe){
   const button=btn('♡ İlham Aldıklarıma kaydet',async()=>{
     if(button.disabled)return;
     button.disabled=true;
     try{
       const record=await add(img.src,name,recipe);
       button.textContent='♥ Kaydedildi · Aç';
       button.onclick=()=>open(record.id);
     }catch{button.textContent='Kaydedilemedi · Tekrar dene'}
     finally{button.disabled=false}
   },'choice');
   container.append(button);
 }
 function backup(p){
   const area=el('details','','book-backup'),pass=el('input'),status=el('p','','muted'),links=el('div');
   pass.type='password';pass.autocomplete='new-password';pass.placeholder='Yedek parolası (en az 10 karakter)';pass.setAttribute('aria-label','Yedek parolası');
   let working=false;
   async function run(file){
     if(working)return;
     if(pass.value.length<10){status.textContent='En az 10 karakterlik yedek parolası gir.';return}
     working=true;links.replaceChildren();status.textContent='Hazırlanıyor…';
     try{
       if(file){
         const rows=await unpack(file,pass.value);
         let added=0;
         await transact('readwrite',store=>{
           for(const row of rows){
             const q=store.get(row.id);
             q.onsuccess=()=>{if(!q.result){store.add(row);added++}};
           }
         });
         await list(added+' kayıt eklendi. Mevcut kayıtlar korundu.');
       }else{
         const rows=await all();
         if(!rows.length){status.textContent='Önce bir ilham kaydet.';return}
         const blob=await pack(rows,pass.value),link=el('a','Şifreli yedeği indir','choice');
         link.href=URL.createObjectURL(blob);link.download='guldenish-'+new Date().toISOString().slice(0,10)+'.gul';
         links.append(link);status.textContent=rows.length+' kayıt hazır. Dosyayı güvenli bir yere indir.';
         setTimeout(()=>URL.revokeObjectURL(link.href),600000);
       }
       pass.value='';
     }catch{status.textContent=file?'Yüklenemedi. Yedek dosyasını, parolayı ve boş alanı kontrol et.':'Yedek hazırlanamadı. Cihazdaki boş alanı kontrol et.'}
     finally{working=false}
   }
   area.append(el('summary','Şifreli yedek ve geri yükleme'),el('p','Uygulama kodundan farklı bir parola seç. Unutursan yedek açılamaz. Geri yükleme yalnızca eksik kayıtları ekler.','muted'),pass,btn('Yedek hazırla',()=>run(),'choice'),picker('Yedek yükle','.gul,application/octet-stream',run),status,links);p.append(area);
 }
 async function list(message=''){
   const p=panel('İlham Aldıklarım'),status=el('p',message,'muted'),grid=el('div','','book-grid'),tools=el('div','','book-tools');
   let loading=false;
   async function take(file){
     if(loading)return;loading=true;status.textContent='Fotoğraf kaydediliyor…';
     try{
       const image=await resizePhoto(file);
       const r=await add(image,'İlham · '+new Date().toLocaleDateString('tr-TR'));
       if(p.isConnected)await open(r.id);
     }catch{status.textContent='Fotoğraf kaydedilemedi. 25 MB altı bir fotoğraf seç ve boş alanı kontrol et.'}
     finally{loading=false}
   }
   tools.append(picker('Fotoğraf çek','image/*',take,true),picker('Galeriden seç','image/*',take));
   p.append(el('p','Beğendiğin eseri kaydet. Hocanla nasıl yapacağını keşfet.'),tools,status,grid,el('p','Yalnızca bu cihazdaki tarayıcıda saklanır. Tarayıcı verileri silinirse kayıtlar kaybolabilir. Düzenli yedek al.','muted'));backup(p);
   try{
     const rows=await all();
     if(!rows.length)grid.append(el('p','Henüz kayıt yok. Üretilen görselleri de buraya kaydedebilirsin.','muted'));
     for(const r of rows.sort((a,b)=>b.time-a.time)){
       const b=btn('',()=>open(r.id),'book-item');
       b.append(picture(r.image,r.name),el('strong',r.name),el('small',new Date(r.time).toLocaleDateString('tr-TR')));grid.append(b);
     }
   }catch{status.textContent='Kayıtlar açılamadı. Tarayıcı depolama iznini kontrol et.'}
 }
 async function ask(path,body,code){
   const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),path==='/chat'?65000:130000);
   try{
     const res=await fetch(CHAT_DEFAULT_ENDPOINT+path,{method:'POST',credentials:'omit',cache:'no-store',redirect:'error',signal:ctrl.signal,headers:{'Content-Type':'application/json',Authorization:'Gulden '+btoa(String.fromCharCode(...new TextEncoder().encode(code)))},body:JSON.stringify(body)});
     if(!res.ok)throw Error(String(res.status));
     return await res.json();
   }finally{clearTimeout(timer)}
 }
 async function open(id){
   const p=panel('İlhamım'),status=el('p','','muted');
   p.append(btn('‹ İlham Aldıklarım',()=>list(),'back'),status);
   let r;
   try{r=await read(id)}catch{}
   if(!r){status.textContent='Kayıt açılamadı.';return}
   const name=el('input'),note=el('textarea'),pass=el('input'),result=el('div','','book-result'),msg=el('p','','muted');
   name.value=r.name;name.maxLength=90;name.setAttribute('aria-label','Eser adı');
   note.value=r.note;note.rows=2;note.maxLength=500;note.placeholder='Sevdiğin form, renk, doku veya ölçüler…';note.setAttribute('aria-label','Tercihlerim');
   pass.type='password';pass.autocomplete='off';pass.placeholder='Kişisel erişim kodu';pass.setAttribute('aria-label',pass.placeholder);pass.hidden=true;
   const remember=el('input'),rememberBox=el('label');remember.type='checkbox';remember.checked=rememberedCode();rememberBox.append(remember,el('span',' Bu özel cihazda hatırla'));rememberBox.hidden=true;
   msg.setAttribute('role','status');
   function paint(){
     result.replaceChildren();
     if(r.recipe)result.append(el('h3','Yapım tarifi'),el('p',r.recipe));
     if(r.idea)result.append(el('h3','Bana özel yorum'),el('p',r.idea));
     if(r.alt)result.append(picture(r.alt,'Alternatif tasarım'));
   }
   function lock(value){for(const node of [name,note,how,adapt,start,edit,remove])node.disabled=value}
   async function run(action){
     if(busy.has(id)){msg.textContent='Bu eser için işlem sürüyor. Biraz sonra yeniden aç.';return}
     busy.add(id);lock(true);
     let saving=true;
     try{
       r.name=name.value.trim()||r.name;r.note=note.value.trim();await save(r);saving=false;
       if(action==='edit'){msg.textContent='Kaydedildi.';return}
       if(action==='start'){
         const source=await compact(r.image);
         if(!p.isConnected)return;
         selectedPhoto=source;
         prepare('Bu eseri elde yapmak istiyorum. '+[r.name,r.note,r.recipe,r.idea].join(' ').slice(0,2450)+' İlk adımdan başla ve her adımda beni bekle.');
         return;
       }
       const explain=action==='how';
       if(explain&&r.recipe){paint();result.scrollIntoView({block:'start'});msg.textContent='Kayıtlı tarif açıldı.';return}
       const code=(pass.value||readCode()).trim();
       if(code.length<24)throw Error('401');
       pass.hidden=true;
       if(!explain&&r.alt&&!confirm('Yeni yorum mevcut alternatifin yerine kaydedilecek. 1 sohbet ve 1 görsel hakkı kullanılsın mı?'))return;
       const prompt=(explain?'Fotoğraftaki seramik eseri çark kullanmadan nasıl yaparım? Ölçeği bilinmiyorsa varsayımları belirt. Yaklaşık ölçü ve kil miktarı, zorluk, malzemeler, elle şekillendirme, numaralı yapım adımları, birleşim, çatlama ve kurutma riskleri ile sır önerilerini açıkla. Üretici etiketi olmadan pişirim derecesi verme.':'Fotoğraftan esinlenen, elde yapılabilen özgün bir alternatif öner. İlk 300 karakterde yalnızca yeni objenin biçimini, malzemesini, dokusunu ve rengini tarif et. Sonra nasıl yapılacağını anlat. Tercih yoksa organik, sade bir yorum seç.')+' Tercihlerim: '+r.note;
       msg.textContent='Hocan fotoğrafı inceliyor…';
       const data=await ask('/chat',{teacher:settings.teacher,mizah:settings.mizah,elestiri:settings.elestiri,samimiyet:settings.samimiyet,messages:[{role:'user',text:prompt,image:await compact(r.image)}]},code);
       if(pass.value){writeCode(code,remember.checked);rememberBox.hidden=true}
       if(typeof data.reply!=='string'||!data.reply.trim())throw Error('empty');
       if(explain||!r.alt){
         if(explain)r.recipe=data.reply;
         else r.idea=data.reply;
         saving=true;await save(r);saving=false;paint();
       }
       if(!explain){
         msg.textContent='Alternatif görsel hazırlanıyor…';
         const {image}=await ask('/image',{mood:'Deneysel',level:'orta',detail:data.reply.slice(0,400)},code);
         const src='data:image/jpeg;base64,'+image;
         if(!photoOK(src))throw Error('invalid');
         const check=new Image();check.src=src;await check.decode();
         r.idea=data.reply;r.alt=src;saving=true;await save(r);saving=false;paint();
       }
       msg.textContent='İlhamına kaydedildi.';
       if(p.isConnected)(r.alt&&!explain?result.lastElementChild:result).scrollIntoView({block:'start'});
     }catch(e){
       if(e.message==='conflict'){msg.textContent='Kayıt değişti. Listeye dönüp yeniden aç.'}
       else if(e.message==='401'){pass.hidden=false;rememberBox.hidden=false;pass.focus();msg.textContent='Erişim kodunu girip yeniden dene.'}
       else msg.textContent=saving?'Kaydedilemedi. Cihazdaki boş alanı kontrol et.':e.message==='429'?'Kullanım sınırına ulaştın. Kaydedilen içerikler korunuyor.':'İşlem tamamlanamadı. Bağlantını kontrol et.';
     }finally{busy.delete(id);lock(false)}
   }
   const how=btn('Bunu nasıl yaparım?',()=>run('how'),'primary'),adapt=btn('Benim tarzıma uyarla',()=>run('adapt'),'choice'),start=btn('Hocamla çalışmaya başla',()=>run('start'),'choice'),edit=btn('Adı ve notu kaydet',()=>run('edit'),'secondary');
   const remove=btn('♥ İlham Aldıklarımdan kaldır',async()=>{
     if(busy.has(id))return;
     remove.disabled=true;
     try{await transact('readwrite',store=>store.delete(id));await list('İlham Aldıklarımdan kaldırıldı.')}catch{msg.textContent='Kaldırılamadı. Tekrar deneyebilirsin.';remove.disabled=false}
   },'choice');
   remove.setAttribute('aria-label','Kalbe dokunarak İlham Aldıklarımdan kaldır');
   p.append(picture(r.image,r.name),name,note,edit,el('p','Seçili hoca · '+teachers[settings.teacher][0]+'. Tarif ve uyarlama için fotoğraf ve notun yapay zekâya gönderilir. Uyarlama 1 sohbet ve 1 görsel denemesi kullanır.','muted'),pass,rememberBox,how,adapt,start,msg,result,remove);
   paint();
 }
 async function compact(src){
   if(src.length<=900000)return src;
   const bytes=Uint8Array.from(atob(src.split(',')[1]),c=>c.charCodeAt(0));return resizePhoto(new Blob([bytes],{type:'image/jpeg'}));
 }
 async function fromPhoto(image){const r=await add(image,'İlham · '+new Date().toLocaleDateString('tr-TR'));selectedPhoto=null;await open(r.id)}
 return {list,saveButton,fromPhoto};
})();
