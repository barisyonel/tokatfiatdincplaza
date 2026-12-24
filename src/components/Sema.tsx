/** Yalnızca projedeki sabit verilerden JSON-LD basar; "<" kaçırıldığı için etiket kapatılamaz. */
export const Sema = ({ veri }: { veri: object[] }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": veri }).replace(/</g, "\\u003c") }}
  />
);
