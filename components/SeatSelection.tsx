import React, { useState, useMemo, useCallback } from 'react';
import { Movie, Showtime, SeatType, TicketCategory } from '../types';
import { SEAT_LAYOUT, TICKET_CATEGORIES } from '../data/mockData';

interface SeatSelectionProps {
    movie: Movie;
    showtime: Showtime;
    onBookingComplete: (seats: string[], price: number) => void;
    onBack: () => void;
}

const Seat: React.FC<{ id: string, type: SeatType, onClick: () => void }> = ({ id, type, onClick }) => {
    const baseClasses = "w-7 h-7 md:w-8 md:h-8 rounded-t-lg cursor-pointer flex items-center justify-center text-xs font-bold transition-all duration-200";
    const typeClasses = {
        [SeatType.Available]: "bg-slate-600 hover:bg-cyan-500 hover:scale-110",
        [SeatType.Booked]: "bg-slate-800 cursor-not-allowed text-slate-600",
        [SeatType.Selected]: "bg-cyan-400 scale-110 shadow-lg shadow-cyan-400/50 text-slate-900",
        [SeatType.VIP]: "bg-yellow-500 hover:bg-yellow-400 hover:scale-110",
        [SeatType.Family]: "bg-purple-500 hover:bg-purple-400 hover:scale-110",
    };
    return <div className={`${baseClasses} ${typeClasses[type]}`} onClick={onClick}>{id.substring(1)}</div>;
};

const SeatSelection: React.FC<SeatSelectionProps> = ({ movie, showtime, onBookingComplete, onBack }) => {
    const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<TicketCategory>(TICKET_CATEGORIES[0]);

    const handleSeatClick = useCallback((seatId: string) => {
        if (showtime.bookedSeats.includes(seatId)) return;

        setSelectedSeats(prev =>
            prev.includes(seatId)
                ? prev.filter(s => s !== seatId)
                : [...prev, seatId]
        );
    }, [showtime.bookedSeats]);

    const { totalPrice, seatPrice } = useMemo(() => {
        const row = selectedSeats.length > 0 ? selectedSeats[0][0] : null;
        let pricePerSeat = selectedCategory.price;
        if (row && SEAT_LAYOUT.vipRows.includes(row)) {
            pricePerSeat = TICKET_CATEGORIES.find(c => c.id === 'vip')?.price || 25;
        }
        
        const calculatedTotal = selectedSeats.length * pricePerSeat;
        return { totalPrice: calculatedTotal, seatPrice: pricePerSeat };
    }, [selectedSeats, selectedCategory]);

    const handleConfirmBooking = () => {
        if (selectedSeats.length > 0) {
            onBookingComplete(selectedSeats, totalPrice);
        }
    };
    
    return (
        <div className="animate-fade-in flex flex-col lg:flex-row gap-12">
            <div className="flex-grow">
                 <button onClick={onBack} className="mb-4 text-cyan-400 hover:text-cyan-300">← Back to Movies</button>
                <h2 className="text-3xl font-bold">{movie.title}</h2>
                <p className="text-slate-400">{showtime.time} - Auditorium {showtime.auditorium}</p>
                
                <div className="w-full bg-slate-950 p-6 rounded-lg my-8 flex flex-col items-center">
                    <div className="w-full h-2 bg-slate-500 rounded-md mb-2"></div>
                    <p className="text-slate-400 text-sm">SCREEN</p>
                    <div className="mt-8 flex flex-col gap-2 w-full max-w-2xl mx-auto">
                        {SEAT_LAYOUT.rows.map(row => (
                            <div key={row} className="flex justify-center gap-2">
                                <span className="w-8 h-8 flex items-center justify-center text-slate-400 font-bold">{row}</span>
                                {Array.from({ length: SEAT_LAYOUT.cols }, (_, i) => {
                                    const seatId = `${row}${i + 1}`;
                                    const isBooked = showtime.bookedSeats.includes(seatId);
                                    const isSelected = selectedSeats.includes(seatId);
                                    const isVip = SEAT_LAYOUT.vipRows.includes(row);
                                    const isFamily = SEAT_LAYOUT.familyRows.includes(row);

                                    let type = SeatType.Available;
                                    if (isBooked) type = SeatType.Booked;
                                    else if (isSelected) type = SeatType.Selected;
                                    else if (isVip) type = SeatType.VIP;
                                    else if (isFamily) type = SeatType.Family;

                                    return (
                                        <React.Fragment key={seatId}>
                                            <Seat id={seatId} type={type} onClick={() => handleSeatClick(seatId)} />
                                            {SEAT_LAYOUT.gaps.includes(i + 1) && <div className="w-8"></div>}
                                        </React.Fragment>
                                    );
                                })}
                                <span className="w-8 h-8 flex items-center justify-center text-slate-400 font-bold">{row}</span>
                            </div>
                        ))}
                    </div>
                </div>
                 <div className="flex justify-center flex-wrap gap-x-6 gap-y-2 mt-4 text-sm">
                    <div className="flex items-center gap-2"><div className="w-4 h-4 rounded-t-md bg-slate-600"></div>Available</div>
                    <div className="flex items-center gap-2"><div className="w-4 h-4 rounded-t-md bg-cyan-400"></div>Selected</div>
                    <div className="flex items-center gap-2"><div className="w-4 h-4 rounded-t-md bg-yellow-500"></div>VIP</div>
                    <div className="flex items-center gap-2"><div className="w-4 h-4 rounded-t-md bg-purple-500"></div>Family</div>
                    <div className="flex items-center gap-2"><div className="w-4 h-4 rounded-t-md bg-slate-800"></div>Booked</div>
                </div>
            </div>
            <div className="lg:w-96 flex-shrink-0">
                <div className="bg-slate-800 p-6 rounded-lg sticky top-24">
                    <h3 className="text-2xl font-bold border-b border-slate-700 pb-4 mb-4">Booking Summary</h3>
                    <div className="space-y-2 mb-4">
                        <p><span className="font-semibold text-slate-400">Movie:</span> {movie.title}</p>
                        <p><span className="font-semibold text-slate-400">Time:</span> {showtime.time}</p>
                        <p><span className="font-semibold text-slate-400">Seats:</span> {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}</p>
                    </div>

                    <div className="my-6">
                        <label className="block text-sm font-semibold text-slate-400 mb-2">Ticket Category</label>
                        <select
                            value={selectedCategory.id}
                            onChange={(e) => setSelectedCategory(TICKET_CATEGORIES.find(c => c.id === e.target.value) || TICKET_CATEGORIES[0])}
                            className="w-full bg-slate-700 border border-slate-600 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        >
                            {TICKET_CATEGORIES.map(cat => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                        </select>
                         <p className="text-xs text-slate-400 mt-2">{selectedCategory.description}</p>
                    </div>

                    <div className="border-t border-slate-700 pt-4 mt-4 space-y-2">
                         <div className="flex justify-between text-lg">
                            <span>Tickets ({selectedSeats.length} x ${seatPrice.toFixed(2)})</span>
                            <span>${(selectedSeats.length * seatPrice).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-2xl font-bold text-cyan-400">
                            <span>Total</span>
                            <span>${totalPrice.toFixed(2)}</span>
                        </div>
                    </div>
                    <button
                        onClick={handleConfirmBooking}
                        disabled={selectedSeats.length === 0}
                        className="w-full mt-6 bg-cyan-500 text-slate-900 font-bold py-3 rounded-lg hover:bg-cyan-400 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors duration-300 transform hover:scale-105 disabled:hover:scale-100"
                    >
                        Confirm Booking
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SeatSelection;