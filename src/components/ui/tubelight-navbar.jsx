import React, { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "../../lib/utils"
import { MenuToggleIcon } from "./MenuToggleIcon"

export function NavBar({ items, className, activeTab, setActiveTab, onLogoClick, onBookClick, isDarkTheme }) {
    const [isMobile, setIsMobile] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768)
            if (window.innerWidth >= 768) {
                setMobileMenuOpen(false)
            }
        }

        handleResize()
        window.addEventListener("resize", handleResize)
        return () => window.removeEventListener("resize", handleResize)
    }, [])

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = "auto"
        }
        return () => {
            document.body.style.overflow = "auto"
        }
    }, [mobileMenuOpen])

    return (
        <div
            className={cn(
                "fixed top-0 left-0 w-full z-50 pt-4 px-6 md:px-12 flex flex-row items-center shadow-none justify-between pointer-events-none",
                className,
            )}
        >
            {/* LEFT: LOGO */}
            <div className="flex-shrink-0 pointer-events-auto">
                <button className="flex items-center outline-none cursor-pointer" onClick={onLogoClick}>
                    <h1
                        style={{ fontFamily: "'The Season', serif" }}
                        className={cn(
                            "text-2xl font-bold tracking-tight",
                            isDarkTheme ? "text-white" : "text-[#182B28]"
                        )}
                    >
                        Caffeine & Co.
                    </h1>
                </button>
            </div>

            {/* CENTER: DESKTOP ITEMS */}
            <div className={cn(
                "hidden md:flex items-center gap-2 border backdrop-blur-lg py-1 px-1 rounded-full shadow-sm pointer-events-auto",
                isDarkTheme ? "bg-white/10 border-white/20" : "bg-[#F5EDDC]/80 border-[#182B28]/10"
            )}>
                {items.map((item) => {
                    const Icon = item.icon
                    const isActive = activeTab === item.name

                    return (
                        <button
                            key={item.name}
                            onClick={() => setActiveTab(item.name)}
                            className={cn(
                                "relative cursor-pointer text-sm font-semibold px-4 py-2 sm:px-6 rounded-full transition-colors flex items-center gap-2",
                                isDarkTheme ? "text-white/80 hover:text-white" : "text-[#182B28]/80 hover:text-[#EB9633]",
                                isActive && (isDarkTheme ? "text-white text-shadow-sm font-bold" : "text-[#EB9633]")
                            )}
                        >
                            <span className="inline">{item.name}</span>
                            {isActive && (
                                <motion.div
                                    layoutId="lamp"
                                    className="absolute inset-0 w-full bg-[#EB9633]/5 rounded-full -z-10"
                                    initial={false}
                                    transition={{
                                        type: "spring",
                                        stiffness: 300,
                                        damping: 30,
                                    }}
                                >
                                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-[#EB9633] rounded-t-full">
                                        <div className="absolute w-12 h-6 bg-[#EB9633]/20 rounded-full blur-md -top-2 -left-2" />
                                        <div className="absolute w-8 h-6 bg-[#EB9633]/20 rounded-full blur-md -top-1" />
                                        <div className="absolute w-4 h-4 bg-[#EB9633]/20 rounded-full blur-sm top-0 left-2" />
                                    </div>
                                </motion.div>
                            )}
                        </button>
                    )
                })}

                {/* Book a Table — solid CTA inside the pill */}
                <button
                    onClick={onBookClick}
                    className={cn(
                        "ml-1 cursor-pointer text-sm font-bold px-5 py-2 rounded-full transition-all",
                        isDarkTheme
                            ? "bg-white text-[#182B28] hover:bg-white/90"
                            : "bg-[#182B28] text-white hover:bg-[#182B28]/80"
                    )}
                >
                    Book a Table
                </button>
            </div>

            {/* right spacer to keep logo left-aligned safely on desktop */}
            <div className="hidden md:block flex-shrink-0 w-8" />

            {/* RIGHT: MOBILE HAMBURGER */}
            <div className="md:hidden flex-shrink-0 pointer-events-auto z-[60]">
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className={cn(
                        "p-2 rounded-full backdrop-blur-md border transition-colors cursor-pointer",
                        (isDarkTheme && !mobileMenuOpen)
                            ? "bg-transparent border-white/30 text-white hover:bg-white/10"
                            : "bg-transparent border-[#182B28]/20 text-[#182B28] hover:bg-[#182B28]/5"
                    )}
                >
                    <MenuToggleIcon open={mobileMenuOpen} className="w-6 h-6" duration={400} />
                </button>
            </div>

            {/* MOBILE MENU FULLSCREEN OVERLAY */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="fixed inset-0 z-[50] bg-[#F5EDDC]/80 backdrop-blur-2xl flex flex-col items-center justify-center p-6 pointer-events-auto"
                    >
                        {/* Mobile Links */}
                        <div className="flex flex-col items-center gap-8 w-full max-w-sm mt-16">
                            {items.map((item) => {
                                const Icon = item.icon
                                const isActive = activeTab === item.name

                                return (
                                    <button
                                        key={item.name}
                                        onClick={() => {
                                            setActiveTab(item.name)
                                            setMobileMenuOpen(false)
                                        }}
                                        className={cn(
                                            "flex items-center gap-4 text-3xl font-serif font-bold transition-colors w-full p-4 justify-center border-b border-charcoal/10 last:border-0",
                                            isActive ? "text-mustard" : "text-charcoal hover:text-mustard"
                                        )}
                                    >
                                        <Icon className="w-8 h-8" />
                                        {item.name}
                                    </button>
                                )
                            })}

                            {/* Mobile Book CTA */}
                            <button
                                onClick={() => {
                                    onBookClick()
                                    setMobileMenuOpen(false)
                                }}
                                className="mt-8 bg-charcoal text-cream w-full py-5 rounded-full text-xl font-bold hover:bg-charcoal/80 transition-all shadow-lg active:scale-95"
                            >
                                Book a Table
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
