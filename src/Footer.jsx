import React from "react";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <a 
        href="https://www.cinemamovies2026.com" 
        target="_blank" 
        rel="noopener noreferrer"
        style={styles.link}
      >
        Visit My Website
      </a>

      <p>2026 Movie Cinema.</p>
      <p>Email: support@moviescinema.com</p>
    </footer>
  );
};

const styles = {
  footer: {
    marginTop: "50px",
    padding: "25px",
    background: "linear-gradient(90deg, #1e3a8a, #0f172a)",
    color: "#fff",
    textAlign: "center",
    boxShadow: "0 -4px 10px rgba(0,0,0,0.3)",
  },

  link: {
    color: "#38bdf8",
    textDecoration: "none",
    fontWeight: "bold",
    display: "block",
    marginBottom: "10px",
    transition: "0.3s",
  },
};

export default Footer;
