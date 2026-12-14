type ArchiveOgProps = {
  eyebrow: string;
  title: string;
  description: string;
  footer: string;
  accent?: string;
};

export function ArchiveOg({ eyebrow, title, description, footer, accent = "#c5322a" }: ArchiveOgProps) {
  const size = title.length > 34 ? 64 : title.length > 20 ? 86 : 118;
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "linear-gradient(142deg, #191816 0%, #080808 58%, #100e0c 100%)",
        padding: "58px 66px",
        color: "#f2efe6",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 62,
              height: 62,
              border: "1px solid rgba(242,239,230,0.35)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 27,
              fontWeight: 900,
              letterSpacing: -2,
            }}
          >
            IL
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 19, fontWeight: 800, letterSpacing: 3 }}>IRON LEGENDS</span>
            <span style={{ marginTop: 5, fontSize: 11, letterSpacing: 4, color: "#93938b" }¶»§q«^