
export interface Showtime {
    time: string;
    auditorium: number;
    bookedSeats: string[];
}

export interface Movie {
    id: number;
    title: string;
    posterUrl: string;
    rating: string;
    duration: string;
    genre: string[];
    description: string;
    showtimes: Showtime[];
}

export enum SeatType {
    Available,
    Booked,
    Selected,
    VIP,
    Family,
}

export interface Seat {
    id: string;
    type: SeatType;
}

export interface TicketCategory {
    id: 'standard' | 'vip' | 'student' | 'family';
    name: string;
    price: number;
    description: string;
}
