
import React, { useState } from 'react';
import { Movie, Showtime } from '../types';
import MovieCard from './MovieCard';
// FIX: Import MOVIES from mockData to fix the "used before declaration" error and use the correct data.
import { MOVIES } from '../data/mockData';

interface MovieListProps {
    movies: Movie[];
    onSelectMovie: (movie: Movie, showtime: Showtime) => void;
}

const allGenres = Array.from(new Set(MOVIES.flatMap(m => m.genre)));

const MovieList: React.FC<MovieListProps> = ({ movies, onSelectMovie }) => {
    const [activeGenre, setActiveGenre] = useState<string>('All');

    const filteredMovies = activeGenre === 'All' 
        ? movies 
        : movies.filter(movie => movie.genre.includes(activeGenre));

    return (
        <div className="animate-fade-in">
            <h1 className="text-4xl font-bold mb-8 text-center text-white">Now Showing</h1>
            
            <div className="flex justify-center flex-wrap gap-2 mb-12">
                <button
                    onClick={() => setActiveGenre('All')}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ${activeGenre === 'All' ? 'bg-cyan-500 text-slate-900' : 'bg-slate-800 text-gray-300 hover:bg-slate-700'}`}
                >
                    All
                </button>
                {allGenres.map(genre => (
                    <button
                        key={genre}
                        onClick={() => setActiveGenre(genre)}
                        className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ${activeGenre === genre ? 'bg-cyan-500 text-slate-900' : 'bg-slate-800 text-gray-300 hover:bg-slate-700'}`}
                    >
                        {genre}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
                {filteredMovies.map(movie => (
                    <MovieCard key={movie.id} movie={movie} onSelectShowtime={(showtime) => onSelectMovie(movie, showtime)} />
                ))}
            </div>
        </div>
    );
};

export default MovieList;
