"use client";

import { useState } from "react";
import { isletme } from "@/data/isletme";

/** Harita, ziyaretçi istemeden Google'dan yüklenmez; böylece izinsiz çerez bırakılmaz. */
export const Harita = () => {
  const [acik, setAcik] = useState(false);
  if (acik) return <iframe className="harita" src={isletme.haritaGomulu} title="Dinç Plaza'nın haritadaki yeri" referrerPolicy="no-referrer-when-downgrade" />;
  return (
    <div className="harita harita-kapali">
      <p>Harita Google&apos;dan yüklenir ve Google çerez kullanabilir.</p>
      <button type="button" className="s-dugme" onClick={() => setAcik(true)}>Haritayı göster</button>
    </div>
  );
};
