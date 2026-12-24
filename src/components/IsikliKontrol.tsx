"use client";

import Image from "next/image";
import { type CSSProperties, useState } from "react";
import type { VitrinKontrolu } from "@/data/vitrin-kontrolu";
import grandland from "@/images/opel-grandland.jpg";

/** Seçilen kontrolde ışık, aracın bakılan yerine kayar. x ve y fotoğraf üzerindeki yüzdelerdir. */
export const IsikliKontrol = ({ kontroller }: { kontroller: VitrinKontrolu[] }) => {
  const [acik, setAcik] = useState(0);
  const { x, y } = kontroller[acik];
  return (
    <div className="ik">
      <div className="ik-foto" style={{ "--x": `${x}%`, "--y": `${y}%` } as CSSProperties}>
        <Image src={grandland} alt="Dinç Plaza showroom'unda açık mavi Opel Grandland" quality={90} placeholder="blur" sizes="(max-width: 900px) 100vw, 58vw" />
      </div>
      <ul className="ik-liste">
        {kontroller.map((k, i) => (
          <li key={k.ad}>
            <h3><button type="button" aria-expanded={i === acik} aria-controls={`kontrol-${i}`} onClick={() => setAcik(i)}>{k.ad}</button></h3>
            <div id={`kontrol-${i}`} hidden={i !== acik}><p>{k.not}</p><p><strong>Siz de sorun:</strong> {k.soru}</p></div>
          </li>
        ))}
      </ul>
    </div>
  );
};
