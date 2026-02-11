import { useState } from "react";
import Movies from "./Movies";

const CinemaHalls = () => {
  const [showMovies, setShowMovies] = useState(false);

  if (showMovies) {
    return <Movies />;
  }

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "600px",
        margin: "auto"
      }}
    >
      <h2 style={{ textAlign: "center" }}>Cinema Halls</h2>

      <div style={{ marginBottom: "15px" }}>
        <p><strong>PVR Cinemas:</strong></p>
        <ul style={{ paddingLeft: "20px" }}>
          <li style={itemStyle} onClick={() => setShowMovies(true)}>
            MBD Neopolis Mall
          </li>
          <li style={itemStyle} onClick={() => setShowMovies(true)}>
            Curo
          </li>
          <li style={itemStyle} onClick={() => setShowMovies(true)}>
            Friends
          </li>
        </ul>
      </div>

      <div style={{ marginBottom: "15px" }}>
        <p><strong>Inox Cinemas:</strong></p>
        <ul style={{ paddingLeft: "20px" }}>
          <li style={itemStyle} onClick={() => setShowMovies(true)}>
            Reliance Mall
          </li>
        </ul>
      </div>

      <div>
        <p><strong>Carnival Cinemas:</strong></p>
        <ul style={{ paddingLeft: "20px" }}>
          <li style={itemStyle} onClick={() => setShowMovies(true)}>
            Jalandhar Cantt
          </li>
        </ul>
      </div>
    </div>
  );
};

const itemStyle = {
  cursor: "pointer",
  marginBottom: "5px"
};

export default CinemaHalls;
