import React from "react";

const Header = () => {
  return (
    <header style={styles.header}>
      <h1 style={styles.logo}>Movie Cinema</h1>

      <nav>
        <ul style={styles.navList}>
          <li style={styles.navItem}>Home</li>
          <li style={styles.navItem}>Movies</li>
          <li style={styles.navItem}>Shows</li>
          <li style={styles.navItem}>About</li>
          <li style={styles.navItem}>Contact</li>
        </ul>
      </nav>
    </header>
  );
};

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    background: "linear-gradient(90deg, #0f172a, #1e3a8a)",
    color: "#fff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
  },

  logo: {
    fontSize: "24px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  navList: {
    display: "flex",
    listStyle: "none",
    gap: "25px",
    margin: 0,
    padding: 0,
  },

  navItem: {
    cursor: "pointer",
    padding: "8px 14px",
    borderRadius: "6px",
    transition: "all 0.3s ease",
  },
};

export default Header;
