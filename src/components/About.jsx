import React from "react";
import aboutImg from "../assets/about.jpg"

const About = () => {
  const sectionStyle = {
    padding: '3.5rem 0',
  };

  const containerStyle = {
    width: '100%',
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '0 1.5rem'
  };

  const aboutGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.2fr)',
    gap: '2.5rem',
    alignItems: 'center',
  };

  const imageWrapperStyle = {
    position: 'relative',
    height: '380px',
    width: 'calc(100% + 120px)',
    marginRight: '-120px',
  };

  const aboutMainImgStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '24px 24px 24px 24px',
  };

  // Responsive
  const [isMobile, setIsMobile] = React.useState(window.innerWidth <= 900);

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 900);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (isMobile) {
    aboutGridStyle.gridTemplateColumns = 'minmax(0, 1fr)';
    imageWrapperStyle.width = '100%';
    imageWrapperStyle.marginRight = '0';
    imageWrapperStyle.height = '280px';
    aboutMainImgStyle.borderRadius = '24px';
  }

  return (
    <section id="about" style={sectionStyle}>
      <div style={containerStyle}>

        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <div style={{ textTransform: "uppercase", fontSize: "0.78rem", letterSpacing: "0.18em", color: "#116530", fontWeight: 600 }}>About EcoPro Earth</div>
          <h2 style={{ fontSize: "1.7rem", fontWeight: 700 }}>Our Mission</h2>
          <p style={{ fontSize: "0.96rem", color: "#4b5563", maxWidth: "30rem", margin: "0.2rem auto" }}>
            We are dedicated to promoting environmental sustainability through innovative recycling solutions.
          </p>
        </div>

        <div style={aboutGridStyle}>
          <div style={{
            background: "#fff",
            borderRadius: "16px",
            padding: "1.5rem 1.7rem",
            border: "1px solid #e5e7eb",
            boxShadow: "0 10px 25px rgba(15, 23, 42, 0.08)"
          }}>
            <h3 style={{ marginTop: 0, fontSize: "1.85rem", marginBottom: "0.5rem" }}>Transforming waste into value</h3>
            <p style={{ margin: "0.25rem 0", fontSize: "1.2rem", color: "#4b5563" }}>
              Our mission is to convert industrial waste and plastic into high-quality construction materials that support a greener economy.
            </p>
            <p style={{ margin: "0.25rem 0", fontSize: "1.2rem", color: "#4b5563" }}>
              We reduce landfill pressure and reduce dependency on virgin raw materials.
            </p>
          </div>

          <div style={imageWrapperStyle}>
            <img src={aboutImg} alt="Eco Friendly Process" style={aboutMainImgStyle} />
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
