
import React from 'react';
import { Movie, Showtime } from '../types';

interface ConfirmationProps {
    movie: Movie;
    showtime: Showtime;
    seats: string[];
    price: number;
    onNewBooking: () => void;
}

const Confirmation: React.FC<ConfirmationProps> = ({ movie, showtime, seats, price, onNewBooking }) => {
    return (
        <div className="max-w-3xl mx-auto text-center animate-fade-in p-8 bg-slate-800 rounded-lg shadow-2xl shadow-cyan-500/10">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-green-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h1 className="text-4xl font-bold mb-2">Booking Confirmed!</h1>
            <p className="text-slate-300 mb-8">Your e-tickets have been sent to your email.</p>

            <div className="text-left bg-slate-900 p-6 rounded-lg border border-slate-700 space-y-4">
                <h2 className="text-2xl font-bold text-cyan-400">{movie.title}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <p className="text-slate-400 font-semibold">Date & Time</p>
                        <p>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} at {showtime.time}</p>
                    </div>
                     <div>
                        <p className="text-slate-400 font-semibold">Auditorium</p>
                        <p>{showtime.auditorium}</p>
                    </div>
                    <div>
                        <p className="text-slate-400 font-semibold">Seats</p>
                        <p className="font-mono text-lg">{seats.join(', ')}</p>
                    </div>
                    <div>
                        <p className="text-slate-400 font-semibold">Total Price</p>
                        <p className="text-lg font-bold">${price.toFixed(2)}</p>
                    </div>
                </div>
                 <div className="pt-4 mt-4 border-t border-slate-700 flex justify-center">
                    <div className="p-4 bg-slate-950 rounded-lg">
                        <p className="text-center font-mono text-3xl">QR CODE</p>
                        <p className="text-xs text-slate-500 mt-1">Scan at entrance</p>
                    </div>
                </div>
            </div>

            <button
                onClick={onNewBooking}
                className="mt-10 bg-cyan-500 text-slate-900 font-bold py-3 px-8 rounded-full hover:bg-cyan-400 transition-colors duration-300 transform hover:scale-105"
            >
                Book Another Movie
            </button>
        </div>
    );
};

export default Confirmation;
