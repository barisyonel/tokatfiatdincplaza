import Link from "next/link";
import type { MouseEvent, Ref } from "react";
import { isletme, whatsappLinki } from "@/data/isletme";
import { Tabela } from "./Tabela";

export type MenuBaglantisi = { ad: string; href: string };

const IKINCI_EL: MenuBaglantisi[] = [
  { ad: "2. el araçlar", href: "/ikinci-el#araclar" },
  { ad: "Araç isteği bırakın", href: "/ikinci-el#istek" },
  { ad: "Vitrin kontrolleri", href: "/ikinci-el#kontroller" },
  { ad: "Satış ve takas", href: "/ikinci-el#sat" },
  { ad: "Showroom", href: "/ikinci-el#showroom" },
];
const SERVIS: MenuBaglantisi[] = [
  { ad: "Randevu isteyin", href: "/servis/randevu" },
  { ad: "Eurorepar nedir?", href: "/servis/eurorepar" },
  { ad: "Garanti", href: "/servis/garanti" },
  { ad: "Belirti rehberi", href: "/servis#belirti" },
  { ad: "Bakım günü", href: "/servis#bakim-gunu" },
];

const KURUMSAL: MenuBaglantisi[] = [
  { ad: "Hakkımızda", href: "/kurumsal" },
  { ad: "Blog", href: "/blog" },
  { ad: "Yasal metinler", href: "/kurumsal#yasal" },
  { ad: "İletişim", href: "/iletisim" },
];

const Liste = ({ baglantilar, sinif }: { baglantilar: MenuBaglantisi[]; sinif: string }) => (
  <ul className={sinif}>{baglantilar.map((b) => <li key={b.href}><Link href={b.href}>{b.ad}</Link></li>)}</ul>
);

type Props = { ref: Ref<HTMLDialogElement>; dunya: string; hizmetler: MenuBaglantisi[]; markalar: MenuBaglantisi[] };

/** İki kanatlı menü: solda servis, sağda showroom. Esc, odak ve arka planın kilitlenmesi tarayıcının dialog öğesinden gelir. */
export const KapiMenu = ({ ref, dunya, hizmetler, markalar }: Props) => {
  // Bir bağlantı seçilince menü kapanır; aynı sayfadaki bölüme gidilse de açık kalmaz.
  const kapat = (e: MouseEvent<HTMLDialogElement>) => {
    if ((e.target as Element).closest("a, .km-kapat")) e.currentTarget.close();
  };

  return (
    <dialog ref={ref} className={`km km-${dunya}`} aria-label="Menü" onClick={kapat}>
      <div className="km-ust">
        <Link href="/" aria-label="DİNÇ PLAZA ana sayfa"><Tabela /></Link>
        <button type="button" className="km-kapat">
          <span>Kapat</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
        </button>
      </div>
      <section className="km-kanat km-servis" aria-labelledby="km-servis">
        <h2 id="km-servis"><Link href="/servis">Eurorepar servis</Link></h2>
        <Liste baglantilar={SERVIS} sinif="km-buyuk" />
        <div className="km-kucukler">
          <div><h3>Hizmetler</h3><Liste baglantilar={hizmetler} sinif="km-kucuk" /></div>
          <div><h3>Markalar</h3><Liste baglantilar={markalar} sinif="km-kucuk" /></div>
        </div>
        <p className="km-alt">
          <a href={isletme.sabitTelefon.link}>{isletme.sabitTelefon.yazi}</a>
          <a href={whatsappLinki("Merhaba, bilgi almak istiyorum.")} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </p>
      </section>
      <section className="km-kanat km-ikinciel" aria-labelledby="km-ikinciel">
        <h2 id="km-ikinciel"><Link href="/ikinci-el">Dinç Plaza</Link></h2>
        <Liste baglantilar={IKINCI_EL} sinif="km-buyuk" />
        <div><h3>Kurumsal</h3><Liste baglantilar={KURUMSAL} sinif="km-kucuk" /></div>
        <p className="km-alt">
          <a href={isletme.instagram.ikinciEl} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={isletme.sahibinden} target="_blank" rel="noopener noreferrer">sahibinden mağazası</a>
        </p>
      </section>
    </dialog>
  );
};
