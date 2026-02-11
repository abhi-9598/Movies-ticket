import { useState } from "react";

const Confirmation = ({ movie, seats, total, onBack }) => {

  const [bookingId] = useState(
    "BK" + Math.floor(100000 + Math.random() * 900000)
  );

  const [bookingTime] = useState(
    new Date().toLocaleString()
  );

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={{ color: "green" }}>✅ Payment Successful</h2>

        <p><strong>Booking ID:</strong> {bookingId}</p>
        <p><strong>Movie:</strong> {movie.Title}</p>
        <p><strong>Seats:</strong> {seats.join(", ")}</p>
        <p><strong>Total Paid:</strong> ₹{total}</p>
        <p><strong>Booking Time:</strong> {bookingTime}</p>

        <button style={styles.button} onClick={onBack}>
          Back to Home
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "80vh",
  },
  card: {
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
    textAlign: "center",
    width: "350px",
    backgroundColor: "#fff",
  },
  button: {
    marginTop: "20px",
    padding: "10px 20px",
    backgroundColor: "#1e3a8a",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default Confirmation;
