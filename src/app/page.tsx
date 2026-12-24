import type { Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import { AracinYolu } from "@/components/AracinYolu";
import { Ekip } from "@/components/Ekip";
import { HizmetIzgarasi } from "@/components/HizmetIzgarasi";
import { MarkaListesi } from "@/components/MarkaListesi";
import { Sema } from "@/components/Sema";
import { TeslimatDuvari } from "@/components/TeslimatDuvari";
import { sonTeslimatlar } from "@/data/araclar";
import { belirtiGruplari } from "@/data/belirtiler";
import { tumEkip, tumYorumlar } from "@/data/guven";
import { isletme } from "@/data/isletme";
import { tumMarkalar } from "@/data/markalar";
import { galeriSemasi, sayfaMeta, servisSemasi, siteAdresi } from "@/data/seo";
import { tumHizmetler } from "@/data/servis";
import fren from "@/images/fren-diski.jpg";
import grandland from "@/images/opel-grandland.jpg";

export const metadata = {
  ...sayfaMeta(
    "/",
    "Tokat Oto Servis ve 2. El Araç | Dinç Plaza",
    "Tokat Dinç Plaza: her markaya bakım ve onarım yapan Eurorepar oto servis ile ikinci el araç showroom'u aynı adreste. Servis randevusu alın.",
  ),
  title: { absolute: "Tokat Oto Servis ve 2. El Araç | Dinç Plaza" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

/** Hepsi aynı duvarın önünde çekildiği için yan yana düzgün duran üç araç */
const ANA_ARACLAR = ["2025-renault-megane", "2026-alfa-romeo-junior", "2020-fiat-egea-hatchback"];

export default async function Giris() {
  const [teslimatlar, hizmetler, markalar, ekip, yorumlar] = await Promise.all([sonTeslimatlar(), tumHizmetler(), tumMarkalar(), tumEkip(), tumYorumlar()]);

  return (
    <main id="icerik" className="ana">
      <Sema veri={[servisSemasi, galeriSemasi, { "@type": "WebSite", name: isletme.ad, url: siteAdresi, inLanguage: "tr" }]} />
      <div className="ag-yazi">
        <h1>Tokat&apos;ta oto servis ve 2.&nbsp;el araç aynı çatı altında</h1>
        <div>
          <p>Fabrika garantiniz bozulmadan bakım ve onarım. Showroom&apos;da yerinde inceleyebileceğiniz ikinci el araçlar.</p>
          <div className="dugmeler">
            <Link className="s-dugme" href="/servis/randevu">Randevu isteyin</Link>
            <Link className="s-dugme s-dugme-cizgi" href="/ikinci-el#araclar">Araçları görün</Link>
          </div>
        </div>
      </div>
      <div className="ag-foto">
        <Link href="/servis">
          <Image src={fren} alt="" fill preload sizes="(max-width: 640px) 100vw, 60vw" />
          <span><strong>Eurorepar servis</strong></span>
        </Link>
        <Link href="/ikinci-el">
          <Image src={grandland} alt="" fill preload sizes="(max-width: 640px) 100vw, 50vw" />
          <span><strong>2. el araçlar</strong></span>
        </Link>
      </div>
      <nav className="hizli" aria-label="Hızlı işlemler">
        <Link href="/servis/randevu">Servis randevusu</Link>
        <Link href="/ikinci-el#araclar">Satılık araçlar</Link>
        <Link href="/ikinci-el#sat">Aracımı satmak istiyorum</Link>
        <a href={isletme.harita} target="_blank" rel="noopener noreferrer">Yol tarifi</a>
      </nav>

      <section className="servis ana-servis" aria-labelledby="ana-servis">
        <div className="s-bas">
          <h2 id="ana-servis">Tokat&apos;ta her markaya oto servis</h2>
          <p>Periyodik bakımdan triger değişimine, frenden klimaya. TSE 12047 belgeli Eurorepar servisinde fabrika garantiniz bozulmaz.</p>
          <div className="dugmeler">
            <Link className="s-dugme" href="/servis/randevu">Servis randevusu isteyin</Link>
            <Link className="s-telefon" href="/servis">12 hizmetin hepsini görün</Link>
          </div>
        </div>
        <HizmetIzgarasi hizmetler={hizmetler.slice(0, 8)} />
      </section>

      <section className="servis ana-belirti" aria-labelledby="ana-belirti">
        <h2 id="ana-belirti">Araçta bir şey var ama ne?</h2>
        <div>
          <p>Fark ettiğiniz şeyi seçin; ne kadar acil olduğunu ve serviste nereye bakacağımızı görün.</p>
          <ul>
            {belirtiGruplari.map((g) => <li key={g.slug}><Link href={`/servis?belirti=${g.slug}#belirti`}>{g.ad}</Link></li>)}
          </ul>
        </div>
      </section>

      <section className="servis ana-markalar" aria-labelledby="ana-markalar">
        <div className="s-bas">
          <h2 id="ana-markalar">Marka ve modelinize göre</h2>
          <p>Egea&apos;nın zinciri mi kayışı mı var, PureTech hangi yağı ister? Cevaplar marka sayfalarında.</p>
        </div>
        <MarkaListesi markalar={markalar} />
      </section>

      <AracinYolu />

      <section className="ana-ikinciel" aria-labelledby="ana-ikinciel">
        <div className="vitrin-bas">
          <h2 id="ana-ikinciel">Showroom&apos;dan son çıkanlar</h2>
          <Link className="s-dugme s-dugme-cizgi" href="/ikinci-el">2. el bölümüne girin</Link>
        </div>
        <TeslimatDuvari teslimatlar={teslimatlar.filter((t) => ANA_ARACLAR.includes(t.slug))} />
      </section>

      {ekip.length > 0 && (
        <section className="ana-ekip" aria-labelledby="ana-ekip">
          <div className="ana-ekip-bas">
            <h2 id="ana-ekip">Kime ne soracağınızı bilin</h2>
            {ekip.some((k) => k.ornek) && <p className="ornek-uyari taslak">Örnek alan: ekip bilgileri ve fotoğrafları bekleniyor.</p>}
          </div>
          <Ekip ekip={ekip} />
        </section>
      )}

      {yorumlar.length > 0 && (
        <section className="ana-yorum" aria-labelledby="ana-yorum">
          <h2 id="ana-yorum">Gelenler ne diyor?</h2>
          <div>
            {yorumlar.some((y) => y.ornek) && <p className="ornek-uyari taslak">Örnek alan: gerçek müşteri yorumu bekleniyor.</p>}
            {yorumlar.map((y) => <blockquote key={y.metin}><p>{y.metin}</p><footer>{y.kimden}</footer></blockquote>)}
            <a href={isletme.harita} target="_blank" rel="noopener noreferrer">Bizi Google Haritalar&apos;da açın</a>
          </div>
        </section>
      )}
    </main>
  );
}
