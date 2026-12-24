import { isletme, kunye } from "./isletme";

/** İşletme (tercihen avukatıyla) metinleri onaylayınca true yapın: taslak uyarısı kalkar, sayfalar arama motorlarına ve site haritasına açılır. */
export const yasalOnayli = false;

const unvan = kunye.find((k) => k.ad === "Ticari unvan")?.deger ?? isletme.ad;

export type Bolum = { baslik: string; p?: string[]; ul?: string[]; son?: string };
export type YasalMetin = { slug: string; ad: string; baslik: string; aciklama: string; ozet: string; bolumler: Bolum[] };

export const guncelleme = "2026-12-24";

export const yasalMetinler: YasalMetin[] = [
  {
    slug: "kvkk-aydinlatma-metni",
    ad: "KVKK aydınlatma metni",
    baslik: "Kişisel verilerin korunması aydınlatma metni",
    aciklama: "Dinç Plaza'nın 6698 sayılı Kanun kapsamında hangi kişisel verileri, neden ve nasıl işlediğini, haklarınızı ve başvuru yolunu okuyun.",
    ozet: "Hangi bilginizi neden kullandığımız ve haklarınız.",
    bolumler: [
      { baslik: "Veri sorumlusu", p: [`6698 sayılı Kişisel Verilerin Korunması Kanunu'na göre veri sorumlusu ${unvan} işletmesidir. Adres: ${isletme.adres}. Telefon: ${isletme.sabitTelefon.yazi}.`, "Bu metin; internet sitesi, telefon ve WhatsApp üzerinden bize ulaşan kişiler içindir."] },
      {
        baslik: "Hangi verileri işliyoruz?",
        ul: [
          "Kimlik ve iletişim: yazarsanız adınız, bizi aradığınız veya yazdığınız telefon numarası.",
          "Araç ve talep: marka, model, yıl, kilometre, istediğiniz işlem, şikâyetiniz ve tercih ettiğiniz gün.",
          "Alım, satım ve takas talebi: aracınız ve aradığınız araç hakkında yazdıklarınız.",
          "İşlem güvenliği: siteyi açtığınızda barındırma hizmetinin tuttuğu IP adresi ve erişim kaydı.",
        ],
        son: "Sitedeki formlar bilgilerinizi kaydetmez. Yazdıklarınızdan bir WhatsApp mesajı hazırlar; mesajı siz gönderirseniz bize ulaşır. Sağlık gibi özel nitelikli bilgilerinizi yazmayın.",
      },
      {
        baslik: "Neden ve hangi hukuki sebeple?",
        ul: [
          "Randevu, teklif ve araç taleplerinizi yanıtlamak: sözleşmenin kurulması veya ifası (Kanun m. 5/2-c).",
          "Fatura ve kayıt yükümlülüklerini yerine getirmek: hukuki yükümlülük (m. 5/2-ç).",
          "Şikâyet ve uyuşmazlıkları çözmek: bir hakkın tesisi, kullanılması veya korunması (m. 5/2-e).",
          "Sitenin güvenliğini sağlamak: temel hak ve özgürlüklerinize zarar vermeyen meşru menfaat (m. 5/2-f).",
        ],
      },
      { baslik: "Nasıl topluyoruz?", p: ["Verileri telefon görüşmesi, WhatsApp mesajı ve sitenin erişim kayıtları yoluyla, kısmen otomatik yöntemlerle elde ederiz."] },
      {
        baslik: "Kimlere aktarılabilir?",
        ul: [
          "Mesajlaşma için WhatsApp hizmetini sağlayan şirkete. Bu hizmetin sunucuları yurt dışında olabilir. İstemezseniz bizi telefonla arayabilirsiniz.",
          "Sitenin barındırma hizmetini sağlayan şirkete, yalnızca siteyi çalıştırmak için.",
          "Yasal olarak istendiğinde yetkili kamu kurumlarına.",
        ],
        son: "Verilerinizi satmayız, reklam amacıyla üçüncü kişilere vermeyiz.",
      },
      { baslik: "Ne kadar saklıyoruz?", p: ["Verileri, talebinizi sonuçlandırmak için gereken süre ve ilgili kanunların öngördüğü saklama süreleri boyunca tutarız. Süre dolunca siler, yok eder veya anonim hâle getiririz."] },
      {
        baslik: "Haklarınız",
        p: ["Kanun'un 11. maddesine göre bize başvurarak şunları isteyebilirsiniz:"],
        ul: [
          "Verinizin işlenip işlenmediğini öğrenmek ve işlendiyse bilgi almak",
          "İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenmek",
          "Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilmek",
          "Eksik veya yanlış verinin düzeltilmesini istemek",
          "Kanun'daki şartlar oluştuğunda silinmesini veya yok edilmesini istemek",
          "Düzeltme ve silme işlemlerinin, verinin aktarıldığı kişilere bildirilmesini istemek",
          "Yalnızca otomatik sistemlerle yapılan analiz sonucunda aleyhinize çıkan sonuca itiraz etmek",
          "Hukuka aykırı işleme yüzünden zarara uğrarsanız zararın giderilmesini istemek",
        ],
      },
      { baslik: "Nasıl başvurursunuz?", p: [`Talebinizi adınız, soyadınız, iletişim bilginiz ve konusuyla birlikte yazılı ve imzalı olarak şu adrese iletin: ${isletme.adres}.`, "Başvurunuzu en geç 30 gün içinde ve ücretsiz sonuçlandırırız. İşlem ayrıca bir maliyet gerektirirse Kurul'un belirlediği tarife uygulanabilir.", "Yanıtı yetersiz bulursanız öğrendiğiniz tarihten itibaren 30 gün, her hâlde başvurunuzdan itibaren 60 gün içinde Kişisel Verileri Koruma Kurulu'na şikâyette bulunabilirsiniz."] },
    ],
  },
  {
    slug: "gizlilik-ve-cerez-politikasi",
    ad: "Gizlilik ve çerez politikası",
    baslik: "Gizlilik ve çerez politikası",
    aciklama: "Dinç Plaza sitesi hangi çerezleri kullanır, formlara yazdıklarınız nereye gider, harita ve WhatsApp açıldığında ne olur? Kısa ve açık yanıtlar.",
    ozet: "Çerezler, harita, formlar ve dış bağlantılar.",
    bolumler: [
      { baslik: "Kısaca", ul: ["Bu site reklam veya izleme çerezi kullanmaz.", "Formlara yazdıklarınız sitede saklanmaz.", "Google haritası, siz açmadan yüklenmez."] },
      { baslik: "Çerezler", p: ["Çerez, bir sitenin tarayıcınıza bıraktığı küçük kayıttır. Sitemiz kendi başına çerez bırakmaz ve ziyaretçi analizi yapmaz. İleride çerez kullanan bir araç eklersek bu sayfayı günceller, zorunlu olmayanlar için önce onayınızı alırız."] },
      { baslik: "Google Haritalar", p: ["İletişim sayfasındaki harita, “Haritayı göster” düğmesine bastığınızda Google'dan yüklenir. O andan sonra Google çerez kullanabilir ve IP adresinizi görebilir. Haritayı açmadan da adresi ve yol tarifi bağlantısını kullanabilirsiniz."] },
      { baslik: "Formlar ve WhatsApp", p: ["Randevu, araç isteği ve satış formları yazdıklarınızı bir WhatsApp mesajına dönüştürür. Düğmeye bastığınızda mesaj metni WhatsApp'a aktarılır; göndermeden önce orada okuyup değiştirebilirsiniz. Bu aşamadan sonra WhatsApp'ın kendi gizlilik koşulları geçerlidir."] },
      { baslik: "Dış bağlantılar", p: ["Instagram, sahibinden.com, Google ve WhatsApp bağlantıları sizi başka sitelere götürür. O sitelerin gizlilik uygulamalarından kendi işletmecileri sorumludur."] },
      { baslik: "Güvenlik", p: ["Site şifreli bağlantı (HTTPS) üzerinden yayınlanır. Sitede üyelik, ödeme veya kart bilgisi alanı yoktur. Sizden kart bilgisi veya şifre isteyen bir sayfa görürseniz bilgi girmeyin, bizi arayın."] },
    ],
  },
  {
    slug: "kullanim-kosullari",
    ad: "Kullanım koşulları",
    baslik: "İnternet sitesi kullanım koşulları",
    aciklama: "Dinç Plaza internet sitesindeki servis bilgileri, araç ilanları, randevu istekleri, görseller ve marka adları için geçerli kullanım koşulları.",
    ozet: "Bilgilerin, ilanların ve görsellerin kullanımı.",
    bolumler: [
      { baslik: "Sitenin amacı", p: [`Bu site ${unvan} servis ve ikinci el araç hizmetlerini tanıtır. Siteyi kullanırken bu koşulları kabul etmiş olursunuz. Yasal tüketici haklarınız saklıdır.`] },
      { baslik: "Servis bilgileri", p: ["Bakım yazıları ve belirti rehberi genel bilgi verir, arıza tespiti yerine geçmez. Aracınız için geçerli değerler üreticinin kitapçığında yazar. Kesin neden araç incelenince belli olur."] },
      { baslik: "Randevu istekleri", p: ["Sitedeki form randevu isteği oluşturur. Randevu, gün ve saat servis tarafından onaylandığında kesinleşir."] },
      { baslik: "Araç ilanları", p: ["Araç sayfaları bilgilendirme içindir, bağlayıcı satış teklifi değildir. Örnek olduğu belirtilen kilometre, donanım ve durum bilgileri gerçek aracı göstermez. Güncel durum ve fiyat için bizi arayın; satışta satış sözleşmesi ve varsa ekspertiz raporu esas alınır."] },
      { baslik: "Görseller", p: ["İkinci el bölümündeki araç fotoğrafları showroom'da çekilmiştir; plakalar kapatılmış, kadraj düzenlenmiştir. Servis bölümündeki usta ve atölye görselleri temsilidir."] },
      { baslik: "Marka adları", p: ["Fiat, Peugeot, Citroën, Opel, DS, Chevrolet ve diğer marka adları sahiplerine aittir. Sitede yalnızca bakım yapılan ve satılan araçları anlatmak için kullanılır."] },
      { baslik: "İçeriğin kullanımı", p: ["Sitedeki metin ve görselleri izin almadan kopyalayıp ticari amaçla kullanamazsınız. Kaynak göstererek sayfalara bağlantı verebilirsiniz."] },
      { baslik: "Değişiklikler ve hukuk", p: ["Koşulları güncelleyebiliriz; geçerli metin bu sayfadaki metindir. Türkiye Cumhuriyeti hukuku uygulanır. Tüketiciler, yasal sınırlar içinde tüketici hakem heyetlerine ve tüketici mahkemelerine başvurabilir."] },
    ],
  },
  {
    slug: "ikinci-el-satis-bilgilendirmesi",
    ad: "2. el satış bilgilendirmesi",
    baslik: "İkinci el araç alırken yasal haklarınız",
    aciklama: "Yetkili işletmeden ikinci el araç alırken ekspertiz raporu, üç ay veya beş bin kilometre garanti ve garanti kapsamı dışında kalanlar.",
    ozet: "Ekspertiz raporu, yasal garanti ve kapsamı.",
    bolumler: [
      { baslik: "Dayanak", p: ["Bu sayfa, 27 Ağustos 2024 tarihli Resmî Gazete'de yayımlanan Motorlu Kara Taşıtlarının Ticareti Hakkında Yönetmelik'i özetler. Yönetmelik sonradan değişebilir; bağlayıcı olan güncel resmî metindir."] },
      { baslik: "Yasal garanti", p: ["Sekiz yaşın veya 160.000 kilometrenin altındaki otomobil ve hafif ticari araçlarda motor, şanzıman, elektrik ve elektronik sistemler; satıştan itibaren üç ay veya beş bin kilometre satıcı işletmenin garantisi altındadır.", "Garanti kapsamındaki arıza en geç 45 iş günü içinde giderilir ve masrafını işletme karşılar. Aracı kullanamadığınız süre garanti süresine eklenir.", "Üretici veya ithalatçı garantisi süren araçlarda bu garanti yerine üreticinin garantisi geçerlidir."] },
      { baslik: "Garantiye girmeyenler", ul: ["Satışta size bildirilen ve belgelenen arıza ve hasarlar", "Ekspertiz raporunda yazan arıza ve hasarlar", "Kayış, amortisör, debriyaj, balata ve disk gibi parçaların olağan aşınması", "Akü, lastik, jant, far, cam ve kaporta işleri", "İkaz lambası yandığı hâlde kullanmaya devam etmekten, yanlış yakıttan, kazadan veya hatalı kullanımdan doğan arızalar"] },
      { baslik: "Ekspertiz raporu", p: ["İşletme, satıştan önceki on gün içinde TSE hizmet yeterlilik belgeli bir ekspertizden rapor alır. Satış alıcıdan kaynaklanan bir nedenle gerçekleşmezse ücreti alıcı, diğer hâllerde işletme öder.", "Sekiz yaşın veya 160.000 kilometrenin üzerindeki araçlarda ve belgeli ekspertiz bulunmayan illerde rapor zorunlu değildir. Zorunlu olmasa da istemenizi öneririz."] },
      { baslik: "Ayıplı mal hakkınız", p: ["Garanti, 6502 sayılı Tüketicinin Korunması Hakkında Kanun'daki ayıplı mal haklarınızı ortadan kaldırmaz."] },
    ],
  },
];

export const yasalBul = (slug: string) => yasalMetinler.find((m) => m.slug === slug);
export const yasalYolu = (m: YasalMetin) => `/kurumsal/${m.slug}`;
