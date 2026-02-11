import { useEffect, useState } from "react";
import QR from "./QR.png";
import Confirmation from "./Confirmation";

const Payment = ({ movie, seats, total, onCancel, onExpire }) => {
  const [time, setTime] = useState(300);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (time <= 0) {
      onExpire();
      return;
    }

    const timer = setInterval(() => {
      setTime((t) => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [time, onExpire]);

  if (success) {
    return (
      <Confirmation
        movie={movie}
        seats={seats}
        total={total}
        onBack={onCancel}
      />
    );
  }

  const min = Math.floor(time / 60);
  const sec = time % 60;

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>Payment</h2>

      <p><strong>{movie.Title}</strong></p>
      <p>Seats: {seats.join(", ")}</p>
      <h3>Total Amount: ₹{total}</h3>

      <h3>
        Time Left: {min}:{sec < 10 ? "0" : ""}{sec}
      </h3>

      <div
        style={{
          width: "200px",
          height: "200px",
          border: "2px solid black",
          margin: "20px auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <img src={QR} alt="QR" style={{ width: "100%" }} />
      </div>

      <div style={{ marginTop: "20px" }}>
        <button
          onClick={onCancel}
          style={{
            padding: "10px 20px",
            marginRight: "10px",
            backgroundColor: "#dc2626",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Cancel
        </button>

        <button
          onClick={() => setSuccess(true)}
          style={{
            padding: "10px 20px",
            backgroundColor: "#16a34a",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Done
        </button>
      </div>
    </div>
  );
};

export default Payment;
