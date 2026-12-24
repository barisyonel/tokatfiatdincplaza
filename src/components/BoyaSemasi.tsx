import { PARCALAR, type Parca, type ParcaDurumu } from "@/data/arac-tipleri";

export const DURUM: Record<ParcaDurumu, string> = { orijinal: "Orijinal", lokal: "Lokal boyalı", boyali: "Boyalı", degisen: "Değişen" };

/** Yukarıdan açılmış gövde. Sol yan üstte, sağ yan altta, ön taraf solda. */
export const YOLLAR: Record<Parca, string> = {
  "Ön tampon": "M14 92q-10 58 0 116h22V92z",
  "Motor kaputu": "M42 92h92q-10 58 0 116H42q-6-58 0-116z",
  "Tavan": "M196 98h134q8 52 0 104H196q-8-52 0-104z",
  "Bagaj kapağı": "M384 92h62q6 58 0 116h-62q8-58 0-116z",
  "Arka tampon": "M452 92h22q10 58 0 116h-22z",
  "Sol ön çamurluk": "M42 84h100V40h-22a28 28 0 0 0-54 0H46z",
  "Sol ön kapı": "M148 84h98V14h-34q-32 6-64 34z",
  "Sol arka kapı": "M252 84h92V40q-20-22-50-26h-42z",
  "Sol arka çamurluk": "M350 84h96l-4-44h-20a28 28 0 0 0-54 0h-18z",
  "Sağ ön çamurluk": "M42 216h100v44h-22a28 28 0 0 1-54 0H46z",
  "Sağ ön kapı": "M148 216h98v70h-34q-32-6-64-34z",
  "Sağ arka kapı": "M252 216h92v44q-20 22-50 26h-42z",
  "Sağ arka çamurluk": "M350 216h96l-4 44h-20a28 28 0 0 1-54 0h-18z",
};

export const BoyaSemasi = ({ boya }: { boya: Partial<Record<Parca, ParcaDurumu>> }) => {
  const islemli = PARCALAR.filter((p) => (boya[p] ?? "orijinal") !== "orijinal");
  const kalan = PARCALAR.length - islemli.length;
  return (
    <div className="boya">
      <svg viewBox="0 0 488 300" role="img" aria-label="Aracın yukarıdan açılmış gövde şeması, ön taraf solda">
        {PARCALAR.map((p) => <path key={p} d={YOLLAR[p]} className={`b-${boya[p] ?? "orijinal"}`}><title>{`${p}: ${DURUM[boya[p] ?? "orijinal"]}`}</title></path>)}
      </svg>
      <div>
        <ul className="b-aciklama">
          {(Object.keys(DURUM) as ParcaDurumu[]).map((d) => <li key={d}><span className={`b-${d}`} />{DURUM[d]}</li>)}
        </ul>
        {islemli.length > 0 ? (
          <dl className="a-tablo a-tek">
            {islemli.map((p) => <div key={p}><dt>{p}</dt><dd>{DURUM[boya[p]!]}</dd></div>)}
            <div><dt>Diğer {kalan} parça</dt><dd>Orijinal</dd></div>
          </dl>
        ) : <p>13 gövde parçasının hepsi orijinal, boyalı veya değişen parça yok.</p>}
      </div>
    </div>
  );
};
