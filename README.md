# Roze Danışmanlık

**İçerik Yönetim Sistemleri (MBIL 215) final projesi**

| | |
|---|---|
| Hazırlayan | Rozerin Aktaş |
| Konu | 2. Turquality danışmanlığı web sitesi |
| Alt seçenek | 1. Tekstil ve hazır giyim |
| Canlı site | https://roze-consultancy.vercel.app |
| Yapay zekâ aracı | Claude (Claude Code) |

Roze Danışmanlık, kendi markasıyla yurt dışında büyümek isteyen tekstil ve hazır giyim üreticilerine Turquality danışmanlığı veren, bu proje için kurgulanmış bir firmadır. Proje iki parçadan oluşur: firmanın Türkçe ve İngilizce web sitesi ve bu sitenin içeriklerini yöneten, projeye özel yazılmış bir yönetim paneli. Hazır bir içerik yönetim sistemi (WordPress, Joomla, Drupal vb.) kullanılmamıştır.

## Yönergedeki şartlar ve karşılıkları

| Şart | Projedeki karşılığı |
|---|---|
| Kendi geliştirdiği yönetim paneli | `/panel` adresinde, kullanıcı adı ve parolayla açılır |
| İçeriklerin panelden girilmesi | Sayfalar, makaleler, galeri, hizmetler, danışmanlar ve iletişim bilgileri panelden düzenlenir |
| Türkçe ve İngilizce | Her içeriğin iki dili panelde ayrı alanlara yazılır. Otomatik çeviri eklentisi yoktur. Dil düğmesi her sayfanın üstündedir |
| Telefon, tablet ve masaüstü uyumu | Bütün sayfalar üç ekran boyuna göre düzenlenir, telefonda menü açılıp kapanır |
| Logo ve site simgesi | "Roze" yazısındaki O harfi doğan bir güneştir. Aynı güneş tarayıcı sekmesinde simge olarak görünür |
| Slogan | "Markanız dünyaya doğsun" / "Let your brand rise worldwide" |

### Sayfalar

Her sayfanın Türkçesi ve İngilizcesi ayrı bir kod dosyasındadır.

| Sayfa | İçeriği | Türkçe | İngilizce |
|---|---|---|---|
| Anasayfa | Hakkımızda bölümü, hizmet tanıtımları, galeri örnekleri, gömülü tanıtım videosu, iletişim bilgileri | `/tr` | `/en` |
| Kurumsal | Fotoğraf, tanıtım yazısı, destek kalemleri tablosu, sıralı ve sırasız liste | `/tr/kurumsal` | `/en/corporate` |
| Hizmetler | Fotoğraflı ve açıklamalı 3 hizmet | `/tr/hizmetler` | `/en/services` |
| Danışmanlarımız | Fotoğraf, unvan ve kısa bilgiyle 3 kişi | `/tr/danismanlarimiz` | `/en/our-consultants` |
| Galeri | Başlıklı ve açıklamalı 8 fotoğraf ve 1 video | `/tr/galeri` | `/en/gallery` |
| Makaleler | Kategorili ve etiketli 2 blog yazısı | `/tr/makaleler` | `/en/articles` |
| İletişim | Adres, telefon, çalışan iletişim formu, Google Haritalar | `/tr/iletisim` | `/en/contact` |

## Yönetim paneli

1. `/panel` adresinden giriş yapılır.
2. Soldaki menüden düzenlenecek bölüm seçilir: Sayfalar, Makaleler, Galeri, Hizmetler, Danışmanlar, İletişim ve genel.
3. Türkçe ve İngilizce alanlar doldurulur. Metin düzenleyicide başlık, kalın yazı, liste, tablo ve bağlantı eklenebilir, fotoğraf bilgisayardan yüklenir.
4. Kaydedilen değişiklik sitede hemen görünür.

İletişim formundan gelen mesajlar panelin Mesajlar bölümüne düşer. Parola kodda yer almaz, sunucunun ayarlarında saklanır.

## Kullanılan teknolojiler

| Teknoloji | Görevi |
|---|---|
| Next.js, React, TypeScript | Site ve panel |
| CSS | Tasarım, ekran uyumu ve hareketler (hazır tema kullanılmadı) |
| PostgreSQL (Neon) | İçeriklerin, yüklenen fotoğrafların ve mesajların saklandığı veritabanı |
| Tiptap | Paneldeki metin düzenleyici |
| Vercel | Sitenin yayınlandığı sunucu |

## Dosya düzeni

```
src/app/(site)/tr/      Türkçe sayfalar, her sayfa kendi klasöründeki page.tsx dosyasında
src/app/(site)/en/      İngilizce sayfalar, aynı düzende
src/app/panel/          Yönetim paneli
src/app/site.css        Sitenin tasarımı
src/components/         Sayfaların ortak parçaları (menü, alt bölüm, form, video, hareketler)
src/lib/                Veritabanı, giriş güvenliği ve içerik tanımları
public/                 Logo, fotoğraflar ve video
```

`src/lib/seed.ts` dosyası yalnızca veritabanı ilk kez kurulurken yüklenen başlangıç içeriğidir. Sonraki bütün değişiklikler panelden yapılır.

## Bilgisayarda çalıştırmak

[Node.js](https://nodejs.org) 20.9 veya üzeri gerekir.

- **Windows:** `BASLAT.bat` dosyasına çift tıklayın.
- **Diğer sistemler:** `npm install`, ardından `npm run yerel` yazın.

Site `http://localhost:3000` adresinde açılır. Ayrı bir veritabanı kurmak gerekmez. Bu bilgisayara özel panel girişi, açılan pencerede yazar.

## Yayına almak

Proje Vercel'e aktarılır, `ADMIN_USERNAME` ve `ADMIN_PASSWORD` ayarları girilir, Storage bölümünden Neon veritabanı bağlanır. Tablolar ve başlangıç içeriği ilk açılışta kendiliğinden oluşur.

## Kaynaklar

- **Turquality bilgileri:** Ticaret Bakanlığının Turquality ve marka destekleriyle ilgili genelgesi (Kasım 2026'da yayımlanan metin).
- **Fotoğraflar:** Pexels. Tek tek bağlantılar [GORSEL-KAYNAKLARI.md](GORSEL-KAYNAKLARI.md) dosyasındadır.
- **Tanıtım videosu:** Türkçe ve İngilizce olarak iki ayrı sürümü bu proje için hazırlanmıştır. Müziği de bu proje için kodla üretilmiştir.
- **Anasayfadaki ipek kumaş görseli ve logo:** Bu proje için özgün olarak tasarlanmıştır.
- **Adres:** Firma kurgusal olduğu için iletişim sayfasında İstanbul Modern'in açık adresi örnek olarak kullanılmıştır. Müzeyle bir bağlantısı yoktur.
