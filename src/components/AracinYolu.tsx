import Image from "next/image";
import Link from "next/link";
import showroom from "@/images/teslimat/filo.jpg";

const duraklar = [
  { ad: "Showroom'da seçin", not: "Araçları yan yana görün, içine oturun.", link: "/ikinci-el#araclar" },
  { ad: "Serviste kontrol ettirin", not: "Yeni aldığınız aracın bakım ihtiyacı çıkarılsın.", link: "/servis/arac-kontrolu" },
  { ad: "Bakımını sürdürün", not: "Garantisi süren araçta üreticinin takvimi izlenir.", link: "/servis/randevu" },
  { ad: "Değiştirmek isteyince gelin", not: "Satışını ya da yenisiyle takasını konuşalım.", link: "/ikinci-el#sat" },
];

/** Aracın showroom ile servis arasındaki yolu, tek ekranda. */
export const AracinYolu = () => (
  <section className="yol" aria-labelledby="yol-baslik">
    <div className="yol-foto">
      <Image src={showroom} alt="Dinç Plaza showroom'unda yan yana duran Fiat araçlar" fill quality={90} sizes="(max-width: 900px) 100vw, 45vw" />
    </div>
    <div className="yol-yazi">
      <h2 id="yol-baslik">Sattığımız aracın bakımını da biz yaparız</h2>
      <p>Showroom ile servis aynı binada. Aracınız için ikinci bir adres aramanız gerekmez.</p>
      <ol>
        {duraklar.map((d) => (
          <li key={d.ad}><Link href={d.link}><strong>{d.ad}</strong><span>{d.not}</span></Link></li>
        ))}
      </ol>
    </div>
  </section>
);
