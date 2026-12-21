# guldenish. V1.4.2

iPhone PWA, V1.3 görsel tasarımı ve beş kişilik korunur. Uygulama içi sohbet, fotoğraf seçme ve yazılı analiz için arayüz hazır. Gerçek yanıtların çalışması için bir defalık güvenli sunucu kurulumu gerekir. Kurulum yokken mesaj gönderilemez; alternatif ChatGPT bağlantısı açıkça gösterilir.

## Sunucu kurulumu (yönetici)
GitHub Pages yalnızca statik dosya yayınlar. API anahtarını asla GitHub, site, sohbet veya tarayıcı ayarlarına ekleme.
1. Cloudflare hesabında Workers & Pages üzerinden bu deponun backend dizinini çalışan Worker olarak deploy et (veya `cd backend && npx wrangler deploy`). Wrangler yapılandırması SQLite Durable Object kullanım sayacını oluşturur.
2. Worker Secrets alanına `OPENAI_API_KEY` (yalnızca guldenish (eski adı Güldeninnggg) OpenAI projesine ait anahtar) ve `ACCESS_CODE` (en az 24 karakter, tercihen parola yöneticisiyle oluşturulmuş 32+ rastgele karakter) ekle. Wrangler alternatifi: `npx wrangler secret put OPENAI_API_KEY` ve `npx wrangler secret put ACCESS_CODE`. Model varsayılanı gpt-6.1-terra; proje erişimini kontrol et. Gizli değerler hiçbir zaman depoya commit edilmez.
3. Worker adresini `CHAT_DEFAULT_ENDPOINT` değerine ekle veya uygulamada Ayarlar → Gelişmiş bağlantı ayarları alanına gir. Sadece HTTPS workers.dev adresi kabul edilir. Gülden sohbet ekranında kişisel erişim kodunu girer (API anahtarı değil). Aynı tarayıcı oturumunda kod hatırlanır; kullanıcı kendi özel cihazında hatırlamayı seçerse yerel olarak saklanır. Ayarlardan unutulabilir.
4. Metin, fotoğraf, hatalı kod, bağlantı kaybı ve iPhone ana ekran kurulumunu test et.

## Güvenlik ve sınırlar
- Sunucu yalnızca izinli site origin'i, yüksek entropili erişim kodu ve geçerli isteklerle çalışır; origin tek başına güvenlik değildir.
- Sunucu tarafında tüm cihazlar arasında paylaşılan günlük 30 ve takvim ayında 300 API denemesi sınırı, 8 mesaj/23.000 karakter ve 850 çıktı tokenı sınırı. Bunlar kesin parasal tavan değildir. Başarısız API denemeleri de sayılabilir.
- Fotoğraf kullanıcı gönderdiğinde JPEG olarak küçültülerek aktarılır; her çağrıda yalnızca o çağrının yeni görseli gönderilir. Sunucuda fotoğraf veya sohbet arşivi oluşturulmaz; OpenAI'ye iletilir. Responses API için store:false kullanılır, sağlayıcının kendi veri işleme koşulları geçerlidir.
- Ayarlar cihazda; sohbet sayfa oturumunun belleğinde. Görsel üretme, canlı kamera ve ses bu sürümde yok.
- Önceki V1.3 commit'i: 9fd56ed5f99d7f28ade9eae3fd954e5a92b0b37f.

Marka adı Instagram @guldenish ile uyumlu olarak güncellendi. Mevcut GitHub Pages bağlantısı korunur.

Sunucu adresi: https://guldenish-api.mehmet-440.workers.dev (V1.4.2). Canlı API yanıtı kullanıcı erişim koduyla doğrulanmalıdır.
