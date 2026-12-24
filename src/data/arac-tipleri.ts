import type { StaticImageData } from "next/image";

/** İstemci bileşenleri yalnızca bu dosyayı içe aktarır; araç verisi tarayıcı paketine girmez. */
export type AracDurumu = "satista" | "teslim-edildi" | "sorunuz";
export type Foto = { gorsel: StaticImageData; aciklama: string };
export type Satir = { ad: string; deger: string };

export const PARCALAR = [
  "Ön tampon", "Motor kaputu", "Tavan", "Bagaj kapağı", "Arka tampon",
  "Sol ön çamurluk", "Sol ön kapı", "Sol arka kapı", "Sol arka çamurluk",
  "Sağ ön çamurluk", "Sağ ön kapı", "Sağ arka kapı", "Sağ arka çamurluk",
] as const;
export type Parca = (typeof PARCALAR)[number];
export type ParcaDurumu = "orijinal" | "lokal" | "boyali" | "degisen";

/** Listelerde kullanılan sade kart */
export type AracKarti = {
  slug: string;
  marka: string;
  model: string;
  yil: number;
  ozet: string;
  durum: AracDurumu;
  /** Teslim edildiyse ayı */
  ay?: string;
  fotolar: Foto[];
  /** Örnek kayıtlarda null gelir: uydurma fiyat hiçbir sayfada gösterilmez. */
  fiyat: number | null;
  km: number;
  yakit: string;
  /** Otomatik veya Manuel */
  vites: string;
  /** true iken fiyat, kilometre, hasar ve donanım uydurmadır: sayfada uyarı çıkar, ilan Google'a kapalıdır. */
  ornek: boolean;
};

export type Arac = AracKarti & {
  /** İlan bilgileri tablosu */
  ilan: Satir[];
  aciklama: string[];
  /** Motosiklette yoktur */
  boya?: Partial<Record<Parca, ParcaDurumu>>;
  tramer: string;
  donanim: { baslik: string; ozellikler: { ad: string; var: boolean }[] }[];
  teknik: { baslik: string; satirlar: Satir[] }[];
};

export const fiyatYazisi = (fiyat: number | null) => (fiyat === null ? "Fiyat için arayın" : `${fiyat.toLocaleString("tr-TR")} TL`);

export const durumYazisi: Record<AracDurumu, string> = {
  satista: "Satışta",
  "teslim-edildi": "Teslim edildi",
  sorunuz: "Güncel durumunu sorun",
};
