
import React, { useState } from 'react';
import AuthModal from './AuthModal';

interface HeaderProps {
    onLogoClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogoClick }) => {
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const handleLoginSuccess = () => {
        setIsAuthenticated(true);
        setIsAuthModalOpen(false);
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
    };

    return (
        <>
            <header className="bg-slate-900/50 backdrop-blur-sm sticky top-0 z-40">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <div 
                        className="text-3xl font-bold text-cyan-400 cursor-pointer transition-transform hover:scale-105"
                        onClick={onLogoClick}
                    >
                        Cine<span className="text-white">Verse</span>
                    </div>
                    <div className="hidden md:flex items-center space-x-4 bg-slate-800 rounded-full px-4 py-2 w-1/3">
                        <SearchIcon />
                        <input
                            type="text"
                            placeholder="Search for movies..."
                            className="bg-transparent focus:outline-none w-full text-white"
                        />
                    </div>
                    <div className="flex items-center space-x-4">
                        {isAuthenticated ? (
                            <div className="relative group">
                                <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center font-bold cursor-pointer">
                                    U
                                </div>
                                <div className="absolute right-0 mt-2 w-48 bg-slate-800 rounded-md shadow-lg py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 invisible group-hover:visible">
                                    <a href="#" className="block px-4 py-2 text-sm text-gray-300 hover:bg-slate-700">My Tickets</a>
                                    <a href="#" className="block px-4 py-2 text-sm text-gray-300 hover:bg-slate-700">Profile</a>
                                    <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-slate-700">
                                        Logout
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <button
                                onClick={() => setIsAuthModalOpen(true)}
                                className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold py-2 px-6 rounded-full transition-all duration-300 ease-in-out transform hover:scale-105"
                            >
                                Login
                            </button>
                        )}
                    </div>
                </div>
            </header>
            <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} onLoginSuccess={handleLoginSuccess} />
        </>
    );
};

const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);


export default Header;
