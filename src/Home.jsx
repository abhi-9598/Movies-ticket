import { useState } from "react";
import Login from "./Login";
import Register from "./Register";
import CinemaHalls from "./CinemaHall";

const Home = () => {
  const [page, setPage] = useState("home");

  if (page === "login") return <Login onLogin={() => setPage("cinema")} />;
  if (page === "signup") return <Register />;
  if (page === "cinema") return <CinemaHalls />;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome to Movies Show</h2>

        <div style={styles.buttonGroup}>
          <button
            onClick={() => setPage("login")}
            style={styles.primaryBtn}
          >
            Login
          </button>

          <button
            onClick={() => setPage("signup")}
            style={styles.secondaryBtn}
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
 container: {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "40px 0",
},


  card: {
    backgroundColor: "#ffffff",
    padding: "40px",
    borderRadius: "15px",
    textAlign: "center",
    width: "350px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
  },

  title: {
    marginBottom: "30px",
    color: "#1e3a8a",
  },

  buttonGroup: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
  },

  primaryBtn: {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#1e3a8a",
    color: "#fff",
    fontWeight: "bold",
    transition: "0.3s",
  },

  secondaryBtn: {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "2px solid #1e3a8a",
    cursor: "pointer",
    backgroundColor: "transparent",
    color: "#1e3a8a",
    fontWeight: "bold",
    transition: "0.3s",
  },
};

export default Home;
