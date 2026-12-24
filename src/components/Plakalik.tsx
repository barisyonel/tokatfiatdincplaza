/** Galerinin araçlara taktığı siyah plakalık. */
export const Plakalik = ({ ust, alt }: { ust: string; alt: string }) => (
  <span className="plakalik">
    <strong>{ust}</strong>{" "}
    <span>{alt}</span>
  </span>
);
