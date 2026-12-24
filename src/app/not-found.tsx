import Link from "next/link";

export default function Bulunamadi() {
  return (
    <main id="icerik" className="ikinciel bulunamadi">
      <h1>Bu sayfa yok</h1>
      <p>Aradığınız araç kaldırılmış veya adres yanlış yazılmış olabilir.</p>
      <Link className="dugme dugme-kirmizi" href="/ikinci-el">Araçlara dönün</Link>
    </main>
  );
}
