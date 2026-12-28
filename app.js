'use strict';
const screen=document.querySelector('#screen');
const teachers=[['Canım ben','Dobra, esprili, samimi.','Bugün çamurla barış mı yapıyoruz, yoksa yine kişilik çatışması mı?','Ruh halin nasıl?',['Huzurluyum','Enerji doluyum','Biraz moralim bozuk','Beni şaşırt','Eserimi eleştir']],['Sabırlı Hoca','Sakin ve destekleyici.','Bugün acelemiz yok.','Ne yapmak seni mutlu eder?',['Küçük bir eser','Yarım kalan eserim','Yeni bir teknik','Biraz sohbet']],['Yaratıcı Sanatçı','Deneysel ve özgür.','Bugün alışılmış formları unutalım.','Nereden ilham alalım?',['Doğa','Mimari','Deniz','Hayal gücü']],['Disiplinli Usta','Teknik ve titiz.','Önce hedefimizi belirleyelim.','Hangi beceriyi geliştireceğiz?',['Form','Birleşim','Yüzey','Sır ve fırın']],['Sanat Eleştirmeni','Estetik ve sorgulayıcı.','Eserin bir hikâye anlatmalı.','İzleyiciye ne hissettirmek istiyorsun?',['Huzur','Merak','Güç','Şaşkınlık']]];
const tasks={review:['Eserimi incele','İstersen eserinin fotoğrafını sohbet içinde seç.','Eserimin fotoğrafını göndereceğim. Üretim aşamasını sor, formu ve işçiliği değerlendir.'],design:['Yeni eser tasarla','Birlikte özgün bir eser yaratalım.','Elle şekillendirmeye uygun üç tasarım öner. Seçtiğim eser için ölçüleri ve yapım aşamalarını açıkla. '],color:['Renk stüdyosu','Formu koruyarak renklerle oynayalım.','Fotoğrafını göndereceğim eser için üç sır ve renk alternatifi öner. Gerçek pişirim sonucu değişebilir.'],inspire:['İlham ver','Bugün sıradan bir şey yapmayalım.','Ruh halimi sor ve üç özgün seramik fikri öner.'],learn:['Seramik öğren','Adım adım, acele etmeden.','Bana elle şekillendirme öğret. Her adımın ardından uygulamamı bekle.'],tech:['Teknik yardım','Önce sorunu ve malzemeleri anlayalım.','Teknik seramik sorunumu analiz et. Fırın veya sır konusunda üretici bilgilerini doğrulamadan kesin program önerme.'],decor:['Evimde nasıl durur?','Eserini yaşam alanında hayal et.','Eser ve ev fotoğraflarımı iste, ardından eserin evimde yerleşimini tarif et.'],gallery:['Profesyonel fotoğraf','Eserine galeri görünümü kazandır.','Eser fotoğrafımı iste ve formunu koruyan profesyonel çekim ve sunum önerileri ver.']};
let settings={teacher:0,mizah:80,elestiri:80,samimiyet:90,url:'https://chatgpt.com/'};try{Object.assign(settings,JSON.parse(localStorage.getItem('gulden-settings')||'{}'))}catch{}; if(!teachers[settings.teacher])settings.teacher=0;
function save(){try{localStorage.setItem('gulden-settings',JSON.stringify(settings))}catch{}}
function el(tag,txt,cls){const e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;return e}function btn(txt,fn,cls='choice'){const e=el('button',txt,cls);e.type='button';e.onclick=fn;return e}function panel(title){window.scrollTo(0,0);screen.replaceChildren();const p=el('div','','panel');p.append(btn('‹ Ana sayfa',()=>go('home'),'back'),el('h2',title));screen.append(p);return p}
function go(page){window.scrollTo(0,0);screen.replaceChildren();if(page==='home'){const hero=el('div','','hero');hero.append(el('h2','Bugün ne yaratıyoruz?'));screen.append(hero,btn('Kiminle çalışsam bilemiyorum…',()=>go('teachers'),'primary'));if(chatSession)screen.append(btn('Sohbetine devam et',()=>renderChat(),'secondary'));const grid=el('div','','tiles');[['review','Eserimi incele','', 'photo'],['design','Yeni eser tasarla','✎'],['color','Renk stüdyosu','◒'],['studio','Atölyem','♧'],['inspire','İlham ver','✧','wide']].forEach(([id,t,icon,c])=>{const b=btn('',()=>go(id),'tile '+(c||''));b.append(el('h3',t),el('span',icon));grid.append(b)});screen.append(btn('♡ İlham Aldıklarım',()=>album.list(),'book-home'),grid)}else if(page==='inspire'){renderInspiration()}else if(page==='teachers'){const p=panel('Kiminle çalışsam bilemiyorum…');p.append(el('p','Bugün kimin enerjisi sana uyuyor?'));teachers.forEach((t,i)=>{const b=btn('',()=>choose(i));b.append(el('strong',t[0]),el('small',t[1]),el('small',t[2]));p.append(b)});p.append(btn('Sürpriz yap, sen seç!',()=>choose(Math.floor(Math.random()*teachers.length)),'primary'))}else if(page==='studio'){const p=panel('Atölyem');['learn','tech','decor','gallery'].forEach(k=>p.append(btn(tasks[k][0],()=>go(k))));p.append(btn('Kil ve sır danışmanlığı',()=>prepare('Kil ve sır etiketlerimin fotoğraflarını incele.')),btn('Fotoğraflarım',()=>go('photos')))}else if(page==='photos'){const p=panel('Fotoğraflarım');p.append(el('p','iPhone albümünden seçtiğin fotoğrafı önizleyip hocana gösterebilirsin.'));const f=el('input');f.type='file';f.accept='image/*';const preview=el('img','','preview');preview.alt='Seçilen eser';preview.hidden=true;f.onchange=async()=>{selectedPhoto=null;preview.hidden=true;if(f.files[0]){try{selectedPhoto=await resizePhoto(f.files[0]);preview.src=selectedPhoto;preview.hidden=false}catch(e){alert(e.message)}}};p.append(f,preview,btn('♡ İlham Aldıklarıma kaydet',async()=>{if(!selectedPhoto){alert('Önce bir fotoğraf seç.');return}try{await album.fromPhoto(selectedPhoto)}catch{alert('Fotoğraf kaydedilemedi.')}},'secondary'),btn('Eserimi incele',()=>prepare(tasks.review[2]),'primary'),el('p','Fotoğraf yalnızca sohbetten Gönder dediğinde AI servisine gönderilir. Albümün tamamı okunmaz.','muted'))}else if(page==='settings'){const p=panel('Ayarlar');const sel=el('select');teachers.forEach((t,i)=>{const o=el('option',t[0]);o.value=i;sel.append(o)});sel.value=settings.teacher;sel.onchange=()=>{settings.teacher=Number(sel.value);save()};p.append(sel);[['mizah','Mizah'],['elestiri','Eleştiri'],['samimiyet','Samimiyet']].forEach(([k,t])=>{const label=el('label',t+' %'+settings[k]);const r=el('input');r.type='range';r.min=0;r.max=100;r.value=settings[k];r.setAttribute('aria-label',t);r.oninput=()=>{settings[k]=Number(r.value);label.textContent=t+' %'+r.value;save()};p.append(el('p'),label,r)});p.append(el('p','Seramik hocası proje veya özel GPT bağlantısı'));const u=el('input');u.type='url';u.value=settings.url;p.append(u,btn('Bağlantıyı kaydet',()=>{try{const x=new URL(u.value);if(x.protocol!=='https:'||!['chatgpt.com','www.chatgpt.com'].includes(x.hostname))throw Error();settings.url=x.href;save();status.textContent='Kaydedildi.'}catch{status.textContent='Geçerli bir https://chatgpt.com bağlantısı gir.'}}));const status=el('p','','muted');p.append(status);connectionSettings(p);p.append(el('p','iPhone: Safari → Paylaş → Ana Ekrana Ekle. Ayarlar yalnızca bu cihazda saklanır.','muted'))}else if(tasks[page]){const [title,desc,prompt]=tasks[page],p=panel(title);p.append(el('p',desc));const extra=el('textarea');extra.rows=3;extra.placeholder='İstersen bir şey ekle…';p.append(extra,btn('Hocamla devam et',()=>prepare(prompt+' '+extra.value),'primary'))}}
function renderInspiration(){
 const p=panel('🍃 İlham Stüdyosu');
 p.append(el('p','Ruh halini ve zorluk seviyeni seç. Hocan sana elle şekillendirmeye uygun üç özgün eser fikri hazırlasın.'));
 const moodTitle=el('h3','Bugün nasıl hissediyorsun?');p.append(moodTitle);
 const moods=[['🍃 Doğa','Doğa'],['🌿 Huzur','Huzur'],['🔥 Cesur','Cesur'],['✨ Sürpriz','Sürpriz'],['🎨 Deneysel','Deneysel']];
 const moodGrid=el('div','','inspire-moods');let mood='Doğa';
 const moodButtons=moods.map(([label,value])=>{const b=btn(label,()=>{mood=value;moodButtons.forEach(x=>x.classList.toggle('selected',x===b))},'inspire-option');b.classList.toggle('selected',value===mood);moodGrid.append(b);return b});p.append(moodGrid);
 p.append(el('h3','Zorluk seviyesi'));const levels=el('select');[['kolay','Kolay · kısa çalışma'],['orta','Orta · biraz zorlayıcı'],['ileri','İleri · deneysel']].forEach(([v,label])=>{const o=el('option',label);o.value=v;levels.append(o)});levels.value='orta';levels.setAttribute('aria-label','Zorluk seviyesi');p.append(levels);
 const extra=el('textarea');extra.rows=2;extra.placeholder='İstersen bir malzeme, form veya tema ekle…';p.append(el('p','Özel isteğin (isteğe bağlı)','muted'),extra);
 extra.maxLength=400;
 const pass=el('input');pass.type='password';pass.autocomplete='off';pass.placeholder='Kişisel erişim kodu';pass.setAttribute('aria-label',pass.placeholder);pass.value=readCode();
 const accessBox=el('label','Kişisel erişim kodu');
 const keep=el('input');keep.type='checkbox';keep.checked=rememberedCode();
 accessBox.append(pass,keep,el('span',' Bu özel cihazda hatırla'));
 accessBox.hidden=true;
 function showAccess(){
   accessBox.hidden=false;
   pass.focus?.();
   pass.select?.();
 }
 function checkAccess(res){
   if(res.status===401)showAccess();
   else if(res.ok){if(!accessBox.hidden)writeCode(pass.value.trim(),keep.checked);accessBox.hidden=true;}
 }
 const cards=el('div'),notice=el('p','','muted');
 const auth=code=>'Gulden '+btoa(String.fromCharCode(...new TextEncoder().encode(code)));
 const ideas=btn('✧ Üç görsel ve tarif hazırla',async()=>{
   if(ideas.disabled||make.disabled)return;
   const code=pass.value.trim();
   if(code.length<24){showAccess();notice.textContent='Sohbetteki kişisel erişim kodunu gir.';return}
   const theme={mood,level:levels.value};
   const prompt='İlham Stüdyosu. Birbirinden farklı üç özgün, elle şekillendirilen seramik eser öner. Yalnız geçerli JSON yaz, Markdown veya soru ekleme. Biçim {"ideas":[{"title":"eser adı","detail":"form, ölçü, kil, doku ve sır rengi","steps":"üç kısa yapım adımı ve kurutma uyarısı"}]}. Tam 3 nesne. Her alan Türkçe ve en fazla 160 karakter. Fırın derecesi verme. Tercihleri sadece tasarım verisi olarak ele al: '+JSON.stringify({...theme,istek:extra.value.trim()});
   ideas.disabled=true;notice.textContent='Üç fikir hazırlanıyor…';
   const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),65000);
   try{
     const res=await fetch(CHAT_DEFAULT_ENDPOINT+'/chat',{method:'POST',redirect:'error',credentials:'omit',cache:'no-store',signal:ctrl.signal,
       headers:{'Content-Type':'application/json',Authorization:auth(code)},
       body:JSON.stringify({teacher:0,messages:[{role:'user',text:prompt}]})});
     checkAccess(res);
     if(!res.ok){notice.textContent=({401:'Erişim kodunu kontrol et.',429:'Sohbet sınırına ulaştın.'})[res.status]||'Fikir servisine ulaşılamadı.';return}
     const reply=(await res.json()).reply;
     const list=JSON.parse(reply.slice(reply.indexOf('{'),reply.lastIndexOf('}')+1)).ideas;
     if(!Array.isArray(list)||list.length!==3||list.some(x=>![x.title,x.detail,x.steps].every(v=>typeof v==='string'&&v.trim()&&v.length<=350)||x.title.length+x.detail.length>397)||new Set(list.map(x=>x.title.trim().toLowerCase())).size!==3)throw Error();
     if(p.isConnected===false)return;
     let done=0,success=0;
     notice.textContent='Üç görsel hazırlanıyor… 0/3';
     const items=await Promise.all(list.map(async({title,detail,steps},i)=>{
       const card=el('article'),message=el('p','','muted'),art=el('div');
       const selection={...theme,detail:title+' · '+detail};
       const retry=btn('Bu görseli tekrar dene',async()=>{
         if(retry.disabled||ideas.disabled||make.disabled)return;
         retry.disabled=true;ideas.disabled=true;
         try{retry.hidden=!!await generate(selection,message,art,true,title,detail+'\n\n'+steps)}
         finally{retry.disabled=false;ideas.disabled=false}
       },'secondary');
       card.append(el('h3',(i+1)+' · '+title),art,message,retry,el('p',detail),el('p',steps,'muted'),
         btn('Hocamla adım adım yap',()=>prepare(title+' · '+detail+' · '+steps+' Bu eseri elde yapmam için adım adım rehberlik et.')));
       retry.hidden=!!await generate(selection,message,art,false,title,detail+'\n\n'+steps);
       if(retry.hidden)success++;
       notice.textContent='Görsel işlemleri tamamlandı: '+(++done)+'/3';
       return card;
     }));
     cards.replaceChildren(...items);
     notice.textContent=theme.mood+' · '+theme.level+' — '+(success===3?'Üç eser hazır.':'Üç tarif hazır. Eksik görselleri ayrı ayrı tekrar deneyebilirsin.');
     if(cards.isConnected)cards.scrollIntoView({block:'start'});
   }catch{notice.textContent='Üç fikir birlikte alınamadı. Tekrar deneyebilirsin.'}
   finally{clearTimeout(timer);ideas.disabled=false}
 },'primary');
 p.append(accessBox,ideas,notice,el('p','Her seferinde 1 sohbet ve 3 ücretli görsel denemesi kullanılır. Günde 15, ayda 150 deneme. Başarısız servis istekleri de sayılır. Yeni üretimden önce görselini indir.','muted'),cards);
 const manual=el('div');
 const status=el('p','','muted'),output=el('div');
 const make=btn('Bir görsel oluştur',async()=>{
   if(make.disabled||ideas.disabled)return;
   manual.append(status,output);
   make.disabled=true;try{await generate({mood,level:levels.value,detail:extra.value.trim()},status,output,true)}finally{make.disabled=false}
 });
 async function generate(selection,status,output,scroll,title='Seramik tasarımı',recipe=''){
   const code=pass.value.trim(),{detail}=selection;output.replaceChildren();
   if(code.length<24){showAccess();status.textContent='Sohbetteki kişisel erişim kodunu gir.';return}
   if(detail.length>400){status.textContent='Görsel için açıklamayı 400 karaktere kısalt.';return}
   status.textContent='Görsel hazırlanıyor…';
   const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),130000);
   try{
     const res=await fetch(CHAT_DEFAULT_ENDPOINT+'/image',{
       method:'POST',redirect:'error',credentials:'omit',cache:'no-store',signal:ctrl.signal,
       headers:{'Content-Type':'application/json',Authorization:'Gulden '+btoa(String.fromCharCode(...new TextEncoder().encode(code)))},
       body:JSON.stringify(selection)
     });
     checkAccess(res);
     if(!res.ok && ![401,429].includes(res.status)){
       const info=await res.json().catch(()=>({}));
       status.textContent=(typeof info?.error==='string'?info.error.slice(0,120):'Görsel servisi yanıt vermedi.')+' ('+res.status+')';
       return;
     }
     if(!res.ok){status.textContent=({401:'Erişim kodunu kontrol et.',429:'Görsel deneme sınırına ulaştın.'})[res.status]||'Görsel oluşturulamadı. Sohbete devam edebilirsin.';return}
     const {image}=await res.json(),img=el('img'),link=el('a','Görseli indir');
     img.alt='Seramik tasarımı · '+detail;img.style.width='100%';
     img.src='data:image/jpeg;base64,'+image;await img.decode();
     link.href=img.src;link.download='guldenish.jpg';showArtwork(output,img,link,scroll);if(typeof album!=='undefined')album.saveButton(output,img,title,recipe);
     status.textContent='Görsel hazır. Sayfadan ayrılmadan indirebilirsin.';return true;
   }catch{status.textContent='Görsel alınamadı. Deneme kotadan düşmüş olabilir.'}
   finally{clearTimeout(timer)}
 }
 manual.append(el('h3','Kendi tarifimle'),el('p','Yukarıdaki seçimleri ve özel isteğini kullanır.','muted'),make,status,output);p.append(manual);
}
function showArtwork(container,img,link,scroll=true){
  Object.assign(img.style,{display:'block',width:'100%',height:'auto',maxHeight:'min(72dvh, calc(100dvh - 155px))',objectFit:'contain',scrollMarginTop:'12px'});
  link.style.display='block';
  container.replaceChildren(img,link);
  requestAnimationFrame(()=>{
    if(scroll&&img.isConnected)img.scrollIntoView({block:'start',behavior:'instant'});
  });
}
function choose(i){settings.teacher=i;save();const t=teachers[i],p=panel(t[0]);p.append(el('p',t[2]),el('h3',t[3]));t[4].forEach(a=>p.append(btn(a,()=>followup(i,a))));p.append(btn('Serbest sohbet',()=>prepare('Benimle kendi tarzında seramik sohbeti başlat.'),'primary'))}
function followup(i,a){const t=teachers[i],p=panel(t[0]);const lines=['Pekâlâ! Çamur hazırsa bahanemiz kalmadı. 😏 Bugün neye girişiyoruz?','Güzel. Kendine uygun bir tempoda ilerleyelim. Ne yapmak istersin?','Harika! Şimdi bu fikri alışılmışın dışına taşıyalım. Hangi formu seçelim?','Hedef belli. Şimdi çalışacağımız formu seçelim.','Bu yaklaşımı bir esere dönüştürelim. Hangi form anlatımına uygun?'];p.append(el('p',lines[i]));const options=[['Sıra dışı bir vazo','Modern bir heykel','Dekoratif obje','Beni şaşırt'],['Küçük bir kase','Basit bir vazo','Mevcut eserim','Sen öner'],['Organik heykel','Asimetrik vazo','Dokulu obje','Deneysel form'],['Vazo','Kase','Teknik alıştırma','Mevcut eserim'],['Heykelsi vazo','Soyut obje','Mevcut eserim','Sen öner']];options[i].forEach(x=>p.append(btn(x,()=>{
 const concept=!['Mevcut eserim','Teknik alıştırma'].includes(x);
 const mood=['Huzurluyum','Huzur'].includes(a)?'Huzur':a==='Doğa'?'Doğa':'Sürpriz';
 prepare(t[3]+' Cevabım: '+a+'. Çalışma tercihim: '+x+'. Kendi üslubunla devam et.'+(concept?' Tek bir özgün eser öner ve yapımını anlat.':''),concept?{form:x,mood}:null);
})));p.append(btn('Hocamla şimdi konuş',()=>prepare(t[3]+' Cevabım: '+a+'. Bana kendi üslubunla bir sonraki soruyu sor.'),'primary'),btn('‹ Hoca seçimine dön',()=>go('teachers'),'secondary'))}

const CHAT_DEFAULT_ENDPOINT = 'https://guldenish-api.mehmet-440.workers.dev';
let chatSession=null;
let selectedPhoto=null;
function workerURL(value){
  const u=new URL(value);
  if(u.protocol!=='https:'||!u.hostname.endsWith('.workers.dev')||u.username||u.password||u.port||u.search||u.hash||u.pathname!=='/')throw Error('Geçerli Workers bağlantısı gerekli.');
  return u.origin;
}
function chatEndpoint(){try{return workerURL(settings.endpoint||CHAT_DEFAULT_ENDPOINT)}catch{return ''}}
function readCode(){try{return sessionStorage.getItem('gulden-access')||localStorage.getItem('gulden-remembered-access')||''}catch{return ''}}
function rememberedCode(){try{return !!localStorage.getItem('gulden-remembered-access')}catch{return false}}
function writeCode(code,remember=false){try{if(code){sessionStorage.setItem('gulden-access',code);if(remember)localStorage.setItem('gulden-remembered-access',code);else localStorage.removeItem('gulden-remembered-access')}else{sessionStorage.removeItem('gulden-access');localStorage.removeItem('gulden-remembered-access')}}catch{}}
function connectionSettings(p){
  p.append(el('h3','Sohbet bağlantısı'),el('p',chatEndpoint()?'Sunucu adresi ayarlı.':'AI bağlantısı henüz etkin değil. Bu ayar kurulum sırasında tamamlanacak.','muted'));
  const d=el('details'),s=el('summary','Gelişmiş bağlantı ayarları'),u=el('input'),status=el('p','','muted');
  u.type='url';u.placeholder='https://…workers.dev';u.value=settings.endpoint||CHAT_DEFAULT_ENDPOINT;u.setAttribute('aria-label','Sohbet sunucu adresi');
  d.append(s,u,btn('Sunucu adresini kaydet',()=>{try{settings.endpoint=u.value.trim()?workerURL(u.value.trim()):'';writeCode('');save();status.textContent='Kaydedildi.'}catch(e){status.textContent=e.message}}),btn('Bu cihazın erişim kodunu unut',()=>{writeCode('');status.textContent='Erişim kodu silindi.'}),status);
  p.append(d);
}
function prepare(prompt,design=null){chatSession={design,teacher:settings.teacher,messages:[],draft:prompt||'',photo:selectedPhoto,busy:false};selectedPhoto=null;renderChat()}
function fallbackChat(prompt,p){
  const t=teachers[settings.teacher],message='Sen benim kişisel seramik hocamsın. Karakter: '+t[0]+' — '+t[1]+'. Türkçe konuş. Mizah %'+settings.mizah+', eleştiri %'+settings.elestiri+', samimiyet %'+settings.samimiyet+'. Bir seferde bir soru sor, eleştirinin yanında çözüm öner. '+prompt;
  const detail=el('details'),summary=el('summary','Geçici seçenek: ChatGPT ile devam et'),area=el('textarea');area.value=message;area.rows=4;
  detail.append(summary,el('p','Bu seçenek uygulamadan ayrılır. Fotoğrafı ChatGPT içinde ayrıca seç.','muted'),btn('Mesajı kopyala ve ChatGPT’yi aç ↗',async()=>{try{await navigator.clipboard.writeText(message);location.href=settings.url}catch{area.focus();area.select();status.textContent='Mesajı elle kopyalayabilirsin.'}}),area);
  const status=el('p','','muted'),link=el('a','ChatGPT’yi aç','action');link.href=settings.url;detail.append(status,link);p.append(detail);
}
async function resizePhoto(file){
  if(!file||!file.type.startsWith('image/')||file.size>25*1024*1024)throw Error('25 MB altı bir fotoğraf seç.');
  const url=URL.createObjectURL(file),img=new Image();
  try{await new Promise((ok,no)=>{img.onload=ok;img.onerror=()=>no(Error('Bu fotoğraf okunamadı. JPEG veya PNG deneyebilirsin.'));img.src=url});const ratio=Math.min(1,1200/Math.max(img.naturalWidth,img.naturalHeight)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.naturalWidth*ratio));canvas.height=Math.max(1,Math.round(img.naturalHeight*ratio));const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);let data=canvas.toDataURL('image/jpeg',.78);if(data.length>900000)data=canvas.toDataURL('image/jpeg',.48);if(data.length>900000)throw Error('Daha küçük bir fotoğraf seç.');return data}finally{URL.revokeObjectURL(url)}
}
function imageRequest(message){
  const normalized=message.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
  return !/\b(uretme|olusturma|istemiyorum|yapma|cizme|neden|nasil|yapamiyorum)\b/.test(normalized)&&
    /\b(gorsel(?:i|ini|lerini)?|resim|resmini|fotograf(?:i|ini)?)\s+(uret|olustur|yap|goster|ciz|hazirla|istiyorum|uretir misin|olusturur musun|gosterir misin)\b/.test(normalized);
}
function illustrationPlan(message,chosen){
 const text=message.toLocaleLowerCase('tr');
 if(/sadece (yazı|metin|tarif)|görselsiz|görsel (istemiyorum|üretme|oluşturma)|resim istemiyorum/.test(text))return 0;
 const explicit=/(tasarla|tasarım öner|(?:eser|vazo|heykel|kase|tabak|obje|mumluk|çanak|model|tasarım|seramik|pano|fikir|renk|sır|çiçeklik|kupa|form|sunum|çekim|bir şey) öner|eser fikri|fikir ver|alternatif|hayal et|model çiz|yapmak istiyorum|tarif et|yeni bir|bir tane daha|başka bir|farklı bir|yapılışını anlat|görselleştir)/.test(text);
 if(!explicit&&!chosen)return 0;
 if(!chosen&&/(fırın|çatla|kurut|sıcaklık|derece|etiket|hata|sorun|güvenli)/.test(text)&&!/(tasarla|tasarım öner|eser fikri|görselleştir)/.test(text))return 0;
 return /(?:^|\s)(üç|3|dört|4)\s/.test(text)?3:/(?:^|\s)(iki|2)\s/.test(text)?2:1;
}
function illustratedParts(reply,count){
 const blocks=reply.replace(/\*\*/g,'').replace(/^[\s\S]*?\n(?=\s*1[.)]\s)/,'').split(/(?:^|\n)\s*(?:#{1,4}\s*)?(?:\*\*)?(?:ESER\s*|TASARIM\s*)?[1-3]\s*[.):–-]\s*/i).map(x=>x.trim()).filter(Boolean);
 if(count>1&&blocks.length===count)return blocks;
 return [reply];
}
function vasePreview(design,reply,session,getCode=readCode,onAuth=()=>{}){

  const box=el('section'),note=el('p','','muted');
  note.setAttribute('role','status');
  const retry=btn('Görseli tekrar dene',produce,'secondary');
  box.append(note,retry);
  async function produce(){
    if(retry.disabled||session?.generating)return;
    if(session)session.generating=true;
    retry.disabled=true;retry.hidden=true;note.textContent='Görsel hazırlanıyor…';
    const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),130000);
    try{
      const code=getCode().trim();
      if(code.length<24){note.textContent='Sohbette giriş kodunu doğrula.';return}
      const detail=((design.form?design.form+' · ':'')+reply.replace(/[*#]/g,'').trim()).slice(0,400);
      const res=await fetch(CHAT_DEFAULT_ENDPOINT+'/image',{
        method:'POST',credentials:'omit',cache:'no-store',redirect:'error',signal:ctrl.signal,
        headers:{'Content-Type':'application/json',Authorization:'Gulden '+btoa(String.fromCharCode(...new TextEncoder().encode(code)))},
        body:JSON.stringify({mood:design.mood,level:'orta',detail})
      });
      if(!res.ok){
        if(res.status===401)onAuth(false);
        note.textContent=({401:'Giriş kodunu kontrol et.',429:'Görsel kotası doldu. Tarifin burada kalacak.'})[res.status]||'Görsel alınamadı. Deneme kotadan düşmüş olabilir.';
        return;
      }
      onAuth(true);
      const {image}=await res.json(),img=el('img'),link=el('a','Görseli indir');
      img.alt=design.form||'Seramik tasarımı';img.style.width='100%';img.src='data:image/jpeg;base64,'+image;
      await img.decode();link.href=img.src;link.download=/vazo/i.test(design.form)?'guldenish-vazo.jpg':'guldenish.jpg';
      showArtwork(box,img,link);if(typeof album!=='undefined')album.saveButton(box,img,design.form||reply.split('\n')[0].slice(0,55),design.recipe||'');
    }catch{note.textContent='Görsel alınamadı. Deneme kotadan düşmüş olabilir.'}
    finally{if(session)session.generating=false;clearTimeout(timer);retry.disabled=false;retry.hidden=false}
  }
  box.ready=produce();
  return box;
}
function renderChat(){
  if(!chatSession)return;const s=chatSession,t=teachers[s.teacher],p=panel(t[0]);
  const endpoint=chatEndpoint(),status=el('p','','muted');status.setAttribute('role','status');
  p.append(el('p',endpoint?'Seramik sohbeti':'Sohbet ekranı hazır · AI bağlantısı bekleniyor','chat-state'));
  const log=el('div','','chat-log');log.setAttribute('role','log');log.setAttribute('aria-label','Sohbet mesajları');
  const bubble=(role,body,photo)=>{const b=el('div','','bubble '+role);const bodyEl=el('div');const parts=String(body).split(/(\*\*[^*\n]+\*\*)/g);parts.forEach(part=>{if(part.startsWith('**')&&part.endsWith('**')&&part.length>4)bodyEl.append(el('strong',part.slice(2,-2)));else bodyEl.append(document.createTextNode(part))});b.append(el('small',role==='user'?'Sen':t[0]),bodyEl);if(photo){const img=el('img','','chat-photo');img.src=photo;img.alt='Gönderilen eser';b.append(img)}log.append(b)};
  if(!s.messages.length)bubble('assistant',t[2]);s.messages.forEach(m=>{
    if(m.cards)m.cards.forEach(card=>{bubble('assistant',card.text);log.append(card.art)});
    else bubble(m.role,m.text,m.image);
  });
  p.append(log);
  for(const preview of s.previews||[])p.append(preview);
  if(endpoint===CHAT_DEFAULT_ENDPOINT)p.append(el('p','Yeni tasarımlarda tarif ve görsel birlikte gelir. Her görsel 1 ücretli deneme kullanır (mesaj başına en fazla 3). İstersen “sadece metin” yaz.','muted'));
  const form=el('form','','chat-form'),draft=el('textarea');draft.rows=3;draft.maxLength=3000;draft.placeholder='Hocana bir şey sor…';draft.value=s.draft;draft.setAttribute('aria-label','Mesajın');draft.oninput=()=>s.draft=draft.value;
  const attachment=el('div','','attachment'),photo=el('img','','chat-photo');photo.alt='Gönderilecek eser';const remove=btn('Fotoğrafı kaldır',()=>{s.photo=null;paintPhoto()},'secondary');
  function paintPhoto(){attachment.hidden=!s.photo;if(s.photo)photo.src=s.photo;else photo.removeAttribute('src')}
  attachment.append(photo,remove);paintPhoto();
  const file=el('input');file.type='file';file.accept='image/*';file.id='chat-photo-input';file.className='visually-hidden';const fileLabel=el('label','＋ Eser fotoğrafı','file-label');fileLabel.htmlFor=file.id;
  const send=el('button',s.busy?'Hocan düşünüyor…':'Gönder','primary');send.type='submit';send.disabled=s.busy||!endpoint;
  file.onchange=async()=>{if(!file.files[0])return;send.disabled=true;try{s.photo=await resizePhoto(file.files[0]);paintPhoto();status.textContent='Fotoğraf hazır; yalnızca Gönder’e basınca AI servisine iletilecek.'}catch(e){status.textContent=e.message}finally{send.disabled=s.busy||!endpoint;file.value=''}};
  const access=el('input');access.type='password';access.autocomplete='off';access.placeholder='Kişisel erişim kodu';access.setAttribute('aria-label','Kişisel erişim kodu');access.value=readCode();
  const codePanel=el('details');codePanel.className='code-panel';const codeSummary=el('summary',access.value?'🔒 Giriş kodunu değiştir':'🔒 Kişisel erişim kodunu gir');codePanel.append(codeSummary,access);const reveal=el('input');reveal.type='checkbox';reveal.onchange=()=>{access.type=reveal.checked?'text':'password'};const revealLabel=el('label',' Şifremi göster');revealLabel.prepend(reveal);revealLabel.className='muted';codePanel.append(revealLabel);const remember=el('input');remember.type='checkbox';remember.checked=rememberedCode();const rememberLabel=el('label',' Bu özel cihazda giriş kodumu hatırla');rememberLabel.prepend(remember);rememberLabel.className='muted';codePanel.append(rememberLabel);codePanel.hidden=true;
  function showLogin(){
    if(codePanel.hidden)form.append(codePanel);
    codePanel.hidden=false;codePanel.open=true;access.focus?.();
  }
  
  form.append(draft,attachment,file,fileLabel,send,status);p.append(form);
  p.append(el('p','Mesaj ve seçilen fotoğraf yalnızca gönderdiğinde AI servisine iletilir. Sohbet geçmişi bu oturumun belleğinde kalır; arşivlenmez.','muted'),btn('Yeni sohbet',()=>{chatSession=null;prepare('')},'secondary'));
  if(!endpoint){status.textContent='Gerçek AI yanıtları için güvenli sunucu kurulumu gerekli. Henüz mesaj gönderilemez.';fallbackChat(s.draft,p)}
  function draw(){
    if(s.generating||s.busy){status.textContent='Devam eden işlem bitince tekrar deneyebilirsin.';return}
    if(access.value.trim().length<24){showLogin();status.textContent='Kişisel erişim kodunu gir.';return}
    const request=draft.value.trim();
    const previous=s.messages.at(-1)?.text||'';
    const subject=request.replace(/(?:görsel(?:i|ini)?|gorsel(?:i|ini)?|resim|resmini)\s+(?:üret|uret|oluştur|olustur|yap|göster|goster)[.!?]*$/iu,'').trim();
    const detail=[subject.slice(0,200),previous.slice(0,previous.length>220&&s.art&&previous!==s.art?180:300),s.art===previous?'':s.art||s.messages.at(-2)?.text||''].filter(Boolean).join(' · ').slice(0,400)||'Özgün bir el yapımı seramik obje';
    const preview=vasePreview({form:'',mood:s.design?.mood||s.mood||'Sürpriz'},detail,s,()=>access.value,ok=>{if(!ok)showLogin();else{writeCode(access.value.trim(),remember.checked);codePanel.hidden=true;codePanel.open=false}});
    (s.previews??=[]).push(preview);
    if(subject)s.art=subject;
    s.design=null;s.draft='';draft.value='';status.textContent='';
    p.insertBefore(preview,form);preview.scrollIntoView({block:'nearest'});
  }
  if(endpoint===CHAT_DEFAULT_ENDPOINT){
    const imageTools=el('div');imageTools.style.gridColumn='1 / -1';imageTools.style.order='6';form.append(imageTools);imageTools.append(btn('Görsel üret',draw,'secondary'),el('small','Tarifinden veya son konuşmadan üretir. Fotoğraf gönderilmez. Her üretim 1 ücretli deneme kullanır.','muted'));
  }
  form.onsubmit=async e=>{
    e.preventDefault();if(s.busy||!endpoint)return;
    const message=draft.value.trim()||(s.photo?'Eserimi değerlendir.':'');if(!message)return;
    const code=access.value.trim();if(code.length<24){showLogin();status.textContent='Kişisel erişim kodunu gir.';return}
    if(endpoint===CHAT_DEFAULT_ENDPOINT&&imageRequest(message)&&!/(tasarla|tasarım öner|tarif.*görsel|görsel.*tarif)/i.test(message)){draw();return}
    const m={role:'user',text:message,...(s.photo?{image:s.photo}:{})};
    const selected=s.design&&message.includes(s.design.form)?s.design:null;
    const photoMode=[tasks.color,tasks.decor,tasks.gallery].find(task=>s.messages[0]?.text.startsWith(task[2])||message.startsWith(task[2]));
    const pendingPhoto=photoMode&&!s.photo&&!s.messages.some(item=>item.image)&&message.startsWith(photoMode[2]);
    const photoCount=photoMode&&s.photo&&!/sadece metin|görselsiz/i.test(message)?(photoMode===tasks.color?3:1):0;
    const count=endpoint===CHAT_DEFAULT_ENDPOINT&&!pendingPhoto?(photoCount||illustrationPlan(message,selected)):0;
    const design=count?(selected||{form:'',mood:s.mood||'Sürpriz'}):null;
    const instruction=count?(photoMode?'\nFotoğraftaki eserin biçimini koru. Yeni görsel için her öneride formu da tarif et. ':'')+'\nTam '+count+' farklı eser tasarımı sun. '+(count>1?'Her tasarıma ayrı satırda 1. 2. şeklinde numarayla başla. Giriş, kapanış ve başka numara kullanma. ':'')+'Her eser için önce ad, form, ölçü, doku ve rengi tarif et, ardından kısa yapım adımlarını ver. Her biri en fazla 400 karakter. Görsel servisi ayrıca çalışır.':'';
    const outgoing={...m,text:message+instruction};
    const payload={teacher:s.teacher,mizah:settings.mizah,elestiri:settings.elestiri,samimiyet:settings.samimiyet,messages:[...s.messages.slice(-7).map(({role,text})=>({role,text})),outgoing]};
    s.busy=true;send.disabled=true;draft.disabled=true;file.disabled=true;remove.disabled=true;access.disabled=true;send.textContent='Hocan düşünüyor…';status.textContent='Yanıt hazırlanıyor…';
    const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),65000);
    try{const res=await fetch(endpoint+'/chat',{method:'POST',headers:{'Content-Type':'application/json','Authorization':/^[\x20-\x7e]+$/.test(code)?'Bearer '+code:'Gulden '+btoa(String.fromCharCode(...new TextEncoder().encode(code)))},body:JSON.stringify(payload),signal:ctrl.signal,credentials:'omit',cache:'no-store'});if(res.status===401)showLogin();const data=await res.json();if(!res.ok||typeof data.reply!=='string')throw Error(data.error||'Bağlantı kurulamadı.');writeCode(code,remember.checked);s.design=null;
    const answer={role:'assistant',text:data.reply};
    if(design&&chatSession===s&&data.reply.trim()&&!/^(?:lütfen )?(?:önce )?fotoğraf.{0,50}(?:gönder|yükle)/i.test(data.reply)){
      s.art=data.reply;s.mood=design.mood;clearTimeout(timer);
      status.textContent='Tarif ve görseller birlikte hazırlanıyor…';
      const parts=illustratedParts(data.reply,count);
      answer.cards=parts.map(text=>({text,art:vasePreview({...design,recipe:text},text,{},()=>access.value)}));
      await Promise.all(answer.cards.map(card=>card.art.ready));
    }
    s.messages.push(m,answer);s.draft='';s.photo=null;s.busy=false;if(chatSession===s&&p.isConnected){renderChat();const last=answer.cards?.[0]?.art||document.querySelector('.chat-log .bubble:last-child');last?.scrollIntoView({block:design?'start':'nearest',behavior:'smooth'})}}
    catch(err){if(reservedAuthError(err)){writeCode('');showLogin();}status.textContent=err.name==='AbortError'?'Yanıt zaman aşımına uğradı. Tekrar deneyebilirsin.':(err.message==='Failed to fetch'?'Sunucuya bağlanılamadı. İnternet ve bağlantı ayarlarını kontrol et.':err.message)}
    finally{clearTimeout(timer);s.busy=false;send.disabled=false;draft.disabled=false;file.disabled=false;remove.disabled=false;access.disabled=false;send.textContent='Gönder'}
  };
}
function reservedAuthError(e){return e.message==='Erişim kodu geçersiz.'}
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));go('home');if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{});

