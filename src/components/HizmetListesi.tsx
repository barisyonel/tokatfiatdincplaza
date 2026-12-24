"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useState } from "react";

export type HizmetSatiri = { slug: string; ad: string; kisa: string; gorsel: StaticImageData };

/** Büyük hizmet listesi. Fareyle veya klavyeyle gezinen satırın fotoğrafı yanda açılır; dokunmatikte her satır kendi fotoğrafını taşır. */
export const HizmetListesi = ({ hizmetler }: { hizmetler: HizmetSatiri[] }) => {
  const [acik, setAcik] = useState(0);
  return (
    <div className="hl">
      <ul className="hl-liste">
        {hizmetler.map((h, i) => (
          <li key={h.slug}>
            <Link href={`/servis/${h.slug}`} className={i === acik ? "acik" : undefined} onMouseEnter={() => setAcik(i)} onFocus={() => setAcik(i)}>
              <Image className="hl-kucuk" src={h.gorsel} alt="" quality={90} sizes="88px" />
              <strong>{h.ad}</strong>
              <span>{h.kisa}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="hl-sahne" aria-hidden="true">
        <div className="hl-serit" style={{ transform: `translateY(${(-100 * acik) / hizmetler.length}%)` }}>
          {hizmetler.map((h) => <Image key={h.slug} src={h.gorsel} alt="" quality={90} sizes="(max-width: 900px) 1px, 35vw" />)}
        </div>
      </div>
    </div>
  );
};
