export type VitrinKontrolu = { ad: string; not: string; soru: string; x: number; y: number };

/** İşletme bu listeyi gerçekten uyguladığını onaylayınca true yapın: sayfadaki taslak uyarısı kalkar. */
export const kontrolListesiOnayli = false;

export const vitrinKontrolleri: VitrinKontrolu[] = [
  { ad: "Şasi numarası ve ruhsat", not: "Araçtaki numara ruhsattakiyle karşılaştırılır, rehin veya haciz kaydına bakılır.", soru: "Ruhsatı görebilir miyim, üzerinde rehin var mı?", x: 47, y: 36 },
  { ad: "Hasar kaydı", not: "Tramer kaydı sorgulanır; hangi tarihte, ne tutarda hasar olduğu ilana yazılır.", soru: "Kayıttaki hasar hangi parçadaydı?", x: 25, y: 65 },
  { ad: "Boya ve değişen", not: "13 gövde parçasının boya kalınlığı ölçülür, sonuç ilandaki şemaya işlenir.", soru: "Ölçüm sonucunu parça parça gösterir misiniz?", x: 70, y: 54 },
  { ad: "Motor ve soğuk çalıştırma", not: "Motor soğukken çalıştırılır; ses, kaçak ve ikaz ışıkları kontrol edilir.", soru: "Triger ve yağ en son hangi kilometrede değişti?", x: 38, y: 45 },
  { ad: "Lastik ve fren", not: "Diş derinliğine, üretim tarihine, disk ve balatalara bakılır.", soru: "Yanaktaki dört rakam ne diyor? Üretim haftasını ve yılını verir.", x: 57, y: 73 },
  { ad: "İç mekân ve elektronik", not: "Camlar, klima, ekran, koltuk ayarları ve bütün düğmeler tek tek denenir.", soru: "Çalışmayan bir donanım var mı?", x: 72, y: 34 },
];
