import type { StaticImageData } from "next/image";
import aku from "@/images/hizmet/aku.jpg";
import klima from "@/images/hizmet/klima.jpg";
import lastik from "@/images/hizmet/lastik.jpg";
import triger from "@/images/hizmet/triger-kayisi.jpg";
import yag from "@/images/hizmet/yag-degisimi.jpg";
import renegade from "@/images/jeep-renegade.jpg";
import type { Bolum } from "./yasal";

export type Yazi = {
  slug: string; konu: "Bakım" | "Mevsim" | "2. el"; baslik: string; aciklama: string; ozet: string; tarih: string;
  gorsel: StaticImageData; gorselAciklamasi: string; giris: string; bolumler: Bolum[]; ilgili: { ad: string; href: string };
};

/** Yeni yazı eklemek için listenin başına bir kayıt koyun; blog, Kurumsal sayfası ve site haritası kendiliğinden güncellenir. */
const yazilar: Yazi[] = [
  {
    slug: "aku-ne-zaman-degisir",
    konu: "Bakım",
    baslik: "Akü ne zaman değişir?",
    aciklama: "Araç aküsü kaç yıl dayanır, bittiği nasıl anlaşılır, sorun aküde mi alternatörde mi? Kışa girmeden bakılacak belirtiler ve evde yapılacak kontroller.",
    ozet: "Soğuk sabahta marş basmadan önce akünün verdiği işaretler.",
    tarih: "2026-12-24",
    gorsel: aku, gorselAciklamasi: "Usta motor bölmesine yeni akü yerleştiriyor",
    giris: "Çoğu akü üç ile beş yıl arasında zayıflar. Kısa mesafe, uzun bekleme ve soğuk bu süreyi kısaltır. Takvime değil, belirtilere ve ölçüme bakın.",
    bolumler: [
      { baslik: "Akü bitmeden önce ne yapar?", ul: ["Marş, özellikle sabah ilk çalıştırmada ağır döner.", "Rölantide farlar kısılır, gaza basınca parlar.", "Start-stop sistemi devreye girmemeye başlar.", "Saat ve radyo ayarları kendiliğinden silinir.", "Kutup başlarında beyaz veya yeşil birikinti oluşur."] },
      { baslik: "Sorun aküde mi, alternatörde mi?", p: ["Akü elektriği saklar, alternatör motor çalışırken onu doldurur. Alternatör zayıfsa yeni akü de birkaç günde boşalır.", "Takviyeyle çalışan araç bir süre sonra yine çalışmıyorsa akü şarj tutmuyor olabilir. Motor çalışırken akü ışığı yanıyorsa önce şarj sistemine bakılır. Kesin ayrım ölçümle yapılır."] },
      { baslik: "Yeni akü seçerken", ul: ["Kapasiteyi ve marş akımını kitapçıktaki değere göre seçin.", "Start-stop'lu araca bu sisteme uygun akü takılır; normal akü kısa sürede yıpranır.", "Bazı araçlarda yeni akünün araca tanıtılması gerekir.", "Üretim tarihine bakın, rafta uzun beklemiş aküyü almayın."] },
      { baslik: "Akünün ömrünü uzatmak için", ul: ["Haftada en az bir kez yarım saatlik bir yol yapın.", "Motor kapalıyken farı ve müziği açık bırakmayın.", "Araç haftalarca duracaksa uygun bir bakım şarj cihazı kullanın."] },
    ],
    ilgili: { ad: "Akü kontrolü ve değişimi", href: "/servis/aku" },
  },
  {
    slug: "kis-lastigi-ne-zaman-takilir",
    konu: "Mevsim",
    baslik: "Kış lastiği ne zaman takılır?",
    aciklama: "Kış lastiği kaç derecede takılır, kimler için zorunludur, dört mevsim lastik yeter mi? Diş derinliği ve üretim tarihine bakmayı da anlattık.",
    ozet: "Takvimden önce sıcaklığa bakın: sınır yaklaşık 7 derece.",
    tarih: "2026-12-24",
    gorsel: lastik, gorselAciklamasi: "Usta tork anahtarıyla bijon sıkıyor",
    giris: "Hava sıcaklığı sürekli 7 derecenin altına inmeye başladığında kış lastiğine geçin. Karı beklemeyin: yaz lastiğinin hamuru soğukta sertleşir, kuru yolda bile fren mesafesi uzar.",
    bolumler: [
      { baslik: "Zorunluluk kimleri kapsıyor?", p: ["Şehirler arası yolda yolcu ve eşya taşıyan ticari araçlarda kış lastiği 15 Kasım ile 15 Nisan arasında zorunlu. Valilikler yerel hava koşullarına göre farklı karar verebilir.", "Hususi otomobillerde genel bir zorunluluk yok. Tokat gibi kışı sert geçen bir yerde güvenlik için yine de öneriyoruz."] },
      { baslik: "Lastiğin üstünde neye bakmalı?", ul: ["Dağ içinde kar tanesi işareti: lastiğin kış şartlarında denendiğini gösterir.", "Diş derinliği: yasal alt sınır 1,6 mm. Kışın 4 mm'nin altında tutuş belirgin azalır.", "Üretim tarihi: yanaktaki dört rakamın ilk ikisi haftayı, son ikisi yılı verir. 3525, 2025'in 35. haftasıdır."] },
      { baslik: "Dört mevsim lastik yeter mi?", p: ["Çoğunlukla şehir içinde ve az karlı yolda kullanıyorsanız iş görür. Köy yoluna, yaylaya veya sık sık karlı geçitlere çıkıyorsanız kış lastiği daha güvenlidir."] },
      { baslik: "Değişimde unutulmayanlar", ul: ["Dört lastiği birlikte değiştirin, yalnızca iki kış lastiği aracı dengesizleştirir.", "Soğukta basınç düşer, takıldıktan sonra ve ayda bir kontrol edin.", "Çıkan lastikleri temizleyip serin, güneş görmeyen bir yerde saklayın."] },
    ],
    ilgili: { ad: "Lastik değişimi ve kontrolü", href: "/servis/lastik" },
  },
  {
    slug: "motor-yagi-kac-kilometrede-degisir",
    konu: "Bakım",
    baslik: "Motor yağı kaç kilometrede değişir?",
    aciklama: "Motor yağı ne zaman değişmeli, az kullanılan araçta süre neden önemli, 5W-30 ne demek? Doğru yağı seçmek ve seviyeyi ölçmek için kısa rehber.",
    ozet: "Kilometre dolmasa da bir yıl geçtiyse yağın zamanı gelmiştir.",
    tarih: "2026-12-24",
    gorsel: yag, gorselAciklamasi: "Usta huniyle motora yeni yağ dolduruyor",
    giris: "Birçok araçta sınır 15.000 kilometre veya bir yıldır, hangisi önce gelirse. Kesin değer aracınızın bakım kitapçığında yazar ve motora göre değişir.",
    bolumler: [
      { baslik: "Az kullanıyorum, yine de değişmeli mi?", p: ["Evet. Kısa mesafede motor tam ısınmaz, yağa yakıt ve nem karışır. Yılda 5.000 kilometre yapan bir aracın yağı da bir yılda özelliğini kaybeder."] },
      { baslik: "Aralığı ne kısaltır?", ul: ["Sürekli şehir içi ve kısa mesafe kullanım", "Römork çekmek veya ağır yükle çalışmak", "Tozlu yollar", "Çok sıcak veya çok soğuk hava"], son: "Bu koşullardan biri sizi anlatıyorsa kitapçıktaki ağır kullanım aralığına bakın." },
      { baslik: "5W-30 ne demek?", p: ["İlk sayı yağın soğukta, ikinci sayı sıcakta ne kadar akışkan olduğunu gösterir. Ama yalnızca bu sayı yetmez: üreticinin onay kodu da tutmalıdır. Partikül filtreli dizeller ve kayışı yağ içinde çalışan motorlar bu konuda çok hassastır."] },
      { baslik: "Seviye nasıl ölçülür?", p: ["Aracı düz yere çekin, motoru durdurup birkaç dakika bekleyin. Çubuğu silin, takın, yeniden çekin. Yağ iki çizginin arasında olmalı. Üst çizgiyi geçmek de zararlıdır.", "Kırmızı yağ lambası yanarsa yola devam etmeyin, motoru durdurup bizi arayın."] },
    ],
    ilgili: { ad: "Motor yağı ve filtre değişimi", href: "/servis/yag-degisimi" },
  },
  {
    slug: "ikinci-el-arac-alirken-nelere-bakilir",
    konu: "2. el",
    baslik: "İkinci el araç alırken nelere bakılır?",
    aciklama: "İkinci el araç almadan önce belgelerden motora, boyadan test sürüşüne nelere bakmalısınız? Ekspertiz ve yasal garanti hakkında bilmeniz gerekenler.",
    ozet: "Belgeyle başlayın, soğuk motorla devam edin, imzayı en sona bırakın.",
    tarih: "2026-12-24",
    gorsel: renegade, gorselAciklamasi: "Dinç Plaza showroom'unda lacivert Jeep Renegade",
    giris: "İyi bir ikinci el araç, geçmişi belgelenebilen araçtır. Aşağıdaki sırayla ilerlerseniz en pahalı sürprizleri baştan elersiniz.",
    bolumler: [
      { baslik: "Önce belgeler", ul: ["Şasi numarası ruhsattakiyle aynı mı?", "Rehin, haciz veya vergi borcu var mı?", "Hasar kaydında hangi tarihte, hangi tutar görünüyor?", "Bakım faturaları kilometreyle tutarlı mı?"] },
      { baslik: "Sonra gövde", p: ["Aracı gün ışığında inceleyin. Parçalar arasındaki boşluk eşit mi, renk tonu aynı mı bakın. Boyalı parça tek başına kötü değildir; önemli olan nedenini bilmektir."] },
      { baslik: "Motoru soğukken dinleyin", ul: ["Satıcıdan aracı siz gelmeden çalıştırmamasını isteyin.", "İlk çalıştırmada ses, duman ve titreşime bakın.", "Gösterge ışıklarının kontakta yanıp sonra söndüğünü görün.", "Test sürüşünde frende çekme, viteste zorlanma ve kasiste ses arayın."] },
      { baslik: "Ekspertiz ve garanti", p: ["Yetkili işletmeden alınan, sekiz yaşın veya 160.000 kilometrenin altındaki araçlarda motor, şanzıman, elektrik ve elektronik sistemler üç ay veya beş bin kilometre yasal garantidedir. Kapsamı ve istisnaları satış bilgilendirmesi sayfamızda okuyabilirsiniz.", "Ekspertiz raporunu imzadan önce okuyun, anlamadığınız maddeyi sorun."] },
      { baslik: "Aldıktan sonraki ilk iş", p: ["Bakım geçmişi belli değilse yağ ve filtreleri değiştirin, triger ile fren hidroliğini kontrol ettirin. Böylece bakım takvimini kendiniz başlatmış olursunuz."] },
    ],
    ilgili: { ad: "2. el satış bilgilendirmesi", href: "/kurumsal/ikinci-el-satis-bilgilendirmesi" },
  },
  {
    slug: "triger-kayisi-mi-zinciri-mi",
    konu: "Bakım",
    baslik: "Triger kayışı mı, zinciri mi?",
    aciklama: "Aracınızda triger kayışı mı zincir mi var, hangisi ne zaman değişir, kopmadan önce belirti verir mi? İki sistemin farkını kısaca anlattık.",
    ozet: "Kayışın bir değişim tarihi vardır, zincir ise ses verir.",
    tarih: "2026-12-24",
    gorsel: triger, gorselAciklamasi: "Motorda triger kayışı ve gergisi ayarlanıyor",
    giris: "İkisi de aynı işi yapar: pistonlarla sübapları aynı anda çalıştırır. Fark bakımda ortaya çıkar. Kayış belirli aralıkla değişir, zincir ise ses ve ölçümle takip edilir.",
    bolumler: [
      { baslik: "Hangisi sizde var?", p: ["Marka ve modele değil, motora bağlıdır. Aynı Egea'nın 1.3 Multijet motorunda zincir, 1.6 Multijet ve 1.4 Fire motorunda kayış bulunur. En güvenli yol şasi numarasıyla sormaktır."] },
      { baslik: "Kayış ne zaman değişir?", p: ["Çoğu üretici 100.000 ile 160.000 kilometre arasında bir değer verir, yanında bir yıl sınırı da olur. Az yol yapan araçta yıl önce dolar.", "Kayış çoğu zaman koparken haber vermez. Koptuğunda pistonlar sübaplara çarpabilir ve motor ağır hasar görür."] },
      { baslik: "Zincir hiç değişmez mi?", p: ["Belirli bir kilometresi yoktur ama ömürsüz değildir. Zincir motor yağıyla çalışır; geciken yağ değişimi onu uzatır.", "Soğuk çalıştırmada birkaç saniyelik şıkırtı, arıza ışığı veya çekiş kaybı varsa kontrol ettirin."] },
      { baslik: "Yağ içinde çalışan kayış", p: ["Bazı motorlarda, örneğin 1.2 PureTech'in yaygın sürümünde, kayış yağın içinde döner. Yanlış yağ bu kayışı yıpratır. Bu motorlarda yağ seçimi triger bakımının parçasıdır."] },
      { baslik: "Birlikte neler değişir?", p: ["Kayışla beraber gergi ve rulmanlar yenilenir. Su pompası hareketini bu kayıştan alıyorsa aynı anda değiştirmek ikinci bir işçiliği önler."] },
    ],
    ilgili: { ad: "Triger kayışı değişimi", href: "/servis/triger-kayisi" },
  },
  {
    slug: "klima-gazi-ne-zaman-dolar",
    konu: "Mevsim",
    baslik: "Klima gazı ne zaman doldurulur?",
    aciklama: "Araç kliması neden soğutmaz, gaz her yıl biter mi, dolumdan önce neden kaçak aranır? Yaza girmeden yapılacak kontrolleri sırayla anlattık.",
    ozet: "Klima soğutmuyorsa tek neden gaz olmayabilir.",
    tarih: "2026-12-24",
    gorsel: klima, gorselAciklamasi: "Usta klima gaz dolum hortumlarını bağlıyor",
    giris: "Klima gazı yakıt gibi tükenmez, kapalı devrede dolaşır. Yıllar içinde az miktarda eksilmesi olağandır. Bir mevsimde bitiyorsa kaçak vardır ve önce o bulunmalıdır.",
    bolumler: [
      { baslik: "Az soğutuyorsa neden olabilir?", ul: ["Gaz eksilmiştir.", "Polen filtresi tıkanmıştır, hava zayıf gelir.", "Ön taraftaki yoğuşturucu kir veya böcekle kaplanmıştır.", "Kompresör veya fan devreye girmiyordur."] },
      { baslik: "Dolum nasıl yapılır?", p: ["Cihaz eski gazı çeker ve miktarını ölçer, sistemi vakumlar. Vakum düşüyorsa kaçak aranır. Sonra üreticinin verdiği gramajda gaz ve gerekiyorsa yağ doldurulur.", "Fazla gaz da soğutmayı bozar, bu yüzden göz kararı ekleme yapılmaz."] },
      { baslik: "Her aracın gazı aynı mı?", p: ["Hayır. Eski araçlarda çoğunlukla R134a, yenilerde R1234yf kullanılır. Doğru tür ve miktar kaputun altındaki etikette yazar."] },
      { baslik: "Yaza hazırlık", ul: ["Kontrolü sıcaklar bastırmadan, nisan veya mayısta yaptırın.", "Polen filtresini yılda bir yenileyin.", "Klimayı kışın da ara ara çalıştırın; contalar kurumaz, cam buğusu çabuk açılır.", "Varmadan birkaç dakika önce soğutmayı kapatıp fanı açık bırakın, nem ve koku azalır."] },
    ],
    ilgili: { ad: "Klima bakımı ve gaz dolumu", href: "/servis/klima" },
  },
];

export const tumYazilar = async (): Promise<Yazi[]> => yazilar;
export const yaziBul = async (slug: string): Promise<Yazi | undefined> => yazilar.find((y) => y.slug === slug);
