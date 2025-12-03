import React from "react";
import img1 from "../assets/innovation1.png"; 
import img2 from "../assets/innovation2.png"; 
import img3 from "../assets/innovation3.png"; 

const InnovationSection = () => {
  const sections = [
    {
      title: "EcoPro – A Patented Innovation",
      barText: "Transforms industrial waste and plastic waste into high-performance, eco-friendly materials.",
      bullets: [
        "Environmental Responsibility: Made of 100% waste converting hazardous byproducts into valuable resources.",
        "Reduced Cost: Cost-effective alternative to market conventional products.",
        "Enhanced Durability: Superior performance, strength & longevity.",
        "Community Impact: Reduces environmental burden and supports employment opportunities."
      ],
      image: img3,
      reverse: false,
      imageHeight: "460px",   // custom image height
    },
    {
      title: "Engineered For Superior Structural Performance",
      barText: "Advanced composite technology replacing wood, cement & steel in many applications.",
      bullets: [
        "High load-bearing capacity suitable for infrastructure.",
        "Weather-proof, fire-resistant & long-lasting.",
        "Termite, rust and corrosion proof design.",
        "Ideal for construction, furniture & industrial applications."
      ],
      image: img2,
      reverse: true,
      imageHeight: "380px",
    },
    {
      title: "Accelerating a Green Circular Economy",
      barText: "Turning waste into products that reduce landfill burden & protect the environment.",
      bullets: [
        "Supports sustainable smart city & infrastructure initiatives.",
        "Reduces carbon footprint at scale.",
        "Solves industry waste-management challenges.",
        "Contributes to long-term environmental conservation."
      ],
      image: img1,
      reverse: false,
      imageHeight: "350px",
    },
  ];

  const styles = {
    section: { padding: "4.5rem 0" },
    container: { width: "100%", maxWidth: "1250px", margin: "0 auto", padding: "0 1.5rem" },

    block: {
      marginBottom: "4.5rem",  // GAP BETWEEN SECTIONS
    },

    grid: (reverse) => ({
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "3.5rem", // more space between columns
      alignItems: "center",
      flexDirection: reverse ? "row-reverse" : "row",
    }),

    card: {
      background: "#ffffff",
      borderRadius: "16px",
      padding: "2rem",
      boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
      border: "1px solid #e5e7eb",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
    },

    imageWrapper: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },

    image: (height) => ({
      width: "100%",
      maxWidth: "480px",
      height,
      objectFit: "contain",
      borderRadius: "16px",
    }),

    bar: {
      background: "#116530",
      color: "#fff",
      padding: "0.7rem 1rem",
      fontWeight: 600,
      fontSize: "1rem",
      borderRadius: "6px",
      marginBottom: "1rem",
    },

    bulletItem: {
      margin: "0.5rem 0",
      fontSize: "1rem",
      lineHeight: "1.55",
      color: "#374151",
    },
  };

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        {sections.map((sec, index) => (
          <div key={index} style={styles.block}>
            <div style={styles.grid(sec.reverse)}>

              {!sec.reverse && (
                <div style={styles.card}>
                  <h2 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "1.2rem" }}>{sec.title}</h2>
                  <div style={styles.bar}>{sec.barText}</div>
                  <ul style={{ paddingLeft: "1rem" }}>
                    {sec.bullets.map((b, i) => (
                      <li key={i} style={styles.bulletItem}>{b}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div style={styles.imageWrapper}>
                <img src={sec.image} alt={sec.title} style={styles.image(sec.imageHeight)} />
              </div>

              {sec.reverse && (
                <div style={styles.card}>
                  <h2 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "1.2rem" }}>{sec.title}</h2>
                  <div style={styles.bar}>{sec.barText}</div>
                  <ul style={{ paddingLeft: "1rem" }}>
                    {sec.bullets.map((b, i) => (
                      <li key={i} style={styles.bulletItem}>{b}</li>
                    ))}
                  </ul>
                </div>
              )}

            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default InnovationSection;
