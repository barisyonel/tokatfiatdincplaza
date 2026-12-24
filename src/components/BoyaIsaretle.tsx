"use client";

import { useState } from "react";
import { PARCALAR, type Parca, type ParcaDurumu } from "@/data/arac-tipleri";
import { DURUM, YOLLAR } from "./BoyaSemasi";

export type Isaretler = Partial<Record<Parca, ParcaDurumu>>;
const FIRCALAR: ParcaDurumu[] = ["boyali", "lokal", "degisen"];

/** Önce durum seçilir, sonra parçaya dokunulur. Aynı parçaya yeniden dokununca işaret kalkar. */
export const BoyaIsaretle = ({ isaretler, degistir }: { isaretler: Isaretler; degistir: (i: Isaretler) => void }) => {
  const [firca, setFirca] = useState<ParcaDurumu>("boyali");
  const isaretle = (p: Parca) => {
    const yeni = { ...isaretler };
    if (yeni[p] === firca) delete yeni[p]; else yeni[p] = firca;
    degistir(yeni);
  };

  return (
    <div className="bi">
      <fieldset className="bi-fircalar">
        <legend>Durumu seçin, sonra parçaya dokunun</legend>
        <div className="markalar">
          {FIRCALAR.map((d) => (
            <label key={d}>
              <input type="radio" name="firca" checked={firca === d} onChange={() => setFirca(d)} />
              <span><i className={`b-${d}`} />{DURUM[d]}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <svg viewBox="-18 0 524 300" role="group" aria-label="Gövde şeması, aracın önü solda">
        {PARCALAR.map((p) => {
          const durum = isaretler[p] ?? "orijinal";
          return (
            <g
              key={p} role="button" tabIndex={0} aria-pressed={durum !== "orijinal"} aria-label={`${p}: ${durum === "orijinal" ? "işaretsiz" : DURUM[durum]}`}
              onClick={() => isaretle(p)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); isaretle(p); } }}
            >
              {/* Tamponlar ince: dokunma alanı dışa doğru genişler */}
              {p === "Ön tampon" && <rect x="-18" y="88" width="56" height="124" />}
              {p === "Arka tampon" && <rect x="450" y="88" width="56" height="124" />}
              <path d={YOLLAR[p]} className={`b-${durum}`} />
            </g>
          );
        })}
      </svg>
      <p className="bi-yon" aria-hidden="true"><span>Ön</span><span>Arka</span></p>
    </div>
  );
};
