import React from 'react';
import { Coffee, Leaf } from 'lucide-react';

const FloatingArt = ({ Icon, className }) => (
    <Icon className={`absolute text-charcoal opacity-5 pointer-events-none ${className}`} strokeWidth={1} />
);

export default function FullMenu() {
    const menuSections = [
        {
            title: 'HOT DRINKS',
            items: [
                { name: 'Espresso', price: '€3.50' },
                { name: 'Long Black', price: '€3.50' },
                { name: 'Batch Brew', price: '€4.50' },
                { name: 'Macchiato', price: '€4.00' },
                { name: 'Cortado', price: '€4.00' },
                { name: 'Cappuccino', price: '€4.20' },
                { name: 'Flat White', price: '€4.75' },
                { name: 'Latte', price: '€4.75' },
                { name: 'Mocha', price: '€5.00' },
                { name: 'Matcha Latte', price: '€5.00' },
                { name: 'Chai Latte', price: '€5.00' },
                { name: 'Golden Latte', price: '€5.00' },
                { name: 'Hot Chocolate', price: '€5.00' },
                { name: 'Extra Espresso Shot', price: '€1.00' },
                { name: 'Oat or Coco', price: 'Free' },
                { name: 'Loose Leaf Tea', price: '€4.25' },
                { name: 'Moroccan Tea w. Mint', price: '€4.25' },
            ]
        },
        {
            title: 'COLD DRINKS',
            items: [
                { name: 'Cold Brew', price: '€4.75' },
                { name: 'Iced Americano', price: '€4.00' },
                { name: 'Iced Latte', price: '€4.75' },
                { name: 'Cold Brew Nitro', price: '€5.25' },
                { name: 'Iced Matcha', price: '€5.00' },
                { name: 'Espresso Tonic', price: '€5.00' },
                { name: 'Orange Espresso', price: '€5.25' },
                { name: 'Homemade Lemonade', price: '€5.50' },
                { name: 'Fresh Juices', price: '€5.25' },
                { name: 'Matcha Lemonade', price: '€6.00' },
                { name: 'Make it a large cold drink', price: '+€2.00' },
                { name: 'Slow Drip Beans of your choice', price: '...' },
            ]
        },
        {
            title: 'BAKERY',
            subtitle: 'FRESHLY MADE DAILY IN OUR BARKBOY BAKERY',
            items: [
                { name: 'Butter Croissant', price: '€3.00' },
                { name: 'Cinnamon Bun', price: '€4.80' },
                { name: 'Cardamom Bun', price: '€4.80' },
                { name: 'Chocolate Bun', price: '€4.80' },
                { name: 'Seasonal / Almond Bun', price: '€4.80' },
                { name: 'Cookies', price: '€4.00' },
                { name: 'Signature Chunky White Choc Cranberries', price: '€4.00' },
                { name: 'Banana Pudding', price: '€5.50' },
            ]
        }
    ];

    return (
        <section className="bg-white pt-24 pb-32 px-6 relative w-full min-h-screen border-t border-charcoal/10">

            <div className="max-w-5xl mx-auto relative z-10 text-charcoal mt-8">
                <h2 className="font-serif text-5xl md:text-6xl font-bold text-center mb-24 text-charcoal tracking-tight">
                    BARKBOY Menu
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-20 mb-16">
                    {menuSections.map((section, idx) => (
                        <div key={idx} className={`gsap-fade-in w-full ${section.title === 'BAKERY' ? 'md:col-span-2 md:w-1/2 md:mx-auto' : ''}`}>
                            <div className="flex flex-col items-center justify-center mb-10">
                                <h3 className="font-serif font-bold text-xl tracking-[0.2em] relative text-charcoal uppercase text-center inline-block">
                                    [ {section.title} ]
                                </h3>
                                {section.subtitle && (
                                    <p className="font-bold text-sm tracking-widest text-charcoal uppercase text-center mt-3 bg-mustard/10 px-4 py-1.5 rounded-sm">
                                        {section.subtitle}
                                    </p>
                                )}
                            </div>

                            <ul className="flex flex-col gap-4 font-sans">
                                {section.items.map((item, i) => (
                                    <li key={i} className="flex items-center w-full group">
                                        <span className="font-medium pr-3 text-[15px] text-charcoal group-hover:text-mustard transition-colors">{item.name}</span>
                                        <span className="flex-grow border-b-[2px] border-dotted border-charcoal/40 mx-2 relative -top-1 opacity-70"></span>
                                        <span className="font-bold pl-3 text-[16px] font-serif text-charcoal">{item.price}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-20 pt-10 border-t border-charcoal/10 gsap-fade-in">
                    <p className="font-bold text-xs tracking-widest font-sans text-charcoal bg-charcoal text-cream inline-block px-4 py-2 uppercase mb-3">
                        #BITEMEBRUSSELS
                    </p>
                    <p className="text-sm tracking-widest text-charcoal uppercase font-bold">
                        BRING YOUR OWN CUP MIN 5 PCT
                    </p>
                    <p className="text-sm tracking-widest text-charcoal uppercase font-bold mt-1">
                        ALLERGEN INFO AVAILABLE
                    </p>
                </div>
            </div>
        </section>
    );
}
