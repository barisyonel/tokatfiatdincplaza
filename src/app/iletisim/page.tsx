import Link from "next/link";
import { Harita } from "@/components/Harita";
import { Kirintilar } from "@/components/Kirintilar";
import { Kunye } from "@/components/Kunye";
import { Sema } from "@/components/Sema";
import { isletme, whatsappLinki } from "@/data/isletme";
import { galeriSemasi, kirintiSemasi, sayfaMeta, servisSemasi } from "@/data/seo";

export const metadata = sayfaMeta(
  "/iletisim",
  "Tokat İletişim, Telefon ve Yol Tarifi",
  "Dinç Plaza Tokat iletişim bilgileri: servis randevusu ve ikinci el araçlar için telefon, WhatsApp, Çeçenistan Caddesi'ndeki adresimiz ve yol tarifi.",
);

const kirintilar = [{ ad: "Dinç Plaza", yol: "/" }, { ad: "İletişim", yol: "/iletisim" }];

export default function Iletisim() {
  return (
    <main id="icerik" className="ana">
      <Sema veri={[servisSemasi, galeriSemasi, kirintiSemasi(kirintilar)]} />
      <section className="k-ust">
        <Kirintilar kirintilar={kirintilar} />
        <h1>Tokat Dinç Plaza iletişim</h1>
        <p>Gelmeden önce arayın; bakacağınız aracın showroom&apos;da olduğunu veya servisin uygun saatini söyleyelim.</p>
      </section>

      <section className="k-iletisim" aria-label="Telefon, adres ve harita">
        <div>
          <dl className="k-tablo">
            <div><dt>Telefon</dt><dd><a href={isletme.sabitTelefon.link}>{isletme.sabitTelefon.yazi}</a></dd></div>
            <div><dt>Cep telefonu</dt><dd><a href={isletme.cepTelefonu.link}>{isletme.cepTelefonu.yazi}</a></dd></div>
            <div><dt>Adres</dt><dd>{isletme.adres}</dd></div>
          </dl>
          <Kunye />
          <a className="s-dugme" href={isletme.harita} target="_blank" rel="noopener noreferrer">Yol tarifi al</a>
        </div>
        <Harita />
      </section>

      <section className="k-iki k-gri k-konu" aria-label="Konuya göre iletişim">
        <article>
          <h2>Servis için</h2>
          <p>Marka, model ve yapılacak işi seçin; randevu mesajınız hazır olsun.</p>
          <div className="dugmeler">
            <Link className="s-dugme" href="/servis/randevu">Servis randevusu isteyin</Link>
            <a className="s-dugme s-dugme-cizgi" href={whatsappLinki("Merhaba, servis hakkında bilgi almak istiyorum.")} target="_blank" rel="noopener noreferrer">WhatsApp&apos;tan yazın</a>
          </div>
          <p><a href={isletme.instagram.servis} target="_blank" rel="noopener noreferrer">Servis Instagram hesabı</a></p>
        </article>
        <article>
          <h2>2. el araçlar için</h2>
          <p>Bir aracı sorun, aradığınızı yazın ya da kendi aracınızı satışa veya takasa getirin.</p>
          <div className="dugmeler">
            <Link className="s-dugme" href="/ikinci-el#sat">Aracınızı satın veya takas edin</Link>
            <a className="s-dugme s-dugme-cizgi" href={whatsappLinki("Merhaba, ikinci el araçlarınız hakkında bilgi almak istiyorum.")} target="_blank" rel="noopener noreferrer">WhatsApp&apos;tan yazın</a>
          </div>
          <p>
            <a href={isletme.sahibinden} target="_blank" rel="noopener noreferrer">sahibinden mağazası</a>{" "}
            <a href={isletme.instagram.ikinciEl} target="_blank" rel="noopener noreferrer">2. el Instagram hesabı</a>
          </p>
        </article>
      </section>
    </main>
  );
}
