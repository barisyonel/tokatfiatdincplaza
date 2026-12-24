import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import type { AracKarti } from "@/data/arac-tipleri";
import { Plakalik } from "./Plakalik";

/** Fotoğraflar kendi oranlarını koruyarak aynı yükseklikte satırlara dizilir. Fotoğrafı olmayan araç burada görünmez. */
export const TeslimatDuvari = ({ teslimatlar }: { teslimatlar: AracKarti[] }) => (
  <ul className="t-duvar">
    {teslimatlar.flatMap((t) =>
      t.fotolar.slice(0, 1).map(({ gorsel, aciklama }) => (
        <li key={t.slug} style={{ flexGrow: gorsel.width / gorsel.height, flexBasis: 0 }}>
          <Link href={`/ikinci-el/${t.slug}`} transitionTypes={[`ac-${t.slug}`]}>
            <ViewTransition name={`foto-${t.slug}`} share={{ [`ac-${t.slug}`]: "foto", default: "none" }} default="none">
              <Image src={gorsel} alt={aciklama} quality={90} placeholder="blur" sizes="(max-width: 640px) 100vw, 40vw" />
            </ViewTransition>
            <span className="t-etiket">
              <Plakalik ust={`${t.marka} ${t.model}`} alt={String(t.yil)} />
              <span>{t.ozet}</span>
            </span>
          </Link>
        </li>
      )),
    )}
  </ul>
);
