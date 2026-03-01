import React, { useRef } from 'react';

const reviews = [
    { name: 'Sophie De Smet', text: 'Such a cozy place in Ixelles. The flat white was perfect and the terrace is amazing on sunny days.' },
    { name: 'Thomas Vermeulen', text: 'Great specialty coffee and really friendly staff. You can tell they care about quality.' },
    { name: 'Marie Dubois', text: 'I love coming here in the morning before work. Calm atmosphere and excellent espresso.' },
    { name: 'Luca Rossi', text: "Best cappuccino I've had in Brussels so far. Warm vibe and beautiful interior." },
    { name: 'Noor El Amrani', text: 'A lovely spot to meet friends. The pastries and coffee are both delicious.' },
    { name: 'Julien Lefèvre', text: 'You feel welcome the moment you walk in. Good music, good coffee, good energy.' },
    { name: 'Emily Johnson', text: 'I stopped by while visiting Brussels and ended up coming back three times. Highly recommend.' },
    { name: 'Arnaud Peeters', text: 'Perfect place to work for a few hours. Great filter coffee and relaxed atmosphere.' },
    { name: 'Sofia Martinez', text: 'The terrace in the evening is such a vibe. Coffee during the day, wine at night — love it.' },
    { name: 'Youssef Benali', text: 'Quality beans, smooth espresso, and super kind staff. One of my favorite cafés in Ixelles.' },
];

const allReviews = [...reviews, ...reviews];

export default function ReviewsMarquee() {
    const trackRef = useRef(null);
    const isDragging = useRef(false);
    const startX = useRef(0);
    const scrollLeftRef = useRef(0);

    const onMouseDown = (e) => {
        isDragging.current = true;
        startX.current = e.pageX;
        scrollLeftRef.current = trackRef.current.scrollLeft;
        trackRef.current.style.animationPlayState = 'paused';
        trackRef.current.style.cursor = 'grabbing';
    };

    const onMouseUp = () => {
        isDragging.current = false;
        if (trackRef.current) {
            trackRef.current.style.animationPlayState = 'running';
            trackRef.current.style.cursor = 'grab';
        }
    };

    const onMouseMove = (e) => {
        if (!isDragging.current || !trackRef.current) return;
        e.preventDefault();
        const dx = e.pageX - startX.current;
        trackRef.current.scrollLeft = scrollLeftRef.current - dx * 1.5;
    };

    const onMouseLeave = () => {
        if (isDragging.current) onMouseUp();
    };

    return (
        <section className="bg-white w-full py-16 border-t border-charcoal/10 overflow-hidden gsap-fade-in">
            <style>{`
                @keyframes marquee-left {
                    0%   { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .reviews-track {
                    display: flex;
                    width: max-content;
                    animation: marquee-left 40s linear infinite;
                    cursor: grab;
                    user-select: none;
                }
            `}</style>

            <div className="text-center mb-10 px-6">
                <span className="text-mustard font-bold uppercase tracking-widest text-xs">Testimonials</span>
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mt-3 leading-tight">
                    What people say.
                </h2>
            </div>

            <div className="relative w-full overflow-x-hidden select-none">
                {/* Fade edges */}
                <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

                <div
                    ref={trackRef}
                    className="reviews-track"
                    onMouseDown={onMouseDown}
                    onMouseUp={onMouseUp}
                    onMouseMove={onMouseMove}
                    onMouseLeave={onMouseLeave}
                >
                    {allReviews.map((r, i) => (
                        <div
                            key={i}
                            className="flex-shrink-0 w-72 mx-3 p-6 rounded-2xl border border-charcoal/10 bg-white shadow-sm"
                        >
                            <div className="flex gap-1 mb-4">
                                {[...Array(5)].map((_, s) => (
                                    <svg key={s} className="w-4 h-4 fill-mustard" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                            <p className="text-charcoal/80 text-sm leading-relaxed mb-5">{r.text}</p>
                            <p className="font-semibold text-charcoal text-sm">{r.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
