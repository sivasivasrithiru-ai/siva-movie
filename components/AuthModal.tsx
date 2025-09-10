import React, { useState, useEffect } from 'react';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
    onLoginSuccess: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
    const [isLoginView, setIsLoginView] = useState(true);

    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, you'd have API calls here.
        // For this demo, we'll just simulate a successful login/registration.
        onLoginSuccess();
    };

    return (
        <div 
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in-fast"
            onClick={onClose}
        >
            <div 
                className="bg-slate-800 rounded-lg shadow-2xl w-full max-w-md m-4 transform transition-all duration-300 animate-slide-up"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="p-8">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-3xl font-bold">{isLoginView ? 'Welcome Back' : 'Create Account'}</h2>
                        <button onClick={onClose} className="text-slate-400 hover:text-white">×</button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {!isLoginView && (
                            <input
                                type="text"
                                placeholder="Full Name"
                                required
                                className="w-full bg-slate-700 border border-slate-600 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                            />
                        )}
                        <input
                            type="email"
                            placeholder="Email Address"
                            required
                            className="w-full bg-slate-700 border border-slate-600 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            required
                            className="w-full bg-slate-700 border border-slate-600 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        />
                        
                        <button
                            type="submit"
                            className="w-full bg-cyan-500 text-slate-900 font-bold py-3 rounded-lg hover:bg-cyan-400 transition-colors duration-300 transform hover:scale-105"
                        >
                            {isLoginView ? 'Login' : 'Sign Up'}
                        </button>
                    </form>

                    <p className="text-center text-sm text-slate-400 mt-6">
                        {isLoginView ? "Don't have an account?" : "Already have an account?"}
                        <button 
                            onClick={() => setIsLoginView(!isLoginView)}
                            className="font-semibold text-cyan-400 hover:underline ml-2"
                        >
                            {isLoginView ? 'Sign Up' : 'Login'}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AuthModal;