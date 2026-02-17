export default function Works() {
  const projects = [
    {
      title: "Driver Fatigue Detection System",
      desc: "AI system that detects driver drowsiness using OpenCV and alerts in real time.",
      link: "https://drive.google.com/drive/folders/12vUkwvdBkA3YwDmlqXwBWGCN-NI4eKEf?usp=drive_link"
    },
    {
      title: "Personal Portfolio Website",
      desc: "React + Vite portfolio showcasing my skills and projects.",
      link: "https://drive.google.com/"
    },
    {
      title: "UI/UX Design Projects",
      desc: "Mobile app UI designs created in Figma.",
      link: "https://drive.google.com/"
    }
  ];

  return (
    <div style={{ padding: "40px" }}>
      <h2>My Works</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
        gap: "20px",
        marginTop: "20px"
      }}>
        {projects.map((p, i) => (
          <div key={i} style={{
            padding: "20px",
            background: "#f5f7ff",
            borderRadius: "12px",
            boxShadow: "0 10px 20px rgba(0,0,0,0.05)"
          }}>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>

            <a
              href={p.link}
              target="_blank"
              style={{
                display: "inline-block",
                marginTop: "10px",
                padding: "8px 15px",
                background: "#4169ff",
                color: "white",
                borderRadius: "6px",
                textDecoration: "none",
                fontSize: "14px"
              }}
            >
              View Proof →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
