"use client";

import { useState } from "react";

/** Telefonda paylaşım menüsünü açar, desteklenmiyorsa bağlantıyı kopyalar. */
export const Paylas = ({ baslik }: { baslik: string }) => {
  const [mesaj, setMesaj] = useState("");
  const paylas = async () => {
    try {
      if (navigator.share) return await navigator.share({ title: baslik, url: location.href });
      await navigator.clipboard.writeText(location.href);
      setMesaj("Bağlantı kopyalandı.");
    } catch (e) {
      if ((e as Error).name !== "AbortError") setMesaj("Kopyalanamadı. Adresi tarayıcı çubuğundan alabilirsiniz.");
    }
  };
  return (
    <div className="paylas">
      <button type="button" onClick={paylas}>İlanı paylaşın</button>
      <span role="status">{mesaj}</span>
    </div>
  );
};
