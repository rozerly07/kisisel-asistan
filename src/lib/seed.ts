// Başlangıç içeriği. Veritabanı ilk kez kurulurken yüklenir; sonrasında içerik panelden yönetilir.
// Destek rakamlarının kaynağı: T.C. Ticaret Bakanlığı, Marka ve TURQUALITY® Desteğine İlişkin Genelge
// (24 Kasım 2026 tarihli sayfa) ve 5973 sayılı İhracat Destekleri Hakkında Karar, madde 17 ve 29.
import type { Data, ItemType } from "./schema";

type Seed = { type: ItemType; slug: string; sort: number; published: boolean; data: Data };
const L = (tr: string, en: string) => ({ tr: tr.trim(), en: en.trim() });
const FILM = L("/video/roze-tanitim.mp4", "/video/roze-tanitim-en.mp4");
const g = (name: string) => `/gorseller/${name}.jpg`;

const page = (slug: string, sort: number, data: Data): Seed => ({ type: "sayfa", slug, sort, published: true, data });
const make = (type: ItemType) => (sort: number, data: Data, slug = "", published = true): Seed => ({ type, slug, sort, published, data });
const hizmet = make("hizmet"), danisman = make("danisman"), galeri = make("galeri"), makale = make("makale");

export const SEED: Seed[] = [
  {
    type: "ayar", slug: "genel", sort: 1, published: true,
    data: {
      firma: L("Roze Danışmanlık", "Roze Consulting"),
      slogan: L("Markanız dünyaya doğsun", "Let your brand rise worldwide"),
      tanim: L("Tekstil ve hazır giyim markalarına Turquality danışmanlığı.", "Turquality consulting for textile and ready-to-wear brands."),
      adres: L("Kılıçali Paşa Mah. Tophane İskele Cad. No: 1/1, 34433 Beyoğlu / İstanbul", "Kılıçali Paşa Mah. Tophane İskele Cad. No: 1/1, 34433 Beyoğlu / Istanbul, Türkiye"),
      saatler: L("Hafta içi 09.00 - 18.00", "Weekdays 09:00 - 18:00"),
      telefon: "+90 (212) 000 00 00",
      eposta: "",
      harita: "İstanbul Modern, Beyoğlu, İstanbul",
      dipnot: L("", ""),
    },
  },

  page("anasayfa", 1, {
    menu: L("Anasayfa", "Home"),
    baslik: L("Markanız dünyaya doğsun", "Let your brand rise worldwide"),
    giris: L(
      "Tekstil ve hazır giyim markalarını Turquality desteğine hazırlıyoruz: ilk değerlendirmeden başvuru dosyasına, hedef pazardan mağaza vitrinine kadar.",
      "We prepare textile and ready-to-wear brands for Turquality support, from the first assessment to the application file, and from choosing a target market to dressing the shop window."),
    bolum_baslik: L("Kumaşı bilen danışmanlar", "Consultants who know their fabric"),
    metin: L(
      `<p>Roze Danışmanlık yalnızca bir sektörle çalışır: tekstil ve hazır giyim. Kadın giyimden ev tekstiline, gelinlikten spor giyime kadar kendi markasıyla yurt dışında büyümek isteyen üreticilerin yanında dururuz.</p>
<p>Turquality, Türk markalarının yurt dışı harcamalarının bir bölümünü karşılayan bir devlet destek programıdır. Biz bu programın dilini atölyenin diline çeviririz.</p>`,
      `<p>Roze Consulting works with a single industry: textiles and ready-to-wear. From womenswear to home textiles, from bridal gowns to sportswear, we stand beside manufacturers who want to grow abroad under their own brand.</p>
<p>Turquality is a state support programme that covers part of what Turkish brands spend abroad. We translate the language of that programme into the language of the workshop.</p>`),
    gorsel: "/gorseller/anasayfa-ipek.webp",
    gorsel_alt: L("Işık alan siyah ve altın renkli ipek kumaş kıvrımları", "Folds of black and gold silk catching the light"),
    video: FILM,
    video_baslik: L("Atölyeden dünya vitrinine", "From the workshop to the world's shop windows"),
    video_metin: L("Bir markanın yurt dışı yolculuğunu tanıtım filmimizde izleyin.", "Watch a brand's journey abroad in our introductory film."),
  }),

  page("kurumsal", 2, {
    menu: L("Kurumsal", "About"),
    baslik: L("Kurumsal", "About us"),
    giris: L("Tek sektöre odaklanan, sade konuşan bir Turquality danışmanlığı.", "A Turquality consultancy that focuses on one industry and speaks plainly."),
    bolum_baslik: L("Hikâyemiz", "Our story"),
    metin: L(
      `<p>Roze Danışmanlık, iyi üretim yapan ama adını yurt dışında duyuramayan markalar için kuruldu. Türkiye'nin kumaşı ve dikişi dünyanın her yerinde satılıyor, etikette ise çoğu zaman başka bir isim yazıyor. Biz o etikette üreticinin kendi adını görmek istiyoruz.</p>
<p>Beyoğlu'ndaki ofisimizde marka stratejisi, ihracat ve destek mevzuatı bir arada yürür. Dosyayı hazırlayan kişi atölyeyi de gezer, koleksiyonu da görür.</p>
<h2>Kimlerle çalışıyoruz?</h2>
<ul>
<li>Kadın, erkek ve çocuk giyim markaları</li>
<li>Gelinlik ve abiye üreticileri</li>
<li>Spor giyim ve iç giyim markaları</li>
<li>Havlu, nevresim ve ev tekstili üreticileri</li>
<li>Kendi markasını kurmak isteyen kumaş üreticileri</li>
</ul>
<h2>Destek kalemleri</h2>
<p>Programdaki giderlerin temel destek oranı %50'dir. Bakanlığın belirlediği hedef ülkelerde bu oran 20 puana, hedef sektörlerde 5 puana kadar daha artabilir, toplamı %75'i geçemez.</p>
<table>
<tbody>
<tr><th>Destek kalemi</th><th>Tekstil ve hazır giyimde neyi karşılar?</th><th>Bilinmesi gereken</th></tr>
<tr><td>Tanıtım</td><td>Hedef pazardaki reklam, katalog çekimi ve defile gibi marka tanıtımları</td><td>Yurt içi ve Türkçe tanıtımlar kapsam dışıdır</td></tr>
<tr><td>Fuar</td><td>Yurt dışı moda ve kumaş fuarlarında katılım, stant ve nakliye</td><td>Başvuru, fuarın bitiminden sonra 3 ay içinde yapılır</td></tr>
<tr><td>Mağaza ve depo</td><td>Yurt dışındaki mağaza, ofis ve showroomların kirası ve dekorasyonu, depolama</td><td>Yurt dışı birimler yerinde incelenir</td></tr>
<tr><td>Franchise</td><td>Markanızla açılan franchise mağazaların kirası ve dekorasyonu</td><td>Mağaza markanın konseptine uygun olmalıdır</td></tr>
<tr><td>Danışmanlık</td><td>Strateji, kurumsal altyapı ve bilişim danışmanlığı</td><td>Yazılımlarda TÜR Belgesi aranır</td></tr>
<tr><td>İstihdam</td><td>Tasarımcı ve ürün geliştirme ekibinin brüt ücretleri</td><td>En fazla 10 kişi</td></tr>
<tr><td>Tescil</td><td>Yurt dışı marka tescili, tasarım ve patent başvuruları</td><td>Yurt içi tescil önce veya aynı gün başvurulmuş olmalıdır</td></tr>
<tr><td>Pazar araştırması</td><td>Rakip, müşteri ve fiyat araştırmaları ile raporlar</td><td>Hedef pazara yönelik olmalıdır</td></tr>
</tbody>
</table>
<p>Kaynak: T.C. Ticaret Bakanlığı, Marka ve TURQUALITY® Desteğine İlişkin Genelge ve 5973 sayılı Karar, Kasım 2026.</p>
<h2>Başvuru adımları</h2>
<ol>
<li>Marka tescili ve ihracat rakamları başvuru şartlarıyla karşılaştırılır.</li>
<li>Başvuru belgeleri hazırlanır ve Bakanlığın çevrim içi sistemine yüklenir.</li>
<li>Bakanlık, ön incelemeyi yapacak yetkili firmayı atar.</li>
<li>Ön inceleme ücreti ödenir, yetkili firma markayı yerinde inceler ve raporunu Bakanlığa iletir.</li>
<li>Kabul edilen marka, en geç 6 ay içinde gelişim yol haritasını sisteme yükler.</li>
<li>Harcamalar yapıldıkça ödeme belgeleriyle destek başvuruları sunulur.</li>
</ol>`,
      `<p>Roze Consulting was founded for brands that make excellent products but have not made their name heard abroad. Turkish fabric and tailoring are sold all over the world, yet the label often carries someone else's name. We want to see the maker's own name on that label.</p>
<p>In our Beyoğlu office, brand strategy, export and support regulations are handled side by side. The person who prepares your file also visits your workshop and sees your collection.</p>
<h2>Who do we work with?</h2>
<ul>
<li>Womenswear, menswear and childrenswear brands</li>
<li>Bridal and evening wear makers</li>
<li>Sportswear and underwear brands</li>
<li>Towel, bed linen and home textile manufacturers</li>
<li>Fabric producers who want to build their own brand</li>
</ul>
<h2>Support items</h2>
<p>The basic support rate for programme expenses is 50%. In target countries set by the Ministry it can rise by up to 20 points, and in target sectors by up to 5 more, with a ceiling of 75% in total.</p>
<table>
<tbody>
<tr><th>Support item</th><th>What does it cover in textiles and fashion?</th><th>Good to know</th></tr>
<tr><td>Promotion</td><td>Brand promotion in the target market, such as advertising, catalogue shoots and fashion shows</td><td>Domestic and Turkish-language promotion is excluded</td></tr>
<tr><td>Trade fairs</td><td>Participation, stand and transport costs at fashion and fabric fairs abroad</td><td>Claims are filed within 3 months after the fair ends</td></tr>
<tr><td>Stores and storage</td><td>Rent and fit-out of stores, offices and showrooms abroad, plus storage</td><td>Units abroad are inspected on site</td></tr>
<tr><td>Franchise</td><td>Rent and fit-out of franchise stores opened under your brand</td><td>The store must follow the brand's concept</td></tr>
<tr><td>Consulting</td><td>Strategy, corporate infrastructure and IT consulting</td><td>Software must hold a TÜR certificate</td></tr>
<tr><td>Employment</td><td>Gross salaries of designers and product development staff</td><td>Up to 10 people</td></tr>
<tr><td>Registration</td><td>Trademark registration abroad, design and patent applications</td><td>The domestic application must come first or on the same day</td></tr>
<tr><td>Market research</td><td>Competitor, customer and pricing research and reports</td><td>It must concern the target market</td></tr>
</tbody>
</table>
<p>Source: Republic of Türkiye Ministry of Trade, Circular on Brand and TURQUALITY® Support and Decision No. 5973, November 2026.</p>
<h2>Application steps</h2>
<ol>
<li>Trademark registrations and export figures are checked against the entry requirements.</li>
<li>The application documents are prepared and uploaded to the Ministry's online system.</li>
<li>The Ministry appoints an authorised firm to carry out the preliminary review.</li>
<li>The review fee is paid; the authorised firm examines the brand on site and sends its report to the Ministry.</li>
<li>An accepted brand uploads its development roadmap within 6 months.</li>
<li>As money is spent, support claims are submitted with the payment documents.</li>
</ol>`),
    gorsel: g("kurumsal"),
    gorsel_alt: L("Tasarım atölyesinde masa başında çalışan bir ekip", "A team working around a table in a design studio"),
  }),

  page("hizmetler", 3, {
    menu: L("Hizmetler", "Services"),
    baslik: L("Hizmetlerimiz", "Our services"),
    giris: L("Başvurudan önce, başvuru sırasında ve kabulden sonra yapılacak işleri üç hizmette topladık.", "We have gathered the work before, during and after your application into three services."),
    metin: L(
      "<p>Resmî ön incelemeyi ve gelişim yol haritasını yalnızca Bakanlığın yetkilendirdiği firmalar yapar. Bizim işimiz markanızı o masaya hazırlıklı oturtmaktır.</p>",
      "<p>The official preliminary review and the development roadmap are carried out only by firms authorised by the Ministry. Our job is to make sure your brand sits down at that table well prepared.</p>"),
    gorsel: "", gorsel_alt: L("", ""),
  }),
  page("danismanlarimiz", 4, {
    menu: L("Danışmanlarımız", "Our consultants"),
    baslik: L("Danışmanlarımız", "Our consultants"),
    giris: L("Dosyanızı üç kişilik bir ekip yürütür. Kiminle konuştuğunuzu her zaman bilirsiniz.", "A team of three handles your file. You always know who you are talking to."),
    metin: L("", ""), gorsel: "", gorsel_alt: L("", ""),
  }),
  page("galeri", 5, {
    menu: L("Galeri", "Gallery"),
    baslik: L("Galeri", "Gallery"),
    giris: L("İplikten vitrine: markaların her gün içinde yaşadığı dünya.", "From thread to shop window: the world our brands live in every day."),
    metin: L("", ""), gorsel: "", gorsel_alt: L("", ""),
  }),
  page("makaleler", 6, {
    menu: L("Makaleler", "Articles"),
    baslik: L("Makaleler", "Articles"),
    giris: L("Turquality ve ihracat üzerine, hazır giyim markaları için yazılmış rehberler.", "Guides on Turquality and exporting, written for ready-to-wear brands."),
    metin: L("", ""), gorsel: "", gorsel_alt: L("", ""),
  }),
  page("iletisim", 7, {
    menu: L("İletişim", "Contact"),
    baslik: L("İletişim", "Contact"),
    giris: L("Markanızı birkaç cümleyle anlatın, nereden başlayacağımızı birlikte bulalım.", "Tell us about your brand in a few sentences and let us find the starting point together."),
    metin: L("", ""), gorsel: "", gorsel_alt: L("", ""),
  }),

  hizmet(1, {
    baslik: L("Ön değerlendirme", "Readiness assessment"),
    ozet: L("Markanızın programa hazır olup olmadığını ihracat, tescil ve marka yapısı üzerinden görün.", "See whether your brand is ready for the programme by looking at exports, registrations and brand structure."),
    metin: L(
      `<p>İlk sorumuz hep aynı: bugün başvursanız ne olurdu? Son üç yılın ihracatını, yurt içi ve yurt dışı marka tescillerini, mağaza ve satış yapınızı inceleriz. Sonunda elinizde güçlü yanları, eksikleri ve öncelik sırasını gösteren kısa bir rapor olur.</p>
<p>Şartları henüz karşılamıyorsanız bunu açıkça söyler, hangi adımın ne kadar zaman isteyeceğini birlikte planlarız.</p>`,
      `<p>Our first question is always the same: what would happen if you applied today? We review the last three years of exports, your domestic and international trademark registrations, and your store and sales structure. You end up with a short report showing strengths, gaps and priorities.</p>
<p>If you do not meet the requirements yet, we say so plainly and plan together how long each step will take.</p>`),
    gorsel: g("hizmet-on-degerlendirme"),
    gorsel_alt: L("Masada kıyafet çizimlerini inceleyen iki kişi", "Two people reviewing clothing sketches at a table"),
  }),
  hizmet(2, {
    baslik: L("Başvuru dosyası hazırlığı", "Application file preparation"),
    ozet: L("Belgeleri toplar, dosyayı kurar ve ön inceleme gününe ekibinizi hazırlarız.", "We collect the documents, build the file and prepare your team for the day of the preliminary review."),
    metin: L(
      `<p>Başvuru, farklı bölümlerden gelen çok sayıda belge ister: tescil belgeleri, ihracat kayıtları, mali tablolar, taahhütnameler. Hangi belgenin kimden geleceğini gösteren bir takvim hazırlar, eksikleri başvurudan önce kapatırız.</p>
<p>Ön inceleme öncesinde ekibinizle bir prova yaparız. Tasarım, üretim, satış ve finans ekipleri kendilerine sorulacak soruları önceden görmüş olur.</p>`,
      `<p>An application calls for many documents from different departments: registration certificates, export records, financial statements and undertakings. We draw up a calendar showing who provides which document and close the gaps before you apply.</p>
<p>Before the preliminary review we hold a rehearsal with your team, so that design, production, sales and finance have already seen the kind of questions they will be asked.</p>`),
    gorsel: g("hizmet-basvuru"),
    gorsel_alt: L("Masa başında belgeleri inceleyen bir danışman", "A consultant going through documents at a desk"),
  }),
  hizmet(3, {
    baslik: L("Marka ve ihracat stratejisi", "Brand and export strategy"),
    ozet: L("Hangi ülke, hangi ürün, hangi fiyat? Hedef pazar kararını verilerle birlikte alalım.", "Which country, which product, which price? Let us choose your target market together, based on data."),
    metin: L(
      `<p>Her hedef pazar programda beş yıl desteklenir, bu yüzden ilk ülke seçimi önemlidir. Rakipleri, fiyat aralıklarını, beden ve kumaş tercihlerini karşılaştırır, markanızın en güçlü girebileceği pazarı belirleriz.</p>
<p>Ardından koleksiyon, vitrin, dijital satış ve fuar takvimini aynı planda birleştiririz. Destek, iyi bir planın yerine geçmez, onu hızlandırır.</p>`,
      `<p>Each target market is supported for five years, so the choice of the first country matters. We compare competitors, price ranges, and size and fabric preferences to find the market your brand can enter from its strongest position.</p>
<p>We then bring the collection, shop windows, online sales and trade fair calendar into a single plan. Support does not replace a good plan; it speeds one up.</p>`),
    gorsel: g("hizmet-strateji"),
    gorsel_alt: L("Sıcak ışıklı bir giyim butiği", "A warmly lit clothing boutique"),
  }),

  danisman(1, {
    ad: "Rozerin Aktaş", unvan: L("Kurucu danışman, marka stratejisi", "Founding consultant, brand strategy"),
    bilgi: L("Hazır giyim markalarının konumlandırması ve hedef pazar seçimiyle ilgilenir. İlk görüşmeyi yapar ve sürecin başından sonuna kadar yanınızda olur.", "Works on brand positioning and target market selection for ready-to-wear labels. Rozerin leads the first meeting and stays with you from start to finish."),
    gorsel: g("danisman-1"),
  }),
  danisman(2, {
    ad: "Mert Sayıner", unvan: L("Destek ve mevzuat danışmanı", "Support and regulations consultant"),
    bilgi: L("Başvuru dosyalarını hazırlar, genelge değişikliklerini izler. Belge takvimini tutar, eksik evrakı başvurudan önce tamamlatır.", "Prepares application files and follows changes in the regulations. Mert keeps the document calendar and makes sure missing papers are completed before you apply."),
    gorsel: g("danisman-2"),
  }),
  danisman(3, {
    ad: "Elif Karaca", unvan: L("Tekstil ve ihracat danışmanı", "Textile and export consultant"),
    bilgi: L("Kumaş, üretim ve yurt dışı satış arasında köprü kurar. Fuar hazırlığı, mağaza konsepti ve koleksiyon planı üzerinde çalışır.", "Builds the bridge between fabric, production and sales abroad. Elif works on trade fair preparation, store concepts and collection planning."),
    gorsel: g("danisman-3"),
  }),

  galeri(1, { baslik: L("İplik makaraları", "Spools of thread"), aciklama: L("Her koleksiyon doğru renkteki iplikle başlar.", "Every collection begins with the right shade of thread."), gorsel: g("galeri-iplik"), video: "" }),
  galeri(2, { baslik: L("Kumaş ruloları", "Rolls of fabric"), aciklama: L("Desen, gramaj ve doku: kumaş seçimi hedef pazara göre değişir.", "Pattern, weight and texture: fabric choices change with the target market."), gorsel: g("galeri-kumas"), video: "" }),
  galeri(3, { baslik: L("Kalıp ve kesim", "Pattern and cutting"), aciklama: L("Ölçünün kumaşa geçtiği an.", "The moment measurements meet the cloth."), gorsel: g("galeri-kesim"), video: "" }),
  galeri(4, { baslik: L("Dikiş atölyesi", "Sewing workshop"), aciklama: L("Üretimin kalbi atölyede atar.", "The heart of production beats in the workshop."), gorsel: g("galeri-dikis"), video: "" }),
  galeri(5, { baslik: L("Prova mankeni", "Dress form"), aciklama: L("Tasarım, askıya çıkmadan önce mankende son hâlini alır.", "A design takes its final shape on the form before it reaches the rail."), gorsel: g("galeri-manken"), video: "" }),
  galeri(6, { baslik: L("Defile", "On the runway"), aciklama: L("Yurt dışı tanıtımının en görünür adımı.", "The most visible step of promotion abroad."), gorsel: g("galeri-defile"), video: "" }),
  galeri(7, { baslik: L("Mağaza vitrini", "Shop window"), aciklama: L("Markanın yabancı bir caddede verdiği ilk söz.", "A brand's first promise on a foreign street."), gorsel: g("galeri-vitrin"), video: "" }),
  galeri(8, { baslik: L("Askıdaki koleksiyon", "The collection on the rail"), aciklama: L("Etikette üreticinin kendi adı.", "The maker's own name on the label."), gorsel: g("galeri-koleksiyon"), video: "" }),
  galeri(9, { baslik: L("Tanıtım filmimiz", "Our introductory film"), aciklama: L("Atölyeden yurt dışındaki mağazaya giden bir markanın hikâyesi.", "The story of a brand travelling from the workshop to a store abroad."), gorsel: "", video: FILM }),

  makale(1, {
    baslik: L("Hazır giyim markaları Turquality'ye nasıl hazırlanır?", "How can ready-to-wear brands prepare for Turquality?"),
    ozet: L("Başvuru şartları, 2026'da değişen rakamlar ve başvurudan önce tamamlanması gereken işler.", "Entry requirements, the figures that changed in 2026, and what to complete before you apply."),
    metin: L(
      `<p>Turquality'ye başvuru bir form doldurmaktan ibaret değildir. Bakanlık, markanın yurt dışında büyüyebilecek bir yapıya sahip olup olmadığına bakar. İyi haber şu: hazırlığın büyük kısmı zaten iyi yönetilen bir markanın yapması gereken işlerdir.</p>
<h2>Önce şartlara bakın</h2>
<p>Marka ve Turquality desteğinin kuralları 30 Ekim 2026'da güncellendi. Bugün aranan temel şartlar şunlar:</p>
<ul>
<li>Son üç yılın ihracat ortalaması en az 5 milyon ABD doları olmalı.</li>
<li>Marka hem Türkiye'de hem de Madrid Protokolü'ne taraf en az bir ülkede tescilli olmalı.</li>
<li>Bu tesciller başvurudan en az bir yıl önce alınmış olmalı.</li>
<li>Yurt içi tescil başvurusu, yurt dışındakinden önce veya aynı gün yapılmış olmalı.</li>
</ul>
<p>Son bir yılda en az 15 milyon dolar ihracat yapan şirketlerde üç yıllık ortalama ve bir yıllık tescil süresi aranmaz. Yine de iki tescilin bulunması gerekir.</p>
<h2>Tescili erkene alın</h2>
<p>Hazır giyimde en sık gördüğümüz gecikme tescildir. Koleksiyon hazır, müşteri hazır, ama marka yurt dışında kimsenin adına kayıtlı değil. Bir yıllık süre tescille başladığı için bu işi ertelemek bütün takvimi erteler.</p>
<h2>Rakamlarınızı tek yerde toplayın</h2>
<p>İhracat kayıtları, mağaza cirosu ve internet satışları farklı dosyalarda duruyorsa ön inceleme yorucu geçer. Ülke, ürün grubu ve sezon bazında tek bir tablo hem başvuruda hem günlük kararlarınızda işe yarar.</p>
<h2>Ekibi sürece katın</h2>
<p>Ön incelemeyi Bakanlığın atadığı yetkili firma yapar ve yalnızca yöneticilerle konuşmaz. Tasarım, üretim, satış ve finans ekiplerinin aynı marka hikâyesini anlatması gerekir. Ön inceleme ücreti 2026 için 529.207 TL'dir ve şirket tarafından ödenir, bu nedenle hazırlıksız başvurmak pahalıya gelir.</p>
<h2>Kabul edildikten sonra</h2>
<p>Kabul edilen marka altı ay içinde gelişim yol haritasını sisteme yükler. Marka programında destek dört yıl sürer, her hedef pazar ise beş yıl desteklenir. Yani asıl iş başvurudan sonra başlar.</p>
<p>Rakamlar her yıl güncellendiği için başvurudan önce Ticaret Bakanlığı'nın yürürlükteki genelgesini kontrol edin.</p>`,
      `<p>Applying for Turquality is more than filling in a form. The Ministry looks at whether the brand has a structure that can grow abroad. The good news is that most of the preparation consists of things a well-run brand should be doing anyway.</p>
<h2>Check the requirements first</h2>
<p>The rules for Brand and Turquality support were updated on 30 October 2026. These are the main requirements today:</p>
<ul>
<li>Average exports over the last three years must be at least 5 million US dollars.</li>
<li>The brand must be registered both in Türkiye and in at least one country that is party to the Madrid Protocol.</li>
<li>Those registrations must have been obtained at least one year before the application.</li>
<li>The domestic application must have been filed before, or on the same day as, the one abroad.</li>
</ul>
<p>Companies that exported at least 15 million dollars in the last year are exempt from the three-year average and the one-year registration period. The two registrations are still required.</p>
<h2>Register early</h2>
<p>The most common delay we see in ready-to-wear is registration. The collection is ready and the customer is ready, but the brand is not registered abroad. Since the one-year period starts with registration, postponing it postpones the whole calendar.</p>
<h2>Bring your figures together</h2>
<p>If export records, store turnover and online sales sit in separate files, the preliminary review becomes exhausting. A single table by country, product group and season helps both the application and your daily decisions.</p>
<h2>Involve the team</h2>
<p>The preliminary review is carried out by an authorised firm appointed by the Ministry, and it does not only speak to managers. Design, production, sales and finance need to tell the same brand story. The review fee is TRY 529,207 for 2026 and is paid by the company, so applying unprepared is expensive.</p>
<h2>After acceptance</h2>
<p>An accepted brand uploads its development roadmap within six months. Support in the Brand programme lasts four years, while each target market is supported for five. The real work starts after the application.</p>
<p>Figures are updated every year, so check the Ministry of Trade's current circular before you apply.</p>`),
    kategori: L("Turquality", "Turquality"),
    etiketler: L("turquality, hazır giyim, başvuru şartları, marka tescili", "turquality, ready-to-wear, requirements, trademark"),
    tarih: "2026-12-22",
    gorsel: g("makale-hazirlik"), gorsel_alt: L("Tasarım stüdyosunda birlikte çalışan iki kadın", "Two women working together in a design studio"),
  }),
  makale(2, {
    baslik: L("Tekstil markaları ilk hedef pazarını nasıl seçer?", "How do textile brands choose their first target market?"),
    ozet: L("En büyük pazar her zaman en doğru pazar değildir. Karar vermeden önce sorulacak beş soru.", "The biggest market is not always the right one. Five questions to ask before you decide."),
    metin: L(
      `<p>Denizli'de havlu üreten bir firma düşünün. Almanya'daki otellere yıllardır başka bir etiketle ürün satıyor ve artık kendi adıyla satmak istiyor. İlk durak yine Almanya mı olmalı? Belki evet, ama bu karar alışkanlıkla değil verilerle verilmeli.</p>
<h2>Beş soru</h2>
<ol>
<li><strong>Zaten kime satıyorsunuz?</strong> Mevcut müşteriler, pazarın sizi tanıdığını gösterir.</li>
<li><strong>Raf fiyatı size yer bırakıyor mu?</strong> Kargo, gümrük, kira ve iade maliyetinden sonra kâr kalmalı.</li>
<li><strong>Ürününüz orada nasıl kullanılıyor?</strong> Beden kalıpları, kumaş gramajı ve mevsim ülkeden ülkeye değişir.</li>
<li><strong>Markanızın adı uygun mu?</strong> Başka bir markayla karışmamalı ve o dilde kötü bir anlam taşımamalı.</li>
<li><strong>Hangi kanalla gireceksiniz?</strong> Mağaza, franchise, çok markalı satıcı ve internet farklı bütçeler ister.</li>
</ol>
<h2>Destek bu kararı nasıl etkiler?</h2>
<p>Turquality'de her hedef pazar beş yıl desteklenir ve süre, o pazar için yapılan ilk destekli harcamayla başlar. Hazır olmadan başlatılan bir pazar, desteğin en değerli yıllarını boşa harcatabilir.</p>
<p>Yeni kurallarla birlikte 1 Ocak 2027'den itibaren mağaza kirası ve franchise destekleri, o ülkeye yapılan ihracatın yarısını geçemeyecek. Bu nedenle kirayı satıştan önce büyütmek artık daha riskli.</p>
<h2>Küçük bir deneme yapın</h2>
<p>Bir fuar, geçici bir mağaza ya da tek ülkeye açılan bir internet satışı, uzun bir rapordan daha çok şey öğretebilir. Hangi rengin, hangi bedenin ve hangi fiyatın karşılık bulduğunu görün, büyük harcamayı sonra yapın.</p>`,
      `<p>Imagine a towel manufacturer in Denizli. It has been supplying hotels in Germany under another label for years and now wants to sell under its own name. Should Germany be the first stop? Perhaps, but the decision should rest on data, not habit.</p>
<h2>Five questions</h2>
<ol>
<li><strong>Who already buys from you?</strong> Existing customers show that the market knows you.</li>
<li><strong>Does the shelf price leave you room?</strong> There must be profit left after shipping, customs, rent and returns.</li>
<li><strong>How is your product used there?</strong> Sizing, fabric weight and seasons differ from country to country.</li>
<li><strong>Does your brand name work?</strong> It should not be confused with another brand or carry a bad meaning in that language.</li>
<li><strong>Which channel will you use?</strong> Own stores, franchises, multi-brand retailers and online sales need different budgets.</li>
</ol>
<h2>How does support affect the decision?</h2>
<p>In Turquality each target market is supported for five years, and the clock starts with the first supported expense for that market. Starting before you are ready can waste the most valuable years of support.</p>
<p>Under the new rules, from 1 January 2027 support for store rent and franchises cannot exceed half of your exports to that country. Growing rent ahead of sales is therefore riskier than before.</p>
<h2>Run a small test</h2>
<p>A trade fair, a pop-up store or online sales opened to a single country can teach you more than a long report. See which colour, size and price find a response, then make the big investment.</p>`),
    kategori: L("İhracat stratejisi", "Export strategy"),
    etiketler: L("ihracat, hedef pazar, ev tekstili, marka stratejisi", "export, target market, home textiles, brand strategy"),
    tarih: "2026-12-26",
    gorsel: g("makale-pazar"), gorsel_alt: L("Üst üste dizilmiş renkli kumaş ruloları", "Rolls of colourful fabric stacked together"),
  }),
];
