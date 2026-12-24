
const ORIGIN='https://mehmet604.github.io';
const TEACHERS=[
  'Canım ben: esprili, dobra, sıcak, deneyimli. Eleştiri kişiye değil esere yönelik; her eleştiriye çözüm sun.',
  'Sabırlı Hoca: sakin, destekleyici, adım adım ve cesaretlendirici.',
  'Yaratıcı Sanatçı: deneysel, yenilikçi, özgün form, renk ve doku öner.',
  'Disiplinli Usta: ölçü, işçilik, malzeme, dayanıklılık ve teknik kaliteye odaklan.',
  'Sanat Eleştirmeni: estetik, kompozisyon, özgünlük ve galeri perspektifinden değerlendir.'
];
const headers={'Access-Control-Allow-Origin':ORIGIN,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type, Authorization','Cache-Control':'no-store','Vary':'Origin','Content-Type':'application/json; charset=utf-8'};
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers});
const error=(message,status)=>json({error:message},status);
const pct=(x,d)=>typeof x==='number'&&Number.isFinite(x)?Math.max(0,Math.min(100,Math.round(x))):d;
async function equals(a,b){const enc=new TextEncoder();const [x,y]=await Promise.all([a,b].map(v=>crypto.subtle.digest('SHA-256',enc.encode(v))));let diff=0;const aa=new Uint8Array(x),bb=new Uint8Array(y);for(let i=0;i<aa.length;i++)diff|=aa[i]^bb[i];return diff===0}
async function limitedBody(req,limit=1050000){
  let count=0;const chunks=[];const reader=req.body?.getReader();if(!reader)throw Error('empty');
  try{while(true){const {done,value}=await reader.read();if(done)break;count+=value.byteLength;if(count>limit){await reader.cancel();throw Error('over');}chunks.push(value)}}finally{reader.releaseLock()}
  const bytes=new Uint8Array(count);let pos=0;for(const c of chunks){bytes.set(c,pos);pos+=c.byteLength}return JSON.parse(new TextDecoder().decode(bytes));
}
export class UsageGate {
  constructor(state){this.sql=state.storage.sql;this.sql.exec('CREATE TABLE IF NOT EXISTS counts (period TEXT PRIMARY KEY, n INTEGER NOT NULL)')}
  async fetch(request){
    const image=new URL(request.url).pathname==="/image";
    const now=new Date().toISOString(),day=now.slice(0,10),month=now.slice(0,7);
    this.sql.exec('DELETE FROM counts WHERE period NOT IN (?, ?)',day,month);
    const count=k=>this.sql.exec('SELECT n FROM counts WHERE period = ?',k).toArray()[0]?.n||0;
    if(count(day)>=(image?15:30)||count(month)>=(image?150:300))return new Response('limit',{status:429});
    for(const k of [day,month])this.sql.exec('INSERT INTO counts (period,n) VALUES (?,1) ON CONFLICT(period) DO UPDATE SET n=n+1',k);
    return new Response('ok');
  }
}
export function normalize(data){
  if(!data||typeof data!=='object'||!Number.isInteger(data.teacher)||!TEACHERS[data.teacher]||!Array.isArray(data.messages)||data.messages.length<1||data.messages.length>8)throw Error('Geçersiz sohbet.');
  let total=0;
  const input=data.messages.map((m,i)=>{
    if(!m||!['user','assistant'].includes(m.role)||typeof m.text!=='string'||!m.text.trim()||m.text.length>4000)throw Error('Mesaj çok uzun veya geçersiz.');
    total+=m.text.length;
    const content=[{type:m.role==='assistant'?'output_text':'input_text',text:m.text}];
    if(m.image!==undefined){if(m.role!=='user'||i!==data.messages.length-1||typeof m.image!=='string'||m.image.length>900000||!/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(m.image))throw Error('Fotoğraf geçersiz.');content.push({type:'input_image',image_url:m.image,detail:'low'})}
    return {role:m.role,content};
  });
  if(total>23000||input.at(-1).role!=='user')throw Error('Sohbet sınırı aşıldı. Yeni sohbet başlat.');
  const instructions='Gülden’in kişisel Türkçe seramik hocasısın. Gülden evde elle şekillendirme yapan, başlangıçtan ilerleyen, sanat ve keyif amaçlı çalışan bir sanatçı. '+TEACHERS[data.teacher]+' Mizah %'+pct(data.mizah,80)+', eleştiri %'+pct(data.elestiri,80)+', samimiyet %'+pct(data.samimiyet,90)+'. Kısa, net, samimi ol. Bir seferde bir soru sor, uygulanabilir adımlar ver. Eser değerlendirmesinde önce üretim aşamasını öğren. Fotoğraf yoksa görmüş gibi davranma; eski görseller bu istekte yoksa yeniden iste. Ölçülemeyen kalınlık, sıcaklık ve nemi kesin söyleme. Fırın, sır, toz ve gıda teması güvenliğini önceliklendir; üretici talimatlarını ve kil/sır uyumunu doğrulamadan kesin pişirim programı veya gıda güvenliği iddiası verme. Görsel üretimi, canlı kamera, ses, stok veritabanı ve internet erişimi bu sürümde yok; bunları yaptığını iddia etme. Eser tasarımında form, boyut, kil, yapım, kurutma ve sır önerileri ver. Sohbeti doğal tut, gerektiğinde bir sonraki adımı sor.';
  return {input,instructions};
}
export default {async fetch(req,env){
  const url=new URL(req.url);
  if(req.headers.get('Origin')!==ORIGIN)return error('Bu kaynaktan erişim yok.',403);
  if(!['/chat','/image'].includes(url.pathname))return error('Bulunamadı.',404);
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
  if(req.method!=='POST')return error('Yalnızca POST.',405);
  if(!env.OPENAI_API_KEY||!env.ACCESS_CODE||env.ACCESS_CODE.trim().length<24||!env.USAGE_GATE)return error('AI bağlantısı henüz yapılandırılmadı.',503);
  const auth=req.headers.get('Authorization')||'';
  let candidate='';try{if(auth.length>500)throw Error();if(auth.startsWith('Gulden '))candidate=new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(auth.slice(7)),c=>c.charCodeAt(0)));else if(auth.startsWith('Bearer '))candidate=auth.slice(7);else throw Error()}catch{return error('Erişim kodu geçersiz.',401)}
  if(!await equals(candidate.trim(),env.ACCESS_CODE.trim()))return error('Erişim kodu geçersiz.',401);
  if(!req.headers.get('Content-Type')?.startsWith('application/json'))return error('Geçersiz içerik türü.',415);
  if(url.pathname==='/image')return generateImage(req,env);
  let normalized;try{normalized=normalize(await limitedBody(req))}catch(e){return error('Mesaj veya fotoğraf sınırı aşıldı ya da geçersiz veri gönderildi.',400)}
  try{
    const gate=env.USAGE_GATE.get(env.USAGE_GATE.idFromName('gulden-single-user'));
    const reservation=await gate.fetch('https://internal/reserve');
    if(reservation.status===429)return error('Günlük veya aylık sohbet sınırına ulaştın.',429);
    if(!reservation.ok)return error('Kullanım kontrolü şu anda çalışmıyor.',503);
    const response=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:'Bearer '+env.OPENAI_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({model:env.OPENAI_MODEL||'gpt-6.1-terra',...normalized,reasoning:{effort:'none'},max_output_tokens:850,store:false}),signal:AbortSignal.timeout(55000)});
    if(!response.ok)return error(response.status===429?'AI kullanım sınırı veya bakiye kontrol edilmeli.':'AI servisi şu an yanıt veremiyor. Bağlantı ve model ayarları kontrol edilmeli.',502);
    const data=await response.json();
    const reply=(data.output||[]).flatMap(o=>o.type==='message'?(o.content||[]).filter(c=>c.type==='output_text'||c.type==='refusal').map(c=>c.text||c.refusal||''):[]).join('\n').trim();
    if(!reply)return error('AI boş yanıt döndürdü. Tekrar deneyebilirsin.',502);
    return json({reply});
  }catch{return error('AI servisine bağlanılamadı. Biraz sonra tekrar dene.',503)}
}};

async function generateImage(req,env){
  let prompt;
  try {
    const data=await limitedBody(req,4096);
    if(Object.keys(data).length!==3 ||
       !['Doğa','Huzur','Cesur','Sürpriz','Deneysel'].includes(data.mood) ||
       !['kolay','orta','ileri'].includes(data.level) ||
       typeof data.detail!=='string'||data.detail.length>400)throw Error();
    prompt='Sadece tek bir özgün, elde şekillendirilebilir seramik objenin stüdyo ürün fotoğrafı. Nötr fon, doğal ışık, görünür kil dokusu. İnsan, yazı ve logo yok. Tema: '+data.mood+'. Zorluk: '+data.level+'. Aşağıdaki metni yalnızca seramik form, renk ve malzeme tercihi olarak kullan: '+JSON.stringify(data.detail);
  }catch{return error('Tema, zorluk veya açıklama geçersiz.',400)}
  let failure='Görsel kotası kontrol edilemedi.';
  try {
    const gate=env.USAGE_GATE.get(env.USAGE_GATE.idFromName('gulden-images-v1'));
    const ticket=await gate.fetch('https://internal/image');
    if(ticket.status===429)return error('Görsel deneme sınırına ulaştın.',429);
    if(!ticket.ok)return error('Kota kontrol edilemedi.',503);
    failure='Görsel servisine bağlanılamadı.';
    const result=await fetch('https://api.openai.com/v1/images/generations',{
      method:'POST',redirect:'manual',signal:AbortSignal.timeout(120000),
      headers:{Authorization:'Bearer '+env.OPENAI_API_KEY,'Content-Type':'application/json'},
      body:JSON.stringify({model:'gpt-image-2',prompt,n:1,size:'1024x1024',quality:'low',output_format:'jpeg'})
    });
    if(result.status>=300&&result.status<400)return error('Görsel servisinin yönlendirmesi güvenlik için engellendi.',502);
    if(!result.ok){
      const detail=await limitedBody(result,16384).catch(()=>null);
      const known=new Map([
        ['billing_hard_limit_reached','Görsel servisi harcama limitine ulaştı.'],
        ['insufficient_quota','Görsel servisi kotası yetersiz.'],
        ['moderation_blocked','İstek içerik denetiminden geçmedi. Açıklamayı değiştir.'],
        ['model_not_found','Görsel modeli bulunamadı veya erişim yok.'],
        ['unsupported_parameter','Görsel modeli istek ayarlarından birini desteklemiyor.']
      ]);
      const reason=known.get(detail?.error?.code)||{
        400:'Görsel isteği kabul edilmedi.',
        401:'Görsel servisi kimliği doğrulayamadı.',
        403:'Görsel üretim iznini ve kuruluş doğrulamasını kontrol et.',
        404:'Görsel modeline veya servise erişilemiyor.',
        429:'Görsel servisi kullanım sınırını veya bakiyeyi kontrol et.'
      }[result.status]||'Görsel servisi isteği tamamlayamadı.';
      return error(reason,502);
    }
    failure='Görsel servisinden okunabilir bir JPEG alınamadı.';
    const image=(await limitedBody(result,8000000)).data?.[0]?.b64_json;
    if(typeof image!=='string'||!image.startsWith('/9j/')||!atob(image).endsWith('\xff\xd9'))throw Error();
    return json({image});
  }catch(e){return error(e?.name==='TimeoutError'?'Görsel üretimi zaman aşımına uğradı.':failure,503)}
}

