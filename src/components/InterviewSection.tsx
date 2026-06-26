const VIDEOS = [
  {
    id: "eigS4YGosOs",
    title: "How This 18 Year Old Makes $500/Day In HTS",
    highlight: "18 Year Old",
  },
  {
    id: "oijqSykQvk0",
    title: "How He Makes $4k/Week In HTS",
    highlight: "$4k/Week",
  },
  {
    id: "vAUx_UkNP2g",
    title: "How He Went From D2D To $600/Day In HTS",
    highlight: "$600/Day",
  },
  {
    id: "j4FBCuKlDBM",
    title: "How He Made $100k As An Appointment Setter",
    highlight: "$100k",
  },
  {
    id: "mNbYqzOOGuE",
    title: "How Davis Makes $2k+ Per Week",
    highlight: "Makes $2k+",
  },
  {
    id: "inIT0Q1TAto",
    title: "Meet Stef Who Is Hitting $700 Days As A Setter",
    highlight: "$700 Days",
  },
  {
    id: "EqSfdyi9B6U",
    title:
      "Jaden Went From Failing Complicated Business Models To Printing $6k/Month As A Setter",
    highlight: "Printing $6k/Month",
  },
];

function VideoCard({
  title,
  highlight,
}: {
  title: string;
  highlight: string;
}) {
  // Split title around the highlight phrase
  const parts = title.split(highlight);

  return (
    <div className="vcard">
      <h3>
        {parts[0]}
        <span className="g">{highlight}</span>
        {parts[1]}
      </h3>

      {/* Green placeholder — .video-embed sets the 16:9 aspect ratio box */}
      <div className="video-embed">
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background:
              "linear-gradient(135deg, #1a3d1f 0%, #0f2a14 40%, #1a5c2a 70%, #1a4d2a 100%)",
            border: "1px solid rgba(37, 199, 90, 0.25)",
            borderRadius: 10,
          }}
        >
          {/* Play button */}
          <div
            style={{
              width: 68,
              height: 48,
              borderRadius: 14,
              background: "rgba(18, 18, 18, 0.80)",
              position: "relative",
            }}
          >
            <span
              style={{
                position: "absolute",
                top: "50%",
                left: "54%",
                transform: "translate(-50%, -50%)",
                borderStyle: "solid",
                borderWidth: "10px 0 10px 17px",
                borderColor: "transparent transparent transparent #fff",
                display: "block",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function InterviewSection() {
  return (
    <section className="interviews">
      <h2 className="section-head">
        Check Out Our <span className="accent-mark">Student</span> Interviews:
      </h2>
      <br />

      {VIDEOS.map((video) => (
        <VideoCard
          key={video.id}
          title={video.title}
          highlight={video.highlight}
        />
      ))}
    </section>
  );
}
