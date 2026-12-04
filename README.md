# Özari Hurda Metal — Web Sitesi

Bursa geneli için kurumsal, SEO ve mobil uyumlu statik hurda alım web sitesi. Bu proje, `bursa-hurda-metal` (İkizler Hurdacılık / İzmir) klasöründeki şablondan çoğaltılıp yeni müşteri için yeniden markalanmıştır.

- **Firma:** Özari Hurda Metal
- **Telefon / WhatsApp:** 0535 573 95 30
- **E-posta:** info@bursahurdaalimsatim.com.tr *(yer tutucu — gerçek e-posta belirlenince değiştirin)*
- **Adres:** Bursa Geneli (Adrese Servis — sabit adres belirtilmedi)
- **Domain:** https://bursahurdaalimsatim.com.tr

## ⚠️ Yayına almadan önce yapılması gerekenler

1. **Görseller:** Logo (`img/logo.avif`) ve favicon (`img/favicon.png`, logodaki "Ö" işaretinden kırpıldı) gerçek Özari Hurda Metal materyalidir. Bakır, çinko, kağıt/kitap ve karton hizmet sayfalarındaki fotoğraflar da (`img/bursa-*.avif`) gerçektir. Ancak `img/izmir-*.avif` önekiyle başlayan diğer fotoğraflar (demir-çelik, alüminyum, krom, sarı pirinç, kablo, akü, beyaz eşya, sanayi, tesis/iş makinesi) hâlâ şablonun alındığı İzmir'deki firmaya ait eski fotoğraflardır — **bunlar için de gerçek Özari Hurda Metal fotoğrafları temin edilmeden siteyi yayına almayın.** Yeni fotoğraf eklerken:
   1. Fotoğrafı `img/` klasörüne (tercihen `.avif`, performans için) ekleyin.
   2. `build.js` içindeki ilgili `og:`/`img:` alanını, `galImgs` listesini veya `index.html`/`hizmetlerimiz.html` içindeki `img/...` referansını güncelleyin.
   3. `node build.js` komutunu tekrar çalıştırın.
2. **E-posta:** `info@bursahurdaalimsatim.com.tr` yer tutucudur; gerçek e-posta adresi belirlenince `build.js` başındaki `EMAIL` sabitini ve `index.html`/`hizmetlerimiz.html` içindeki `mailto:` bağlantılarını güncelleyin.
3. **Google Tag Manager:** `GTM-W7G5NZM3` kimliğiyle aktif (`build.js` başında `GTM_ENABLED=true`). Google Ads dönüşüm etiketi (`gtag.js`, `GOOGLE_TAG_ENABLED`) ise hâlâ kapalı; kendi Ads kimliğinizi aldığınızda `build.js` başındaki `GOOGLE_TAG_ID` değerini girip `GOOGLE_TAG_ENABLED = true` yapın; `index.html`/`hizmetlerimiz.html` elle düzenlendiği için oraya da aynı kimliği ekleyin.
4. **Anticlick (tıklama sahtekarlığı koruması):** `data-campaign="ozmetal"` ile aktif (`build.js` başında `ANTICLICK_KEY`/`ANTICLICK_CAMPAIGN`).
4. **Sosyal medya:** `build.js` başındaki `SOCIAL` nesnesi şu an boş — gerçek Instagram/Facebook hesabı açıldığında oraya eklenirse footer ve gerekirse JSON-LD otomatik güncellenir. Uydurma bir hesap eklenmemiştir.

## Sayfalar (21)

| Dosya | Sayfa |
|---|---|
| `index.html` | Anasayfa (hero, hizmetler, süreç, bölgeler, teklif formu) |
| `hakkimizda.html` | Kurumsal / Hakkımızda |
| `hizmetlerimiz.html` | Tüm hizmetler |
| `demir-celik-hurda.html` | Demir-Çelik Hurda (SEO) |
| `bakir-hurda.html` | Bakır Hurda (SEO) |
| `aluminyum-hurda.html` | Alüminyum Hurda (SEO) |
| `krom-hurda.html` | Krom Hurda (SEO) |
| `cinko-hurda.html` | Çinko Hurda (SEO) |
| `sari-pirinc-hurda.html` | Sarı Pirinç Hurda (SEO) |
| `kablo-hurda.html` | Kablo Hurda (SEO) |
| `aku-hurda.html` | Akü Hurda (SEO) |
| `beyaz-esya-hurdasi.html` | Beyaz Eşya Hurdası (SEO) |
| `kagit-kitap-hurda.html` | Kağıt & Kitap Hurdası (SEO) |
| `karton-hurda.html` | Karton Hurda (SEO) |
| `sanayi-hurdasi.html` | Sanayi & Fabrika Hurdası (SEO) |
| `hizmet-bolgelerimiz.html` | Bursa 8 ilçe (Yıldırım, Osmangazi, Nilüfer, Kestel, Gürsu, Mudanya, İnegöl, Gemlik) |
| `sss.html` | Sıkça sorulan sorular |
| `galeri.html` | Fotoğraf galerisi |
| `iletisim.html` | İletişim + teklif formu + harita |
| `gizlilik-politikasi.html` | Gizlilik Politikası / KVKK aydınlatma metni |
| `cerez-politikasi.html` | Çerez Politikası |
| `kullanim-sartlari.html` | Kullanım Şartları |
| `404.html` | Hata sayfası |

Not: Bu projede henüz gerçek müşteri yorumu bulunmadığından `yorumlar.html` sayfası ve sahte/uydurma değerlendirme (review/AggregateRating) içeriği **bilerek eklenmemiştir**. Gerçek müşteri yorumları toplandıkça ayrıca eklenebilir.

## Yapay Zekâ (LLM) Dosyaları

- **`llms.txt`** — sitenin kök dizininde, ChatGPT/Claude/Perplexity gibi yapay zekâ asistanlarının firmayı ve hizmetleri hızlıca anlayabilmesi için yapılandırılmış bir özet (llmstxt.org standardı). Hizmet/sayfa eklediğinizde bu dosyayı da güncelleyin.
- **`robots.txt`** — GPTBot, ChatGPT-User, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, Applebot-Extended, CCBot gibi yapay zekâ tarayıcılarına açıkça `Allow: /` verildi; böylece AI arama/asistan sonuçlarında (AI Overviews, ChatGPT arama vb.) görünürlük engellenmez.

## Google Ads Uyum Dosyaları

Google Ads hesabı açıp reklam yayınlamadan önce/sonra genelde istenen üç yasal sayfa eklendi ve footer'a link verildi:

- `gizlilik-politikasi.html` — KVKK aydınlatma metni + Google reklam çerezleri bilgilendirmesi
- `cerez-politikasi.html` — çerez türleri ve yönetimi
- `kullanim-sartlari.html` — site kullanım şartları

**Çerez onay banner'ı:** Tüm sayfalarda ilk ziyarette çıkan "Kabul Et / Reddet" banner'ı eklendi (`js/main.js`, `.cookie-banner`). Kullanıcı "Kabul Et" demeden reklam/analiz çerezleri varsayılan olarak `denied` (Google Consent Mode v2) durumda kalır.

**Google Tag (gtag.js) — Google Ads/Analytics kimliğiniz olduğunda etkinleştirin:**
1. Google Ads hesabınızdan bir Dönüşüm/Etiket Kimliği alın (ör. `AW-XXXXXXXXX`).
2. `build.js` dosyasının başındaki `GOOGLE_TAG_ID` değerini bu kimlikle değiştirin, `GOOGLE_TAG_ENABLED = true` yapın, `node build.js` çalıştırın.
3. `index.html` ve `hizmetlerimiz.html` elle düzenlendiği için, `<head>` içindeki yorum satırı haline getirilmiş aynı gtag bloğunu bu iki dosyada da etkinleştirin (yorum işaretlerini kaldırıp kimliği güncelleyin).

Etiket, çerez banner'ı ile bağlantılıdır — kullanıcı onay vermeden reklam/analiz çerezleri devreye girmez.

## Yayına Alma (Hosting)

Site tamamen statiktir; backend gerektirmez. Tüm dosyaları hostingin **public_html** (kök) dizinine yükleyin:

- `*.html`, `css/`, `js/`, `img/`, `fonts/`, `sitemap.xml`, `robots.txt`, `site.webmanifest`, `.htaccess`
- Site `css/style.min.css`, `js/main.min.js` ve `fonts/` (yerel Poppins) dosyalarını kullanır — bunlar **mutlaka** yüklenmeli.
- `build.js`, `optimize.js` ve minify edilmemiş kaynak dosyalar **yüklenmek zorunda değildir** (yedek + üretici).

Yüklemeden sonra:
1. Domaini `bursahurdaalimsatim.com.tr` hostinge yönlendirin, SSL (HTTPS) aktif edin.
2. Google Search Console'a siteyi ekleyip `sitemap.xml` adresini bildirin.
3. Google İşletme Profili (Harita) oluşturup `iletisim.html` ve şemalardaki bilgilerle eşleştirin.

## İçerik Güncelleme

Ortak başlık/menü ve altbilgi `build.js` içinde **tek yerde** tutulur.
Stil `css/style.css`, kod `js/main.js` kaynak dosyalarında düzenlenir; sitede
küçültülmüş `*.min` sürümleri kullanılır. Değişiklik sonrası:

```bash
node optimize.js    # style.css/main.js -> style.min.css/main.min.js (küçültme)
node build.js       # tüm sayfaları yeniden üretir
```

`build.js` komutu `index.html` ve `hizmetlerimiz.html` **dışındaki** tüm sayfaları
üretir (bu iki sayfa elle düzenlenir). Telefon/WhatsApp/e-posta bilgisi `js/main.js`
(WA, TEL sabitleri) ve `build.js` üst kısmından (`TEL_DISPLAY`, `TEL_HREF`, `WA_NUM`, `EMAIL`)
değiştirilir; sonra iki komut tekrar çalıştırılır.

## Performans (PageSpeed / Lighthouse)

- **Yerel font:** Poppins `fonts/` klasöründen sunulur — render-blocking 3rd party (Google Fonts) yok, `font-display:swap`.
- **Preload:** LCP görseli + ana font ağırlıkları `<head>`'de preload edilir; `fetchpriority="high"`.
- **JS:** `defer` ile yüklenir, küçültülmüş; **CSS** küçültülmüş.
- **Görseller:** `loading="lazy"`, `decoding="async"`.
- **.htaccess:** Gzip sıkıştırma + uzun süreli tarayıcı önbelleği (görsel/font/css/js 1 yıl).

## SEO Özellikleri

- Her sayfada özgün `title`, `description`, `canonical`, Open Graph etiketleri
- JSON-LD yapısal veri: `RecyclingCenter`, `Service`, `FAQPage`
- `sitemap.xml`, `robots.txt`, `.htaccess` (HTTPS + uzantısız URL + önbellek + güvenlik)
- Semantik HTML5, mobil uyumlu, lazy-load, hızlı yükleme

## Fiyat Teklifi Formu

Form gönderimi otomatik olarak **WhatsApp**'a yönlenir (sunucu gerekmez). Gelen mesaj
0535 573 95 30 numarasına ulaşır. İstenirse e-posta tabanlı bir form servisine (Formspree
vb.) `js/main.js` içinden kolayca uyarlanabilir.
