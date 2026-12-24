import type { Arac, AracKarti, Foto, Parca, ParcaDurumu, Satir } from "./arac-tipleri";
import bmw from "@/images/bmw-r1300gs.jpg";
import grandland from "@/images/opel-grandland.jpg";
import renegade from "@/images/jeep-renegade.jpg";
import bmwOn from "@/images/detay/bmw-on.jpg";
import bmwCanta from "@/images/detay/bmw-canta.jpg";
import bmwMotor from "@/images/detay/bmw-motor.jpg";
import grandlandOn from "@/images/detay/grandland-on.jpg";
import grandlandJant from "@/images/detay/grandland-jant.jpg";
import grandlandYan from "@/images/detay/grandland-yan.jpg";
import renegadeOn from "@/images/detay/renegade-on.jpg";
import renegadeJant from "@/images/detay/renegade-jant.jpg";
import renegadeYan from "@/images/detay/renegade-yan.jpg";
import megane from "@/images/teslimat/megane.jpg";
import megane1 from "@/images/detay/megane-1.jpg";
import megane2 from "@/images/detay/megane-2.jpg";
import c3 from "@/images/teslimat/c3-aircross.jpg";
import c31 from "@/images/detay/c3-aircross-1.jpg";
import c32 from "@/images/detay/c3-aircross-2.jpg";
import alfa from "@/images/teslimat/alfa-junior.jpg";
import alfa1 from "@/images/detay/alfa-junior-1.jpg";
import alfa2 from "@/images/detay/alfa-junior-2.jpg";
import egeaHb from "@/images/teslimat/egea-hb.jpg";
import egeaHb1 from "@/images/detay/egea-hb-1.jpg";
import egeaHb2 from "@/images/detay/egea-hb-2.jpg";
import passat from "@/images/teslimat/passat.jpg";
import passat1 from "@/images/detay/passat-1.jpg";
import passat2 from "@/images/detay/passat-2.jpg";
import egea from "@/images/teslimat/egea.jpg";
import egeaSedan from "@/images/teslimat/egea-sedan.jpg";
import fiorino from "@/images/teslimat/fiorino.jpg";
import egea1 from "@/images/detay/egea-1.jpg";
import egea2 from "@/images/detay/egea-2.jpg";

/**
 * Yönetici paneli geldiğinde sayfalar değişmeden kalsın diye araçlara
 * yalnızca bu dosyanın sonundaki fonksiyonlarla erişilir.
 *
 * DİKKAT: Marka, model, yıl ve fotoğraflar gerçektir. Doblo'nun fotoğrafı yok. Doblo, 2024 Egea ve Fiorino'nun motor ve donanım adı da örnektir. Fiyat, kilometre, boya,
 * tramer, donanım listesi ve teknik değerler ÖRNEKTİR. Gerçeği girilen aracın `ornek` değeri false yapılır.
 */
const DONANIM = {
  "Güvenlik": ["ABS", "ESP", "Hava yastığı (sürücü)", "Hava yastığı (yolcu)", "Yan hava yastığı", "Şerit takip sistemi", "Kör nokta uyarısı", "Acil fren desteği", "Yokuş kalkış desteği", "Lastik basınç sensörü", "Isofix", "Alarm"],
  "İç donanım": ["Klima", "Otomatik klima", "Deri direksiyon", "Hız sabitleyici", "Anahtarsız çalıştırma", "Isıtmalı koltuk", "Elektrikli koltuk", "Dijital gösterge", "Yol bilgisayarı", "Start-stop", "Ön kol dayama", "Arka cam elektrikli"],
  "Dış donanım": ["LED far", "Sis farı", "Alaşım jant", "Panoramik cam tavan", "Yağmur sensörü", "Far sensörü", "Elektrikli ayna", "Katlanır ayna", "Park sensörü (ön)", "Park sensörü (arka)", "Geri görüş kamerası", "Tavan rayı"],
  "Multimedya": ["Bluetooth", "USB girişi", "Dokunmatik ekran", "Navigasyon", "Apple CarPlay", "Android Auto", "Direksiyondan kumanda", "Kablosuz şarj"],
} as const;

/** Donanım seviyesine göre olmayanlar */
const YOK: Record<1 | 2 | 3, string[]> = {
  1: ["Yan hava yastığı", "Şerit takip sistemi", "Kör nokta uyarısı", "Acil fren desteği", "Alarm", "Otomatik klima", "Deri direksiyon", "Anahtarsız çalıştırma", "Isıtmalı koltuk", "Elektrikli koltuk", "Dijital gösterge", "Ön kol dayama", "LED far", "Sis farı", "Alaşım jant", "Panoramik cam tavan", "Yağmur sensörü", "Far sensörü", "Katlanır ayna", "Park sensörü (ön)", "Geri görüş kamerası", "Tavan rayı", "Navigasyon", "Kablosuz şarj"],
  2: ["Kör nokta uyarısı", "Isıtmalı koltuk", "Elektrikli koltuk", "Panoramik cam tavan", "Park sensörü (ön)", "Navigasyon", "Kablosuz şarj", "Tavan rayı"],
  3: ["Elektrikli koltuk", "Panoramik cam tavan"],
};
const donanim = (seviye: 1 | 2 | 3): Arac["donanim"] =>
  Object.entries(DONANIM).map(([baslik, liste]) => ({ baslik, ozellikler: liste.map((ad) => ({ ad, var: !YOK[seviye].includes(ad) })) }));

const satirlar = (kayit: Record<string, string>): Satir[] => Object.entries(kayit).map(([ad, deger]) => ({ ad, deger }));
const sayi = (n: number) => n.toLocaleString("tr-TR");
const fotolar = (...l: [Foto["gorsel"], string][]): Foto[] => l.map(([gorsel, aciklama]) => ({ gorsel, aciklama }));

type Girdi = Pick<Arac, "slug" | "marka" | "model" | "yil" | "ozet" | "durum" | "ay" | "fotolar" | "fiyat" | "km" | "aciklama" | "tramer"> & {
  no: number; tarih: string; seri: string; paket: string;
  yakit: string; vites: string; kasa: string; cekis: string; renk: string; garanti: string; takas: string;
  hp: number; cc: number; tork: number; azami: number; hizlanma: string; tuketim: string;
  olcu: string; bagaj: number; agirlik: number; depo: number; lastik: string;
  boya: Partial<Record<Parca, ParcaDurumu>>; seviye: 1 | 2 | 3;
};

const otomobil = (g: Girdi): Arac => ({
  slug: g.slug, marka: g.marka, model: g.model, yil: g.yil, ozet: g.ozet, durum: g.durum, ay: g.ay, fotolar: g.fotolar,
  ornek: true, fiyat: g.fiyat, km: g.km, yakit: g.yakit, vites: g.vites, aciklama: g.aciklama, boya: g.boya, tramer: g.tramer, donanim: donanim(g.seviye),
  ilan: satirlar({
    "İlan no": `DP-${g.no}`, "İlan tarihi": g.tarih, Marka: g.marka, Seri: g.seri, Model: g.paket, Yıl: String(g.yil),
    "Yakıt tipi": g.yakit, Vites: g.vites, "Araç durumu": "İkinci el", Kilometre: `${sayi(g.km)} km`, "Kasa tipi": g.kasa,
    "Motor gücü": `${g.hp} hp`, "Motor hacmi": `${sayi(g.cc)} cc`, Çekiş: g.cekis, Renk: g.renk, Garanti: g.garanti,
    "Ağır hasar kayıtlı": "Hayır", "Plaka / uyruk": "Türkiye (TR) plakalı", Kimden: "Galeriden", Takas: g.takas,
  }),
  teknik: [
    { baslik: "Motor ve performans", satirlar: satirlar({ "Motor hacmi": `${sayi(g.cc)} cc`, "Azami güç": `${g.hp} hp`, "Azami tork": `${g.tork} Nm`, "Azami hız": `${g.azami} km/s`, "0-100 km/s": `${g.hizlanma} sn` }) },
    { baslik: "Yakıt", satirlar: satirlar({ "Yakıt tipi": g.yakit, "Ortalama tüketim": `${g.tuketim} lt/100 km`, "Yakıt deposu": `${g.depo} lt` }) },
    { baslik: "Boyutlar", satirlar: satirlar({ "Uzunluk, genişlik, yükseklik": `${g.olcu} mm`, "Bagaj hacmi": `${sayi(g.bagaj)} lt`, "Boş ağırlık": `${sayi(g.agirlik)} kg`, "Lastik ölçüsü": g.lastik }) },
  ],
});

const araclar: Arac[] = [
  {
    slug: "2024-bmw-r-1300-gs", marka: "BMW", model: "R 1300 GS", yil: 2024, ozet: "Üç çantalı, Chigee ekranlı", durum: "sorunuz",
    fotolar: fotolar([bmw, "Siyah BMW R 1300 GS motosiklet, Dinç Plaza showroom duvarının önünde"], [bmwOn, "Ön cam, el korumaları ve gidon"], [bmwCanta, "Gümüş kapaklı arka çanta"], [bmwMotor, "Motor koruma demirleri ve arka tekerlek"]),
    ornek: true, fiyat: 1385000, km: 8400, yakit: "Benzin", vites: "Manuel", tramer: "Hasar kaydı yok",
    aciklama: ["Üç çantası, tur camı ve Chigee ekranıyla uzun yola hazır.", "Bakımları zamanında yapıldı. Koruma demirleri takılı, devrilme izi yok."],
    ilan: satirlar({
      "İlan no": "DP-1001", "İlan tarihi": "14 Aralık 2026", Marka: "BMW", Seri: "R", Model: "R 1300 GS", Yıl: "2024", Tür: "Motosiklet, enduro touring",
      "Yakıt tipi": "Benzin", Vites: "Manuel, 6 ileri", "Araç durumu": "İkinci el", Kilometre: "8.400 km", "Motor gücü": "145 hp", "Motor hacmi": "1.300 cc",
      "Silindir sayısı": "2", Soğutma: "Hava ve su", Renk: "Siyah", Garanti: "Var", "Ağır hasar kayıtlı": "Hayır", "Plaka / uyruk": "Türkiye (TR) plakalı", Kimden: "Galeriden", Takas: "Olur",
    }),
    donanim: [
      { baslik: "Güvenlik", ozellikler: ["ABS", "Çekiş kontrolü", "Motor koruma demiri", "El koruması", "Alarm"].map((ad) => ({ ad, var: ad !== "Alarm" })) },
      { baslik: "Sürüş", ozellikler: ["Hız sabitleyici", "Sürüş modları", "Elcik ısıtma", "Hızlı vites", "Elektronik süspansiyon"].map((ad) => ({ ad, var: ad !== "Elektronik süspansiyon" })) },
      { baslik: "Aksesuar", ozellikler: ["Arka çanta", "Yan çantalar", "Tur camı", "Chigee ekran", "Navigasyon"].map((ad) => ({ ad, var: ad !== "Navigasyon" })) },
    ],
    teknik: [
      { baslik: "Motor ve performans", satirlar: satirlar({ "Motor hacmi": "1.300 cc", "Azami güç": "145 hp", "Azami tork": "149 Nm", "Azami hız": "225 km/s", "Güç aktarımı": "Şaft" }) },
      { baslik: "Yakıt", satirlar: satirlar({ "Yakıt tipi": "Benzin", "Ortalama tüketim": "4,8 lt/100 km", "Yakıt deposu": "19 lt" }) },
      { baslik: "Boyutlar", satirlar: satirlar({ "Sele yüksekliği": "850 mm", "Ağırlık": "237 kg", "Ön lastik": "120/70 R19", "Arka lastik": "170/60 R17" }) },
    ],
  },
  otomobil({
    slug: "2025-opel-grandland", marka: "Opel", model: "Grandland", yil: 2025, ozet: "1.2 Hybrid GS", durum: "teslim-edildi",
    fotolar: fotolar([grandland, "Açık mavi Opel Grandland, Dinç Plaza showroom duvarının önünde"], [grandlandOn, "Yanan ön farlar ve ışıklı Opel logosu"], [grandlandJant, "İki renkli ön jant"], [grandlandYan, "Siyah tavan ve yan camlar"]),
    no: 1002, tarih: "2 Aralık 2026", seri: "Grandland", paket: "1.2 Hybrid GS", fiyat: 2195000, km: 11200, yakit: "Hibrit", vites: "Otomatik", kasa: "SUV", cekis: "Önden çekiş", renk: "Açık mavi", garanti: "Var", takas: "Olur",
    hp: 136, cc: 1199, tork: 230, azami: 202, hizlanma: "10,2", tuketim: "5,5", olcu: "4650 x 1905 x 1665", bagaj: 550, agirlik: 1600, depo: 55, lastik: "225/55 R19", seviye: 3,
    boya: {}, tramer: "Hasar kaydı yok", aciklama: ["Tek kullanıcıdan, siyah tavanlı GS donanım.", "Boyasız ve değişensiz. Fabrika garantisi sürüyor."],
  }),
  otomobil({
    slug: "2021-jeep-renegade", marka: "Jeep", model: "Renegade", yil: 2021, ozet: "1.3 T Longitude DCT", durum: "teslim-edildi",
    fotolar: fotolar([renegade, "Lacivert Jeep Renegade, Dinç Plaza showroom duvarının önünde"], [renegadeOn, "Yedi dilimli ızgara ve ön farlar"], [renegadeJant, "Koyu renk ön jant"], [renegadeYan, "Tavan çıtaları ve yan ayna"]),
    no: 1003, tarih: "28 Kasım 2026", seri: "Renegade", paket: "1.3 T Longitude DCT", fiyat: 1365000, km: 62500, yakit: "Benzin", vites: "Otomatik", kasa: "SUV", cekis: "Önden çekiş", renk: "Lacivert", garanti: "Yok", takas: "Olur",
    hp: 150, cc: 1332, tork: 270, azami: 196, hizlanma: "9,4", tuketim: "6,4", olcu: "4236 x 1805 x 1667", bagaj: 351, agirlik: 1395, depo: 48, lastik: "215/60 R17", seviye: 2,
    boya: { "Ön tampon": "boyali", "Sağ ön çamurluk": "lokal" }, tramer: "12.400 TL", aciklama: ["Bakımları yapılmış, içi temiz Longitude.", "Ön tampon boyalı, sağ ön çamurlukta lokal boya var. Değişen parça yok."],
  }),
  otomobil({
    slug: "2025-renault-megane", marka: "Renault", model: "Megane", yil: 2025, ozet: "1.3 TCe Touch EDC", durum: "teslim-edildi", ay: "Aralık",
    fotolar: fotolar([megane, "Beyaz Renault Megane, Dinç Plaza showroom duvarının önünde"], [megane1, "Ön ızgara ve farlar"], [megane2, "Ön cam ve motor kaputu"]),
    no: 1004, tarih: "8 Aralık 2026", seri: "Megane", paket: "1.3 TCe Touch EDC", fiyat: 1595000, km: 18900, yakit: "Benzin", vites: "Otomatik", kasa: "Sedan", cekis: "Önden çekiş", renk: "Beyaz", garanti: "Var", takas: "Olur",
    hp: 140, cc: 1333, tork: 240, azami: 205, hizlanma: "9,7", tuketim: "5,8", olcu: "4632 x 1814 x 1443", bagaj: 503, agirlik: 1361, depo: 50, lastik: "205/55 R16", seviye: 2,
    boya: {}, tramer: "Hasar kaydı yok", aciklama: ["Düşük kilometreli, otomatik vitesli aile sedanı.", "Boyasız, değişensiz. Yetkili servis bakımlı."],
  }),
  otomobil({
    slug: "2025-citroen-c3-aircross", marka: "Citroën", model: "C3 Aircross", yil: 2025, ozet: "1.2 MHEV Max", durum: "teslim-edildi", ay: "Aralık",
    fotolar: fotolar([c3, "Gri Citroën C3 Aircross, Dinç Plaza'nın Eurorepar tabelalı girişinde"], [c31, "Ön ızgara ve Citroën logosu"], [c32, "Sağ ön far"]),
    no: 1005, tarih: "5 Aralık 2026", seri: "C3 Aircross", paket: "1.2 MHEV Max", fiyat: 1685000, km: 9700, yakit: "Hibrit", vites: "Otomatik", kasa: "SUV", cekis: "Önden çekiş", renk: "Gri", garanti: "Var", takas: "Olur",
    hp: 145, cc: 1199, tork: 230, azami: 201, hizlanma: "8,9", tuketim: "5,4", olcu: "4395 x 1795 x 1660", bagaj: 460, agirlik: 1423, depo: 44, lastik: "215/60 R17", seviye: 3,
    boya: {}, tramer: "Hasar kaydı yok", aciklama: ["En üst donanım Max, hafif hibrit motorlu.", "Sıfır ayarında. Boyasız ve değişensiz."],
  }),
  otomobil({
    slug: "2026-alfa-romeo-junior", marka: "Alfa Romeo", model: "Junior", yil: 2026, ozet: "1.2 MHEV Ibrida Special+", durum: "teslim-edildi", ay: "Kasım",
    fotolar: fotolar([alfa, "Kırmızı Alfa Romeo Junior, Dinç Plaza showroom duvarının önünde"], [alfa1, "Kalkan ızgara ve ön farlar"], [alfa2, "Ön cam ve motor kaputu"]),
    no: 1006, tarih: "24 Kasım 2026", seri: "Junior", paket: "1.2 MHEV Ibrida Special+", fiyat: 2050000, km: 4300, yakit: "Hibrit", vites: "Otomatik", kasa: "SUV", cekis: "Önden çekiş", renk: "Kırmızı", garanti: "Var", takas: "Olmaz",
    hp: 145, cc: 1199, tork: 230, azami: 206, hizlanma: "8,9", tuketim: "4,9", olcu: "4173 x 1781 x 1533", bagaj: 415, agirlik: 1305, depo: 44, lastik: "215/55 R18", seviye: 3,
    boya: {}, tramer: "Hasar kaydı yok", aciklama: ["Neredeyse sıfır, kırmızı Special+ donanım.", "Boyasız ve değişensiz. Fabrika garantisi sürüyor."],
  }),
  otomobil({
    slug: "2020-fiat-egea-hatchback", marka: "Fiat", model: "Egea Hatchback", yil: 2020, ozet: "1.4 Fire Urban Plus", durum: "teslim-edildi", ay: "Kasım",
    fotolar: fotolar([egeaHb, "Beyaz Fiat Egea Hatchback, Dinç Plaza showroom duvarının önünde"], [egeaHb1, "Ön ızgara ve sis farı"], [egeaHb2, "Ön cam ve motor kaputu"]),
    no: 1007, tarih: "20 Kasım 2026", seri: "Egea", paket: "1.4 Fire Urban Plus", fiyat: 895000, km: 84200, yakit: "Benzin", vites: "Manuel", kasa: "Hatchback", cekis: "Önden çekiş", renk: "Beyaz", garanti: "Yok", takas: "Olur",
    hp: 95, cc: 1368, tork: 127, azami: 185, hizlanma: "12,1", tuketim: "6,3", olcu: "4368 x 1792 x 1495", bagaj: 440, agirlik: 1195, depo: 50, lastik: "205/55 R16", seviye: 2,
    boya: { "Motor kaputu": "boyali", "Ön tampon": "boyali", "Sol ön çamurluk": "degisen", "Sol ön kapı": "lokal" }, tramer: "38.750 TL", aciklama: ["Masrafsız, aile kullanımında bir Egea.", "Sol ön çamurluk değişen, kaput ve ön tampon boyalı. Şase ve direklerde işlem yok."],
  }),
  otomobil({
    slug: "2024-fiat-egea", marka: "Fiat", model: "Egea", yil: 2024, ozet: "1.4 Fire Easy", durum: "teslim-edildi", ay: "Kasım", fotolar: fotolar([egeaSedan, "Beyaz Fiat Egea Sedan, Dinç Plaza showroom'unda yandan"]),
    no: 1009, tarih: "15 Kasım 2026", seri: "Egea", paket: "1.4 Fire Easy", fiyat: 1025000, km: 31600, yakit: "Benzin", vites: "Manuel", kasa: "Sedan", cekis: "Önden çekiş", renk: "Beyaz", garanti: "Var", takas: "Olur",
    hp: 95, cc: 1368, tork: 127, azami: 185, hizlanma: "11,9", tuketim: "6,1", olcu: "4532 x 1792 x 1497", bagaj: 520, agirlik: 1190, depo: 50, lastik: "195/65 R15", seviye: 1,
    boya: {}, tramer: "Hasar kaydı yok", aciklama: ["Garantisi süren, ekonomik sedan.", "Boyasız ve değişensiz."],
  }),
  otomobil({
    slug: "2023-fiat-fiorino", marka: "Fiat", model: "Fiorino", yil: 2023, ozet: "1.3 Multijet Combi", durum: "teslim-edildi", ay: "Kasım", fotolar: fotolar([fiorino, "Beyaz Fiat Fiorino Combi, Dinç Plaza showroom'unda"]),
    no: 1010, tarih: "12 Kasım 2026", seri: "Fiorino", paket: "1.3 Multijet Combi", fiyat: 845000, km: 71300, yakit: "Dizel", vites: "Manuel", kasa: "Combi", cekis: "Önden çekiş", renk: "Beyaz", garanti: "Yok", takas: "Olur",
    hp: 95, cc: 1248, tork: 200, azami: 170, hizlanma: "12,2", tuketim: "4,8", olcu: "3957 x 1716 x 1721", bagaj: 356, agirlik: 1240, depo: 45, lastik: "185/65 R15", seviye: 1,
    boya: { "Sağ ön kapı": "boyali" }, tramer: "6.200 TL", aciklama: ["Şehir içinde az yakan, park etmesi kolay hafif ticari.", "Sağ ön kapı boyalı, değişen parça yok."],
  }),
  otomobil({
    slug: "2021-volkswagen-passat", marka: "Volkswagen", model: "Passat", yil: 2021, ozet: "1.5 TSI Business DSG", durum: "teslim-edildi", ay: "Kasım",
    fotolar: fotolar([passat, "Koyu gri Volkswagen Passat, Dinç Plaza'nın Eurorepar tabelalı girişinde"], [passat1, "Ön ızgara ve Volkswagen logosu"], [passat2, "Sağ ön far"]),
    no: 1011, tarih: "10 Kasım 2026", seri: "Passat", paket: "1.5 TSI Business DSG", fiyat: 2140000, km: 58700, yakit: "Benzin", vites: "Otomatik", kasa: "Sedan", cekis: "Önden çekiş", renk: "Koyu gri", garanti: "Yok", takas: "Olur",
    hp: 150, cc: 1498, tork: 250, azami: 220, hizlanma: "8,7", tuketim: "5,6", olcu: "4775 x 1832 x 1483", bagaj: 586, agirlik: 1415, depo: 66, lastik: "215/55 R17", seviye: 3,
    boya: { "Bagaj kapağı": "boyali", "Arka tampon": "boyali" }, tramer: "21.300 TL", aciklama: ["Uzun yolda sessiz, bakımlı Business donanım.", "Bagaj kapağı ve arka tampon boyalı. Değişen parça yok."],
  }),
  otomobil({
    slug: "2023-fiat-egea", marka: "Fiat", model: "Egea", yil: 2023, ozet: "1.3 Multijet Easy", durum: "teslim-edildi", ay: "Kasım",
    fotolar: fotolar([egea, "Beyaz Fiat Egea, Dinç Plaza'nın Eurorepar tabelalı girişinde"], [egea1, "Ön ızgara ve Fiat yazısı"], [egea2, "Sağ ön far"]),
    no: 1012, tarih: "6 Kasım 2026", seri: "Egea", paket: "1.3 Multijet Easy", fiyat: 1065000, km: 76800, yakit: "Dizel", vites: "Manuel", kasa: "Sedan", cekis: "Önden çekiş", renk: "Beyaz", garanti: "Yok", takas: "Olur",
    hp: 95, cc: 1248, tork: 200, azami: 180, hizlanma: "11,8", tuketim: "4,3", olcu: "4532 x 1792 x 1497", bagaj: 520, agirlik: 1265, depo: 45, lastik: "195/65 R15", seviye: 1,
    boya: { "Sol arka çamurluk": "lokal" }, tramer: "4.900 TL", aciklama: ["Az yakan dizel motor, uzun yol yapan için uygun.", "Sol arka çamurlukta lokal boya var, değişen parça yok."],
  }),
  otomobil({
    slug: "2022-fiat-doblo", marka: "Fiat", model: "Doblo", yil: 2022, ozet: "1.6 Multijet Combi", durum: "teslim-edildi", ay: "Kasım", fotolar: [],
    no: 1008, tarih: "18 Kasım 2026", seri: "Doblo", paket: "1.6 Multijet Combi", fiyat: 1145000, km: 97400, yakit: "Dizel", vites: "Manuel", kasa: "Combi", cekis: "Önden çekiş", renk: "Gri", garanti: "Yok", takas: "Olur",
    hp: 105, cc: 1598, tork: 290, azami: 170, hizlanma: "12,9", tuketim: "5,7", olcu: "4406 x 1832 x 1845", bagaj: 790, agirlik: 1430, depo: 60, lastik: "195/60 R16", seviye: 1,
    boya: { "Arka tampon": "boyali", "Sağ arka kapı": "lokal" }, tramer: "9.800 TL", aciklama: ["Hem aileye hem işe uygun beş kişilik Combi.", "Arka tampon boyalı, sağ arka kapıda lokal boya var."],
  }),
];

/** Örnek kaydın fiyatı uydurmadır; bu dosyadan dışarı çıkmaz. */
const yayin = (a: Arac): Arac => (a.ornek ? { ...a, fiyat: null } : a);
const kart = (a: Arac): AracKarti => {
  const { slug, marka, model, yil, ozet, durum, ay, fotolar: f, fiyat, km, yakit, vites, ornek } = yayin(a);
  return { slug, marka, model, yil, ozet, durum, ay, fotolar: f.slice(0, 1), fiyat, km, yakit, vites, ornek };
};

export const tumAraclar = async (): Promise<Arac[]> => araclar.map(yayin);
export const aracBul = async (slug: string): Promise<Arac | undefined> => araclar.filter((a) => a.slug === slug).map(yayin)[0];
/** Showroom'dakiler önce, fotoğrafsızlar sonda */
export const aracKartlari = async (): Promise<AracKarti[]> => {
  const agirlik = (a: Arac) => (a.durum === "teslim-edildi" ? 1 : 0) + (a.fotolar.length ? 0 : 2);
  return [...araclar].sort((a, b) => agirlik(a) - agirlik(b)).map(kart);
};
export const sonTeslimatlar = async (): Promise<AracKarti[]> => araclar.filter((a) => a.ay).map(kart);
/** Önce aynı markadan, sonra fiyatı yakın olanlardan üç araç */
export const benzerAraclar = async (arac: Arac): Promise<AracKarti[]> => {
  const hedef = araclar.find((a) => a.slug === arac.slug);
  const uzaklik = (a: Arac) => Math.abs((a.fiyat ?? 0) - (hedef?.fiyat ?? 0)) - (a.marka === arac.marka ? 1e9 : 0);
  return araclar.filter((a) => a.slug !== arac.slug && a.fotolar.length > 0).sort((a, b) => uzaklik(a) - uzaklik(b)).slice(0, 3).map(kart);
};
