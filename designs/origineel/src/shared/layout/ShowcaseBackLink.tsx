/**
 * Zwevende knop "Alle ontwerpen" die alleen op de gedeelde demo-site verschijnt
 * (waar NEXT_PUBLIC_SHOWCASE_HOME is gezet). Op de echte site rendert dit niets.
 * Bewust een gewone <a>: het startoverzicht is een aparte pagina buiten deze app.
 */
export function ShowcaseBackLink() {
  const home = process.env.NEXT_PUBLIC_SHOWCASE_HOME;
  if (!home) return null;
  return (
    <a
      href={home}
      style={{
        position: "fixed",
        left: 16,
        bottom: 16,
        zIndex: 2147483647,
        padding: "10px 16px",
        borderRadius: 9999,
        background: "#17110f",
        color: "#fff",
        font: "600 14px/1 system-ui, sans-serif",
        textDecoration: "none",
        boxShadow: "0 4px 14px rgb(0 0 0 / 0.35)",
      }}
    >
      ← Alle ontwerpen
    </a>
  );
}
