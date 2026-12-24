"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isletme, whatsappLinki } from "@/data/isletme";
import { dunyaBul } from "./Cati";

/** Telefonda ekranın altında sabit duran çubuk. Son düğme bulunulan işletmenin asıl işidir. */
export const MobilCubuk = () => {
  const servis = dunyaBul(usePathname()) !== "ikinciel";
  return (
    <nav className="mobil-cubuk" aria-label="Hızlı iletişim">
      <a href={isletme.sabitTelefon.link}>Ara</a>
      <a href={whatsappLinki("Merhaba, bilgi almak istiyorum.")} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      {servis
        ? <Link className="mobil-servis" href="/servis/randevu">Randevu</Link>
        : <Link className="mobil-ikinciel" href="/ikinci-el#araclar">Araçlar</Link>}
    </nav>
  );
};
