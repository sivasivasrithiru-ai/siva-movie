import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-slate-900/80 border-t border-slate-800">
            <div className="container mx-auto px-4 py-6 text-center text-gray-400">
                <p>© {new Date().getFullYear()} CineVerse. All rights reserved.</p>
                <p className="text-sm mt-1">Your Ultimate Movie Booking Experience</p>
            </div>
        </footer>
    );
};

export default Footer;