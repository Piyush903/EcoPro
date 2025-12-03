import React from "react";
import { FaTint, FaBug, FaSun, FaSnowflake } from "react-icons/fa";
import { GiBrickWall, GiEarthAmerica } from "react-icons/gi";

const Characteristics = () => {
  const items = [
    { title: "Moisture Resistant", icon: <FaTint size={50} /> },
    { title: "Termite Resistant", icon: <FaBug size={50} /> },
    { title: "Abrasion Resistant", icon: <GiBrickWall size={60} /> },
    { title: "UV Resistant", icon: <FaSun size={50} /> },
    { title: "Frost Resistant", icon: <FaSnowflake size={50} /> },
    { title: "Eco Friendly", icon: <GiEarthAmerica size={55} /> },
  ];

  const styles = {
    section: { padding: "4rem 0", textAlign: "center" },
    container: { width: "100%", maxWidth: "1100px", margin: "0 auto", padding: "0 1.5rem" },

    // Eyebrow small green text
    eyebrow: {
      textTransform: "uppercase",
      fontSize: "0.78rem",
      letterSpacing: "0.18em",
      color: "#116530",
      fontWeight: 600,
      marginBottom: "0.3rem",
    },

    // Main Title
    title: {
      fontSize: "1.9rem",
      fontWeight: 800,
      marginBottom: "0.6rem",
      color: "#000",
    },

    // Subtitle text
    subtitle: {
      fontSize: "1rem",
      color: "#4b5563",
      maxWidth: "32rem",
      margin: "0 auto 2rem",
    },

    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "2rem",
      marginTop: "2.2rem",
    },

    card: {
      background: "#ffffff",
      border: "1px solid #e5e7eb",
      borderRadius: "16px",
      padding: "2.3rem 1.3rem",
      boxShadow: "0 10px 25px rgba(0,0,0,0.07)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
    },

    cardHover: {
      transform: "translateY(-6px)",
      boxShadow: "0 16px 32px rgba(0,0,0,0.12)",
    },

    icon: { color: "#116530", marginBottom: "1rem" },
    name: { fontSize: "1.05rem", fontWeight: 700, color: "#116530", marginTop: "0.5rem" },
  };

  return (
    <section style={styles.section}>
      <div style={styles.container}>

        <div style={styles.eyebrow}>Our Characteristics</div>
        <h2 style={styles.title}>Built for performance and sustainability</h2>
        <p style={styles.subtitle}>
          EcoPro materials are engineered to withstand extreme conditions while reducing environmental impact.
        </p>

        <div style={styles.grid}>
          {items.map((item, index) => (
            <div
              key={index}
              style={styles.card}
              onMouseEnter={(e) => Object.assign(e.currentTarget.style, styles.cardHover)}
              onMouseLeave={(e) => Object.assign(e.currentTarget.style, styles.card)}
            >
              <div style={styles.icon}>{item.icon}</div>
              <div style={styles.name}>{item.title}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Characteristics;
