import { NavLink, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Detail() {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);

    const fetchMovieDetails = async () => {
        try {
            const { data } = await axios.get(`https://www.omdbapi.com/?apikey=1788bb35&i=${id}`);
            setMovie(data);
        } catch {
            console.log("Error loading movie details:");
        }
    };

    useEffect(() => {
        fetchMovieDetails();
    }, [id]);

    if (!movie) return <h2>Loading...</h2>;

    // ⭐ Destructure
    const { Poster, Title, Plot, imdbRating, Released } = movie;

    return (
        <div className="details grid-two-cols grid">
            <div className="full-img">
                <img src={Poster} alt={Title} />
            </div>

            <div className="detail">
                <h2>{Title}</h2>
                <p>{Plot}</p>
                <p><b>Rating:</b> {imdbRating}</p>
                <p><b>Released:</b> {Released}</p>

                <NavLink to="/movie">
<button>Back</button>
                </NavLink>
            </div>

        </div>
    );
}
