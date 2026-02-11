import { useEffect, useState } from "react";
import SeatLayout from "./SeatLayout";

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    fetch("https://www.omdbapi.com/?s=avengers&apikey=9331447f")
      .then((res) => res.json())
      .then(async (data) => {
        if (data.Response === "True") {
          const details = await Promise.all(
            data.Search.map(async (m) => {
              const res = await fetch(
                `https://www.omdbapi.com/?i=${m.imdbID}&apikey=9331447f`
              );
              return res.json();
            })
          );
          setMovies(details);
        }
      });
  }, []);

  if (selectedMovie) {
    return (
      <SeatLayout
        movie={selectedMovie}
        goBack={() => setSelectedMovie(null)}
      />
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Available Movies Today</h2>

      {movies.map((movie) => (
        <div
          key={movie.imdbID}
          style={{
            display: "flex",
            gap: "15px",
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px"
          }}
        >
          <img src={movie.Poster} alt={movie.Title} width="100" />

          <div>
            <p><strong>{movie.Title}</strong></p>
            <p>Year: {movie.Year}</p>
            <p>Rating: {movie.imdbRating}</p>
            <p>Language: {movie.Language}</p>

            <button onClick={() => setSelectedMovie(movie)}>
              Book Seat
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Movies;
