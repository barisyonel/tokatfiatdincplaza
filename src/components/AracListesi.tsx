"use client";

import Image from "next/image";
import Link from "next/link";
import { addTransitionType, startTransition, useState, ViewTransition } from "react";
import { durumYazisi, fiyatYazisi, type AracKarti } from "@/data/arac-tipleri";

const BOS = { durum: "", marka: "", yakit: "", vites: "", fiyat: "", sira: "" };
type Suzgec = typeof BOS;

const SIRALAMA: Record<string, (a: AracKarti, b: AracKarti) => number> = {
  // Fiyatı belli olmayanlar iki sıralamada da sona kalır
  ucuz: (a, b) => (a.fiyat ?? Infinity) - (b.fiyat ?? Infinity) || 0,
  pahali: (a, b) => (b.fiyat ?? 0) - (a.fiyat ?? 0),
  km: (a, b) => a.km - b.km,
  yeni: (a, b) => b.yil - a.yil,
};
const benzersiz = (l: string[]) => [...new Set(l)].sort((a, b) => a.localeCompare(b, "tr"));

const suz = (araclar: AracKarti[], s: Suzgec) => {
  const sonuc = araclar.filter((a) =>
    (!s.durum || (s.durum === "teslim") === (a.durum === "teslim-edildi")) &&
    (!s.marka || a.marka === s.marka) && (!s.yakit || a.yakit === s.yakit) &&
    (!s.vites || a.vites === s.vites) && (!s.fiyat || (a.fiyat !== null && a.fiyat <= Number(s.fiyat))));
  return s.sira ? sonuc.sort(SIRALAMA[s.sira]) : sonuc;
};

/** Süzgeç değişince kartlar yeni yerlerine kayar. Fotoğraf, ilan sayfasındaki ana görselle eşleşir. */
export const AracListesi = ({ araclar }: { araclar: AracKarti[] }) => {
  const [secim, setSecim] = useState(BOS);
  const [gorunen, setGorunen] = useState(araclar);

  const degistir = (yeni: Suzgec) => {
    setSecim(yeni);
    startTransition(() => {
      addTransitionType("suzgec");
      setGorunen(suz(araclar, yeni));
    });
  };

  const fiyatVar = araclar.some((a) => a.fiyat !== null);
  const alanlar: { ad: keyof Suzgec; etiket: string; bos: string; secenekler: [string, string][] }[] = [
    { ad: "durum", etiket: "Durum", bos: "Hepsi", secenekler: [["elde", "Showroom'da"], ["teslim", "Teslim edildi"]] },
    { ad: "marka", etiket: "Marka", bos: "Hepsi", secenekler: benzersiz(araclar.map((a) => a.marka)).map((x) => [x, x]) },
    { ad: "yakit", etiket: "Yakıt", bos: "Hepsi", secenekler: benzersiz(araclar.map((a) => a.yakit)).map((x) => [x, x]) },
    { ad: "vites", etiket: "Vites", bos: "Hepsi", secenekler: benzersiz(araclar.map((a) => a.vites)).map((x) => [x, x]) },
    ...(fiyatVar ? [{ ad: "fiyat" as const, etiket: "En fazla fiyat", bos: "Sınır yok", secenekler: [1000000, 1250000, 1500000, 2000000].map((n): [string, string] => [String(n), fiyatYazisi(n)]) }] : []),
    { ad: "sira", etiket: "Sıralama", bos: "Önerilen", secenekler: [...(fiyatVar ? [["ucuz", "Fiyat, artan"], ["pahali", "Fiyat, azalan"]] as [string, string][] : []), ["km", "Kilometre, artan"], ["yeni", "Model yılı, yeni"]] },
  ];
  const suzuluyor = Object.values(secim).some(Boolean);

  return (
    <div className="liste">
      <div className="suzgec" role="group" aria-label="Araçları süzün">
        {alanlar.map((f) => (
          <label key={f.ad}>
            <span>{f.etiket}</span>
            <select value={secim[f.ad]} onChange={(e) => degistir({ ...secim, [f.ad]: e.target.value })}>
              <option value="">{f.bos}</option>
              {f.secenekler.map(([deger, yazi]) => <option key={deger} value={deger}>{yazi}</option>)}
            </select>
          </label>
        ))}
      </div>
      <div className="liste-ust">
        <p role="status">{gorunen.length} araç gösteriliyor</p>
        {suzuluyor && <button type="button" onClick={() => degistir(BOS)}>Süzgeci temizleyin</button>}
      </div>

      {gorunen.length === 0 && (
        <div className="liste-bos">
          <p>Bu seçime uyan araç yok. Süzgeci gevşetin ya da aradığınızı bize yazın, gelince haber verelim.</p>
          <a className="dugme dugme-kirmizi" href="#istek">Araç isteği bırakın</a>
        </div>
      )}

      <ul className="kartlar">
        {gorunen.map((a) => (
          <ViewTransition key={a.slug} default="none" enter={{ suzgec: "kart-gir", default: "none" }} exit={{ suzgec: "kart-cik", default: "none" }} update={{ suzgec: "kart-kay", default: "none" }}>
            <li>
              <Link href={`/ikinci-el/${a.slug}`} className="kart" transitionTypes={[`ac-${a.slug}`]}>
                <span className="kart-foto">
                  <ViewTransition name={`foto-${a.slug}`} share={{ [`ac-${a.slug}`]: "foto", default: "none" }} default="none">
                    {a.fotolar[0]
                      ? <Image src={a.fotolar[0].gorsel} alt={a.fotolar[0].aciklama} quality={90} placeholder="blur" sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" />
                      : <span className="kart-yok">Fotoğrafı yakında eklenecek</span>}
                  </ViewTransition>
                  <span className={`durum durum-${a.durum}`}>{durumYazisi[a.durum]}</span>
                </span>
                <span className="kart-ad">{a.marka} {a.model}</span>
                <span className="kart-ozet">{a.yil}, {a.ozet}</span>
                <span className="kart-bilgi">
                  <span>{a.km.toLocaleString("tr-TR")} km</span><span>{a.yakit}</span><span>{a.vites}</span>
                </span>
                <strong className="kart-fiyat">{fiyatYazisi(a.fiyat)}</strong>
              </Link>
            </li>
          </ViewTransition>
        ))}
      </ul>
    </div>
  );
};
