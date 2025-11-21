import {Link} from "react-router-dom";

export default function MovieCard({movie}) {
    return (
        <div className="movie-card">
            <img src={movie.posterUrl} alt={movie.title} />
            <div className="info">
                <h3>{movie.title}</h3>
                <p>{movie.ageRestriction}</p>
                <Link to={`/movie/${movie._id}`} className="btn">View Details</Link>
            </div>
        </div>
    );
}