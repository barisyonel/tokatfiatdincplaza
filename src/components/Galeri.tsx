"use client";

import Image from "next/image";
import { useRef, useState, ViewTransition } from "react";
import type { Foto } from "@/data/arac-tipleri";

/** İlan fotoğrafları: küçük resimler, ileri geri düğmeleri, klavye okları ve büyütme. */
export const Galeri = ({ fotolar, ad, slug }: { fotolar: Foto[]; ad: string; slug: string }) => {
  const [sira, setSira] = useState(0);
  const pencere = useRef<HTMLDialogElement>(null);
  const foto = fotolar[sira];
  const git = (yon: 1 | -1) => setSira((s) => (s + yon + fotolar.length) % fotolar.length);
  const tus = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") git(1);
    if (e.key === "ArrowLeft") git(-1);
  };

  const oklar = fotolar.length > 1 && (
    <>
      <button type="button" className="g-ok g-geri" onClick={() => git(-1)} aria-label="Önceki fotoğraf"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8" /></svg></button>
      <button type="button" className="g-ok g-ileri" onClick={() => git(1)} aria-label="Sonraki fotoğraf"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8" /></svg></button>
    </>
  );

  return (
    <section className="galeri" aria-label={`${ad} fotoğrafları`} onKeyDown={tus}>
      <div className="g-ana">
        <ViewTransition name={`foto-${slug}`} share={{ [`ac-${slug}`]: "foto", default: "none" }} default="none">
        <button type="button" className="g-buyut" onClick={() => pencere.current?.showModal()} aria-label="Fotoğrafı büyüt">
          <Image key={sira} src={foto.gorsel} alt={foto.aciklama} fill preload={sira === 0} quality={90} placeholder="blur" sizes="(max-width: 900px) 100vw, 62vw" />
        </button>
        </ViewTransition>
        {oklar}
        <p className="g-sayac" hidden={fotolar.length < 2} aria-live="polite">{sira + 1} / {fotolar.length} <span className="gizli">{foto.aciklama}</span></p>
      </div>
      {fotolar.length > 1 && <ul className="g-kucukler">
        {fotolar.map((f, i) => (
          <li key={f.aciklama}>
            <button type="button" onClick={() => setSira(i)} aria-label={`${i + 1}. fotoğraf: ${f.aciklama}`} aria-pressed={i === sira}>
              <Image src={f.gorsel} alt="" quality={90} placeholder="blur" sizes="(max-width: 900px) 33vw, 22vw" />
            </button>
          </li>
        ))}
      </ul>}
      <dialog ref={pencere} className="g-pencere" aria-label={`${ad}, büyük fotoğraf`} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
        <Image src={foto.gorsel} alt={foto.aciklama} quality={90} sizes="100vw" />
        {oklar}
        <button type="button" className="g-kapat" onClick={() => pencere.current?.close()}>Kapat</button>
      </dialog>
    </section>
  );
};
