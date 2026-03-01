import React from 'react';
import { Coffee, Leaf } from 'lucide-react';

const FloatingArt = ({ Icon, className }) => (
    <Icon className={`absolute text-charcoal opacity-5 pointer-events-none ${className}`} strokeWidth={1} />
);

export default function FullMenu() {
    const menuSections = [
        {
            title: 'COFFEE',
            items: [
                { name: 'Espresso', price: '2.6' },
                { name: 'Espresso Macchiato', price: '3.3' },
                { name: 'Double Espresso', price: '3.5' },
                { name: 'Americano', price: '3.0' },
                { name: 'Cappuccino', price: '4.3' },
                { name: 'Cortado', price: '4.3' },
                { name: 'Flat White', price: '4.8' },
                { name: 'Cafe Latte', price: '4.5' },
                { name: 'Filter (Batch Brew)', price: '4.0' },
                { name: 'Cold Brew', price: '5.5' },
            ]
        },
        {
            title: 'WARM DRINKS',
            items: [
                { name: 'Hot Chocolate', price: '5.5' },
                { name: 'Matcha Latte', price: '6.5' },
                { name: 'Chai Latte (Oat milk)', price: '5.5' },
                { name: 'Fresh Tea (Mint/Ginger)', price: '5.5' },
            ]
        },
        {
            title: 'ALL DAY FOOD',
            items: [
                { name: 'Viennoiserie / Pastries', price: '3.5' },
                { name: 'Cookie', price: '3.5' },
                { name: 'Pastel de Nata', price: '3.5' },
                { name: 'Cake', price: '5.5' },
                { name: 'Vegan Cake', price: '5.5' },
                { name: 'Seasonal Tart', price: '6.0' },
                { name: 'Roasted Almonds', price: '4.6' },
                { name: 'Soup of the Day', price: '8.5' },
            ]
        },
        {
            title: 'SOFTS',
            items: [
                { name: 'Still Water', price: '2.6' },
                { name: 'Sparkling Water', price: '2.6' },
                { name: 'Tonic', price: '5.5' },
                { name: 'Ginger Beer', price: '5.6' },
                { name: 'Homemade Lemonade', price: '4.8' },
                { name: 'Fresh Orange Juice', price: '5.5' },
            ]
        },
        {
            title: 'COCKTAILS',
            items: [
                { name: 'Espresso Martini', price: '9.9' },
                { name: 'Irish Coffee', price: '9.0' },
                { name: 'White Russian', price: '9.5' },
                { name: 'Bloody Mary', price: '11.0' },
                { name: 'Gin Tonic', price: '11.0' },
            ]
        }
    ];

    return (
        <section className="bg-white pt-24 pb-32 px-6 relative w-full min-h-screen border-t border-charcoal/10">

            <div className="max-w-5xl mx-auto relative z-10 text-charcoal mt-8">
                <h2 className="font-serif text-5xl md:text-6xl font-bold text-center mb-24 text-charcoal tracking-tight">
                    Caffeine & Co. Menu
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-20">
                    {menuSections.map((section, idx) => (
                        <div key={idx} className="gsap-fade-in w-full">
                            <div className="flex justify-center mb-10">
                                <h3 className="font-serif font-bold text-xl tracking-[0.2em] relative text-charcoal uppercase text-center inline-block">
                                    [ {section.title} ]
                                </h3>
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
            </div>
        </section>
    );
}
