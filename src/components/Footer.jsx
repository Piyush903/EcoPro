import React from "react";

const Header = () => {
  const styles = {
    header: {
      position: 'sticky',
      top: 0,
      zIndex: 50,
      backdropFilter: 'blur(12px)',
      background: 'rgba(249, 250, 251, 0.85)',
      borderBottom: '1px solid rgba(229, 231, 235, 0.8)',
    },
    container: {
      width: '100%',
      maxWidth: '1080px',
      margin: '0 auto',
      padding: '0 1.5rem',
    },
    nav: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0.9rem 0.5rem',
      gap: '1rem',
    },
    logoWrap: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.6rem',
    },
    logoImg: {
      width: '40px',
      height: '40px',
      borderRadius: '999px',
      objectFit: 'cover',
    },
    logoText: {
      fontWeight: 700,
      fontSize: '1.1rem',
      letterSpacing: '0.03em',
      textTransform: 'uppercase',
      color: '#116530',
    },
    navLinks: {
      display: 'flex',
      gap: '1.2rem',
      fontSize: '0.92rem',
    },
    navLink: {
      padding: '0.2rem 0',
      borderBottom: '2px solid transparent',
      color: 'inherit',
      textDecoration: 'none',
      transition: 'border-color 0.3s ease',
    }
  };

  return (
    <header style={styles.header}>
      <div style={{...styles.container, ...styles.nav}}>
        <div style={styles.logoWrap}>
          {/* <img 
            src="/api/placeholder/40/40" 
            alt="EcoPro Earth" 
            style={styles.logoImg}
          /> */}
          <div style={styles.logoText}>EcoPro Earth</div>
        </div>
        <div style={{
    textAlign: "center",
    fontSize: "0.85rem",
    color: "#4b5563",
    padding: "0.8rem 0",
  }}>
    © <strong>EcoPro Earth 2025</strong> | All Rights Reserved.
  </div>
      </div>
    </header>
  );
};

export default Header;