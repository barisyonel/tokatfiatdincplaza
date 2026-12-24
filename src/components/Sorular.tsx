export const Sorular = ({ sorular }: { sorular: readonly { s: string; c: string }[] }) => (
  <div className="sorular">
    {sorular.map(({ s, c }) => (
      <details key={s}>
        <summary>
          <span>{s}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16" /></svg>
        </summary>
        <p>{c}</p>
      </details>
    ))}
  </div>
);
