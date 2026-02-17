export default function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "MySQL",
    "Python",
    "Machine Learning",
    "OpenCV",
    "Figma (UI/UX)"
  ];

  return (
    <div style={{ padding: "40px" }}>
      <h2>My Skills</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))",
        gap: "15px",
        marginTop: "20px"
      }}>
        {skills.map((skill, i) => (
          <div key={i} style={{
            padding: "12px",
            background: "#4169ff",
            color: "white",
            borderRadius: "8px",
            textAlign: "center"
          }}>
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
}
