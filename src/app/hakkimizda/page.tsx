import Image from "next/image";
import Link from "next/link";
import { Kirintilar } from "@/components/Kirintilar";
import { Kunye } from "@/components/Kunye";
import { Sema } from "@/components/Sema";
import { isletme } from "@/data/isletme";
import { galeriSemasi, kirintiSemasi, sayfaMeta, servisSemasi } from "@/data/seo";
import fren from "@/images/fren-diski.jpg";
import renegade from "@/images/jeep-renegade.jpg";
import showroom from "@/images/teslimat/filo.jpg";

export const metadata = sayfaMeta(
  "/hakkimizda",
  "Hakkımızda: Tokat'ta Servis ve 2. El Araç",
  "Dinç Plaza, Tokat'ta Eurorepar oto servisi ile ikinci el araç showroom'unu aynı binada buluşturur. Belgelerimizi, garantiyi ve çalışma biçimimizi okuyun.",
);

const kirintilar = [{ ad: "Dinç Plaza", yol: "/" }, { ad: "Hakkımızda", yol: "/hakkimizda" }];

export default function Hakkimizda() {
  return (
    <main id="icerik" className="ana">
      <Sema veri={[servisSemasi, galeriSemasi, kirintiSemasi(kirintilar)]} />
      <section className="k-sahne">
        <div>
          <Kirintilar kirintilar={kirintilar} />
          <h1>Tokat&apos;ta servis ve 2.&nbsp;el araç için tek adres</h1>
          <p>
            Dinç Plaza&apos;da araç alıp satabilir, aracınızın bakımını da aynı binada yaptırabilirsiniz. Showroom ile
            Eurorepar servisimiz yan yana çalışır.
          </p>
        </div>
        <Image src={showroom} alt="Dinç Plaza showroom'unda sıralanmış ikinci el araçlar" quality={90} preload placeholder="blur" sizes="(max-width: 900px) 100vw, 50vw" />
      </section>

      <section className="k-iki" aria-label="İki bölümümüz">
        <article>
          <Image src={fren} alt="Fren diski ve kaliperi" placeholder="blur" sizes="(max-width: 900px) 100vw, 45vw" />
          <h2>Eurorepar oto servis</h2>
          <p>
            Periyodik bakımdan frene, triger kayışından klimaya 12 başlıkta hizmet veriyoruz. Fiat, Peugeot, Citroën,
            Opel, DS ve Chevrolet için ayrı sayfalarımız var, diğer markalara da bakıyoruz.
          </p>
          <Link className="s-dugme" href="/servis">Servisi inceleyin</Link>
        </article>
        <article>
          <Image src={renegade} alt="Lacivert Jeep Renegade, DİNÇ PLAZA tabelasının önünde" quality={90} placeholder="blur" sizes="(max-width: 900px) 100vw, 45vw" />
          <h2>2. el araç showroom&apos;u</h2>
          <p>
            Araçları showroom&apos;da yakından görebilir, kendi aracınızı satabilir veya takas edebilirsiniz. Karar
            vermeden önce aracı istediğiniz ekspertizde baktırabilirsiniz.
          </p>
          <Link className="s-dugme s-dugme-cizgi" href="/ikinci-el">Araçları görün</Link>
        </article>
      </section>

      <section className="k-bolum k-gri" aria-labelledby="belge-baslik">
        <h2 id="belge-baslik">Belgelerimiz ve garanti</h2>
        <dl className="k-tablo">
          <div><dt>TSE 12047</dt><dd>Servisimiz yetkili servis belgesine sahip.</dd></div>
          <div><dt>Fabrika garantisi</dt><dd>Garantisi süren araçta üreticinin bakım standartlarını izliyoruz, garantiniz bozulmuyor.</dd></div>
          <div><dt>Parça ve işçilik</dt><dd>Serviste takılan parça ve yapılan işçilik Eurorepar garantisindedir.</dd></div>
          <div><dt>Uluslararası ağ</dt><dd>Eurorepar Car Service&apos;in dünyada 5.000&apos;den fazla servis noktası var. Tokat&apos;taki adres Dinç Plaza.</dd></div>
        </dl>
      </section>

      <section className="k-bolum" aria-labelledby="yer-baslik">
        <h2 id="yer-baslik">Bize uğrayın</h2>
        <div className="k-yer">
          <address>{isletme.adres}</address>
          <Kunye />
          <div className="dugmeler">
            <Link className="s-dugme" href="/iletisim">İletişim bilgileri</Link>
            <a className="s-dugme s-dugme-cizgi" href={isletme.harita} target="_blank" rel="noopener noreferrer">Yol tarifi al</a>
          </div>
        </div>
      </section>
    </main>
  );
}
