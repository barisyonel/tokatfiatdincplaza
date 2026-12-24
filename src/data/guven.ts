import type { StaticImageData } from "next/image";

/**
 * Ekip ve yorumlar. Gerçek bilgi gelene kadar kayıtlar `ornek: true` kalır ve bu iki bölüm sayfada görünmez.
 * Gerçek kayıt girip `ornek: false` yapınca bölüm kendiliğinden açılır. Taslağı görmek için ayarı true yapın.
 */
export const ornekleriGoster: boolean = false;

export type Kisi = {
  ad: string;
  gorev: string;
  /** Müşteri bu kişiye neyi sorar */
  konu: string;
  dunya: "ikinciel" | "servis";
  foto?: StaticImageData;
  ornek: boolean;
};

const ekip: Kisi[] = [
  { ad: "Ad Soyad", gorev: "Satış danışmanı", konu: "Araçların durumu, fiyatı ve yerinde görmek için uygun gün", dunya: "ikinciel", ornek: true },
  { ad: "Ad Soyad", gorev: "Takas ve ruhsat işlemleri", konu: "Aracınızın değeri, evraklar ve devir günü", dunya: "ikinciel", ornek: true },
  { ad: "Ad Soyad", gorev: "Servis kabul", konu: "Randevu, garanti durumu ve aracın ne zaman hazır olacağı", dunya: "servis", ornek: true },
  { ad: "Ad Soyad", gorev: "Servis ustası", konu: "Duyduğunuz ses, yanan ışık ve yapılması gereken iş", dunya: "servis", ornek: true },
];

/** Yalnızca müşterinin yayımlanmasına izin verdiği gerçek yorumlar girilir. */
export type Yorum = { metin: string; kimden: string; ornek: boolean };

const yorumlar: Yorum[] = [
  { metin: "Müşteri yorumu burada duracak.", kimden: "Yayımlanmasına izin veren müşterinin adı ve aldığı hizmet", ornek: true },
];

export const tumEkip = async (): Promise<Kisi[]> => ekip.filter((k) => ornekleriGoster || !k.ornek);
export const tumYorumlar = async (): Promise<Yorum[]> => yorumlar.filter((y) => ornekleriGoster || !y.ornek);
