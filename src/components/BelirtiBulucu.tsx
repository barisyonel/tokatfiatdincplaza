"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { aciliyetYazisi, belirtiGruplari, type Belirti } from "@/data/belirtiler";
import { isletme } from "@/data/isletme";

/** Randevu formu bu olayı dinler ve belirtiyi şikâyet alanına yazar. */
export const BELIRTI_OLAYI = "belirti-secildi";

/** Bütün sonuçlar sayfada hazır durur, yalnızca seçilen görünür: arama motoru hepsini okuyabilir. */
export const BelirtiBulucu = ({ hizmetAdlari }: { hizmetAdlari: Record<string, string> }) => {
  const [grup, setGrup] = useState(0);
  const [sira, setSira] = useState(0);

  // Ana sayfadan ?belirti=ses gibi gelindiyse o başlık açılır; listede olmayan değer yok sayılır.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("belirti");
    const i = belirtiGruplari.findIndex((g) => g.slug === slug);
    if (i > 0) setGrup(i);
  }, []);

  return (
    <div className="belirti">
      <fieldset className="b-gruplar">
        <legend>Sorun daha çok hangisine benziyor?</legend>
        {belirtiGruplari.map((g, i) => (
          <label key={g.ad}>
            <input type="radio" name="belirti-grubu" checked={i === grup} onChange={() => { setGrup(i); setSira(0); }} />
            <span>{g.ad}</span>
          </label>
        ))}
      </fieldset>
      <fieldset className="b-liste">
        <legend className="gizli">{belirtiGruplari[grup].ad}: size uyanı seçin</legend>
        {belirtiGruplari[grup].belirtiler.map((b, i) => (
          <label key={b.ad}>
            <input type="radio" name="belirti" checked={i === sira} onChange={() => setSira(i)} />
            <span>{b.ad}</span>
          </label>
        ))}
      </fieldset>
      <div className="b-sonuclar" aria-live="polite">
        {belirtiGruplari.map((g, gi) => g.belirtiler.map((b, bi) => (
          <Sonuc key={b.ad} b={b} hizmet={hizmetAdlari[b.hizmet]} gizli={gi !== grup || bi !== sira} />
        )))}
      </div>
    </div>
  );
};

const Sonuc = ({ b, hizmet, gizli }: { b: Belirti; hizmet: string; gizli: boolean }) => {
  const acil = b.aciliyet === "dur";
  return (
    <article className={`b-sonuc b-${b.aciliyet}`} hidden={gizli}>
      <p className="b-aciliyet">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {acil ? <path d="M12 3 2 21h20L12 3Zm0 6.5v5m0 2.8v.2" /> : <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4.5V12l3 2" />}
        </svg>
        {aciliyetYazisi[b.aciliyet]}
      </p>
      <div className="b-govde">
        <h3>{b.ad}</h3>
        <p>{b.simdi}</p>
        <h4>Serviste ilk bakacağımız yerler</h4>
        <ul>{b.bakilacak.map((x) => <li key={x}>{x}</li>)}</ul>
        <div className="b-dugmeler">
          {acil && <a className="s-dugme" href={isletme.sabitTelefon.link}>Servisi arayın</a>}
          <a
            className={acil ? "b-ikinci" : "s-dugme"}
            href="#randevu"
            onClick={() => window.dispatchEvent(new CustomEvent(BELIRTI_OLAYI, { detail: b.ad }))}
          >
            Bununla randevu isteyin
          </a>
          <Link className="b-ikinci" href={`/servis/${b.hizmet}`}>{hizmet} sayfası</Link>
        </div>
      </div>
    </article>
  );
};
