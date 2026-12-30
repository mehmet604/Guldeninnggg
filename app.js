'use strict';
const screen=document.querySelector('#screen');
const teachers=[["Canım ben","Dobra, esprili, samimi.","","Ruh halin nasıl?",["Huzurluyum","Enerji doluyum","Biraz moralim bozuk","Beni şaşırt","Eserimi eleştir"]],["Sabırlı Hoca","Sakin ve destekleyici.","","Ne yapmak seni mutlu eder?",["Küçük bir eser","Yarım kalan eserim","Yeni bir teknik","Biraz sohbet"]],["Yaratıcı Sanatçı","Deneysel ve özgür.","","Nereden ilham alalım?",["Doğa","Mimari","Deniz","Hayal gücü"]],["Disiplinli Usta","Teknik ve titiz.","","Hangi beceriyi geliştireceğiz?",["Form","Birleşim","Yüzey","Sır ve fırın"]],["Sanat Eleştirmeni","Estetik ve sorgulayıcı.","","İzleyiciye ne hissettirmek istiyorsun?",["Huzur","Merak","Güç","Şaşkınlık"]]];
const greetings=[["Canım ben, bugün çamura ne anlatıyoruz?","Bugün sanat mı yapıyoruz, terapi mi?","Çamur hazır. İlhamın bahanesi ne?","Bugün biraz şekil verelim hayata.","Bakalım bugün çamur mu söz dinleyecek, sen mi?","İlham geldi mi, yoksa yine ben mi halledeyim?","Önlüğünü tak, mükemmeliyetçiliği dışarıda bırak.","Bugün de mükemmel olmamaya hazır mısın?","Çamur bekliyor, sanatçı hanım.","Canım ben, bugün hangi şaheseri kurtarıyoruz?","Vazo mu yapalım, vazoyu mu ikna edelim?","Yer çekimi de mesaiye başladı, haberin olsun.","Kahveyi içtin mi? Fincanı biz yapacağız.","Şu masaya biraz sanat bulaştıralım.","Bugün simetriye izin verdim. Tatilde.","Canım ben, eller temizken son dileğin ne?","Çamurla randevun vardı, buyur.","Bir tutam cesaret, iki avuç çamur. Başlayalım.","Bugün kimin kulpunu takıyoruz?","Önlük temizse acilen müdahale edelim.","Bir kaseyle başlayalım. Takıma söz vermiyorum.","Çamur yoğrulur, fikir değişir. Rahatız.","Canım ben, bugün masayı kim dağıtıyor?","Müzeler beklesin, önce şu tabağı yapalım.","Vazonun boynu uzun, sabrımız nasıl?","Bugün cetvel mi kazansın, göz kararı mı?","İlham yoldaymış. Biz başlayalım.","Bir parça çamur var, iddiası büyük.","Canım ben, çamurun gönlünde ne yatıyor?","Bugün parmak izlerimizi saklamıyoruz.","Şu boş rafa bir komşu lazım.","Biraz eğrilik mi? Önce bir görelim.","Bugün çiçeğe mi vazo, vazoya mı çiçek?","Kolları sıva, başrol ellerinin.","Çamur sofrada. Menüde ne var?","Bugün kiloyla sanat yapıyoruz, gramla sabır.","Bir fincanlık maceraya var mısın?","Canım ben, atölye sensiz pek usluydu.","Sır saklar mısın? Ben renklerini merak ediyorum.","Bugün de çamurun havasını alalım.","Atölye açıldı, bahaneler kapandı.","Sanatçı geldi. Çamur, toparlan!","Bugün masada ne var, büyük planlar mı minik kaseler mi?","Canım ben, şu çamura bir kariyer seçelim.","Fincan hazır sayılır. Sadece yapması kaldı.","Bugün biraz da ellerin konuşsun, ben denerim susmayı.","Çamurun planı yokmuş. Bizim var mı?","Kase mi, heykel mi? Çamura da soralım.","Önce çamur, sonra dünya meseleleri.","Canım ben, bugün hangi fikre el koyuyoruz?"],["Hoş geldin Gülden, bugün acelemiz yok.","Bir avuç çamurla başlayabiliriz.","Bugün ellerin nasıl bir tempo istiyor?","İstersen önce çamura dokunalım.","Kaldığımız yerden sakince devam edelim mi?","Bugün küçük bir adım yeter.","Sana en kolay gelen yerden başlayalım.","Birlikte yavaş yavaş şekil verelim.","Bugün sadece denemeye de yer var.","Önce rahatça otur, sonra başlarız.","Küçük bir kaseye ne dersin?","Bir kenarı düzeltmek de güzel bir başlangıç.","Bugün bitirmek zorunda değilsin.","Elinin alışması için zamanımız var.","Önce sevdiğin bir formu hatırla.","Bugün neye vakit ayırmak istersin?","Birlikte ilk izi bırakalım mı?","İstersen aynı hareketi tekrar deneyelim.","En çok hangi adımda yanında olayım?","Bir parçayı eline alıp ağırlığını hisset.","Bugün çamurun dokusuna kulak verelim.","İlk denemeyi kendimize saklayabiliriz.","Birlikte sade bir çizgiyle başlayalım.","Şu an aklında bir renk var mı?","İstersen önce bir eskiz çizelim.","Bugün tek bir ayrıntıya odaklanabiliriz.","Gülden, ellerine biraz zaman tanı.","Biraz bakmak da çalışmanın parçası.","İlk kıvrımı birlikte yapalım mı?","Bugün sana tanıdık gelen bir teknik seçelim.","Küçük bir deneme parçası hazırlayalım mı?","Bir nefes al, omuzlarını gevşet.","İstersen bugün sadece yüzeyle oynayalım.","Yarım kalan parçana birlikte bakalım mı?","Biraz çamur, biraz sen. Bu kadarı yeter.","Bugün en çok neyi öğrenmek istersin?","Sevdiğin bir fincanı eline alarak başlayalım.","Yeni bir şey denemek için buradayım.","İlk adımı sen seç, ben eşlik edeyim.","Bir köşeyi yumuşatarak başlayabiliriz.","Bugün ellerine en iyi ne gelir?","Küçük bir top yapıp avucunda döndür.","Önce neyi sevdiğini bulalım.","Bugün bir yaprak iziyle başlayalım mı?","Birlikte adım adım ilerleriz.","Aklındaki şekli bana anlatmak ister misin?","Bugün kendine ne yapmak istersin?","Sakin bir atölye molasına hoş geldin.","Bir çizgiyi beğenene kadar deneyebiliriz.","Gülden, bugün hangi parçaya dönelim?"],["Bir bulutun kulpu olsaydı nasıl olurdu?","Bugün bir dalganın kıyısını kıvıralım.","Bir vazo rüzgârda nasıl eğilir?","Çamurdan bir sessizlik yapalım mı?","Bir yaprağın damarlarını büyütelim.","Deniz kabuğunun içinden bir kase çıkar mı?","Bugün gölgeleri şekillendirelim.","Bir meyveyi ikiye kesince hangi form saklanır?","İki küçük vazo birbirine yaslansa?","Bugün bir çizgiyi ayağa kaldıralım.","Bir çakıl taşına boyun verelim mi?","Ya fincanın kulpu bir sarmaşık olsa?","Yağmurun izini çamura nasıl alırız?","Bir ağacın kabuğunu porselen gibi düşün.","Bugün mavinin şeklini bulalım.","Bir avuç geceyi hangi renkle sırlardın?","Bir kuşun uçuşunu tek kıvrıma sığdıralım.","Dalgayı ters çevirsek kase olur mu?","Bugün bir çiçeğin gölgesinden başlayalım.","Bir pencereyi vazoya dönüştürelim mi?","Kâğıt gibi katlanan bir tabak düşün.","Birbirine cevap veren üç form yapalım mı?","Bugün çizgiler masadan taşsın.","Bir mercanın ritmini ödünç alalım.","Bir anını küçük bir objeye dönüştür.","Ya vazonun iki ağzı olsaydı?","Sabah ışığına hangi doku yakışır?","Bir taşın içindeki boşluğu düşün.","Bugün parmak izinden bir desen doğsun.","Bir kaseyi sadece kıvrımlarla çizelim.","Mantarların altındaki çizgileri hatırlıyor musun?","Bir kumaşın dökümünü çamurla yakalayalım.","Güneş batarken bir tabak ne renk olur?","Bugün bir tohumu devleştirelim.","Bir vazoya küçük bir pencere açsak?","Kıyıya vuran köpüğü nasıl şekillendirirdin?","Bir şarkının ritmini kenara işleyelim.","Bugün iki zıt dokuyu buluşturalım.","Bir narın içinden bir koleksiyon çıkar mı?","Sadece üç yuvarlakla ne anlatırız?","Bir kulp kendi başına heykel olabilir mi?","Bugün bir gölgeye gövde verelim.","Çamurdan küçük bir ada kuralım.","Bir sarmalın ucunda ne var?","Bir çiçek açmadan hemen önceki hâlini düşün.","Bugün bir renkten yola çıkalım.","Bir çatı çizgisini tabağa taşıyalım.","Bir damla suyu yüz kat büyütelim mi?","Kasenin kenarında bir manzara düşün.","Bugün hayalindeki en tuhaf vazoyu çizelim."],["Bugün tek bir beceri seçelim.","Başlamadan önce hedef ölçüyü yaz.","Önce formun profilini çizelim.","Bugün taban dengesine çalışalım.","Hangi birleşimi geliştirmek istiyorsun?","İlk iş, kullandığın kili tanımla.","Bugün kenar kalınlıklarını karşılaştıralım.","Bir cetvel al, göz kararını sınayalım.","Önce gerekli aletleri ayır.","Bugün iki eş parça yapmayı deneyelim.","Tabanın masaya nasıl oturduğunu kontrol edelim.","Bugün bir kulpun açısını inceleyelim.","Formu göz hizasında değerlendirelim.","Başlamadan önce çalışma yüzeyini hazırla.","Bugünkü denemenin tarihini kaydet.","Önce parçanın hangi aşamada olduğunu söyle.","Bugün yüzeyi yandan ışıkla inceleyelim.","Üç eşit çamur parçası tartalım.","Önce ağız çapını belirleyelim.","Gövdenin en geniş yeri neresi olacak?","Bugün düzgün bir plaka açmaya çalışalım.","Bir deneme plakası için kod seç.","Önce kilin ürün koduna bakalım.","Bugün tek bir değişkeni sınayalım.","Yükseklik ve genişlik oranını belirle.","Birleşecek yüzeylerin nemini karşılaştıralım.","Bugün iç yüzeyi de dikkatle inceleyelim.","İşe bir kesit çizimiyle başlayalım.","Formun eksenini işaretleyelim.","Kulp için önce bir kâğıt şablon hazırla.","Bugün tek kalınlıkta fitil çalışalım.","Önce kurutma planını yapalım.","Kenar çizgisini dört yönden kontrol et.","Bugün taban ve gövde geçişini çalışalım.","Sır denemesi için etiket bilgilerini getir.","Önceki denemenin ölçülerini açalım.","Bugün bir formu iki ölçekte deneyelim.","İlk adım, çamurun kıvamını kontrol etmek.","Bugün alet izlerine odaklanalım.","Bir cetvel ve eskiz defteriyle başlayalım.","Bugün büzülme payını inceleyelim.","Bitmiş parçanın hedef ölçüsü nedir?","Önce örnek parçanın ağırlığını kaydet.","Bugün ağız kenarını tek harekette düzeltmeyi deneyelim.","Doku denemelerini numaralandıralım.","Önce kulpun parmak boşluğunu planlayalım.","Bugün ayak halkasının oranına bakalım.","Kilin ve sırın pişirim aralıklarını karşılaştıralım.","İlk denemeyi fotoğraflayarak başlayalım.","Bugün hangi ölçüyü tutturmak istiyorsun?"],["İlk bakışta gözün nereye gidiyor?","Bu parçaya hangi mesafeden bakmalı?","Eserin en sessiz tarafı neresi?","Bugün siluetin gücünü konuşalım.","Bu form hangi duyguyu taşıyor?","Bir ayrıntıyı çıkarsan ne kalır?","Işık bu yüzeyde nerede duruyor?","Bu parçayı bir galeride nereye koyardın?","İlk izlenimini üç kelimeyle anlat.","Bu formun en cesur kararı ne?","Bir izleyici önce neyi fark etsin?","Renk formu nasıl değiştiriyor?","Bu esere hangi başlık yakışır?","Gözün nerede dinleniyor?","Bugün boşluğun payına bakalım.","Bu kıvrım sana ne hatırlatıyor?","Hangi iz senin imzan olabilir?","Eser arkadan da ilginç mi?","Formun ağırlığını nerede hissediyorsun?","Bu parçanın yanında ne sergilerdin?","Doku bakışı nasıl yönlendiriyor?","Bu yüzey dokunma isteği uyandırıyor mu?","Bugün oranların yarattığı etkiye bakalım.","Bu parçayı gölgesinden tanır mıydın?","Hangi ayrıntı diğerlerini gölgede bırakıyor?","Bu eserde zamanın izi var mı?","Parça tek başına yeterince güçlü mü?","Sır hangi çizgiyi öne çıkarıyor?","Bu form sana yakın mı, mesafeli mi?","Bir koleksiyonun ilk parçası hangisi olurdu?","Bugün tekrarlanan çizgilerin ritmine bakalım.","Sence bu eser nerede tamamlanıyor?","Bu form daha büyük olsa etkisi değişir mi?","İzleyici eserin çevresinde dolaşmak ister mi?","Bu parçanın en iyi açısı hangisi?","Yüzeydeki hangi izi korumak istersin?","Bugün bir parçayı renksiz hayal edelim.","Bu eser hangi mekânda kendini gösterir?","Formun en kırılgan görünen yeri neresi?","Bu parçayla hangi anı saklamak istersin?","Ağız çizgisi esere nasıl bir ifade veriyor?","Bu parçayı senin yapan ne?","Hangi karşıtlık bakışı canlı tutuyor?","Eserin bir eşi olsa nasıl görünürdü?","Bugün ilk eskizle son hâli karşılaştıralım.","Bu formda gözünü şaşırtan ne var?","Bir kaide bu parçayı nasıl değiştirir?","Bu eserin hikâyesi nerede başlıyor?","Sergide hangi parçanın önünde dururdun?","Gülden, bu eserde en çok neyi savunursun?"]];
const decks=[];
function refreshGreeting(i){
 const key='gulden-greetings-v1-'+i, pool=greetings[i];
 let d=decks[i];
 if(!d)try{d=JSON.parse(localStorage.getItem(key))}catch{}
 if(!Array.isArray(d?.left)||!d.left.every(n=>Number.isInteger(n)&&pool[n]))d={left:[]};
 if(!d.left.length){
  d.left=pool.map((_,n)=>n);
  for(let k=d.left.length-1;k>0;k--){
   const j=Math.floor(Math.random()*(k+1));
   [d.left[j],d.left[k]]=[d.left[k],d.left[j]];
  }
  if(d.left.at(-1)===d.last)d.left.reverse();
 }
 d.last=d.left.pop();decks[i]=d;
 teachers[i][2]=pool[d.last];
 try{localStorage.setItem(key,JSON.stringify(d))}catch{}
}
teachers.forEach((t,i)=>{t[2]=greetings[i][0]});
let activeWelcome;
function activateWelcome(i){
 if(activeWelcome!==Number(i))refreshGreeting(i);
 activeWelcome=Number(i);
}

const tasks={review:['Eserimi incele','İstersen eserinin fotoğrafını sohbet içinde seç.','Eserimin fotoğrafını göndereceğim. Üretim aşamasını sor, formu ve işçiliği değerlendir.'],design:['Yeni eser tasarla','Birlikte özgün bir eser yaratalım.','Elle şekillendirmeye uygun üç tasarım öner. Seçtiğim eser için ölçüleri ve yapım aşamalarını açıkla. '],color:['Renk stüdyosu','Formu koruyarak renklerle oynayalım.','Fotoğrafını göndereceğim eser için üç sır ve renk alternatifi öner. Gerçek pişirim sonucu değişebilir.'],inspire:['İlham ver','Bugün sıradan bir şey yapmayalım.','Ruh halimi sor ve üç özgün seramik fikri öner.'],learn:['Seramik öğren','Adım adım, acele etmeden.','Bana elle şekillendirme öğret. Her adımın ardından uygulamamı bekle.'],tech:['Teknik yardım','Önce sorunu ve malzemeleri anlayalım.','Teknik seramik sorunumu analiz et. Fırın veya sır konusunda üretici bilgilerini doğrulamadan kesin program önerme.'],decor:['Evimde nasıl durur?','Eserini yaşam alanında hayal et.','Eser ve ev fotoğraflarımı iste, ardından eserin evimde yerleşimini tarif et.'],gallery:['Profesyonel fotoğraf','Eserine galeri görünümü kazandır.','Eser fotoğrafımı iste ve formunu koruyan profesyonel çekim ve sunum önerileri ver.']};
let settings={teacher:0,mizah:80,elestiri:80,samimiyet:90,url:'https://chatgpt.com/'};try{Object.assign(settings,JSON.parse(localStorage.getItem('gulden-settings')||'{}'))}catch{}; if(!teachers[settings.teacher])settings.teacher=0;
function save(){try{localStorage.setItem('gulden-settings',JSON.stringify(settings))}catch{}}
function el(tag,txt,cls){const e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;return e}function btn(txt,fn,cls='choice'){const e=el('button',txt,cls);e.type='button';e.onclick=fn;return e}function panel(title){window.scrollTo(0,0);screen.replaceChildren();const p=el('div','','panel');p.append(btn('‹ Ana sayfa',()=>go('home'),'back'),el('h2',title));screen.append(p);return p}
function go(page){window.scrollTo(0,0);screen.replaceChildren();if(page==='home'){activateWelcome(settings.teacher);const hero=el('div','','hero');const welcome=el('h2',teachers[settings.teacher][2]);welcome.style.cssText='max-width:70%;font-size:clamp(20px,6vw,27px);line-height:1.12;overflow-wrap:anywhere';hero.style.cssText='min-height:215px;height:auto';hero.append(welcome);screen.append(hero,btn('Kiminle çalışsam bilemiyorum…',()=>go('teachers'),'primary'));if(chatSession)screen.append(btn('Sohbetine devam et',()=>renderChat(),'secondary'));const grid=el('div','','tiles');[['review','Eserimi incele','', 'photo'],['design','Yeni eser tasarla','✎'],['color','Renk stüdyosu','◒'],['studio','Atölyem','♧'],['inspire','İlham ver','✧','wide']].forEach(([id,t,icon,c])=>{const b=btn('',()=>go(id),'tile '+(c||''));b.append(el('h3',t),el('span',icon));grid.append(b)});screen.append(btn('♡ İlham Aldıklarım',()=>album.list(),'book-home'),grid)}else if(page==='inspire'){renderInspiration()}else if(page==='teachers'){teachers.forEach((t,i)=>{if(i!==activeWelcome)t[2]=greetings[i][Math.floor(Math.random()*50)]});const p=panel('Kiminle çalışsam bilemiyorum…');p.append(el('p','Bugün kimin enerjisi sana uyuyor?'));teachers.forEach((t,i)=>{const b=btn('',()=>choose(i));b.append(el('strong',t[0]),el('small',t[1]),el('small',t[2]));p.append(b)});p.append(btn('Sürpriz yap, sen seç!',()=>choose(Math.floor(Math.random()*teachers.length)),'primary'))}else if(page==='studio'){const p=panel('Atölyem');['learn','tech','decor','gallery'].forEach(k=>p.append(btn(tasks[k][0],()=>go(k))));p.append(btn('Kil ve sır danışmanlığı',()=>prepare('Kil ve sır etiketlerimin fotoğraflarını incele.')),btn('Fotoğraflarım',()=>go('photos')))}else if(page==='photos'){const p=panel('Fotoğraflarım');p.append(el('p','iPhone albümünden seçtiğin fotoğrafı önizleyip hocana gösterebilirsin.'));const f=el('input');f.type='file';f.accept='image/*';const preview=el('img','','preview');preview.alt='Seçilen eser';preview.hidden=true;f.onchange=async()=>{selectedPhoto=null;preview.hidden=true;if(f.files[0]){try{selectedPhoto=await resizePhoto(f.files[0]);preview.src=selectedPhoto;preview.hidden=false}catch(e){alert(e.message)}}};p.append(f,preview,btn('♡ İlham Aldıklarıma kaydet',async()=>{if(!selectedPhoto){alert('Önce bir fotoğraf seç.');return}try{await album.fromPhoto(selectedPhoto)}catch{alert('Fotoğraf kaydedilemedi.')}},'secondary'),btn('Eserimi incele',()=>prepare(tasks.review[2]),'primary'),el('p','Fotoğraf yalnızca sohbetten Gönder dediğinde AI servisine gönderilir. Albümün tamamı okunmaz.','muted'))}else if(page==='settings'){const p=panel('Ayarlar');const sel=el('select');teachers.forEach((t,i)=>{const o=el('option',t[0]);o.value=i;sel.append(o)});sel.value=settings.teacher;sel.onchange=()=>{settings.teacher=Number(sel.value);save()};p.append(sel);[['mizah','Mizah'],['elestiri','Eleştiri'],['samimiyet','Samimiyet']].forEach(([k,t])=>{const label=el('label',t+' %'+settings[k]);const r=el('input');r.type='range';r.min=0;r.max=100;r.value=settings[k];r.setAttribute('aria-label',t);r.oninput=()=>{settings[k]=Number(r.value);label.textContent=t+' %'+r.value;save()};p.append(el('p'),label,r)});p.append(el('p','Seramik hocası proje veya özel GPT bağlantısı'));const u=el('input');u.type='url';u.value=settings.url;p.append(u,btn('Bağlantıyı kaydet',()=>{try{const x=new URL(u.value);if(x.protocol!=='https:'||!['chatgpt.com','www.chatgpt.com'].includes(x.hostname))throw Error();settings.url=x.href;save();status.textContent='Kaydedildi.'}catch{status.textContent='Geçerli bir https://chatgpt.com bağlantısı gir.'}}));const status=el('p','','muted');p.append(status);connectionSettings(p);p.append(el('p','iPhone: Safari → Paylaş → Ana Ekrana Ekle. Ayarlar yalnızca bu cihazda saklanır.','muted'))}else if(tasks[page]){const [title,desc,prompt]=tasks[page],p=panel(title);p.append(el('p',desc));const extra=el('textarea');extra.rows=3;extra.placeholder='İstersen bir şey ekle…';p.append(extra,btn('Hocamla devam et',()=>prepare(prompt+' '+extra.value),'primary'))}}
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
 p.append(accessBox,ideas,notice,el('p','Her seferinde 1 sohbet ve 3 ücretli görsel denemesi kullanılır. Günde 50, ayda 300 deneme. Başarısız servis istekleri de sayılır. Yeni üretimden önce görselini indir.','muted'),cards);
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
function choose(i){activateWelcome(i);settings.teacher=i;save();const t=teachers[i],p=panel(t[0]);p.append(el('p',t[2]),el('h3',t[3]));t[4].forEach(a=>p.append(btn(a,()=>followup(i,a))));p.append(btn('Serbest sohbet',()=>prepare('Benimle kendi tarzında seramik sohbeti başlat.'),'primary'))}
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
  const form=el('form','','chat-form'),draft=el('textarea');draft.rows=3;draft.maxLength=3000;draft.placeholder='Hocana bir şey sor…';draft.value=s.draft;draft.setAttribute('aria-label','Mesajın');draft.oninput=()=>s.draft=draft.value;
  const attachment=el('div','','attachment'),photo=el('img','','chat-photo');photo.alt='Gönderilecek eser';const remove=btn('Fotoğrafı kaldır',()=>{s.photo=null;paintPhoto()},'secondary');
  function paintPhoto(){attachment.hidden=!s.photo;if(s.photo)photo.src=s.photo;else photo.removeAttribute('src')}
  attachment.append(photo,remove);paintPhoto();
  const file=el('input');file.type='file';file.accept='image/*';file.id='chat-photo-input';file.className='visually-hidden';const fileLabel=el('label','＋ Eser fotoğrafı','file-label');fileLabel.htmlFor=file.id;
  const send=el('button',s.busy?'Hocan düşünüyor…':'Gönder','primary');send.type='submit';send.disabled=s.busy||!endpoint;
  file.onchange=async()=>{if(!file.files[0])return;send.disabled=true;try{s.photo=await resizePhoto(file.files[0]);paintPhoto();status.textContent='Fotoğraf hazır; yalnızca Gönder’e basınca AI servisine iletilecek.'}catch(e){status.textContent=e.message}finally{send.disabled=s.busy||!endpoint;file.value=''}};
  const access=el('input');access.type='password';access.autocomplete='off';access.placeholder='Kişisel erişim kodu';access.setAttribute('aria-label','Kişisel erişim kodu');access.value=readCode();
  const codePanel=el('dialog');codePanel.className='code-panel';const codeSummary=el('h3','Atölyeye giriş');codePanel.append(codeSummary,access);const reveal=el('input');reveal.type='checkbox';reveal.onchange=()=>{access.type=reveal.checked?'text':'password'};const revealLabel=el('label',' Şifremi göster');revealLabel.prepend(reveal);revealLabel.className='muted';codePanel.append(revealLabel);const remember=el('input');remember.type='checkbox';remember.checked=rememberedCode();const rememberLabel=el('label',' Bu özel cihazda giriş kodumu hatırla');rememberLabel.prepend(remember);rememberLabel.className='muted';codePanel.append(rememberLabel);codePanel.style.cssText='width:min(90vw,390px);border:0;border-radius:20px;padding:22px;background:#fffaf1;color:#483326;margin:auto';
  const notice=el('p','','muted'),confirmLogin=el('button','Giriş yap ve gönder','primary');
  confirmLogin.type='submit';
  const login=el('form');
  login.append(...Array.from(codePanel.children),notice,confirmLogin,btn('Vazgeç',()=>codePanel.close(),'secondary'));
  codePanel.append(login);
  codePanel.setAttribute('aria-label','Atölyeye giriş');
  function hideLogin(){if(codePanel.open)codePanel.close();access.type='password';reveal.checked=false}
  codePanel.onclose=()=>{access.type='password';reveal.checked=false};
  login.onsubmit=e=>{
    e.preventDefault();
    if(access.value.trim().length<24){notice.textContent='Kod eksik. Kişisel erişim kodunun tamamını gir.';access.focus();return}
    hideLogin();form.requestSubmit();
  };
  function showLogin(){
    if(!p.isConnected)return;
    if(!codePanel.isConnected)p.append(codePanel);
    notice.textContent=access.value.trim().length>=24?'Kod kabul edilmedi. Kontrol edip tekrar dene.':'Devam etmek için kişisel erişim kodunu gir.';
    if(!codePanel.open)codePanel.showModal();
    access.disabled=false;access.focus();
  }
  
  form.append(draft,attachment,file,fileLabel,send,status);p.append(form);
  p.append(el('p','Mesaj ve seçilen fotoğraf yalnızca gönderdiğinde AI servisine iletilir. Sohbet geçmişi bu oturumun belleğinde kalır; arşivlenmez.','muted'),btn('Yeni sohbet',()=>{chatSession=null;prepare('')},'secondary'));
  if(!endpoint){status.textContent='Gerçek AI yanıtları için güvenli sunucu kurulumu gerekli. Henüz mesaj gönderilemez.';fallbackChat(s.draft,p)}
  function draw(){
    if(s.generating||s.busy){status.textContent='Devam eden işlem bitince tekrar deneyebilirsin.';return}
    if(access.value.trim().length<24){status.textContent='';showLogin();return}
    const request=draft.value.trim();
    const previous=s.messages.at(-1)?.text||'';
    const subject=request.replace(/(?:görsel(?:i|ini)?|gorsel(?:i|ini)?|resim|resmini)\s+(?:üret|uret|oluştur|olustur|yap|göster|goster)[.!?]*$/iu,'').trim();
    const detail=[subject.slice(0,200),previous.slice(0,previous.length>220&&s.art&&previous!==s.art?180:300),s.art===previous?'':s.art||s.messages.at(-2)?.text||''].filter(Boolean).join(' · ').slice(0,400)||'Özgün bir el yapımı seramik obje';
    const preview=vasePreview({form:'',mood:s.design?.mood||s.mood||'Sürpriz'},detail,s,()=>access.value,ok=>{if(!ok)showLogin();else{writeCode(access.value.trim(),remember.checked);hideLogin()}});
    (s.previews??=[]).push(preview);
    if(subject)s.art=subject;
    s.design=null;s.draft='';draft.value='';status.textContent='';
    p.insertBefore(preview,form);preview.scrollIntoView({block:'nearest'});
  }
  form.onsubmit=async e=>{
    e.preventDefault();if(s.busy||!endpoint)return;
    const message=draft.value.trim()||(s.photo?'Eserimi değerlendir.':'');if(!message)return;
    const code=access.value.trim();if(code.length<24){status.textContent='';showLogin();return}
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
    try{const res=await fetch(endpoint+'/chat',{method:'POST',headers:{'Content-Type':'application/json','Authorization':/^[\x20-\x7e]+$/.test(code)?'Bearer '+code:'Gulden '+btoa(String.fromCharCode(...new TextEncoder().encode(code)))},body:JSON.stringify(payload),signal:ctrl.signal,credentials:'omit',cache:'no-store'});if(res.status===401)throw Error('Erişim kodu geçersiz.');const data=await res.json();if(!res.ok||typeof data.reply!=='string')throw Error(data.error||'Bağlantı kurulamadı.');writeCode(code,remember.checked);hideLogin();s.design=null;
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

