import { useEffect, useState } from "react";
import axios from "axios";
import MovieCard from "../components/Movie-card";

export default function LandingPage() {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:4000/api/movies")
            .then(res => setMovies(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="page-container">
            <h2>Now Showing</h2>
            <div className="movie-grid">
                {movies.map(movie => (
                    <MovieCard key={movie._id} movie={movie} />
                ))}
            </div>
        </div>
    );
}