import React, { useState } from 'react';
import { Coffee, Leaf, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { InView } from './components/ui/in-view';
import { motion } from 'framer-motion';

const FloatingArt = ({ Icon, className }) => (
    <Icon className={`absolute text-charcoal opacity-5 pointer-events-none ${className}`} strokeWidth={1} />
);

function InViewImagesGrid() {
    return (
        <div className="w-full">
            <div className="flex items-end justify-center pb-12">
                <InView
                    viewOptions={{ once: true, margin: "0px 0px -250px 0px" }}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: { staggerChildren: 0.09 },
                        },
                    }}
                >
                    <div className="columns-2 gap-4 sm:columns-3">
                        {[
                            '/images/life-here-1.webp',
                            '/images/life-here-2.webp',
                            '/images/life-here-2-3.webp',
                            '/images/life-here-3.webp',
                            '/images/life-here-4.webp',
                            '/images/life-here-4-5.webp',
                            '/images/life-here-4-7.webp',
                            '/images/life-here-5.webp',
                            '/images/life-here-7.webp',
                            '/images/life-here-9.webp',
                        ].map((imgSrc, index) => {
                            return (
                                <motion.div
                                    variants={{
                                        hidden: { opacity: 0, scale: 0.8, filter: "blur(10px)" },
                                        visible: { opacity: 1, scale: 1, filter: "blur(0px)" },
                                    }}
                                    key={index}
                                    className="mb-4"
                                >
                                    <img
                                        src={imgSrc}
                                        alt={`Life here ${index + 1}`}
                                        className="size-full rounded-2xl border border-charcoal/10 shadow-sm object-cover"
                                    />
                                </motion.div>
                            );
                        })}
                    </div>
                </InView>
            </div>
        </div>
    );
}

const faqs = [
    {
        question: "Find Us",
        answer: (
            <span>
                Rue de l'Enseignement 20, 1000 Bruxelles<br />
                Cantersteen 55, 1000 Bruxelles<br />
                <a
                    href="https://maps.google.com/?q=BARKBOY+Brussels"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-mustard underline underline-offset-2 mt-1"
                >
                    Google Maps <ExternalLink className="w-3 h-3" />
                </a>
            </span>
        ),
    },
    {
        question: "Opening Hours",
        answer: (
            <span>
                <strong className="block mb-1">Enseignement 20</strong>
                Mon-Fri: 8am - 6pm<br />
                Sat-Sun: 8am - 7pm<br /><br />
                <strong className="block mb-1">Cantersteen 55</strong>
                Mon-Sun: 8am - 7pm
            </span>
        ),
    },
    {
        question: "The Space",
        answer: (
            <span>
                Wheelchair accessible entrance and restrooms.<br />
                Inclusive and welcoming to all.<br />
                Board games, sketchbooks, and quiet corners for slow afternoons.<br />
                Sunny terrace when Brussels decides to behave.
            </span>
        ),
    },
    {
        question: "Reservations",
        answer: (
            <span>
                Walk-ins are always welcome.<br /><br />
                However — if you're planning to visit on a sunny evening, a weekend afternoon, or during terrace season, we strongly recommend reserving a table. Brussels fills up fast, and so do we.<br /><br />
                Groups of 6+ are kindly asked to book in advance.
            </span>
        ),
    },
    {
        question: "Events",
        answer: (
            <span>
                Live acoustic sessions and community evenings throughout the year.<br />
                Follow us on Instagram for upcoming dates.<br /><br />
                Are you a musician, artist, or creative soul?<br />
                Let's collaborate!
            </span>
        ),
    },
];

export default function OurStory({ onNavigate }) {
    const [openFaq, setOpenFaq] = useState(null);

    const toggleFaq = (index) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    return (
        <section className="bg-white pt-24 pb-32 relative w-full border-t border-charcoal/10 overflow-hidden">

            {/* Background decorative hearts — top-left & bottom-right */}
            <img
                src="/images/new-coffee-beans-heart.webp"
                alt=""
                aria-hidden="true"
                className="absolute top-[900px] md:top-[850px] lg:top-[750px] -left-[10rem] md:-left-[6rem] w-[14rem] md:w-[18rem] opacity-90 -rotate-12 pointer-events-none select-none mix-blend-multiply transition-all"
            />
            <img
                src="/images/new-coffee-beans-heart.webp"
                alt=""
                aria-hidden="true"
                className="absolute top-[2100px] -right-[6rem] w-[14rem] opacity-90 rotate-12 pointer-events-none select-none mix-blend-multiply"
            />

            <div className="max-w-3xl mx-auto px-6 relative z-10 text-charcoal mt-8">

                {/* NEW TEAM PHOTO — centered */}
                <div className="flex justify-center mb-12 gsap-fade-in">
                    <img
                        src="/images/team-image-new.webp"
                        alt="Our team"
                        className="w-[22rem] md:w-[28rem] lg:w-[34rem] object-contain rounded-2xl"
                    />
                </div>

                {/* WHY WE EXIST */}
                <div className="text-center mb-12 gsap-fade-in">
                    <h1 className="font-serif text-4xl md:text-5xl font-bold mb-8 text-charcoal leading-tight">
                        Why We Exist
                    </h1>
                    <p className="text-lg text-charcoal/70 leading-relaxed mb-5 max-w-2xl mx-auto">
                        In the heart of Brussels, we built a café for people who believe coffee deserves time.
                    </p>
                    <p className="text-lg text-charcoal/70 leading-relaxed mb-5 max-w-2xl mx-auto">
                        We work with trusted producers, roast in small batches, and focus on flavors that tell a story — from bright, fruit-forward filters to rich, chocolatey espressos. Everything we serve, from specialty coffee to our daily baked buns and homemade lemonades, is chosen with intention.
                    </p>
                    <p className="text-lg text-charcoal/70 leading-relaxed max-w-2xl mx-auto">
                        Come slow down with us.
                    </p>
                </div>

                {/* CTA — Reserve a Seat */}
                <div className="flex justify-center mb-20 gsap-fade-in">
                    <a
                        href="#booking"
                        onClick={(e) => {
                            e.preventDefault();
                            document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="bg-mustard text-cream px-10 py-4 rounded-full font-bold text-lg hover:bg-mustard/90 hover:scale-105 transition-all shadow-lg inline-flex items-center gap-2 cursor-pointer"
                    >
                        Reserve a Seat
                        <span>→</span>
                    </a>
                </div>

                {/* DETAILS — Accordion Q&A */}
                <div className="max-w-2xl mx-auto mb-24 gsap-fade-in">
                    <div className="text-center mb-8">
                        <span className="text-mustard font-bold uppercase tracking-widest text-xs block">Details</span>
                    </div>
                    <div className="bg-cream/60 backdrop-blur-sm border border-charcoal/10 rounded-3xl overflow-hidden shadow-sm divide-y divide-charcoal/10">
                        {faqs.map((faq, idx) => (
                            <div key={idx} className="transition-all">
                                <button
                                    onClick={() => toggleFaq(idx)}
                                    className="w-full flex items-center justify-between px-8 py-6 text-left focus:outline-none cursor-pointer group"
                                >
                                    <span className="font-bold text-[17px] text-charcoal group-hover:text-mustard transition-colors">
                                        {faq.question}
                                    </span>
                                    <span className="w-7 h-7 rounded-full border border-charcoal/20 flex items-center justify-center bg-cream/80 text-charcoal flex-shrink-0 ml-4 transition-colors group-hover:border-mustard group-hover:text-mustard">
                                        {openFaq === idx ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                                    </span>
                                </button>
                                <div className={`overflow-hidden transition-all duration-300 ${openFaq === idx ? 'max-h-96 pb-6 px-8 opacity-100' : 'max-h-0 opacity-0'}`}>
                                    <p className="text-charcoal/70 leading-relaxed border-t border-charcoal/5 pt-5 text-[15px]">
                                        {faq.answer}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* LIFE HERE — Gallery + Careers CTA */}
                <div className="max-w-5xl mx-auto mb-24 z-20 relative gsap-fade-in">
                    <div className="text-center mb-4">
                        <span className="text-mustard font-bold uppercase tracking-widest text-xs mb-3 block">Life Here</span>
                    </div>
                    <InViewImagesGrid />
                    <div className="text-center mt-10">
                        <button
                            onClick={() => onNavigate?.('careers')}
                            className="bg-mustard text-cream px-10 py-4 rounded-full font-bold text-lg hover:bg-mustard/90 hover:scale-105 transition-all shadow-lg inline-flex items-center gap-2 cursor-pointer"
                        >
                            Join the Team
                            <span>→</span>
                        </button>
                    </div>
                </div>

                {/* Final Quote */}
                <div className="text-center py-16 px-6 max-w-3xl mx-auto border-t border-charcoal/10 mt-8 relative">
                    <img
                        src="/images/new-coffee-beans-heart.webp"
                        alt=""
                        className="w-12 h-12 object-contain mx-auto mb-8 mix-blend-multiply opacity-80"
                    />
                    <h2 className="font-serif text-3xl md:text-4xl leading-relaxed font-bold text-charcoal">
                        "Every sip tells the story of the ground it came from. Let's make it a story worth sharing."
                    </h2>
                </div>

            </div>
        </section>
    );
}
