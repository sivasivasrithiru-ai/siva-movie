
import React, { useState, useCallback, useMemo } from 'react';
import Header from './components/Header';
import MovieList from './components/MovieList';
import SeatSelection from './components/SeatSelection';
import Confirmation from './components/Confirmation';
import Footer from './components/Footer';
import { Movie, Showtime } from './types';
import { MOVIES } from './data/mockData';

export type View = 'list' | 'seats' | 'confirmation';

const App: React.FC = () => {
    const [view, setView] = useState<View>('list');
    const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
    const [selectedShowtime, setSelectedShowtime] = useState<Showtime | null>(null);
    const [bookedSeats, setBookedSeats] = useState<string[]>([]);
    const [totalPrice, setTotalPrice] = useState(0);

    const handleSelectMovie = useCallback((movie: Movie, showtime: Showtime) => {
        setSelectedMovie(movie);
        setSelectedShowtime(showtime);
        setView('seats');
    }, []);

    const handleBookingComplete = useCallback((seats: string[], price: number) => {
        setBookedSeats(seats);
        setTotalPrice(price);
        setView('confirmation');
    }, []);

    const handleNavigateHome = useCallback(() => {
        setView('list');
        setSelectedMovie(null);
        setSelectedShowtime(null);
        setBookedSeats([]);
        setTotalPrice(0);
    }, []);

    const renderContent = useMemo(() => {
        switch (view) {
            case 'seats':
                if (selectedMovie && selectedShowtime) {
                    return <SeatSelection movie={selectedMovie} showtime={selectedShowtime} onBookingComplete={handleBookingComplete} onBack={handleNavigateHome} />;
                }
                return null; // Should not happen
            case 'confirmation':
                if(selectedMovie && selectedShowtime) {
                    return <Confirmation movie={selectedMovie} showtime={selectedShowtime} seats={bookedSeats} price={totalPrice} onNewBooking={handleNavigateHome} />;
                }
                return null; // Should not happen
            case 'list':
            default:
                return <MovieList movies={MOVIES} onSelectMovie={handleSelectMovie} />;
        }
    }, [view, selectedMovie, selectedShowtime, bookedSeats, totalPrice, handleSelectMovie, handleBookingComplete, handleNavigateHome]);

    return (
        <div className="min-h-screen bg-slate-900 flex flex-col">
            <Header onLogoClick={handleNavigateHome} />
            <main className="flex-grow container mx-auto px-4 py-8">
                {renderContent}
            </main>
            <Footer />
        </div>
    );
};

export default App;
