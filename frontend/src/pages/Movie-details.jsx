import { useEffect, useState } from "react";
import {useParams} from "react-router-dom";
import API from "../api";
import Timetable from "../components/Timetable";

export default function MovieDetails() {
    const {id} = useParams();
    const [movie, setMovie] = useState(null);
    const [shows, setShows] = useState([]);
    const [filter, setFilter] = useState("all");

    useEffect(() => {
        API.get(`/movies/${id}`)
            .then(res => setMovie(res.data))
            .catch(err => console.log(err));

        API.get(`/shows/movie/${id}`)
            .then(res => setShows(res.data))
            .catch(err => console.log(err));
    }, [id]);

    if (!movie) return <p>Loading...</p>

    const filteredShows = filter === "all"
        ? shows
        : shows.filter(s => s.cinema.city === filter);

    return (
        <div className="page-container">
            <div className="movie-details">
                <img src={movie.posterUrl} alt={movie.title} />
                <div className="details-text">
                    <h2>{movie.title}</h2>
                    <p>{movie.ageRestriction}</p>
                    <p><strong>Director:</strong>{movie.director}</p>
                    <p><strong>Actors:</strong>{movie.actors?.join(", ")}</p>
                    <p><strong>Genre:</strong>{movie.genre?.join(", ")}</p>
                    <p><strong>Length:</strong>{movie.lengthMinutes} min</p>
                </div>
            </div>

            <h3>Description:</h3>
            <p>{movie.description}</p>

            <h3>Showtimes</h3>
            <select value={filter} onChange={e => setFilter(e.target.value)} className="dropdown">
                <option value="all">All cities</option>
                <option value="Tallinn">Tallinn</option>
                <option value="Tartu">Tartu</option>
            </select>
            <Timetable shows={filteredShows}/>
        </div>
    )
}