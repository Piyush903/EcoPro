import React from "react";

const Contact = () => {
  const todayIndex = new Date().getDay(); // 0 Sunday, 1 Monday ...

  const hours = [
    { day: "Mon", time: "09:00 am – 05:00 pm" },
    { day: "Tue", time: "09:00 am – 05:00 pm" },
    { day: "Wed", time: "09:00 am – 05:00 pm" },
    { day: "Thu", time: "09:00 am – 05:00 pm" },
    { day: "Fri", time: "09:00 am – 05:00 pm" },
    { day: "Sat", time: "Closed" },
    { day: "Sun", time: "Closed" },
  ];

  const styles = {
    section: {
      padding: "2rem 0",
      background: "#fff",
      display: "flex",
      justifyContent: "center",
    },
    card: {
      width: "100%",
      maxWidth: "680px",
      padding: "0rem 1.5rem",
      borderRadius: "16px",
      background: "#ffffff",
      border: "1px solid #e5e7eb",
      boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
    },
    title: {
      fontSize: "1.9rem",
      fontWeight: 700,
      marginBottom: "0.3rem",
      color: "#111827",
    },
    phone: {
      fontSize: "1.05rem",
      marginBottom: "1.5rem",
      color: "#116530",
      fontWeight: 600,
    },
    label: {
      fontSize: "1.1rem",
      fontWeight: 600,
      marginBottom: "0.3rem",
      marginTop: "1.4rem",
    },
    addressBox: {
      padding: "0.7rem 0",
      borderBottom: "1px solid #e5e7eb",
      color: "#6b7280",
      height: "28px",
    },
    hoursContainer: {
      marginTop: "0.8rem",
    },
    hoursRow: {
      display: "flex",
      justifyContent: "space-between",
      padding: "0.35rem 0",
      borderBottom: "1px solid #f3f4f6",
      fontSize: "0.95rem",
      color: "#374151",
    },
    currentDay: {
      fontWeight: 700,
      color: "#111827",
    }
  };

  return (
    <section id="contact" style={styles.section}>
      <div style={styles.card}>
        <h2 style={styles.title}>Contact Us</h2>
        <div style={styles.addressBox}>43 RIICO Industrial Area, Salampura, Bhilwara, Rajasthan, 311001</div>
        <div style={styles.phone}>+919166610999, +919829044107</div>

        {/* <div style={styles.label}>Hours</div>
        <div style={styles.hoursContainer}>
          {hours.map((entry, index) => (
            <div
              key={index}
              style={{
                ...styles.hoursRow,
                ...(index === todayIndex - 1 ? styles.currentDay : {})
              }}
            >
              <span>{entry.day}</span>
              <span>{entry.time}</span>
            </div>
          ))}
        </div> */}
      </div>
    </section>
  );
};

export default Contact;
