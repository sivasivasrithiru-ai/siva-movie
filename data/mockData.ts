
import { Movie, TicketCategory } from '../types';

export const MOVIES: Movie[] = [
    {
        id: 1,
        title: 'Cosmic Odyssey',
        posterUrl: 'https://picsum.photos/seed/cosmic/400/600',
        rating: 'PG-13',
        duration: '2h 28min',
        genre: ['Sci-Fi', 'Adventure', 'Action'],
        description: 'A thrilling space adventure across galaxies to save humanity from an ancient cosmic threat. A team of unlikely heroes must band together to pilot a forgotten starship.',
        showtimes: [
            { time: '12:30 PM', auditorium: 3, bookedSeats: ['A3', 'C5', 'C6', 'F8', 'F9', 'G1', 'H4'] },
            { time: '03:45 PM', auditorium: 3, bookedSeats: ['B2', 'B3', 'D7', 'D8', 'E5', 'E6', 'I9', 'I10'] },
            { time: '07:00 PM', auditorium: 7, bookedSeats: ['A1', 'A2', 'C4', 'C5', 'F1', 'F2', 'F3', 'G8', 'H9'] },
            { time: '10:15 PM', auditorium: 7, bookedSeats: ['E1', 'E2', 'F5', 'F6', 'G5', 'G6', 'H5', 'H6', 'I5', 'I6'] },
        ],
    },
    {
        id: 2,
        title: 'Echoes of the Past',
        posterUrl: 'https://picsum.photos/seed/echoes/400/600',
        rating: 'R',
        duration: '2h 5min',
        genre: ['Drama', 'Thriller', 'Mystery'],
        description: 'A detective haunted by a cold case finds new evidence that pulls him back into a web of deceit and danger, forcing him to confront his own past.',
        showtimes: [
            { time: '01:00 PM', auditorium: 1, bookedSeats: ['B5', 'B6', 'E8', 'F8', 'G3', 'H1'] },
            { time: '04:15 PM', auditorium: 1, bookedSeats: ['C1', 'C2', 'D4', 'D5', 'G9', 'G10', 'H9', 'H10'] },
            { time: '08:00 PM', auditorium: 2, bookedSeats: ['A4', 'A5', 'F4', 'F5', 'F6', 'G2', 'I3'] },
        ],
    },
    {
        id: 3,
        title: 'The Last Stand',
        posterUrl: 'https://picsum.photos/seed/stand/400/600',
        rating: 'PG-13',
        duration: '1h 55min',
        genre: ['Action', 'Western'],
        description: 'In a desolate future, a lone wanderer becomes the last hope for a small town besieged by ruthless bandits. An epic showdown is inevitable.',
        showtimes: [
            { time: '11:00 AM', auditorium: 5, bookedSeats: ['D1', 'D2', 'E4', 'E5', 'F7', 'F8'] },
            { time: '02:00 PM', auditorium: 5, bookedSeats: ['C6', 'C7', 'G1', 'G2', 'H4', 'H5', 'I9'] },
            { time: '05:30 PM', auditorium: 6, bookedSeats: ['B8', 'B9', 'E1', 'E2', 'F3', 'G6'] },
            { time: '09:45 PM', auditorium: 6, bookedSeats: ['A1', 'B2', 'C3', 'D4', 'E5', 'F6', 'G7', 'H8'] },
        ],
    },
    {
        id: 4,
        title: 'Jungle Quest',
        posterUrl: 'https://picsum.photos/seed/jungle/400/600',
        rating: 'G',
        duration: '1h 32min',
        genre: ['Animation', 'Family', 'Adventure'],
        description: 'Join a clumsy monkey and a wise-cracking parrot on a hilarious adventure deep in the Amazon to find a legendary golden banana.',
        showtimes: [
            { time: '10:00 AM', auditorium: 4, bookedSeats: ['C3', 'C4', 'F5', 'F6', 'G1', 'G2'] },
            { time: '12:15 PM', auditorium: 4, bookedSeats: ['D1', 'D2', 'D3', 'D4', 'H8', 'H9', 'I1', 'I2'] },
            { time: '03:00 PM', auditorium: 4, bookedSeats: ['E5', 'E6', 'E7', 'F5', 'F6', 'F7'] },
        ],
    },
     {
        id: 5,
        title: 'Cyber Runner 2049',
        posterUrl: 'https://picsum.photos/seed/cyber/400/600',
        rating: 'R',
        duration: '2h 44min',
        genre: ['Sci-Fi', 'Neo-Noir', 'Thriller'],
        description: 'In a dystopian, neon-lit future, a blade runner uncovers a long-buried secret that has the potential to plunge what\'s left of society into chaos.',
        showtimes: [
            { time: '03:00 PM', auditorium: 8, bookedSeats: ['A5', 'B5', 'C5', 'D5', 'E5', 'F5'] },
            { time: '07:30 PM', auditorium: 8, bookedSeats: ['G1', 'G2', 'H3', 'H4', 'I5', 'I6'] },
            { time: '11:00 PM', auditorium: 8, bookedSeats: ['C1', 'C2', 'C3', 'D8', 'D9', 'E10'] },
        ],
    },
    {
        id: 6,
        title: 'Hearts in Venice',
        posterUrl: 'https://picsum.photos/seed/venice/400/600',
        rating: 'PG',
        duration: '1h 45min',
        genre: ['Romance', 'Comedy'],
        description: 'Two rival bakers in Venice find an unexpected connection when they are forced to team up to win the city\'s annual dessert festival.',
        showtimes: [
            { time: '01:30 PM', auditorium: 2, bookedSeats: ['F4', 'F5', 'G6', 'G7'] },
            { time: '04:00 PM', auditorium: 2, bookedSeats: ['A1', 'A2', 'B3', 'B4', 'C5', 'C6'] },
            { time: '06:45 PM', auditorium: 2, bookedSeats: ['E8', 'E9', 'H1', 'H2', 'I3', 'I4'] },
        ],
    },
];

export const TICKET_CATEGORIES: TicketCategory[] = [
    { id: 'standard', name: 'Standard', price: 12.00, description: 'A comfortable seat with a great view.' },
    { id: 'vip', name: 'VIP', price: 25.00, description: 'Reclining leather seats with extra legroom and premium service.' },
    { id: 'student', name: 'Student', price: 9.50, description: 'Discounted price for students with valid ID.' },
    { id: 'family', name: 'Family Pack', price: 40.00, description: 'Special deal for 2 adults and 2 children.' },
];

export const SEAT_LAYOUT = {
    rows: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'],
    cols: 12,
    gaps: [3, 9],
    vipRows: ['F', 'G'],
    familyRows: ['H', 'I'],
};
