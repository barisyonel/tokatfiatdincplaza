import Image from "next/image";
import type { Kisi } from "@/data/guven";

/** Kime ne sorulacağını anlatan ekip bölümü. Fotoğraf gelmeden siluet görünür. */
export const Ekip = ({ ekip }: { ekip: Kisi[] }) => (
  <ul className="ekip">
    {ekip.map((k) => (
      <li key={k.gorev} className={`kisi kisi-${k.dunya}`}>
        <div className="kisi-foto">
          {k.foto
            ? <Image src={k.foto} alt={`${k.ad}, ${k.gorev}`} placeholder="blur" sizes="(max-width: 600px) 112px, 25vw" />
            : <svg viewBox="0 0 200 240" aria-hidden="true"><circle cx="100" cy="92" r="42" /><path d="M18 240c0-62 34-92 82-92s82 30 82 92z" /></svg>}
        </div>
        <div className="kisi-yazi">
          <h3>{k.gorev}</h3>
          <p className="kisi-ad">{k.ad}</p>
          <p>{k.konu}</p>
        </div>
      </li>
    ))}
  </ul>
);
