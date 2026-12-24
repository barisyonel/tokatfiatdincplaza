/**
 * Eurorepar Car Service ağının bütün servis noktaları için verdiği sözler.
 * Kaynak: euroreparcarservice-tr.com, Güven, Kalite, Fiyat, Şeffaflık, Güvenlik ve Tavsiyeler sayfaları (24 Aralık 2026).
 * Garanti süresini yayından önce işletme de onaylamalı.
 */
export const sozler = [
  { ad: "2 yıl garanti", not: "Takılan parça ve yapılan işçilik 2 yıl garantilidir." },
  { ad: "Önce onayınız", not: "Ek bir ihtiyaç çıkarsa anlatırız. Siz onaylamadan işleme başlamayız." },
  { ad: "Ayrıntılı fatura", not: "Faturada her işlem ve tutarı ayrı ayrı yazar." },
  { ad: "Her marka, her model", not: "Binek ve hafif ticari araçlara, yeni ya da eski, bakıyoruz." },
] as const;

export const euroreparSorulari = [
  { s: "Eurorepar yalnızca belirli markalara mı bakıyor?", c: "Hayır. Ağ bütün marka ve modellerin binek ve hafif ticari araçlarına hizmet verir. Tokat'ta en çok Fiat, Peugeot, Citroën, Opel, DS ve Chevrolet bakıyoruz." },
  { s: "Dinç Plaza ile Eurorepar aynı yer mi?", c: "Evet. Eurorepar Car Service, Dinç Plaza'nın servis bölümünün bağlı olduğu ağdır. Aynı binada ikinci el araç showroom'u da var." },
  { s: "Yapılan işin garantisi ne kadar?", c: "Takılan parça ve yapılan işçilik 2 yıl garantilidir. Faturanızı saklayın, işlem tarihi orada yazar." },
] as const;

export const garantiSorulari = [
  { s: "Garantisi süren aracımın bakımını Eurorepar'da yaptırabilir miyim?", c: "Evet. Bakımı üreticinin takvimine, yağ ve parça özelliklerine göre yapar, yapılanları faturaya yazarız. Aracınızın garanti kitapçığında özel bir şart varsa randevuda bize gösterin." },
  { s: "Araçta üretim hatası çıkarsa nereye gitmeliyim?", c: "Aracınızın markasının kendi yetkili servisine. Üretim hatalarını ücretsiz gidermek üreticinin garantisine girer." },
  { s: "Eurorepar garantisi için neyi saklamalıyım?", c: "Faturanızı. İşlem tarihi, takılan parça ve işçilik orada yazar." },
] as const;
