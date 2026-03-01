import React from 'react';
import { cn } from '../../lib/utils';

const Swirls = () => (
    <>
        <svg
            className="absolute top-0 left-0 -translate-x-1/3 -translate-y-1/3 text-charcoal/5"
            width="600"
            height="600"
            viewBox="0 0 600 600"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <path
                d="M515.266 181.33C377.943 51.564 128.537 136.256 50.8123 293.565C-26.9127 450.874 125.728 600 125.728 600"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
            />
        </svg>
        <svg
            className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 text-charcoal/5"
            width="700"
            height="700"
            viewBox="0 0 700 700"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <path
                d="M26.8838 528.274C193.934 689.816 480.051 637.218 594.397 451.983C708.742 266.748 543.953 2.22235 543.953 2.22235"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
            />
        </svg>
    </>
);

export function FloatingFoodHero({
    title,
    description,
    images,
    className,
    children
}) {
    return (
        <section
            className={cn(
                'relative w-full min-h-[60vh] lg:min-h-[80vh] flex flex-col items-center justify-center overflow-hidden py-20 md:py-32',
                className
            )}
        >
            <div className="absolute inset-0 z-0 pointer-events-none">
                <Swirls />
            </div>

            {/* Render floating images */}
            <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
                {images.map((image, index) => (
                    <img
                        key={index}
                        src={image.src}
                        alt={image.alt}
                        className={cn('absolute object-contain', image.className)}
                        style={{ animationDelay: `${index * 300}ms` }}
                    />
                ))}
            </div>

            {/* Text Content */}
            <div className="relative z-20 w-full container mx-auto px-4 text-center max-w-5xl">
                {(title || description) && (
                    <div className="mb-16">
                        {title && (
                            <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl font-serif">
                                {title}
                            </h1>
                        )}
                        {description && (
                            <p className="mt-6 text-lg leading-8 text-black/70 max-w-2xl mx-auto">
                                {description}
                            </p>
                        )}
                    </div>
                )}

                {/* Render children (like the menu) */}
                {children}
            </div>
        </section>
    );
}
