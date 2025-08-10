
import React, { useEffect } from 'react';

interface WelcomeViewProps {
  onContinue: () => void;
}

const WelcomeView: React.FC<WelcomeViewProps> = ({ onContinue }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onContinue();
        }, 4000); // Auto-continue after 4 seconds

        return () => clearTimeout(timer);
    }, [onContinue]);

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-[var(--color-bg)] text-center p-4 overflow-hidden animate-slow-fade-in">
            {/* Animated background blobs */}
            <div className="absolute w-72 h-72 md:w-96 md:h-96 bg-purple-500/20 rounded-full blur-3xl animate-blob opacity-50 mix-blend-lighten"></div>
            <div className="absolute top-20 left-10 md:top-40 md:left-40 w-72 h-72 md:w-96 md:h-96 bg-blue-500/20 rounded-full blur-3xl animate-blob animation-delay-2000 opacity-50 mix-blend-lighten"></div>
            <div className="absolute bottom-10 right-5 md:bottom-20 md:right-20 w-72 h-72 md:w-96 md:h-96 bg-pink-500/20 rounded-full blur-3xl animate-blob animation-delay-4000 opacity-50 mix-blend-lighten"></div>
            
            <div className="relative z-10 flex flex-col items-center">
                <h1 
                    className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 via-red-500 to-orange-400 animate-text-focus-in animate-gradient-animation"
                    style={{ backgroundSize: '200% auto' }}
                >
                    AI Institute
                </h1>
                <p 
                    className="mt-4 text-lg md:text-xl text-[var(--color-text-secondary)] animate-text-focus-in"
                    style={{ animationDelay: '0.5s', animationFillMode: 'backwards' }}
                >
                    Developed by Saksham Pathade
                </p>
            </div>
        </div>
    );
};

export default WelcomeView;
