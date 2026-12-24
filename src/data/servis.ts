import type { StaticImageData } from "next/image";
import aku from "@/images/hizmet/aku.jpg";
import bakim from "@/images/hizmet/arac-bakimi.jpg";
import egzoz from "@/images/hizmet/egzoz.jpg";
import far from "@/images/hizmet/far-ve-silecek.jpg";
import fren from "@/images/hizmet/fren.jpg";
import klima from "@/images/hizmet/klima.jpg";
import kontrol from "@/images/hizmet/kontrol.jpg";
import lastik from "@/images/hizmet/lastik.jpg";
import mekanik from "@/images/hizmet/mekanik-onarim.jpg";
import suspansiyon from "@/images/hizmet/suspansiyon.jpg";
import triger from "@/images/hizmet/triger-kayisi.jpg";
import yag from "@/images/hizmet/yag-degisimi.jpg";

export type Hizmet = {
  slug: string;
  ad: string;
  kisa: string;
  /** Sayfanın H1 başlığı */
  baslik: string;
  /** Tarayıcı sekmesi ve Google başlığı */
  seoBaslik: string;
  seoAciklama: string;
  /** Randevu formunda da seçilen işlemler */
  islemler: { ad: string; not: string }[];
  gorsel: StaticImageData;
  gorselAciklamasi: string;
  anlatim: string[];
  /** Bu durumlarda servise gelin */
  belirtiler: string[];
  ipuclari: string[];
  soru: { s: string; c: string };
};

/** Hizmet başlıkları ve teknik bilgiler Eurorepar Car Service Türkiye'nin sitesinden derlendi. */
const hizmetler: Hizmet[] = [
  {
    slug: "arac-bakimi",
    ad: "Araç bakımı",
    kisa: "Üreticinin verdiği kilometrede, onun istediği işlemlerle",
    baslik: "Tokat'ta periyodik araç bakımı",
    seoBaslik: "Tokat Araç Bakımı ve Periyodik Bakım",
    seoAciklama: "Tokat'ta tüm markalara periyodik araç bakımı: motor yağı, filtreler, buji ve genel kontrol. Garantiyi bozmayan bakım için randevu alın.",
    islemler: [
      { ad: "Periyodik bakım", not: "Kitapçıktaki kilometreye göre yağ, filtre ve kontroller" },
      { ad: "Hava ve polen filtresi", not: "Motorun ve kabinin aldığı havayı temizler" },
      { ad: "Yakıt filtresi", not: "Özellikle dizel araçlarda aralığı takip edilir" },
      { ad: "Buji değişimi", not: "Benzinli araçlarda ateşleme ve yakıt tüketimi için" },
    ],
    gorsel: bakim,
    gorselAciklamasi: "Usta motor yağı çubuğunu temiz bezle kontrol ediyor",
    anlatim: [
      "Her aracın bakım kitapçığında hangi kilometrede ne yapılacağı yazar. Bakımı bu takvime göre yapıyoruz: motor yağı ve gereken filtreler her seferinde değişir, buji veya yakıt filtresi gibi parçalar sırası geldiğinde eklenir.",
      "İşlem sırasında başka bir ihtiyaç görürsek size söyleriz. Garantisi süren araçlarda üreticinin bakım standartları izlenir.",
    ],
    belirtiler: ["Bakım kilometreniz doldu", "Son bakımın üstünden bir yıl geçti", "Gösterge panelinde servis uyarısı çıktı"],
    ipuclari: [
      "Sık dur-kalk ve kısa mesafe, motoru uzun yol kadar yorar. Şehir içinde çok kullanıyorsanız aralığı kısa tutun.",
      "Bakım zamanı gelmese de altı ayda bir genel kontrol yaptırın.",
    ],
    soru: {
      s: "Garantim sürerken burada bakım yaptırabilir miyim?",
      c: "Evet. Randevu alırken aracınızın garantili olduğunu söyleyin; işlemler üreticinin standartlarına göre yapılır.",
    },
  },
  {
    slug: "aku",
    ad: "Akü",
    kisa: "Akü ve şarj kontrolü, gerekirse değişim",
    baslik: "Tokat'ta akü değişimi ve kontrolü",
    seoBaslik: "Tokat Akü Değişimi ve Akü Kontrolü",
    seoAciklama: "Tokat'ta akü değişimi, akü ve şarj kontrolü. Marş ağır basıyor ya da akü ışığı yanıyorsa Dinç Plaza Eurorepar servisinden randevu alın.",
    islemler: [
      { ad: "Akü testi", not: "Akünün yük altındaki durumu ölçülür" },
      { ad: "Akü değişimi", not: "Start-stop'lu araçlar kendi tipinde akü ister" },
      { ad: "Şarj sistemi kontrolü", not: "Alternatörün aküyü doldurup doldurmadığına bakılır" },
      { ad: "Marş kontrolü", not: "Sorun aküde değilse sıradaki adım" },
    ],
    gorsel: aku,
    gorselAciklamasi: "Usta motor bölmesine yeni akü yerleştiriyor",
    anlatim: [
      "Marş motoru, farlar, silecekler ve klima aküden beslenir. Akü yolda alternatörle şarj olur ama her pil gibi zamanla zayıflar.",
      "Sorun aküde de olabilir, onu dolduran alternatörde de. Değiştirmeden önce hangisi olduğuna bakmak gerekir.",
    ],
    belirtiler: ["Akü ikaz ışığı yanıyor", "Marş ağır basıyor", "Araç uzun süre çalışmadan bekledi"],
    ipuclari: [
      "Soğukta akü daha çabuk boşalır. Tokat kışından önce kontrol ettirin.",
      "Bagajda bir takviye kablosu bulundurun.",
    ],
    soru: {
      s: "Akü ışığı yanarken yola devam edebilir miyim?",
      c: "Akü şarj olmuyor olabilir. Tamamen boşalırsa araç çalışmaz, bu yüzden vakit geçirmeden kontrol ettirin.",
    },
  },
  {
    slug: "fren",
    ad: "Fren",
    kisa: "Balata, disk ve fren hidroliği",
    baslik: "Tokat'ta fren bakımı ve balata değişimi",
    seoBaslik: "Tokat Fren Bakımı ve Balata Değişimi",
    seoAciklama: "Tokat'ta fren balatası, disk ve fren hidroliği değişimi. Pedal yumuşadıysa ya da araç geç duruyorsa kontrol için servis randevusu alın.",
    islemler: [
      { ad: "Balata değişimi", not: "Ön ve arka, aks takımı olarak birlikte" },
      { ad: "Disk değişimi", not: "Kalınlık sınırın altına indiğinde veya yüzey bozulduğunda" },
      { ad: "Fren hidroliği değişimi", not: "Zamanla nem çeker, kaynama noktası düşer" },
      { ad: "El freni ayarı", not: "Yokuşta tutmuyorsa veya çok yukarı kalkıyorsa" },
    ],
    gorsel: fren,
    gorselAciklamasi: "Usta fren kaliperine yeni balata takıyor",
    anlatim: [
      "Her frenlemede balata diske sürtünür, ikisi de ısınır ve incelir. Belirlenen kalınlığın altına düşen parça değişmelidir.",
      "Balatayı, diski ve hidrolik seviyesini birlikte kontrol ediyoruz. Balatayı zamanında değiştirmek diskin ömrünü de uzatır.",
    ],
    belirtiler: ["Fren pedalı yumuşadı", "Araç daha geç duruyor", "Muayene yaklaşıyor"],
    ipuclari: ["Fren hidroliği seviyesine kaput altındaki hazneden bakabilirsiniz.", "Aşınmış balata ve disk muayeneden kalma sebebidir."],
    soru: {
      s: "Disk fren ile kampanalı fren arasında ne fark var?",
      c: "Disk frende balatalar diski iki yandan sıkar, kampanalıda pabuçlar içeriden dışa açılır. Disk fren daha kısa mesafede durdurduğu için çoğu araçta önde kullanılır.",
    },
  },
  {
    slug: "arac-kontrolu",
    ad: "Araç kontrolü",
    kisa: "20 noktada göz kontrolü, muayene öncesi hazırlık",
    baslik: "Tokat'ta muayene öncesi araç kontrolü",
    seoBaslik: "Tokat Araç Kontrolü, Muayene Öncesi 20 Nokta",
    seoAciklama: "Tokat'ta muayene ve uzun yol öncesi 20 noktada araç kontrolü. Far, fren, lastik, sıvılar ve alt takım için Dinç Plaza'dan randevu alın.",
    islemler: [
      { ad: "20 nokta kontrolü", not: "Araç içi, çevresi, kaput ve alt bölüm" },
      { ad: "Muayene öncesi kontrol", not: "Ağır kusur sayılabilecek eksikler önceden görülür" },
      { ad: "Uzun yol öncesi kontrol", not: "Sıvılar, lastik, fren ve aydınlatma" },
      { ad: "İkinci el araç kontrolü", not: "Aldığınız aracın bakım ihtiyacı çıkarılır" },
    ],
    gorsel: kontrol,
    gorselAciklamasi: "Usta araca bağladığı arıza tespit cihazına bakıyor",
    anlatim: [
      "Silecekten egzoz hattına 20 noktaya bakılır. Muayene öncesinde, uzun yoldan önce veya araç almadan evvel durumu görmenin kolay yoludur.",
      "Bu bir göz kontrolüdür, resmi muayenenin yerini tutmaz. Parça sökülmeden görülemeyen arızalar için ayrıca tespit gerekir.",
    ],
    belirtiler: ["Muayene tarihiniz yaklaşıyor", "Uzun yola çıkacaksınız", "Yeni ikinci el araç aldınız"],
    ipuclari: [
      "Muayeneden önce bütün farları, sinyalleri ve fren lambalarını tek tek yakın.",
      "Lastik diş derinliği 1,6 mm'nin üstünde olmalı.",
    ],
    soru: {
      s: "Muayene ne sıklıkla yapılır?",
      c: "Binek araçlar üç yaşını doldurunca ilk muayeneye girer, sonra iki yılda bir tekrarlanır.",
    },
  },
  {
    slug: "triger-kayisi",
    ad: "Triger kayışı",
    kisa: "Kopmadan, üreticinin verdiği sürede değişim",
    baslik: "Tokat'ta triger kayışı değişimi",
    seoBaslik: "Tokat Triger Kayışı Değişimi ve Triger Seti",
    seoAciklama: "Tokat'ta triger kayışı ve triger seti değişimi. Egea, Astra, 3008 ve diğer modellerde kayış mı zincir mi var öğrenin, randevu alın.",
    islemler: [
      { ad: "Triger seti değişimi", not: "Kayış, gergi ve rulmanlar birlikte" },
      { ad: "Su pompası değişimi", not: "Kayıştan hareket alıyorsa aynı işçilikte yenilenir" },
      { ad: "V kayışı değişimi", not: "Alternatör ve klimayı çeviren dış kayış" },
      { ad: "Zincir sesi kontrolü", not: "Zincirli motorda soğuk çalıştırma şıkırtısı için" },
    ],
    gorsel: triger,
    gorselAciklamasi: "Motorda triger kayışı ve gergisi ayarlanıyor",
    anlatim: [
      "Triger kayışı pistonlarla sübapları aynı ritimde tutar. Koparsa motor ağır hasar görür.",
      "Yıprandığı dışarıdan anlaşılmaz, bu yüzden tek ölçü üreticinin verdiği yıl ve kilometredir. Değişim sırasında su pompası gibi parçaların da yenilenmesi gerekebilir.",
    ],
    belirtiler: ["Araç 100.000 km'yi geçti", "Kayış beş yıldır değişmedi", "İkinci el aldınız, geçmişini bilmiyorsunuz"],
    ipuclari: ["Aşırı sıcak, aşırı soğuk ve ani ısı değişimi kayışı erken yıpratır.", "Bazı motorlarda kayış yerine zincir vardır. Hangisi olduğunu bize sorun."],
    soru: {
      s: "Ne zaman değişmeli?",
      c: "Çoğu üretici 100.000 ile 160.000 km arasını verir. Az yol yapan araçlarda süre öne geçer. Kesin değer bakım kitapçığınızda yazar.",
    },
  },
  {
    slug: "yag-degisimi",
    ad: "Yağ değişimi",
    kisa: "Motor yağı ve yağ filtresi birlikte yenilenir",
    baslik: "Tokat'ta motor yağı değişimi",
    seoBaslik: "Tokat Yağ Değişimi, Motor Yağı ve Filtre",
    seoAciklama: "Tokat'ta motor yağı ve yağ filtresi değişimi. Aracınızın üreticisinin istediği özellikte yağ için Dinç Plaza'dan servis randevusu alın.",
    islemler: [
      { ad: "Motor yağı ve filtresi", not: "Üreticinin istediği özellikte yağla" },
      { ad: "Şanzıman yağı", not: "Araca ve şanzıman tipine göre değerlendirilir" },
      { ad: "Yağ kaçağı kontrolü", not: "Park yerinde leke görüyorsanız" },
      { ad: "Yağ eksiltme kontrolü", not: "İki bakım arasında ekleme gerekiyorsa" },
    ],
    gorsel: yag,
    gorselAciklamasi: "Usta huniyle motora yeni yağ dolduruyor",
    anlatim: [
      "Motor yağı hareketli parçaların sürtünmesini azaltır, motoru soğutur ve kiri filtreye taşır. Zamanla bu özelliğini kaybeder.",
      "Eski filtre yeni yağı çabuk kirlettiği için ikisini birlikte değiştiriyoruz.",
    ],
    belirtiler: ["Yağ ikaz ışığı yandı", "Son değişimden beri 15.000 km veya bir yıl geçti", "Yağ çubuğu en alt çizginin altında"],
    ipuclari: [
      "Uzun yola çıkmadan önce yağ seviyesine bakın.",
      "Ölçümün motor sıcakken mi soğukken mi yapılacağı araca göre değişir, kitapçığınız söyler.",
    ],
    soru: {
      s: "Yağ seviyesini kendim nasıl kontrol ederim?",
      c: "Çubuğu çıkarıp silin, yerine takıp yeniden çekin. Yağ izi alt ve üst çizginin arasındaysa seviye yeterlidir.",
    },
  },
  {
    slug: "far-ve-silecek",
    ad: "Far ve silecek",
    kisa: "Ampul, far ayarı ve silecek değişimi",
    baslik: "Tokat'ta far ve silecek değişimi",
    seoBaslik: "Tokat Far Ayarı, Ampul ve Silecek Değişimi",
    seoAciklama: "Tokat'ta far ayarı, ampul ve silecek değişimi. Görüşünüz azaldıysa ya da muayene yaklaşıyorsa Dinç Plaza servisinden randevu alın.",
    islemler: [
      { ad: "Silecek değişimi", not: "Ön ve arka, araca uygun ölçüde" },
      { ad: "Ampul değişimi", not: "Far, stop, sinyal ve plaka lambası" },
      { ad: "Far ayarı", not: "Karşıyı rahatsız etmeden yolu aydınlatır" },
      { ad: "Silecek suyu sistemi", not: "Fıskiye tıkanıklığı ve pompa kontrolü" },
    ],
    gorsel: far,
    gorselAciklamasi: "Lacivert aracın yanan LED farı, arkada sileceği değiştiren usta",
    anlatim: [
      "Yolda hem görmeniz hem görünmeniz gerekir. Farları, stopları, sinyalleri ve sis lambalarını kontrol ediyor, yanmayanı değiştiriyoruz.",
      "Far ayarı ve ampuller muayenede de bakılan maddelerdir.",
    ],
    belirtiler: ["Silecek camda iz bırakıyor", "Bir far diğerinden sönük", "Karşıdan gelenler selektör yapıyor"],
    ipuclari: ["Silecekleri yılda bir yenileyin ve doğru ölçüyü kullanın.", "Buzlu camda silecek çalıştırmayın, önce buzu çözün."],
    soru: {
      s: "Xenon far halojenden farklı mı?",
      c: "Xenon gün ışığına daha yakın, daha güçlü ışık verir ve genellikle daha uzun dayanır. Kendine özel ampul ister.",
    },
  },
  {
    slug: "klima",
    ad: "Klima",
    kisa: "Klima kontrolü, gaz dolumu ve filtre",
    baslik: "Tokat'ta oto klima bakımı ve gaz dolumu",
    seoBaslik: "Tokat Oto Klima Bakımı ve Klima Gazı Dolumu",
    seoAciklama: "Tokat'ta araba klima gazı dolumu, klima bakımı ve polen filtresi değişimi. Klima geç soğutuyorsa Eurorepar servisinden randevu alın.",
    islemler: [
      { ad: "Klima gazı dolumu", not: "Eski gaz alınır, sistem ölçülen miktarla doldurulur" },
      { ad: "Kaçak kontrolü", not: "Gaz eksilmişse nedeni aranmadan doldurmak geçici çözümdür" },
      { ad: "Polen filtresi değişimi", not: "Koku ve zayıf üfleme için ilk bakılacak parça" },
      { ad: "Kompresör kontrolü", not: "Klima hiç soğutmuyorsa" },
    ],
    gorsel: klima,
    gorselAciklamasi: "Usta klima gaz dolum hortumlarını bağlıyor",
    anlatim: [
      "Klima, kapalı devrede dolaşan gazla çalışır. Kompresör, yoğuşturucu, evaporatör ve filtre düzenli kontrol ister.",
      "Kışın da işe yarar: camdaki buğuyu alır. Filtresi toz ve poleni dışarıda tutar.",
    ],
    belirtiler: ["Araç geç soğuyor", "Havalandırmadan koku geliyor", "Camlar buğulanıyor"],
    ipuclari: ["Klimayı kışın da birkaç haftada bir çalıştırın.", "Güneşte kalan araca binmeden önce kapıları birkaç dakika açık tutun."],
    soru: {
      s: "Klima bakımı ne sıklıkla yapılmalı?",
      c: "Yılda bir yeterlidir. Sıcaklar başlamadan yaptırırsanız yazın sıra beklemezsiniz.",
    },
  },
  {
    slug: "suspansiyon",
    ad: "Süspansiyon",
    kisa: "Amortisör, yay ve salıncak kontrolü",
    baslik: "Tokat'ta amortisör ve süspansiyon",
    seoBaslik: "Tokat Amortisör Değişimi ve Süspansiyon",
    seoAciklama: "Tokat'ta amortisör değişimi, salıncak, rotil ve süspansiyon kontrolü. Araç savruluyor veya ses yapıyorsa servis randevusu alın.",
    islemler: [
      { ad: "Amortisör değişimi", not: "Aynı akstaki ikisi birlikte" },
      { ad: "Salıncak ve burç", not: "Kasiste tıkırtı sesinin sık nedeni" },
      { ad: "Rotil ve rot başı", not: "Direksiyonda boşluk hissediyorsanız" },
      { ad: "Yay kontrolü", not: "Araç bir yana yatıyorsa kırık yay aranır" },
    ],
    gorsel: suspansiyon,
    gorselAciklamasi: "Usta amortisör ve yayı ışıkla inceliyor",
    anlatim: [
      "Süspansiyonun iki ana parçası amortisör ve yaydır. Yay hasar almadıkça değişmez, amortisör ise sürekli çalıştığı için aşınır.",
      "Aşınmış amortisör yol tutuşu azaltır ve lastiği erken bitirir.",
    ],
    belirtiler: ["Araç virajda savruluyor", "Frende öne çöküyor", "Lastikler düzensiz aşınıyor"],
    ipuclari: ["Amortisörün üstünde yağ izi varsa kaçak olabilir.", "Lastiğiniz beklenenden erken bittiyse amortisöre de baktırın."],
    soru: {
      s: "Aracım dönüşte yatıyor, nedeni ne olabilir?",
      c: "İlk akla gelen aşınmış amortisördür. Bir miktar yatma doğaldır; yol tutuşun azaldığını hissediyorsanız kontrole getirin.",
    },
  },
  {
    slug: "lastik",
    ad: "Lastik",
    kisa: "Diş derinliği, basınç ve lastik değişimi",
    baslik: "Tokat'ta lastik kontrolü ve değişimi",
    seoBaslik: "Tokat Lastik Değişimi ve Lastik Kontrolü",
    seoAciklama: "Tokat'ta lastik değişimi, diş derinliği ve basınç kontrolü. Kış lastiğine geçmeden Dinç Plaza Eurorepar servisinden randevu alın.",
    islemler: [
      { ad: "Lastik değişimi", not: "Aracın etiketindeki ölçü ve yük değerine göre" },
      { ad: "Mevsimlik lastik geçişi", not: "Yazlıktan kışlığa, kışlıktan yazlığa" },
      { ad: "Diş ve basınç kontrolü", not: "Yedek lastik dahil" },
      { ad: "Düzensiz aşınma kontrolü", not: "Nedeni süspansiyonda veya basınçta aranır" },
    ],
    gorsel: lastik,
    gorselAciklamasi: "Usta tork anahtarıyla bijon sıkıyor",
    anlatim: [
      "Aracın yola değen tek yeri lastiktir. Diş derinliği ve basınç fren mesafesini, yol tutuşu ve konforu belirler.",
      "Lastiklerinizin diş derinliğine, basıncına ve yanaklarına bakıp değişim gerekiyorsa seçenekleri anlatırız.",
    ],
    belirtiler: ["Diş derinliği azaldı", "Yanakta kesik veya şişlik var", "Mevsim değişiyor"],
    ipuclari: ["Basınca haftada bir bakın. Doğru değer genellikle kapı içindeki etikette yazar.", "Yedek lastiği de unutmayın."],
    soru: {
      s: "Lastik yakıt tüketimini etkiler mi?",
      c: "Evet. İnik lastik yola daha çok sürtünür, hem yakıtı artırır hem erken aşınır.",
    },
  },
  {
    slug: "egzoz",
    ad: "Egzoz",
    kisa: "Egzoz hattı, katalizör ve sensör kontrolü",
    baslik: "Tokat'ta egzoz tamiri ve kontrolü",
    seoBaslik: "Tokat Egzoz Tamiri ve Katalizör Kontrolü",
    seoAciklama: "Tokat'ta egzoz tamiri, katalizör, partikül filtresi ve oksijen sensörü kontrolü. Koku, ses veya çekiş kaybında servis randevusu alın.",
    islemler: [
      { ad: "Egzoz hattı onarımı", not: "Çürüyen, delinen veya kopan bölüm" },
      { ad: "Katalizör kontrolü", not: "Çekiş düştüyse ve arıza ışığı yandıysa" },
      { ad: "Partikül filtresi kontrolü", not: "Dizelde kısa mesafe kullanımın sık sonucu" },
      { ad: "Oksijen sensörü kontrolü", not: "Yakıt karışımını bu sensör bildirir" },
    ],
    gorsel: egzoz,
    gorselAciklamasi: "Usta lift altında egzoz kelepçesini sıkıyor",
    anlatim: [
      "Egzoz ısıya, neme ve asidik gaza dayanmak zorundadır; içeriden aşınır, alttan paslanır. Titreşim bağlantılarını gevşetebilir.",
      "Hattı, askıları, katalizörü ve oksijen sensörünü kontrol ediyoruz. Hasarlı egzoz emisyonu yükseltir ve muayenede sorun çıkarır.",
    ],
    belirtiler: ["Kabinde egzoz kokusu var", "Araç çekişten düştü, turuncu ışık yandı", "Alttan metal sesi geliyor"],
    ipuclari: ["Basınçlı suyu doğrudan egzoza tutmayın.", "Kabinde egzoz kokusu alıyorsanız beklemeyin, gaz sağlığa zararlıdır."],
    soru: {
      s: "Turuncu ışık yandı ve araç hızlanmıyor. Neden?",
      c: "Katalizör veya oksijen sensörü arızasında motor kendini korumaya alabilir. Arıza tespit cihazıyla nedenini buluruz.",
    },
  },
  {
    slug: "mekanik-onarim",
    ad: "Mekanik onarım",
    kisa: "Arıza tespiti, debriyaj, şanzıman, soğutma",
    baslik: "Tokat'ta mekanik onarım ve arıza tespiti",
    seoBaslik: "Tokat Oto Tamir ve Arıza Tespiti",
    seoAciklama: "Tokat'ta bilgisayarlı arıza tespiti, debriyaj, şanzıman, motor ve soğutma onarımı. Arıza ışığı yandıysa servis randevusu alın.",
    islemler: [
      { ad: "Arıza tespiti", not: "Arıza kaydı okunur, nedeni araçta doğrulanır" },
      { ad: "Debriyaj değişimi", not: "Kaçırma, titreme veya sert pedalda" },
      { ad: "Soğutma sistemi onarımı", not: "Termostat, su pompası, radyatör ve hortumlar" },
      { ad: "Şanzıman onarımı", not: "Vites zor geçiyor veya ses geliyorsa" },
    ],
    gorsel: mekanik,
    gorselAciklamasi: "Usta tezgâhtaki motorun üst kapağında çalışıyor",
    anlatim: [
      "Önce arıza tespit cihazıyla sorunun kaynağına bakılır, sonra onarım yapılır.",
      "Debriyaj, şanzıman, su pompası, soğutma, alternatör, buji ve elektronik sistemler en sık yapılan işlerdir.",
    ],
    belirtiler: ["Motor arıza ışığı yandı", "Debriyaj kaçırıyor veya vites zor geçiyor", "Hararet yükseliyor"],
    ipuclari: ["Hararet yükseldiyse kenara çekip motoru durdurun, sıcakken kapağı açmayın.", "Sesi veya titreşimi ne zaman duyduğunuzu not edin, tespiti hızlandırır."],
    soru: {
      s: "Aracımın markası listede yok, getirebilir miyim?",
      c: "Evet. Eurorepar bütün marka ve modellere hizmet verir. Emin olmak için gelmeden önce arayın.",
    },
  },
];

export const tumHizmetler = async (): Promise<Hizmet[]> => hizmetler;
export const hizmetBul = async (slug: string): Promise<Hizmet | undefined> => hizmetler.find((h) => h.slug === slug);

/** Randevu formuna giden sade liste: görseller ve uzun metinler istemciye taşınmaz. */
export type IslemGrubu = { ad: string; islemler: string[] };
export const islemGruplari = async (): Promise<IslemGrubu[]> =>
  hizmetler.map((h) => ({ ad: h.ad, islemler: h.islemler.map((i) => i.ad) }));

export const kontrolNoktalari = [
  { yer: "Aracın içi", noktalar: ["Silecekler", "Aydınlatma ve sinyaller", "El freni", "Korna"] },
  {
    yer: "Aracın çevresi",
    noktalar: ["Lastik durumu ve basıncı", "Ön farlar ve far camları", "Silecek lastikleri", "Gövde, camlar ve aynalar", "Plaka ve plakalık"],
  },
  {
    yer: "Kaputun altı",
    noktalar: ["Cam suyu", "Soğutma suyu", "Motor yağı", "Fren hidroliği", "Direksiyon hidroliği", "Akü şarjı", "Kayışlar"],
  },
  { yer: "Aracın altı", noktalar: ["Yağ kaçakları", "Amortisör ve süspansiyon", "Balata ve diskler", "Egzoz hattı"] },
] as const;

export const servisSorulari = [
  {
    s: "Bakımı yetkili bayi dışında yaptırırsam garantim biter mi?",
    c: "Hayır. Bakım üreticinin standartlarına göre yapıldığında garanti sürer. Randevu alırken aracınızın garantili olduğunu belirtin.",
  },
  {
    s: "Hangi markalara bakıyorsunuz?",
    c: "Fiat, Peugeot, Citroën, DS, Opel ve Chevrolet en çok baktığımız markalar. Eurorepar diğer marka ve modellere, binek ve hafif ticari araçlara da hizmet verir.",
  },
  {
    s: "20 nokta kontrolü muayenenin yerine geçer mi?",
    c: "Geçmez. Göz kontrolüdür; muayeneye hazırlanmanıza ve eksikleri önceden görmenize yarar.",
  },
  {
    s: "Randevuyu nasıl alırım?",
    c: "Randevu formunda aracı, modeli, yapılacak işlemi ve size uyan günü seçip WhatsApp'tan gönderin ya da servisi arayın. Kesin gün ve saati biz onaylarız.",
  },
  {
    s: "Araç bakım fiyatı neye göre değişir?",
    c: "Motor hacmi, yağ miktarı ve özelliği, o kilometrede değişmesi gereken filtre ve parçalar fiyatı belirler. Marka, model, yıl ve kilometreyi yazarsanız aracınıza özel bilgi verebiliriz.",
  },
] as const;

/** Bakım gününün akışı. Yayından önce servis onaylamalı. */
export const bakimGunu = [
  { ad: "Aracı bırakın", not: "Şikâyetinizi birlikte konuşuruz. Ruhsat ve bakım kitapçığı yanınızda olsun." },
  { ad: "Kontrol edelim", not: "Kilometreye göre yapılacaklar çıkar, aracın genel durumuna bakılır." },
  { ad: "Onayınızı alalım", not: "Bakım dışında bir ihtiyaç görürsek önce sizi ararız." },
  { ad: "İşi yapalım", not: "Parça ve yağ, üreticinin aracınız için istediği özellikte seçilir." },
  { ad: "Teslim alın", not: "Yapılanları anlatırız, sıradaki bakım zamanını söyleriz." },
] as const;
