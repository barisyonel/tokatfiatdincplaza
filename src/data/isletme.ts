/** İşletme bilgileri tek yerde. Telefon veya adres değişirse yalnızca burayı güncelleyin. */
export const isletme = {
  ad: "Dinç Plaza",
  /** Google Haritalar'da "Dinç-Se Eurorepar Car Service" görünüyor; işletme hangisini seçerse iki yerde de aynı olmalı. */
  servisAdi: "Eurorepar Car Service Dinç Plaza",
  adres: "Yeniyurt Mahallesi, Çeçenistan Caddesi No: 115, 60100 Tokat",
  sabitTelefon: { yazi: "0356 212 95 90", link: "tel:+903562129590" },
  cepTelefonu: { yazi: "0505 575 58 18", link: "tel:+905055755818" },
  whatsapp: "905055755818",
  sahibinden: "https://fiatdinc.sahibinden.com",
  instagram: {
    ikinciEl: "https://www.instagram.com/dincplaza2.el/",
    servis: "https://www.instagram.com/euroreparcarservice_dincplaza/",
  },
  harita:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Dinç Plaza, Yeniyurt Mahallesi, Çeçenistan Caddesi No:115, Tokat"),
  haritaGomulu:
    "https://www.google.com/maps?output=embed&hl=tr&q=" +
    encodeURIComponent("Dinç Plaza, Yeniyurt Mahallesi, Çeçenistan Caddesi No:115, Tokat"),
} as const;

/** İşletmeden gelecek bilgiler. Değer yazılınca Hakkımızda, İletişim ve alt bölümde kendiliğinden görünür; null olan görünmez. */
export const kunye: { ad: string; deger: string | null }[] = [
  { ad: "Ticari unvan", deger: null },
  { ad: "Kuruluş yılı", deger: null },
  { ad: "Çalışma saatleri", deger: null },
  { ad: "E-posta", deger: null },
  { ad: "2. el araç ticareti yetki belgesi no", deger: null },
];

export const whatsappLinki = (mesaj: string) =>
  `https://wa.me/${isletme.whatsapp}?text=${encodeURIComponent(mesaj)}`;
