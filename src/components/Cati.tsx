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

const BAGLANTILAR: Record<Dunya, MenuBaglantisi[]> = {
  ana: [
    { ad: "Hizmetler", href: "/servis#hizmetler" },
    { ad: "Markalar", href: "/servis/markalar" },
    { ad: "Araçlar", href: "/ikinci-el#araclar" },
    { ad: "Satış ve takas", href: "/ikinci-el#sat" },
  ],
  ikinciel: [
    { ad: "Araçlar", href: "/ikinci-el#araclar" },
    { ad: "Kontroller", href: "/ikinci-el#kontroller" },
    { ad: "Satış ve takas", href: "/ikinci-el#sat" },
  ],
  servis: [
    { ad: "Hizmetler", href: "/servis#hizmetler" },
    { ad: "Markalar", href: "/servis/markalar" },
    { ad: "Belirti rehberi", href: "/servis#belirti" },
  ],
};

/** Üst bar bulunduğu işletmenin görünümünü alır; ortadaki anahtar iki işletme arasında geçirir. */
export const Cati = ({ hizmetler, markalar }: { hizmetler: MenuBaglantisi[]; markalar: MenuBaglantisi[] }) => {
  const yol = usePathname();
  const dunya = dunyaBul(yol);
  const menu = useRef<HTMLDialogElement>(null);

  return (
    <header className={`cati cati-${dunya}`}>
      <Link href="/" className="cati-logo" aria-label="DİNÇ PLAZA ana sayfa"><Tabela /></Link>

      <nav className="cati-baglantilar" aria-label="Ana menü">
        {BAGLANTILAR[dunya].map((b) => (
          <Link key={b.href} href={b.href} aria-current={yol === b.href ? "page" : undefined}>{b.ad}</Link>
        ))}
      </nav>

      {/* Ana sayfada iki kapı zaten bu seçimi sunuyor */}
      {dunya !== "ana" && (
        <nav className="anahtar" aria-label="İşletme seçimi">
          <Link href="/servis" aria-current={dunya === "servis" ? "true" : undefined}>Servis</Link>
          <Link href="/ikinci-el" aria-current={dunya === "ikinciel" ? "true" : undefined}>2. el</Link>
        </nav>
      )}

      <a className="cati-telefon" href={isletme.sabitTelefon.link}>{isletme.sabitTelefon.yazi}</a>
      {dunya === "ikinciel"
        ? <a className="cati-cagri" href={whatsappLinki("Merhaba, ikinci el araçlarınız hakkında bilgi almak istiyorum.")} target="_blank" rel="noopener noreferrer">WhatsApp&apos;tan sorun</a>
        : <Link className="cati-cagri" href="/servis/randevu">Randevu isteyin</Link>}

      <button type="button" className="cati-menu" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
        <span>Menü</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18" /></svg>
      </button>
      <KapiMenu ref={menu} dunya={dunya} hizmetler={hizmetler} markalar={markalar} />
    </header>
  );
};
