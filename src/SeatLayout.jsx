import { useState } from "react";
import Payment from "./Payments"; 

const SeatLayout = ({ movie }) => {
  const rows = ["A", "B", "C", "D", "E"];
  const cols = [1, 2, 3, 4, 5];
  const price = 150;

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [goPayment, setGoPayment] = useState(false);

  const toggleSeat = (seat) => {
    setSelectedSeats((prev) =>
      prev.includes(seat)
        ? prev.filter((s) => s !== seat)
        : [...prev, seat]
    );
  };

  if (goPayment) {
    return (
      <Payment
        movie={movie}
        seats={selectedSeats}
        total={selectedSeats.length * price}

        onCancel={() => {
          setGoPayment(false); 
        }}

        onExpire={() => {
          alert("Time expired. Booking cancelled");
          setGoPayment(false);
          setSelectedSeats([]);
        }}
      />
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>{movie.Title}</h2>

      <p style={styles.subtitle}>
        {movie.Year} | {movie.Language} | IMDb {movie.imdbRating}
      </p>

      <div style={styles.screen}>SCREEN THIS SIDE</div>

      <div style={styles.seatContainer}>
        {rows.map((row) => (
          <div key={row}>
            {cols.map((col) => {
              const seat = row + col;
              const isSelected = selectedSeats.includes(seat);

              return (
                <button
                  key={seat}
                  onClick={() => toggleSeat(seat)}
                  style={{
                    ...styles.seat,
                    backgroundColor: isSelected ? "#16a34a" : "#e2e8f0",
                    color: isSelected ? "#fff" : "#000",
                  }}
                >
                  {seat}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div style={styles.summary}>
        <p>Price per seat: ₹{price}</p>

        <p>
          Selected Seats:{" "}
          {selectedSeats.length > 0
            ? selectedSeats.join(", ")
            : "None"}
        </p>

        <h3>Total: ₹{selectedSeats.length * price}</h3>

        {selectedSeats.length > 0 && (
          <button
            style={styles.confirmBtn}
            onClick={() => setGoPayment(true)}
          >
            Confirm Booking
          </button>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "30px 20px",
    textAlign: "center",
    maxWidth: "800px",
    margin: "auto",
  },
  title: {
    color: "#1e3a8a",
  },
  subtitle: {
    marginBottom: "20px",
    color: "#555",
  },
  screen: {
    background: "linear-gradient(90deg, #1e3a8a, #0f172a)",
    color: "#fff",
    padding: "12px",
    borderRadius: "8px",
    marginBottom: "25px",
    fontWeight: "bold",
  },
  seatContainer: {
    marginBottom: "25px",
  },
  seat: {
    margin: "6px",
    padding: "10px 14px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
  },
  summary: {
    backgroundColor: "#f8fafc",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  confirmBtn: {
    marginTop: "15px",
    padding: "10px 25px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#1e3a8a",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
  },
};

export default SeatLayout;
