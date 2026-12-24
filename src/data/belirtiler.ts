/** Sürücünün fark ettiği durumdan ilgili hizmete giden rehber. Metinler genel bilgidir; yayından önce servis ustası onaylamalı. */
export type Aciliyet = "dur" | "yakin" | "firsat";

export const aciliyetYazisi: Record<Aciliyet, string> = {
  dur: "Aracı kullanmayın",
  yakin: "Birkaç gün içinde gelin",
  firsat: "İlk uygun gününüzde gelin",
};

export type Belirti = {
  ad: string;
  aciliyet: Aciliyet;
  /** İlk bakılacak yerler */
  bakilacak: string[];
  /** Servise gelene kadar ne yapmalı */
  simdi: string;
  /** İlgili hizmet sayfası */
  hizmet: string;
};

export const belirtiGruplari: { slug: string; ad: string; belirtiler: Belirti[] }[] = [
  {
    slug: "ikaz",
    ad: "İkaz ışığı",
    belirtiler: [
      { ad: "Kırmızı yağ ışığı yandı", aciliyet: "dur", bakilacak: ["Motor yağı seviyesi", "Yağ kaçağı", "Yağ basıncı"], simdi: "Güvenli bir yerde durup motoru kapatın. Yağ basıncı düşükken çalışan motor kısa sürede zarar görür.", hizmet: "yag-degisimi" },
      { ad: "Hararet yükseldi", aciliyet: "dur", bakilacak: ["Soğutma suyu seviyesi", "Su kaçağı", "Fan, termostat ve su pompası"], simdi: "Kenara çekip motoru durdurun. Motor sıcakken soğutma suyu kapağını açmayın.", hizmet: "mekanik-onarim" },
      { ad: "Akü ışığı sürüşte yandı", aciliyet: "dur", bakilacak: ["Alternatör", "Alternatör kayışı", "Akü ve kutup başları"], simdi: "Güvenli bir yerde durup bizi arayın. Araç şarj etmiyorsa bir süre sonra durabilir ve yeniden çalışmayabilir.", hizmet: "aku" },
      { ad: "Motor arıza ışığı yandı", aciliyet: "yakin", bakilacak: ["Arıza kaydı", "Ateşleme ve sensörler", "Egzoz ve emisyon sistemi"], simdi: "Işık sabitse yormadan kullanıp getirin. Yanıp sönüyorsa aracı kullanmayın, bizi arayın.", hizmet: "mekanik-onarim" },
    ],
  },
  {
    slug: "ses",
    ad: "Ses",
    belirtiler: [
      { ad: "Frende gıcırtı var", aciliyet: "yakin", bakilacak: ["Balata kalınlığı", "Disk yüzeyi", "Kaliper"], simdi: "Ses metal sürtmesine döndüyse aracı kullanmayın.", hizmet: "fren" },
      { ad: "Kasiste alttan tok ses geliyor", aciliyet: "yakin", bakilacak: ["Amortisör ve takozları", "Salıncak burçları", "Denge çubuğu bağlantıları"], simdi: "Sesin hangi taraftan geldiğini ve hangi hızda duyulduğunu not edin.", hizmet: "suspansiyon" },
      { ad: "İlk çalıştırmada şıkırtı duyuluyor", aciliyet: "yakin", bakilacak: ["Motor yağı seviyesi", "Triger zinciri ve gergisi", "Dış kayış ve rulmanları"], simdi: "Yağ seviyesine bakın. Sesi telefonla kaydedin; araç ısınınca kaybolabilir.", hizmet: "triger-kayisi" },
      { ad: "Alttan metal sesi geliyor", aciliyet: "yakin", bakilacak: ["Egzoz askıları", "Isı kalkanı", "Egzoz hattındaki bağlantılar"], simdi: "Sarkan bir parça görüyorsanız yola çıkmadan bizi arayın.", hizmet: "egzoz" },
    ],
  },
  {
    slug: "titreme",
    ad: "Titreme ve çekme",
    belirtiler: [
      { ad: "Belli bir hızda direksiyon titriyor", aciliyet: "yakin", bakilacak: ["Lastik balansı", "Lastikte şişlik", "Jant eğriliği"], simdi: "Lastik yanaklarına bakın. Şişlik varsa o lastikle yola çıkmayın.", hizmet: "lastik" },
      { ad: "Frene basınca titriyor", aciliyet: "yakin", bakilacak: ["Fren diskleri", "Balatalar", "Tekerlek göbeği"], simdi: "Takip mesafesini uzatın, sert frenden kaçının.", hizmet: "fren" },
      { ad: "Araç bir yana çekiyor", aciliyet: "yakin", bakilacak: ["Lastik basıncı", "Ön düzen", "Fren kaliperi"], simdi: "Önce dört lastiğin basıncına bakın.", hizmet: "suspansiyon" },
    ],
  },
  {
    slug: "koku",
    ad: "Koku ve sızıntı",
    belirtiler: [
      { ad: "Kabinde egzoz kokusu var", aciliyet: "dur", bakilacak: ["Egzoz manifoldu", "Egzoz hattındaki delik", "Contalar"], simdi: "Camları açın, durun ve araçtan inin. Egzoz gazı zehirlidir.", hizmet: "egzoz" },
      { ad: "Park yerinde leke kalıyor", aciliyet: "yakin", bakilacak: ["Motor ve şanzıman yağı", "Soğutma suyu", "Fren hidroliği"], simdi: "Lekenin rengini ve aracın neresinde olduğunu not edin. Klima çalıştıktan sonra damlayan berrak su normaldir.", hizmet: "yag-degisimi" },
      { ad: "Havalandırmadan koku geliyor", aciliyet: "firsat", bakilacak: ["Polen filtresi", "Evaporatör", "Su tahliyesi"], simdi: "Varmadan birkaç dakika önce klimayı kapatıp fanı açık bırakmak nemi azaltır.", hizmet: "klima" },
    ],
  },
  {
    slug: "cekis",
    ad: "Çalışma ve çekiş",
    belirtiler: [
      { ad: "Marş ağır basıyor", aciliyet: "yakin", bakilacak: ["Akünün durumu", "Şarj sistemi", "Marş motoru"], simdi: "Kısa mesafeleri azaltın. Araç hiç çalışmıyorsa bizi arayın.", hizmet: "aku" },
      { ad: "Araç çekişten düştü", aciliyet: "yakin", bakilacak: ["Arıza kaydı", "Hava ve yakıt filtresi", "Turbo hortumları ve partikül filtresi"], simdi: "Yüksek devirde zorlamayın, yanan ikaz ışığı varsa fotoğrafını çekin.", hizmet: "mekanik-onarim" },
      { ad: "Vites zor geçiyor", aciliyet: "yakin", bakilacak: ["Debriyaj seti", "Debriyaj hidroliği", "Vites bağlantıları"], simdi: "Vitesi zorlamayın. Soğukken mi sıcakken mi olduğunu not edin.", hizmet: "mekanik-onarim" },
    ],
  },
  {
    slug: "fren",
    ad: "Fren ve görüş",
    belirtiler: [
      { ad: "Fren pedalı yumuşadı", aciliyet: "dur", bakilacak: ["Fren hidroliği seviyesi", "Hidrolik kaçağı", "Fren merkezi"], simdi: "Yola çıkmayın, bizi arayın. Aracın çekiciyle gelmesi gerekebilir.", hizmet: "fren" },
      { ad: "Bir far sönük yanıyor", aciliyet: "yakin", bakilacak: ["Ampul", "Far camı", "Far ayarı"], simdi: "Düzelene kadar gece yolculuğunu erteleyin.", hizmet: "far-ve-silecek" },
      { ad: "Silecek iz bırakıyor", aciliyet: "firsat", bakilacak: ["Silecek lastiği", "Silecek kolu", "Cam yüzeyi"], simdi: "Lastiği nemli bezle silin. İz sürüyorsa değişim zamanı gelmiştir.", hizmet: "far-ve-silecek" },
    ],
  },
];
