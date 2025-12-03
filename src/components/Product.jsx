import React from "react";
import product1 from "../assets/product1.jpg";
import product2 from "../assets/product2.jpg";
import product3 from "../assets/product3.png";
import product4 from "../assets/product4.png";
import product5 from "../assets/product5.jpg"

const Products = () => {
  const styles = {
    section: { padding: "3.5rem 0" },
    container: { width: "100%", maxWidth: "1080px", margin: "0 auto", padding: "0 1.5rem" },

    sectionHeader: { textAlign: "center", marginBottom: "2.5rem" },
    sectionEyebrow: {
      textTransform: "uppercase",
      fontSize: "0.78rem",
      letterSpacing: "0.18em",
      color: "#116530",
      fontWeight: 600,
      marginBottom: "0.3rem",
    },
    sectionTitle: { fontSize: "1.7rem", fontWeight: 700, margin: "0 0 0.5rem" },
    sectionSubtitle: {
      fontSize: "0.96rem",
      color: "#4b5563",
      maxWidth: "30rem",
      margin: "0.2rem auto 0",
    },

    marqueeWrapper: {
      overflow: "hidden",
      width: "100%",
      position: "relative",
      padding: "1rem 0",
    },

    marqueeContent: {
      display: "flex",
      gap: "1.5rem",
      animation: "scroll 20s linear infinite",
    },

productCard: {
  minWidth: "300px",
  background: "#ffffff",
  borderRadius: "16px",
  border: "1px solid #e5e7eb",
  overflow: "hidden",
  boxShadow: "0 10px 20px rgba(15, 23, 42, 0.04)",
  display: "flex",
  flexDirection: "column",
},
imageWrapper: {
  width: "100%",
  height: "240px",  // control visual consistency
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "#f9fafb",
},
productImg: {
  width: "100%",
  height: "100%",
  objectFit: "contain",   // keeps original proportions
  display: "block",
},

    productBody: { padding: "1rem" },
    productTitle: { marginBottom: "0.4rem", fontWeight: 700, fontSize: "1rem" },
    productDescription: { color: "#4b5563", fontSize: "0.9rem" },
  };

  const products = [
    {
      id: 1,
      title: "Recycled Construction Boards",
      description: "Composite boards for flooring, partitions & outdoor applications.",
      image: product1,
    },
    {
      id: 2,
      title: "Eco-Pavers & Blocks",
      description: "Weather-resistant pavers ideal for walkways & landscaping.",
      image: product2,
    },
    {
      id: 3,
      title: "Hollow Block",
      description: "Durable eco-materials hollow block made from industrial waste.",
      image: product3,
    },
    {
  id: 4,
  title: "Vertical Garden Blocks",
  description: "Innovative eco-friendly block system for vertical gardening and landscaping enhancements.",
  image: product4,   // (first image - single planter layout)
},
{
  id: 5,
  title: "Modular Plantation Wall",
  description: "Modular hollow block design used to grow vegetables and decorative plants in compact urban spaces.",
  image: product5,   // (second image – full plantation steps)
},
  ];

  // duplicate array to allow infinite smooth loop
  const loopItems = [...products, ...products];

  return (
    <section id="products" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.sectionHeader}>
          <div style={styles.sectionEyebrow}>Our Products</div>
          <h2 style={styles.sectionTitle}>Supporting a greener future</h2>
          <p style={styles.sectionSubtitle}>
            Sustainable, durable materials made from recycled industrial and plastic waste.
          </p>
        </div>

        <div style={styles.marqueeWrapper}>
          <div style={styles.marqueeContent}>
            {loopItems.map((p, i) => (
              <div key={i} style={styles.productCard}>
                <div style={styles.imageWrapper}>
                    <img src={p.image} alt={p.title} style={styles.productImg} />
                    </div>

                <div style={styles.productBody}>
                  <h3 style={styles.productTitle}>{p.title}</h3>
                  <p style={styles.productDescription}>{p.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CSS KEYFRAMES */}
        <style>
          {`
            @keyframes scroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
          `}
        </style>
      </div>
    </section>
  );
};

export default Products;
