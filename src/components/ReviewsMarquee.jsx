import React, { useRef } from 'react';

const reviews = [
    { name: 'Unknown', text: 'Perfect spot to grab breakfast. We visited this coffee shop on most days during our city break and would recommend. They offer a good selection of drinks including earl grey tea and also your choice of buns including chocolate, cinnamon and almond. Prices are fair with good value for money. Indoor and outdoor seating available and also takeout. Big shout out the lovely staff who are friendly and welcoming and make this charming place what it is!' },
    { name: 'Wendy', text: 'Lovely aesthetic spot for a coffee and bun! I tried the cardamom bun and it was delicious. The man who served me (he seemed like the owner) was really friendly and accommodating! Would definitely recommend for a nice break from the city :)' },
    { name: 'Julia', text: 'Delicious coffee, matcha, chai and their chocolate bun is to die for! Their iced drink cans are also very fun. …' },
    { name: 'Lia', text: 'Honestly some of the very best cinnamon buns I have ever tried and one of my favorite coffee spots in Brussels! All the staff is super kind and welcoming, the coffee is fantastic and the …' },
    { name: 'Yu-Ching (Frances)', text: 'Coffee is very professional. Nice match latte too. Went here twice in two days. Cold drinks with a can style cup. Cool design cool people and place. Recommend it for tourists. The chocolate bun and cinnamon bun were also really delicious 🤤 …' },
    { name: 'David Utrera', text: 'This is the best coffee shop we found while visiting Brussels from the US. After discovering it, we went there almost every day of our trip. …' },
    { name: 'Matthew Harvie', text: 'Fantastic coffee and the lemonade is absolutely fantastic, I highly recommend it. Their cinnamon bun was also delicious. The staff were very friendly and helpful and a credit to the shop too. If you are in Brussels I highly recommend a visit here for the coffee. Fantastic.' },
    { name: 'mols', text: 'Really cute place with the best matcha in Brussels. Recommended take out, but has a terrace seating' },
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
