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
        <div className="container mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-10 shadow-2xl">

            {/* Image Section */}
            <div className="w-full">
                <img
                    src={Poster}
                    alt={Title}
                    className="w-[320px] h-auto rounded-lg shadow-lg object-cover object-top"
                />
            </div>

            {/* Details Section */}
            <div className="flex flex-col justify-center text-black">
                <h2 className="text-3xl font-bold mb-4">
                    {Title}
                </h2>

                <p className="text-black mb-4">
                    {Plot}
                </p>

                <p className="mb-2">
                    <span className="font-semibold">Rating:</span> {imdbRating}
                </p>

                <p className="mb-6">
                    <span className="font-semibold">Released:</span> {Released}
                </p>

                <NavLink to="/movie">
                    <button className="w-fit px-6 py-3 bg-red-600 hover:bg-red-700 transition rounded-md font-semibold">
                        Back
                    </button>
                </NavLink>
                
            </div>

        </div>

    );
}
