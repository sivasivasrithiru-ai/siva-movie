
import React from 'react';
import { Movie, Showtime } from '../types';

interface MovieCardProps {
    movie: Movie;
    onSelectShowtime: (showtime: Showtime) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onSelectShowtime }) => {
    return (
        <div className="bg-slate-800 rounded-lg overflow-hidden shadow-lg group transform transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/30">
            <div className="relative">
                <img src={movie.posterUrl} alt={movie.title} className="w-full h-auto object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 p-4 w-full transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out">
                    <h3 className="text-lg font-bold text-white">{movie.title}</h3>
                    <div className="flex items-center text-sm text-gray-300 mt-1">
                        <span>{movie.rating}</span>
                        <span className="mx-2">|</span>
                        <span>{movie.duration}</span>
                    </div>
                </div>
            </div>
            <div className="p-4">
                <p className="text-xs text-cyan-400 mb-2">{movie.genre.join(', ')}</p>
                <div className="flex flex-wrap gap-2">
                    {movie.showtimes.map(showtime => (
                        <button
                            key={showtime.time}
                            onClick={() => onSelectShowtime(showtime)}
                            className="bg-slate-700 text-gray-200 text-sm font-semibold px-3 py-1 rounded-md hover:bg-cyan-500 hover:text-slate-900 transition-colors duration-200"
                        >
                            {showtime.time}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MovieCard;
