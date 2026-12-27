# Roze Danışmanlık

Tekstil ve hazır giyim markalarına Turquality danışmanlığı veren Roze Danışmanlık'ın Türkçe ve İngilizce web sitesi ve bu siteye özel yazılmış içerik yönetim paneli.

## Özellikler
- 7 sayfa: Anasayfa, Kurumsal, Hizmetler, Danışmanlarımız, Galeri, Makaleler, İletişim
- `/panel` adresinde kullanıcı adı ve parolayla girilen yönetim paneli
- Her içeriğin Türkçe ve İngilizcesi panelden ayrı ayrı girilir, otomatik çeviri kullanılmaz
- Telefon, tablet ve masaüstüne uyumlu tasarım
- İletişim formundan gelen mesajlar panelde görünür

## Teknolojiler
Next.js, React, TypeScript, PostgreSQL (Neon), Tiptap metin editörü, Vercel. Yapay zekâ aracı: Claude Code.

## Bilgisayarda açmak
Yalnızca Node.js 20.9 veya üzeri gerekir. Windows'ta `BASLAT.bat` dosyasına çift tıklayın, diğer sistemlerde `npm install` ve `npm run yerel` komutlarını çalıştırın. Panelin kullanıcı adı ve parolası açılan pencerede yazar.

## Yayına almak
Vercel'de `ADMIN_USERNAME` ve `ADMIN_PASSWORD` ayarları girilir, Storage bölümünden Neon veritabanı bağlanır. Tablolar ve başlangıç içeriği ilk açılışta kendiliğinden oluşur.

Fotoğrafların kaynakları `GORSEL-KAYNAKLARI.md` dosyasındadır.
