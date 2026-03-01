import React, { useState, useEffect, useRef } from 'react';
import FullMenu from './FullMenu';
import Careers from './Careers';

import OurStory from './OurStory';
import Booking from './Booking';
import {
  Search, ShoppingCart, Leaf, Coffee, Star, MapPin,
  Phone, Mail, Clock, Quote, Menu as MenuIcon, User, Briefcase, BookOpen
} from 'lucide-react';
import { NavBar } from './components/ui/tubelight-navbar';
import HeroSlideshow from './components/HeroSlideshow';
import { FloatingFoodHero } from './components/ui/hero-section-7';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Wavy Divider Component
const WavyDivider = ({ fill = "#f1ede3" }) => (
  <div className="w-full overflow-hidden leading-0 -mb-[1px]">
    <svg
      className="relative block w-[calc(100%+1.3px)] h-[48px]"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
    >
      <path
        d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C60.25,29.98,124.75,69.58,197.68,79.54,238.9,85.15,280.9,70.52,321.39,56.44Z"
        fill={fill}
      ></path>
    </svg>
  </div>
);

// Floating Line Art Component
const FloatingArt = ({ Icon, className }) => (
  <Icon className={`absolute text-charcoal opacity-5 pointer-events-none ${className}`} strokeWidth={1} />
);

// Only bottom 2 remain absolutely positioned
const floatingMenuImages = [
  {
    src: '/images/coktail-emoji.webp',
    alt: 'Cocktail emoji',
    className: 'w-28 sm:w-48 bottom-[100px] sm:bottom-[120px] left-[2%] sm:left-[5%] md:left-[10%] xl:left-[15%] animate-float opacity-80 sm:opacity-100',
  },
  {
    src: '/images/tea-emoji.webp',
    alt: 'Tea emoji',
    className: 'w-28 sm:w-48 bottom-[60px] sm:bottom-[80px] right-[2%] sm:right-[5%] md:right-[10%] xl:right-[15%] animate-float opacity-80 sm:opacity-100',
  }
];

export default function App() {
  const container = useRef();
  const [currentPage, setCurrentPage] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // In the hero section, the height is approximately window.innerHeight.
      // We toggle to light theme once scrolled past 70% of window height.
      setIsScrolled(window.scrollY > window.innerHeight * 0.7);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered fade in
      gsap.utils.toArray('.gsap-fade-in').forEach((element) => {
        gsap.fromTo(element,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }, container);

    return () => ctx.revert();
  }, [currentPage]);

  return (
    <div ref={container} className="w-full bg-cream min-h-screen font-sans text-charcoal overflow-x-hidden">

      {/* A. NAVBAR */}
      <NavBar
        items={[
          { name: 'Menu', url: '#', icon: Coffee },
          { name: 'About Us', url: '#', icon: BookOpen },
          { name: 'Careers', url: '#', icon: Briefcase }
        ]}
        activeTab={currentPage === 'home' ? '' : currentPage === 'menu' ? 'Menu' : currentPage === 'story' ? 'About Us' : currentPage === 'careers' ? 'Careers' : ''}
        setActiveTab={(name) => {
          if (name === 'Menu') setCurrentPage('menu');
          else if (name === 'About Us') setCurrentPage('story');
          else if (name === 'Careers') setCurrentPage('careers');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onLogoClick={() => setCurrentPage('home')}
        onBookClick={() => { setCurrentPage('booking'); window.scrollTo(0, 0); }}
        isDarkTheme={currentPage === 'home' && !isScrolled}
      />

      {/* HOME OR MENU CONTENT */}
      {currentPage === 'home' ? (
        <>
          {/* B. HERO SECTION (Updated to Fullscreen Slideshow) */}
          <HeroSlideshow
            onExploreClick={() => {
              setCurrentPage('menu');
              window.scrollTo(0, 0);
            }}
            onBookClick={() => document.querySelector('footer')?.scrollIntoView({ behavior: 'smooth' })}
          />

          <FloatingFoodHero
            images={floatingMenuImages}
            className="bg-sand text-charcoal overflow-visible"
          >
            <div className="max-w-3xl mx-auto flex flex-col w-full gsap-fade-in relative z-20 pb-16 pt-8">
              {/* Heading */}
              <div className="text-center mb-4">
                <h2 className="font-serif text-5xl md:text-6xl font-bold tracking-tight text-charcoal mb-4">
                  Top Products of the Month
                </h2>
              </div>

              {/* TOP FLOATING IMAGES — in-flow, always between heading & menu */}
              <div className="relative flex justify-between items-start mb-6 pointer-events-none">
                {/* Cake — slightly larger, pushed further left, tilted */}
                <img
                  src="/images/cake-emoji.webp"
                  alt="Cake emoji"
                  className="w-32 sm:w-52 animate-float opacity-90 self-end -ml-4 sm:-ml-8"
                  style={{ animationDelay: '0ms', transform: 'rotate(-8deg) translateY(12px)' }}
                />
                {/* Croissant — slightly smaller, pushed further right, higher up */}
                <img
                  src="/images/coffee-plus-coraisant-emoji.webp"
                  alt="Coffee and croissant"
                  className="w-24 sm:w-40 animate-float opacity-90 self-start -mr-4 sm:-mr-8 mt-4"
                  style={{ animationDelay: '500ms' }}
                />
              </div>

              <div className="flex flex-col gap-4">
                {[
                  { name: 'Espresso', price: '2.6' },
                  { name: 'Flat White', price: '4.8' },
                  { name: 'Matcha Latte', price: '6.5' },
                  { name: 'Chai Latte (Oat milk)', price: '5.5' },
                  { name: 'Pastel de Nata', price: '3.5' },
                  { name: 'Carrot Cake', price: '4.0' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-end w-full group relative z-30">
                    <span className="font-medium pr-3 text-[16px] font-sans text-charcoal group-hover:text-mustard transition-colors flex items-center gap-2">
                      {item.name}
                    </span>
                    <span className="flex-grow border-b-[2px] border-dotted border-charcoal/20 mx-1 mb-[6px] group-hover:border-mustard/40 transition-colors"></span>
                    <span className="font-bold pl-3 text-[16px] font-sans text-charcoal group-hover:text-mustard transition-colors">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-24 md:mt-32 flex justify-center gsap-fade-in relative z-40">
                <button
                  onClick={() => {
                    setCurrentPage('menu');
                    window.scrollTo(0, 0);
                  }}
                  className="bg-charcoal text-cream px-8 py-3 rounded-full font-semibold hover:bg-charcoal/80 transition-colors shadow-sm text-lg flex items-center gap-2 cursor-pointer outline-none"
                >
                  View Full Menu
                  <span className="text-lg">→</span>
                </button>
              </div>
            </div>
          </FloatingFoodHero>

          {/* Note: Best Sellers, Sustainability, and Testimonials sections are hidden for now 
              so the Menu/Review sections can be aligned properly when added later. */}

          {/* ABOUT US TEASER — image left, text right */}
          <section className="bg-cream w-full py-20 md:py-28 border-t border-charcoal/10 gsap-fade-in">
            <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-12 md:gap-20 gsap-fade-in">
              {/* Image */}
              <div className="w-full md:w-[42%] flex-shrink-0">
                <img
                  src="/images/about-us-landing.webp"
                  alt="Our café in the heart of Ixelles"
                  className="w-full h-[420px] md:h-[500px] object-cover rounded-[2rem] shadow-md"
                />
              </div>

              {/* Text */}
              <div className="flex-1">
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-6 leading-tight">
                  Specialty coffee in the heart of Ixelles
                </h2>
                <p className="text-charcoal/70 text-lg leading-relaxed mb-10">
                  Come enjoy a delicious espresso or flat white on our sunny terrace, prepared by a professional barista. Not a coffee lover? Then be sure to try our tea, natural wine, and craft beer selection. We work with products we're proud of — local and intentional, wherever possible. You're very welcome.
                </p>
                <button
                  onClick={() => { setCurrentPage('story'); window.scrollTo(0, 0); }}
                  className="bg-charcoal text-cream px-8 py-4 rounded-full font-semibold text-base hover:bg-mustard transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  Learn More
                  <span>→</span>
                </button>
              </div>
            </div>
          </section>

          {/* NEW FULL-WIDTH CTA SECTION replacing reviews */}
          <section className="relative w-full h-[50vh] min-h-[500px] flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 w-full h-full">
              <img
                src="/images/new-team-image-hero.webp"
                alt="Our team"
                className="w-full h-full object-cover object-center"
              />
              {/* Dark Overlay for better text legibility */}
              <div className="absolute inset-0 bg-charcoal/30 backdrop-blur-[2px]"></div>
            </div>

            {/* Content Container */}
            <div className="relative z-10 flex flex-col items-center text-center px-6">
              <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight drop-shadow-xl">
                Coffee worth <br className="hidden sm:block" /> slowing down for
              </h2>

              {/* Social Proof Pill Container */}
              <div className="flex items-center gap-4 bg-charcoal/60 px-6 py-3 rounded-full border border-white/10 mb-10 backdrop-blur-md shadow-2xl">
                <div className="flex -space-x-3">
                  <img src="https://i.pravatar.cc/100?img=12" alt="avatar" className="w-10 h-10 rounded-full border-[3px] border-[#2A2A2A] object-cover" />
                  <img src="https://i.pravatar.cc/100?img=11" alt="avatar" className="w-10 h-10 rounded-full border-[3px] border-[#2A2A2A] object-cover" />
                  <img src="https://i.pravatar.cc/100?img=33" alt="avatar" className="w-10 h-10 rounded-full border-[3px] border-[#2A2A2A] object-cover" />
                </div>
                <div className="flex flex-col items-start drop-shadow">
                  <div className="flex gap-[2px] mb-0.5">
                    {/* Red stars matching the screenshot */}
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 text-[#E63946] fill-current drop-shadow-sm" />)}
                  </div>
                  <span className="text-[13px] font-bold text-white tracking-wide">470+ Happy Customers</span>
                </div>
              </div>

              {/* White primary CTA button matching the screenshot */}
              <button
                onClick={() => { setCurrentPage('menu'); window.scrollTo(0, 0); }}
                className="bg-white text-charcoal px-10 py-5 rounded-full font-bold text-lg hover:bg-cream hover:scale-105 transition-all shadow-xl cursor-pointer"
              >
                Explore Our Menu
              </button>
            </div>
          </section>          {/* MENU TEASER — centered illustration + text + CTA */}
          <section className="bg-white w-full py-20 md:py-28 border-t border-charcoal/10 gsap-fade-in">
            <div className="flex flex-col items-center text-center max-w-2xl mx-auto px-6 gsap-fade-in">
              {/* Centered illustration — 2× bigger */}
              <img
                src="/images/comics-couple.webp"
                alt="Couple enjoying coffee"
                className="w-96 md:w-[32rem] mb-10 object-contain mix-blend-multiply"
              />

              {/* Large serif headline */}
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-3 leading-tight">
                Coffee. Wine. Evenings worth staying for.
              </h2>
              <p className="text-charcoal/60 text-xl mb-10">Reserve your table.</p>

              {/* CTA → smooth scroll to booking */}
              <button
                onClick={() => { setCurrentPage('booking'); window.scrollTo(0, 0); }}
                className="bg-charcoal text-cream px-10 py-4 rounded-full font-bold text-base hover:bg-charcoal/80 hover:scale-105 transition-all shadow-lg cursor-pointer"
              >
                Claim Your Spot →
              </button>
            </div>
          </section>
        </>
      ) : currentPage === 'menu' ? (
        <FullMenu />
      ) : currentPage === 'careers' ? (
        <Careers />
      ) : currentPage === 'story' ? (
        <OurStory onNavigate={(page) => { setCurrentPage(page); window.scrollTo(0, 0); }} />
      ) : currentPage === 'booking' ? (
        <Booking />
      ) : null}



      {/* Footer Base */}
      <footer className="w-full px-6 py-16 border-t border-cream/10 z-20 relative bg-deep-slate pt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <h1 style={{ fontFamily: "'The Season', serif" }} className="text-2xl font-bold tracking-tight text-cream">Caffeine & Co.</h1>
            </div>
            <p className="text-cream/60 leading-relaxed mb-8 max-w-sm">
              A sanctuary for coffee lovers, dreamers, and early risers.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-cream">Find Us</h4>
            <ul className="space-y-4 text-sm text-cream/60">
              <li className="flex gap-2 items-start"><MapPin className="w-4 h-4 mt-0.5 text-mustard" /> Chaussée de Wavre 42, 1050 Ixelles</li>
              <li className="flex gap-2 items-center"><Phone className="w-4 h-4 text-mustard" /> +32 12 34 54 511</li>
              <li className="flex gap-2 items-center"><Mail className="w-4 h-4 text-mustard" /> hello@caffeine.co</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-cream">Explore</h4>
            <ul className="space-y-4 text-sm text-cream/60 flex flex-col items-start">
              <button onClick={() => { setCurrentPage('menu'); window.scrollTo(0, 0); }} className="hover:text-mustard transition-colors outline-none cursor-pointer">Our Menu</button>
              <button onClick={() => { setCurrentPage('story'); window.scrollTo(0, 0); }} className="hover:text-mustard transition-colors outline-none cursor-pointer">Our Story</button>
              <button onClick={() => { setCurrentPage('careers'); window.scrollTo(0, 0); }} className="hover:text-mustard transition-colors outline-none cursor-pointer">Careers</button>
              <button onClick={() => { setCurrentPage('booking'); window.scrollTo(0, 0); }} className="hover:text-mustard transition-colors outline-none cursor-pointer">Book a Table</button>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-cream">Hours</h4>
            <ul className="space-y-4 text-sm text-cream/60">
              <li className="flex justify-between border-b border-cream/10 pb-2"><span>Mon - Fri</span> <span>7:00 - 19:00</span></li>
              <li className="flex justify-between border-b border-cream/10 pb-2"><span>Saturday</span> <span>8:00 - 20:00</span></li>
              <li className="flex justify-between border-b border-cream/10 pb-2"><span>Sunday</span> <span>8:00 - 17:00</span></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-cream/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-cream/40">
          <p>© {new Date().getFullYear()} Caffeine & Co. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-mustard transition-colors">Instagram</a>
            <a href="#" className="hover:text-mustard transition-colors">Twitter</a>
            <a href="#" className="hover:text-mustard transition-colors">TikTok</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
