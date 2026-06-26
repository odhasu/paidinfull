export default function ApplySection() {
  return (
    <section id="apply">
      <div className="step-label">Step 2</div>
      <h2 className="section-head">
        Apply For <span className="accent-mark">PIF</span> Below
      </h2>

      {/* Green placeholder for Typeform */}
      <div className="apply-wrap">
        <div
          className="typeform-embed"
          style={{
            background:
              "linear-gradient(160deg, #1a3d1f, #0f2a14, #1a5c2a)",
            border: "1px solid rgba(37, 199, 90, 0.3)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 400,
            borderRadius: 16,
            padding: 40,
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              background: "var(--pif-cta)",
              marginBottom: 20,
              opacity: 0.8,
            }}
          />
          <div
            style={{
              fontWeight: 700,
              color: "#57E07F",
              fontSize: 18,
              marginBottom: 8,
            }}
          >
            Application Form
          </div>
          <small style={{ fontWeight: 500, fontSize: 13, color: "#6b9c75" }}>
            Typeform application embeds here
          </small>
        </div>
      </div>

      {/* Avatars / stats */}
      <div className="avatars">
        <div
          className="reps-img"
          style={{
            background:
              "linear-gradient(135deg, #25C75A, #57E07F)",
            borderRadius: 12,
            height: 40,
            maxWidth: 210,
            width: "100%",
            margin: "0 auto",
            opacity: 0.6,
          }}
        />
        <div>100+ Sales Reps Trained And Placed On Offers</div>
      </div>
    </section>
  );
}
