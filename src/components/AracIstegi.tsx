"use client";

import Link from "next/link";
import { useState } from "react";
import { whatsappLinki } from "@/data/isletme";

const gruplar = [
  { ad: "Tür", secenekler: ["Sedan", "Hatchback", "SUV", "Hafif ticari", "Motosiklet"] },
  { ad: "Yakıt", secenekler: ["Benzin", "Dizel", "Hibrit", "Elektrik", "LPG"] },
  { ad: "Vites", secenekler: ["Otomatik", "Manuel"] },
] as const;

/** Aranan aracı WhatsApp mesajına çevirir. Hiçbir bilgi sunucuya gitmez. */
export const AracIstegi = () => {
  const [secim, setSecim] = useState<Record<string, string>>({});
  const [model, setModel] = useState("");
  const [butce, setButce] = useState("");

  const satirlar = [
    ...gruplar.map((g) => secim[g.ad] && `${g.ad}: ${secim[g.ad]}`),
    model.trim() && `Marka ve model: ${model.trim()}`,
    butce && `Bütçe: ${Number(butce).toLocaleString("tr-TR")} TL`,
  ].filter(Boolean);
  const mesaj = ["Merhaba, ikinci el araç arıyorum.", ...satirlar].join("\n");

  const gonder = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(whatsappLinki(mesaj), "_blank", "noopener,noreferrer");
  };

  return (
    <form className="istek" onSubmit={gonder}>
      <div className="istek-alanlar">
        {gruplar.map((g) => (
          <fieldset key={g.ad}>
            <legend>{g.ad}</legend>
            <div className="markalar">
              {["Fark etmez", ...g.secenekler].map((s) => {
                const deger = s === "Fark etmez" ? "" : s;
                return (
                  <label key={s}>
                    <input type="radio" name={g.ad} checked={(secim[g.ad] ?? "") === deger} onChange={() => setSecim({ ...secim, [g.ad]: deger })} />
                    <span>{s}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
        <div className="istek-ikili">
          <label className="alan"><span>Marka ve model</span>
            <input type="text" value={model} maxLength={60} placeholder="Egea, 3008, Corsa" onChange={(e) => setModel(e.target.value)} />
          </label>
          <label className="alan"><span>En fazla bütçe (TL)</span>
            <input
              type="text" inputMode="numeric" placeholder="1.200.000"
              value={butce && Number(butce).toLocaleString("tr-TR")}
              onChange={(e) => setButce(e.target.value.replace(/\D/g, "").slice(0, 9))}
            />
          </label>
        </div>
      </div>
      <div className="istek-mesaj">
        <h3>Gidecek mesaj</h3>
        <p aria-live="polite">{mesaj}</p>
        <button type="submit" className="dugme dugme-kirmizi">WhatsApp&apos;ta aç</button>
        <small>Bu sitede hiçbir bilgi saklanmaz. <Link href="/kurumsal/kvkk-aydinlatma-metni">Aydınlatma metni</Link></small>
      </div>
    </form>
  );
};
