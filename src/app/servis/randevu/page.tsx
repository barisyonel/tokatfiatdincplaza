import Link from "next/link";
import { Kirintilar } from "@/components/Kirintilar";
import { RandevuBolumu } from "@/components/RandevuBolumu";
import { Sema } from "@/components/Sema";
import { isletme } from "@/data/isletme";
import { kirintiSemasi, sayfaMeta } from "@/data/seo";

export const metadata = sayfaMeta(
  "/servis/randevu",
  "Tokat Servis Randevusu: Araç, Model ve İşlem",
  "Tokat Eurorepar servis randevusu: markayı, modeli, yılı ve yapılacak işlemi seçin, size uyan günü yazın, WhatsApp'tan gönderin.",
);

const kirintilar = [{ ad: "Ana sayfa", yol: "/" }, { ad: "Eurorepar servis", yol: "/servis" }, { ad: "Randevu", yol: "/servis/randevu" }];

export default function RandevuSayfasi() {
  return (
    <main id="icerik" className="servis">
      <Sema veri={[kirintiSemasi(kirintilar)]} />
      <section className="h-sahne h-sahne-dar">
        <div>
          <Kirintilar kirintilar={kirintilar} />
          <h1>Tokat Eurorepar servis randevusu</h1>
          <p>Aracınızı, modelini ve yaptırmak istediğiniz işlemi seçin. Konuşmayı tercih ederseniz <a href={isletme.sabitTelefon.link}>{isletme.sabitTelefon.yazi}</a>.</p>
        </div>
      </section>
      <RandevuBolumu />
      <section className="s-bolum randevu-hazirlik" aria-labelledby="hazirlik-baslik">
        <h2 id="hazirlik-baslik">Gelirken yanınızda olsun</h2>
        <ul>
          <li><h3>Ruhsat</h3><p>Şasi numarası doğru parçayı bulmanın en kısa yolu.</p></li>
          <li><h3>Bakım kitapçığı</h3><p>Garantisi süren araçta yapılan bakımın kaydı için gerekir.</p></li>
          <li><h3>Bijon anahtarı</h3><p>Jantlarda kilitli bijon varsa söküm için aparatı şart.</p></li>
          <li><h3>Şikâyetin ayrıntısı</h3><p>Sesi veya titreşimi hangi hızda, sıcakken mi soğukken mi duyduğunuz.</p></li>
        </ul>
        <p>Hangi işlemi seçeceğinizden emin değilseniz <Link href="/servis#belirti">belirtiden bulun</Link> veya <Link href="/servis#hizmetler">12 hizmete</Link> göz atın.</p>
      </section>
    </main>
  );
}
