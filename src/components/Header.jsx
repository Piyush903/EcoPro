import React from "react";
import logo from "../assets/logo.png";

const Header = () => {
  const headerStyle = {
    position: "sticky",
    top: 0,
    zIndex: 50,
    backdropFilter: "blur(12px)",
    background: "rgba(249, 250, 251, 0.85)",
    borderBottom: "1px solid rgba(229, 231, 235, 0.8)",
  };

  const containerStyle = {
    width: "100%",
    margin: "0 auto",
  };

  const navStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    padding: "0.7rem 0",
    gap: "0.8rem",
  };

  const logoWrapStyle = {
    display: "flex",
    alignItems: "center",
    gap: "0.6rem",
  };

  const logoImgStyle = {
    width: "48px",
    height: "48px",
    objectFit: "contain",
  };

  const logoTextStyle = {
    fontWeight: 800,
    fontSize: "1.3rem",
    letterSpacing: "0.03em",
    textTransform: "uppercase",
    color: "#116530",
    whiteSpace: "nowrap",
  };

  return (
    <header style={headerStyle}>
      {/* Responsive container wrapper */}
      <div className="header-container" style={{ ...containerStyle, ...navStyle }}>
        <div style={logoWrapStyle}>
          <img src={logo} alt="EcoPro Earth" />
          {/* <span style={logoTextStyle}>EcoPro Earth</span> */}
        </div>
      </div>

      {/* Responsive CSS */}
      <style>
        {`
        .header-container {
          max-width: 2400x;
          padding: 0 1.5rem;
        }

        @media (max-width: 1024px) {
          .header-container {
            max-width: 900px;
            padding: 0 1.2rem;
          }
        }

        @media (max-width: 768px) {
          .header-container {
            max-width: 700px;
            padding: 0 1rem;
          }
        }

        @media (max-width: 480px) {
          .header-container {
            max-width: 100%;
            padding: 0 0.8rem;
          }
        }
        `}
      </style>
    </header>
  );
};

export default Header;
