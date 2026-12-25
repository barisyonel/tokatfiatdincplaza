"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { isletme, whatsappLinki } from "@/data/isletme";
import { KapiMenu, type MenuBaglantisi } from "./KapiMenu";
import { Tabela } from "./Tabela";

type Dunya = "ana" | "ikinciel" | "servis";

export const dunyaBul = (yol: string): Dunya =>
  yol.startsWith("/ikinci-el") ? "ikinciel" : yol.startsWith("/servis") ? "servis" : "ana";

const BAGLANTILAR: MenuBaglantisi[] = [
  { ad: "Eurorepar", href: "/servis" },
  { ad: "Dinç Plaza", href: "/ikinci-el" },
  { ad: "Kurumsal", href: "/kurumsal" },
  { ad: "İletişim", href: "/iletisim" },
];

/** Bulunulan sayfanın bölümü: /servis altındaki her sayfa için Eurorepar, blog için Kurumsal */
const seciliBul = (yol: string) => yol.startsWith("/blog") ? "/kurumsal" :
  BAGLANTILAR.find((b) => yol === b.href || yol.startsWith(`${b.href}/`))?.href;

/** Üst bar her sayfada aynıdır. Yalnızca sağdaki düğme bulunulan bölümün asıl işine döner. */
export const Cati = ({ hizmetler, markalar }: { hizmetler: MenuBaglantisi[]; markalar: MenuBaglantisi[] }) => {
  const yol = usePathname();
  const dunya = dunyaBul(yol);
  const secili = seciliBul(yol);
  const menu = useRef<HTMLDialogElement>(null);

  return (
    <header className={`cati cati-${dunya}`}>
      <Link href="/" className="cati-logo" aria-label="DİNÇ PLAZA ana sayfa"><Tabela /></Link>

      <nav className="cati-baglantilar" aria-label="Ana menü">
        {BAGLANTILAR.map((b) => (
          <Link key={b.href} href={b.href} aria-current={yol === b.href ? "page" : secili === b.href ? "true" : undefined}>{b.ad}</Link>
        ))}
      </nav>

      <a className="cati-telefon" href={isletme.sabitTelefon.link}>{isletme.sabitTelefon.yazi}</a>
      {dunya === "ikinciel"
        ? <a className="cati-cagri" href={whatsappLinki("Merhaba, ikinci el araçlarınız hakkında bilgi almak istiyorum.")} target="_blank" rel="noopener noreferrer">WhatsApp&apos;tan sorun</a>
        : <Link className="cati-cagri" href="/servis/randevu">Randevu isteyin</Link>}

      <button type="button" className="cati-menu" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
        <span>Menü</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18" /></svg>
      </button>
      <KapiMenu ref={menu} dunya={dunya} secili={secili} hizmetler={hizmetler} markalar={markalar} />
    </header>
  );
};
