import type { Lang } from "./schema";
const tr = {
  skip: "İçeriğe geç", menu: "Menü", close: "Kapat", other: "English", contactCta: "Bize ulaşın", servicesCta: "Hizmetleri inceleyin",
  services: "Neler yapıyoruz?", allServices: "Tüm hizmetler", more: "Devamını okuyun", aboutMore: "Hikâyemizi okuyun", gallery: "İplikten vitrine", allGallery: "Galerinin tamamı",
  contact: "İletişim", address: "Adres", phone: "Telefon", email: "E-posta", hours: "Çalışma saatleri", map: "Haritada konumumuz", pages: "Sayfalar",
  category: "Kategori", tags: "Etiketler", readArticle: "Yazıyı okuyun", back: "Tüm makaleler", video: "Video", watch: "Videoyu oynat",
  formTitle: "Bize yazın", name: "Ad soyad", company: "Marka veya firma", message: "Mesajınız", optional: "isteğe bağlı", send: "Gönder", sending: "Gönderiliyor",
  privacy: "Bilgileriniz yalnızca size dönüş yapmak için kullanılır.",
  sent: "Mesajınız bize ulaştı. Teşekkür ederiz.", sendAgain: "Tekrar mesaj gönder", errFields: "Ad soyad, geçerli bir e-posta ve en az 10 karakterlik bir mesaj yazın.",
  errMany: "Kısa sürede çok fazla mesaj gönderildi. Lütfen bir saat sonra yeniden deneyin.", errServer: "Mesaj gönderilemedi. Lütfen biraz sonra yeniden deneyin.",
  nfTitle: "Bu sayfayı bulamadık", nfText: "Adres değişmiş ya da yanlış yazılmış olabilir.", nfHome: "Anasayfaya dönün", mainNav: "Ana menü", home: "anasayfa", toTop: "Sayfanın başına dön",
};
const en: typeof tr = {
  skip: "Skip to content", menu: "Menu", close: "Close", other: "Türkçe", contactCta: "Get in touch", servicesCta: "See our services",
  services: "What we do", allServices: "All services", more: "Read more", aboutMore: "Read our story", gallery: "From thread to shop window", allGallery: "View the full gallery",
  contact: "Contact", address: "Address", phone: "Phone", email: "Email", hours: "Working hours", map: "Our location on the map", pages: "Pages",
  category: "Category", tags: "Tags", readArticle: "Read the article", back: "All articles", video: "Video", watch: "Play video",
  formTitle: "Write to us", name: "Full name", company: "Brand or company", message: "Your message", optional: "optional", send: "Send", sending: "Sending",
  privacy: "Your details are only used to reply to you.",
  sent: "We have received your message. Thank you.", sendAgain: "Send another message", errFields: "Please enter your name, a valid email address and a message of at least 10 characters.",
  errMany: "Too many messages were sent in a short time. Please try again in an hour.", errServer: "Your message could not be sent. Please try again shortly.",
  nfTitle: "We could not find this page", nfText: "The address may have changed or been mistyped.", nfHome: "Back to the home page", mainNav: "Main menu", home: "home", toTop: "Back to top",
};
export const UI: Record<Lang, typeof tr> = { tr, en };
