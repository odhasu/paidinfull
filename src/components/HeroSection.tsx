import { ChevronDoubleDownIcon, PlayIcon } from "./icons";

export default function HeroSection() {
  return (
    <section className="hero">
      {/* Eyebrow */}
      <div className="eyebrow">
        <span className="chev">
          <ChevronDoubleDownIcon />
        </span>
        <span className="etext">Aspiring High Ticket Sales Reps In 2026</span>
        <span className="chev">
          <ChevronDoubleDownIcon />
        </span>
      </div>

      {/* Headline */}
      <h1 className="headline">
        See The Exact AI System That 500+ Students Have Used To Land{" "}
        <span className="accent-mark">$8k–$15k/Mo</span> Remote Sales Roles
      </h1>
      <p className="sub">
        …And How I&apos;ve Helped Hundreds Of Beginners Land Unicorn Offers
      </p>

      {/* Green placeholder for video */}
      <div className="hero-media">
        <div
          className="media-ph"
          style={{
            background:
              "linear-gradient(160deg, #1a3d1f, #0f2a14, #1a5c2a)",
            border: "1px solid rgba(37, 199, 90, 0.3)",
          }}
        >
          <div className="media-ph-inner">
            <div
              className="play"
              style={{
                width: 66,
                height: 66,
                borderRadius: "50%",
                background: "var(--pif-cta)",
                position: "relative",
                boxShadow: "var(--pif-shadow-cta)",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  left: "55%",
                  top: "50%",
                  transform: "translate(-50%, -50%)",
                  borderStyle: "solid",
                  borderWidth: "12px 0 12px 20px",
                  borderColor: "transparent transparent transparent #fff",
                  display: "block",
                }}
              />
            </div>
            <div
              style={{
                fontWeight: 700,
                color: "#57E07F",
                fontSize: 18,
              }}
            >
              See The AI System In Action
            </div>
            <small style={{ fontWeight: 500, fontSize: 12, color: "#6b9c75" }}>
              Free training reveals the exact system
            </small>
          </div>
        </div>
      </div>
    </section>
  );
}
