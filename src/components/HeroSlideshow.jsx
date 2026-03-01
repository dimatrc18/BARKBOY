import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';

const images = [
    '/images/hero-1.webp',
    '/images/hero-2.webp',
    '/images/hero-3.webp',
    '/images/hero-4.webp',
    '/images/new-team-image-hero.webp'
];

export default function HeroSlideshow({ onExploreClick, onBookClick }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 2800); // changes image every 2.8 seconds

        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative w-full h-[100vh] min-h-[600px] flex flex-col items-center justify-center overflow-hidden -mt-24 pt-24 bg-charcoal">
            {/* Slideshow Background */}
            {images.map((img, idx) => (
                <div
                    key={img}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${idx === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                >
                    <img src={img} alt={`Hero coffee scene ${idx + 1}`} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-charcoal/40" /> {/* Dark overlay for text readability */}

                </div>
            ))}
            {/* Subtle fade overlay at the very top for Navbar readability if needed */}
            <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-cream/70 to-transparent z-[5] pointer-events-none" />

            {/* Content Overlay */}
            <div className="relative z-20 flex flex-col items-center text-center px-6 mt-16 gsap-fade-in">
                <h1 className="font-serif text-4xl md:text-[2.5rem] lg:text-[3.5rem] font-bold leading-[1.1] mb-8 text-cream drop-shadow-lg tracking-tight">
                    Coffee worth <br className="hidden md:block" /> slowing down for
                </h1>

                {/* Social Proof Middle */}
                <div className="flex items-center gap-4 bg-white/10 px-6 py-3 rounded-full border border-cream/20 mb-10 backdrop-blur-md shadow-xl">
                    <div className="flex -space-x-3">
                        {[1, 2, 3].map(i => (
                            <img key={i} src={`https://i.pravatar.cc/100?img=${i + 15}`} alt="avatar" className="w-8 h-8 rounded-full border-2 border-transparent" />
                        ))}
                    </div>
                    <div className="flex flex-col items-start drop-shadow">
                        <div className="flex text-mustard">
                            {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                        </div>
                        <span className="text-sm font-semibold text-cream">470+ Happy Customers</span>
                    </div>
                </div>

                {/* Buttons Row */}
                <div className="flex flex-col sm:flex-row items-center gap-4">
                    <button
                        onClick={onExploreClick}
                        className="bg-white text-charcoal border border-transparent px-10 py-4 rounded-full font-bold text-lg hover:scale-105 hover:bg-white/90 transition-all shadow-xl flex items-center gap-2 outline-none cursor-pointer"
                    >
                        Explore Our Menu
                    </button>
                </div>
            </div>

            {/* Slideshow indicators */}
            <div className="absolute bottom-10 flex gap-2 z-20">
                {images.map((_, idx) => (
                    <div
                        key={idx}
                        className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-8 bg-mustard' : 'w-2 bg-cream/50'}`}
                    />
                ))}
            </div>
        </section>
    );
}
