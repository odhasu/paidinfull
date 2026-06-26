export default function FooterSection() {
  return (
    <footer>
      {/* Logo as text */}
      <div
        style={{
          fontWeight: 800,
          fontSize: 22,
          color: "var(--pif-accent-deep)",
          marginBottom: 14,
        }}
      >
        Paid In Full
      </div>
      <div className="fcopy">
        Paid In Full – Copyright © 2025.
        <br />
        All rights reserved.
        <br />
        <a href="/terms-of-use/">Terms of Service</a> |{" "}
        <a href="/privacy-policy/">Privacy Policy</a>
      </div>
    </footer>
  );
}
