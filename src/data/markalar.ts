/**
 * Marka ve model bilgisi. Model adıyla arama hacmi düşük olduğu için modeller ayrı sayfa değil,
 * marka sayfasının bölümüdür. Randevu formundaki model listesi de buradan gelir.
 */
export type Model = { ad: string; not: string };
export type Marka = {
  slug: string;
  ad: string;
  /** "Fiat'ınız", "Opel'iniz" gibi ek almış hali */
  iyelik: string;
  giris: string;
  anlatim: string[];
  aciklama: string;
  modeller: Model[];
  /** Listede olup not yazılmayan modeller */
  digerModeller: string[];
  notlar: { baslik: string; metin: string; hizmet: string }[];
  sorular: { s: string; c: string }[];
};

const markalar: Marka[] = [
  {
    slug: "fiat",
    ad: "Fiat",
    iyelik: "Fiat'ınız",
    giris: "Egea'dan Doblo'ya, Fiorino'dan Linea'ya Fiat binek ve hafif ticari araçların bakım ve onarımı.",
    anlatim: [
      "Tokat'ta en çok aranan marka servislerinden biri Fiat. Egea aile aracı ve şirket aracı olarak, Doblo ve Fiorino ise esnafın elinde çalışıyor. İki kullanımın bakım ihtiyacı aynı değil: şirket aracında kilometre hızlı dolar, dağıtım aracında dur-kalk yağı ve freni yorar.",
      "Randevuda aracı nasıl kullandığınızı yazın. Kontrolü ona göre genişletelim, bir sonraki bakım tarihini de birlikte belirleyelim.",
    ],
    aciklama: "Tokat'ta Fiat Egea, Doblo, Fiorino, Linea ve Punto için periyodik bakım, triger, fren ve arıza tespiti. Dinç Plaza'dan servis randevusu alın.",
    modeller: [
      { ad: "Egea", not: "Sedan, Hatchback, Cross ve Station Wagon. 1.3 ve 1.6 Multijet, 1.4 Fire, 1.5 hibrit" },
      { ad: "Doblo", not: "Combi ve Cargo. Yükle çalıştığı için fren ve süspansiyonu daha sık kontrol ister" },
      { ad: "Fiorino", not: "1.3 Multijet ve 1.4 Fire. Şehir içi dağıtımda yağ aralığı kısalır" },
      { ad: "Linea", not: "Yaşı ilerleyen araçlarda kayış, soğutma ve alt takım kontrolü" },
      { ad: "Punto", not: "Punto, Grande Punto ve Punto Evo" },
      { ad: "500", not: "500, 500L ve 500X" },
      { ad: "Ducato", not: "Panelvan ve minibüs, 2.3 Multijet" },
    ],
    digerModeller: ["Panda", "Albea", "Palio", "Bravo", "Scudo"],
    notlar: [
      { baslik: "Egea'da triger mi, zincir mi?", metin: "Motora göre değişir. 1.3 Multijet'te zincir, 1.6 Multijet ve 1.4 Fire'da kayış vardır. Kayışlı motorlarda değişim zamanını kilometre veya yıl, hangisi önce dolarsa o belirler.", hizmet: "triger-kayisi" },
      { baslik: "Multijet dizelde yağ", metin: "Zincir ve turbo yağla beslenir. Doğru özellikte yağ kullanmak ve değişimi geciktirmemek zincirin ömrünü uzatır.", hizmet: "yag-degisimi" },
      { baslik: "Yük taşıyan Doblo ve Fiorino", metin: "Ağırlık balatayı, diski ve amortisörü yorar. Bakıma geldiğinde alt takımı da kontrol ettirin.", hizmet: "suspansiyon" },
    ],
    sorular: [
      { s: "Fiat Egea periyodik bakımı kaç kilometrede yapılır?", c: "Motor tipine ve model yılına göre değişir, kesin değer bakım kitapçığında yazar. Kilometre dolmasa da yılda bir bakım yaptırın." },
      { s: "Egea 1.3 Multijet'in triger kayışı var mı?", c: "Hayır, bu motorda zincir vardır. Belirli aralıkla değişen bir parça değildir ama soğuk çalıştırmada şıkırtı duyarsanız kontrol ettirin." },
    ],
  },
  {
    slug: "peugeot",
    ad: "Peugeot",
    iyelik: "Peugeot'nuz",
    giris: "208, 301, 308, 2008 ve 3008 başta olmak üzere Peugeot modellerinin bakım ve onarımı.",
    anlatim: [
      "Peugeot'da aynı modelin farklı yıllarında motor değişir. 2012 model bir 308 ile 2022 model bir 308'in yağı, kayışı ve bakım aralığı aynı değildir. Bu yüzden yalnızca model adı değil, yıl ve motor da önemli.",
      "Otomatik vitesli EAT6 ve EAT8 araçlarda şanzıman yağının durumunu da sorun. Vites geçişinde vuruntu veya gecikme varsa bakımda söylemeniz işi hızlandırır.",
    ],
    aciklama: "Tokat'ta Peugeot 208, 301, 308, 2008, 3008 ve Partner için bakım, PureTech triger kontrolü, fren ve arıza tespiti. Servis randevusu alın.",
    modeller: [
      { ad: "208", not: "1.2 PureTech benzinli, BlueHDi dizel" },
      { ad: "301", not: "1.6 HDi ve BlueHDi, 1.2 benzinli" },
      { ad: "308", not: "Hatchback ve SW, EAT8 otomatik seçenekli" },
      { ad: "2008", not: "Benzinli ve dizel crossover" },
      { ad: "3008", not: "1.5 BlueHDi ve 1.2 PureTech, EAT8 otomatik" },
      { ad: "5008", not: "Yedi koltuklu, ağırlığı nedeniyle fren kontrolü önemli" },
      { ad: "Partner", not: "Partner ve Rifter, hafif ticari ve aile kullanımı" },
    ],
    digerModeller: ["206", "207", "307", "407", "408", "508", "Bipper", "Expert", "Boxer"],
    notlar: [
      { baslik: "1.2 PureTech ve yağ içindeki kayış", metin: "Bu motorun yaygın sürümünde triger kayışı motor yağının içinde çalışır. Yanlış yağ kayışı yıpratır, dökülen parçacıklar yağ süzgecini tıkayabilir. Yağı üreticinin verdiği özellikte seçmek ve kayışı kontrol ettirmek gerekir.", hizmet: "triger-kayisi" },
      { baslik: "BlueHDi ve AdBlue uyarısı", metin: "AdBlue uyarısı bazen yalnızca seviyeyi, bazen sistem arızasını gösterir. Araç çalışmaya izin vermeyecek noktaya gelmeden arıza kaydını okutun.", hizmet: "mekanik-onarim" },
      { baslik: "Yaşı ilerleyen 206 ve 307", metin: "Arka aks, amortisör ve fren hattı zamanla kontrol ister. Muayeneden önce baktırmak işi kolaylaştırır.", hizmet: "arac-kontrolu" },
    ],
    sorular: [
      { s: "PureTech motorda triger kayışı ne zaman değişir?", c: "Süre model yılına göre farklıdır ve üretici zaman içinde güncellemiştir. Aracınızın yılını ve kilometresini yazın, geçerli aralığa birlikte bakalım." },
      { s: "Peugeot 3008'im garantili, bakımını yaptırabilir miyim?", c: "Evet. Randevuda garantili olduğunu işaretleyin, bakım üreticinin standartlarına göre yapılsın." },
    ],
  },
  {
    slug: "citroen",
    ad: "Citroën",
    iyelik: "Citroën'iniz",
    giris: "C3, C4, C-Elysée, C5 Aircross ve Berlingo dahil Citroën modellerinin bakım ve onarımı.",
    anlatim: [
      "Citroën konfor için ayarlanır, bu yüzden süspansiyondaki yıpranma geç fark edilir. Araç kasiste eskisi gibi yumuşak değilse veya virajda fazla yatıyorsa alt takıma bakma zamanı gelmiştir.",
      "C-Elysée taksi ve filo kullanımında, Berlingo ise yük altında çalışır. Bu araçlarda kitapçıktaki ağır kullanım aralığını esas almak daha doğrudur.",
    ],
    aciklama: "Tokat'ta Citroën C3, C4, C-Elysée, C5 Aircross ve Berlingo için bakım, süspansiyon, triger ve arıza tespiti. Servis randevusu alın.",
    modeller: [
      { ad: "C3", not: "C3 ve C3 Aircross, 1.2 PureTech ve hibrit" },
      { ad: "C4", not: "C4, C4 X, C4 Cactus ve C4 Picasso" },
      { ad: "C-Elysée", not: "1.6 HDi ve BlueHDi, 1.2 benzinli" },
      { ad: "C5 Aircross", not: "1.5 BlueHDi ve 1.2 PureTech, EAT8 otomatik" },
      { ad: "Berlingo", not: "Kombi ve panelvan" },
      { ad: "Nemo", not: "Şehir içi hafif ticari" },
    ],
    digerModeller: ["C1", "C2", "C5", "Jumpy", "Jumper", "Xsara", "Saxo"],
    notlar: [
      { baslik: "Citroën süspansiyonu", metin: "Eski C5'lerin bir bölümünde yay yerine hidrolik ve gaz küreleri vardır, kendi sıvısını ister. Yeni C4 ve C5 Aircross'ta ise hidrolik destekli amortisör kullanılır. İkisinin kontrolü farklıdır.", hizmet: "suspansiyon" },
      { baslik: "C-Elysée ve yüksek kilometre", metin: "Çok yol yapan dizellerde triger seti, su pompası ve debriyaj birlikte değerlendirilmelidir. Ayrı ayrı sökmek işçiliği tekrar ettirir.", hizmet: "triger-kayisi" },
      { baslik: "Berlingo'da fren", metin: "Yükle kullanılan araçta balata daha çabuk biter. Metal sesi duymayı beklemeden kalınlığa baktırın.", hizmet: "fren" },
    ],
    sorular: [
      { s: "Citroën C3 bakımı neleri kapsar?", c: "Motor yağı ve filtresi her bakımda değişir. Hava, polen ve yakıt filtresi, buji ve fren hidroliği bakım takvimindeki sırasına göre eklenir." },
      { s: "C5 Aircross ile C4'ün süspansiyonu aynı mı kontrol ediliyor?", c: "Yeni nesil ikisinde de hidrolik destekli amortisör var. Kaçak, ses ve yol tutuş kontrolü yapılır." },
    ],
  },
  {
    slug: "opel",
    ad: "Opel",
    iyelik: "Opel'iniz",
    giris: "Astra, Corsa, Insignia, Mokka ve Grandland dahil Opel modellerinin bakım ve onarımı.",
    anlatim: [
      "Tokat'ta uzun yıllardır kullanılan Astra ve Corsa'lar ile yeni nesil Mokka ve Grandland iki ayrı dünyadır. İlkinde yaşa bağlı parçalar, ikincisinde yazılım, sensör ve doğru yağ öne çıkar.",
      "İkinci el bir Opel aldıysanız ve elinizde bakım kaydı yoksa ilk işiniz triger, soğutma ve fren hidroliğini kontrol ettirmek olsun.",
    ],
    aciklama: "Tokat'ta Opel Astra, Corsa, Insignia, Mokka ve Combo için periyodik bakım, triger değişimi, fren ve arıza tespiti. Servis randevusu alın.",
    modeller: [
      { ad: "Astra", not: "G, H, J, K ve güncel L kasa" },
      { ad: "Corsa", not: "C, D, E ve güncel F kasa" },
      { ad: "Insignia", not: "Sedan ve Sports Tourer, dizel ve benzinli" },
      { ad: "Mokka", not: "Mokka, Mokka X ve güncel Mokka" },
      { ad: "Crossland", not: "1.2 benzinli ve 1.5 dizel" },
      { ad: "Grandland", not: "Grandland X ve hibrit Grandland" },
      { ad: "Combo", not: "Combo ve Combo Life" },
    ],
    digerModeller: ["Vectra", "Zafira", "Meriva", "Vivaro", "Frontera", "Adam"],
    notlar: [
      { baslik: "Astra'da kayış ve zincir", metin: "Astra H ve J'de sık görülen 1.6 benzinli motorda triger kayışı, 1.4 turboda zincir vardır. Kayışlı motorda gergi ve su pompasını da birlikte değerlendirin.", hizmet: "triger-kayisi" },
      { baslik: "Yeni Opel'lerde ortak motorlar", metin: "Corsa F, güncel Mokka ve Astra L, Peugeot ve Citroën ile aynı motorları kullanır. 1.2 benzinlide yağ seçimi bu yüzden aynı derecede önemlidir.", hizmet: "yag-degisimi" },
      { baslik: "Soğutma sistemi", metin: "Hararet göstergesi oynuyorsa veya su eksiliyorsa termostat, su pompası ve hortumlara bakılır. Eksilten araca su eklemeye devam etmek motoru riske atar.", hizmet: "mekanik-onarim" },
    ],
    sorular: [
      { s: "Opel Astra triger kayışı ne zaman değişir?", c: "Kasa ve motora göre değişir. Araç on yaşına yaklaştıysa ve değişim kaydı yoksa kilometreyi beklemeden kontrol ettirin." },
      { s: "Opel servis randevusunu nasıl alırım?", c: "Aşağıdaki formda Opel seçili gelir. Modeli ve yapılacak işlemi işaretleyip WhatsApp'tan gönderin." },
    ],
  },
  {
    slug: "ds",
    ad: "DS",
    iyelik: "DS'iniz",
    giris: "DS 3, DS 4, DS 5, DS 7 ve DS 9 modellerinin bakım ve onarımı.",
    anlatim: [
      "DS'te konfor donanımı fazladır: masajlı koltuk, kamera destekli süspansiyon, gece görüşü. Bakımda mekanik kadar elektronik kontrol de gerekir. Uyarı mesajını gördüğünüzde fotoğrafını çekin, kaybolsa bile bize yol gösterir.",
      "Marka Türkiye'de az sayıda satıldığı için parça bazen sipariş edilir. Model ve şasi numarasını önceden göndermeniz aracın serviste beklemesini önler.",
    ],
    aciklama: "Tokat'ta DS 3, DS 4, DS 5, DS 7 ve DS 9 için periyodik bakım, süspansiyon, fren ve arıza tespiti. Dinç Plaza'dan servis randevusu alın.",
    modeller: [
      { ad: "DS 3", not: "DS 3 ve DS 3 Crossback" },
      { ad: "DS 4", not: "İki nesil, benzinli, dizel ve şarjlı hibrit" },
      { ad: "DS 5", not: "Dizel ve benzinli" },
      { ad: "DS 7", not: "DS 7 Crossback, kamera destekli süspansiyon seçenekli" },
      { ad: "DS 9", not: "Benzinli ve şarjlı hibrit sedan" },
    ],
    digerModeller: [],
    notlar: [
      { baslik: "DS 7'nin yolu okuyan süspansiyonu", metin: "Bazı DS 7'lerde ön kamera yoldaki tümseği görür ve amortisörü önceden ayarlar. Uyarı çıktığında yalnızca amortisöre değil, sensör ve kameraya da bakmak gerekir.", hizmet: "suspansiyon" },
      { baslik: "Yakın akraba motorlar", metin: "DS, Peugeot ve Citroën ile aynı benzinli ve dizel motorları kullanır. 1.2 benzinlide yağın özelliği ve kayış kontrolü burada da önemlidir.", hizmet: "yag-degisimi" },
      { baslik: "Şarjlı hibritte fren", metin: "E-Tense modellerde yavaşlamanın bir bölümünü elektrik motoru yapar. Az kullanılan disklerde pas oluşabilir, balata kalın olsa da disk yüzeyine baktırın.", hizmet: "fren" },
    ],
    sorular: [
      { s: "Tokat'ta DS bakımı yaptırabilir miyim?", c: "Evet. DS, hizmet verdiğimiz markalar arasında. Modeli ve yılını yazın, parça gerekiyorsa gelmeden hazırlayalım." },
    ],
  },
  {
    slug: "chevrolet",
    ad: "Chevrolet",
    iyelik: "Chevrolet'niz",
    giris: "Cruze, Aveo, Captiva ve Lacetti dahil Chevrolet modellerinin bakım ve onarımı.",
    anlatim: [
      "Yoldaki Chevrolet'lerin tamamı artık yaşlı sayılır. Kilometre düşük olsa bile lastik, kayış, hortum ve fren hidroliği yaşa göre değerlendirilir.",
      "Cruze, Aveo ve Captiva birçok parçayı aynı dönemin Opel modelleriyle paylaşır. Bu, muadil parça bulmayı kolaylaştırır ama uyumu yine şasi numarasıyla doğrulamak gerekir.",
    ],
    aciklama: "Tokat'ta Chevrolet Cruze, Aveo, Captiva, Lacetti ve Spark için bakım, triger değişimi, fren ve arıza tespiti. Servis randevusu alın.",
    modeller: [
      { ad: "Cruze", not: "1.6 benzinli ve 2.0 dizel, sedan ve hatchback" },
      { ad: "Aveo", not: "1.2, 1.4 benzinli ve 1.3 dizel" },
      { ad: "Captiva", not: "Dizel SUV, dört çeker seçenekli" },
      { ad: "Lacetti", not: "1.4 ve 1.6 benzinli" },
      { ad: "Spark", not: "Küçük sınıf benzinli" },
      { ad: "Trax", not: "Küçük SUV" },
    ],
    digerModeller: ["Kalos", "Orlando", "Epica", "Rezzo"],
    notlar: [
      { baslik: "Üretimi biten markada servis", metin: "Chevrolet 2010'ların ortasında Avrupa'da araç satışını bıraktı ama araçlar yolda. Parçayı doğru bulmak için şasi numarasını randevu sırasında yanınızda tutun.", hizmet: "arac-bakimi" },
      { baslik: "Cruze 1.6'da triger", metin: "Bu motor kayışlıdır. En genci bile on yaşını geçtiği için kilometre düşük olsa da kayışın yaşına bakmak gerekir.", hizmet: "triger-kayisi" },
      { baslik: "Yaşlanan soğutma sistemi", metin: "Plastik termostat gövdesi ve hortumlar zamanla sertleşir. Küçük bir su kaçağı bile hararete yol açabilir.", hizmet: "mekanik-onarim" },
    ],
    sorular: [
      { s: "Chevrolet için hâlâ yedek parça bulunuyor mu?", c: "Eurorepar'ın parça gamı birçok marka ve modeli kapsar. Aracınıza uyan parça olup olmadığını şasi numarasıyla kontrol ederiz." },
    ],
  },
];

export const tumMarkalar = async (): Promise<Marka[]> => markalar;
export const markaBul = async (slug: string): Promise<Marka | undefined> => markalar.find((m) => m.slug === slug);
export const modelAdlari = (m: Marka): string[] => [...m.modeller.map((x) => x.ad), ...m.digerModeller];
