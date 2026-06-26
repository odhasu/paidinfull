// Empty placeholder cards — no actual testimonial images per user request
const PLACEHOLDER_CARDS = Array.from({ length: 12 }, (_, i) => i);

function PlaceholderCard() {
  return (
    <div className="proof-card" style={{ background: "var(--card-dark)" }}>
      <div
        style={{
          width: "100%",
          aspectRatio: "4 / 3",
          background:
            "linear-gradient(135deg, #1e1e24 0%, #242429 50%, #1e1e24 100%)",
          border: "1px solid rgba(255,255,255,0.04)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            color: "rgba(255,255,255,0.12)",
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          Student win
        </span>
      </div>
    </div>
  );
}

export default function ProofWall() {
  return (
    <section className="proof">
      <h2 className="section-head">
        Real Students,{" "}
        <span className="accent-mark">Real Results</span>
      </h2>
      <div className="proof-grid">
        {PLACEHOLDER_CARDS.map((i) => (
          <PlaceholderCard key={i} />
        ))}
      </div>
    </section>
  );
}
