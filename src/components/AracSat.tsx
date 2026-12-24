"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PARCALAR } from "@/data/arac-tipleri";
import { whatsappLinki } from "@/data/isletme";
import { BoyaIsaretle, type Isaretler } from "./BoyaIsaretle";
import { DURUM } from "./BoyaSemasi";

export type TakasSecenegi = { slug: string; ad: string };

const YILLAR = Array.from({ length: 33 }, (_, i) => String(2027 - i));
const bos = { is: "Satmak", hedef: "", model: "", yil: "", km: "", yakit: "", vites: "", boya: "", tramer: "", beklenti: "" };
type Form = typeof bos;
const SECIMLER = [
  { ad: "yakit", etiket: "Yakıt", secenekler: ["Benzin", "Dizel", "Hibrit", "LPG", "Elektrik"] },
  { ad: "vites", etiket: "Vites", secenekler: ["Otomatik", "Manuel"] },
] as const;
const PARCADA_VAR = "Şemada işaretledim";
const BOYA = ["Boyasız, değişensiz", PARCADA_VAR, "Bilmiyorum"];
const binlik = (s: string) => s && Number(s).toLocaleString("tr-TR");
const rakam = (s: string, uzunluk: number) => s.replace(/\D/g, "").slice(0, uzunluk);

const boyaYaz = (f: Form, isaretler: Isaretler) => {
  if (f.boya !== PARCADA_VAR) return f.boya;
  return (["boyali", "lokal", "degisen"] as const)
    .map((d) => [DURUM[d], PARCALAR.filter((p) => isaretler[p] === d)] as const)
    .filter(([, l]) => l.length).map(([ad, l]) => `${ad} (${l.join(", ")})`).join("; ");
};

/** Satılacak ya da takas edilecek aracı WhatsApp mesajına çevirir. Hiçbir bilgi sunucuya gitmez. */
export const AracSat = ({ takasSecenekleri }: { takasSecenekleri: TakasSecenegi[] }) => {
  const [f, setF] = useState<Form>(bos);
  const [isaretler, setIsaretler] = useState<Isaretler>({});
  const [hata, setHata] = useState("");
  const modelAlani = useRef<HTMLInputElement>(null);
  const yaz = (yeni: Partial<Form>) => { setHata(""); setF((once) => ({ ...once, ...yeni })); };

  // İlan sayfasından ?takas=slug ile gelindiyse araç seçili açılır. Yalnızca listedeki araçlar kabul edilir.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("takas");
    const arac = takasSecenekleri.find((t) => t.slug === slug);
    if (arac) setF((once) => ({ ...once, is: "Takas etmek", hedef: arac.ad }));
  }, [takasSecenekleri]);

  const takas = f.is === "Takas etmek";
  const satirlar = [
    ["Araç", [f.yil, f.model.trim()].filter(Boolean).join(" ")],
    ["Kilometre", f.km && `${binlik(f.km)} km`],
    ["Yakıt ve vites", [f.yakit, f.vites].filter(Boolean).join(", ")],
    ["Boya ve değişen", boyaYaz(f, isaretler)],
    ["Tramer", f.tramer && `${binlik(f.tramer)} TL`],
    ["Beklediğim fiyat", f.beklenti && `${binlik(f.beklenti)} TL`],
    ["Almak istediğim", takas ? f.hedef : ""],
  ].filter(([, d]) => d).map(([k, d]) => `${k}: ${d}`);
  const mesaj = [takas ? "Merhaba, aracımı takas etmek istiyorum." : "Merhaba, aracımı satmak istiyorum.", ...satirlar].join("\n");

  const gonder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.model.trim()) {
      setHata("Aracınızın marka ve modelini yazın.");
      return modelAlani.current?.focus();
    }
    window.open(whatsappLinki(mesaj), "_blank", "noopener,noreferrer");
  };

  return (
    <form className="istek sat" onSubmit={gonder} noValidate>
      <div className="istek-alanlar">
        <fieldset className="sat-is">
          <legend className="gizli">Ne yapmak istiyorsunuz?</legend>
          {["Satmak", "Takas etmek"].map((s) => (
            <label key={s}>
              <input type="radio" name="is" checked={f.is === s} onChange={() => yaz({ is: s })} />
              <span>{s} istiyorum</span>
            </label>
          ))}
        </fieldset>
        {takas && (
          <label className="alan"><span>Hangi araçla?</span>
            <select value={f.hedef} onChange={(e) => yaz({ hedef: e.target.value })}>
              <option value="">Henüz seçmedim</option>
              {takasSecenekleri.map((t) => <option key={t.slug}>{t.ad}</option>)}
            </select>
          </label>
        )}
        <div className="sat-uclu">
          <label className="alan"><span>Aracınızın marka ve modeli</span>
            <input ref={modelAlani} type="text" value={f.model} maxLength={60} placeholder="Fiat Egea 1.3 Multijet" aria-invalid={!!hata} aria-describedby="sat-hata" onChange={(e) => yaz({ model: e.target.value })} />
          </label>
          <label className="alan"><span>Yıl</span>
            <select value={f.yil} onChange={(e) => yaz({ yil: e.target.value })}>
              <option value="">Seçin</option>
              {YILLAR.map((y) => <option key={y}>{y}</option>)}
            </select>
          </label>
          <label className="alan"><span>Kilometre</span>
            <input type="text" inputMode="numeric" placeholder="85.000" value={binlik(f.km)} onChange={(e) => yaz({ km: rakam(e.target.value, 7) })} />
          </label>
        </div>
        <div className="sat-ikili">
          {SECIMLER.map((g) => (
            <fieldset key={g.ad}>
              <legend>{g.etiket}</legend>
              <div className="markalar">
                {g.secenekler.map((s) => (
                  <label key={s}><input type="radio" name={`sat-${g.ad}`} checked={f[g.ad] === s} onChange={() => yaz({ [g.ad]: s })} /><span>{s}</span></label>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
        <fieldset>
          <legend>Boya ve değişen</legend>
          <div className="markalar">
            {BOYA.map((s) => (
              <label key={s}>
                <input type="radio" name="sat-boya" checked={f.boya === s} onChange={() => { yaz({ boya: s }); if (s !== PARCADA_VAR) setIsaretler({}); }} />
                <span>{s === PARCADA_VAR ? "Var, işaretleyeyim" : s}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <BoyaIsaretle isaretler={isaretler} degistir={(i) => { setIsaretler(i); yaz({ boya: Object.keys(i).length ? PARCADA_VAR : "" }); }} />
        <div className="sat-ikili">
          <label className="alan"><span>Tramer tutarı (TL)</span>
            <input type="text" inputMode="numeric" placeholder="Biliyorsanız" value={binlik(f.tramer)} onChange={(e) => yaz({ tramer: rakam(e.target.value, 9) })} />
          </label>
          <label className="alan"><span>Beklediğiniz fiyat (TL)</span>
            <input type="text" inputMode="numeric" placeholder="İsterseniz yazın" value={binlik(f.beklenti)} onChange={(e) => yaz({ beklenti: rakam(e.target.value, 9) })} />
          </label>
        </div>
      </div>
      <div className="istek-mesaj">
        <h3>Gidecek mesaj</h3>
        <p aria-live="polite">{mesaj}</p>
        <p id="sat-hata" role="alert" className="sat-hata">{hata}</p>
        <button type="submit" className="dugme dugme-kirmizi">WhatsApp&apos;ta aç</button>
        <small>Sohbet açılınca aracın fotoğraflarını da ekleyin. Bu sitede hiçbir bilgi saklanmaz. <Link href="/kurumsal/kvkk-aydinlatma-metni">Aydınlatma metni</Link></small>
      </div>
    </form>
  );
};
