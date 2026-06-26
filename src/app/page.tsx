import HeroSection from "@/components/HeroSection";
import ApplySection from "@/components/ApplySection";
import InterviewSection from "@/components/InterviewSection";
import ProofWall from "@/components/ProofWall";
import FooterSection from "@/components/FooterSection";

export default function Home() {
  return (
    <>
      {/* Subtle green glow at top */}
      <div className="atmosphere" aria-hidden="true" />

      <main className="page">
        {/* ===== Header / Logo ===== */}
        <header className="nav">
          <div
            style={{
              fontWeight: 800,
              fontSize: 24,
              color: "var(--pif-accent-deep)",
              lineHeight: 1,
            }}
          >
            Paid In Full
          </div>
        </header>

        {/* ===== Hero ===== */}
        <HeroSection />

        {/* ===== Apply / Typeform ===== */}
        <ApplySection />

        {/* ===== Student Interviews ===== */}
        <InterviewSection />

        {/* CTA #1 */}
        <div className="cta-row">
          <a href="#apply" className="cta">
            Apply Now
          </a>
        </div>

        {/* ===== Social Proof Wall ===== */}
        <ProofWall />

        {/* CTA #2 */}
        <div className="cta-row">
          <a href="#apply" className="cta">
            Apply Now
          </a>
        </div>

        {/* ===== Footer ===== */}
        <FooterSection />
      </main>
    </>
  );
}
