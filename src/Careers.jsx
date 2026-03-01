import React, { useState, useRef } from 'react';
import { Coffee, Users, Star, ArrowRight, Upload, CheckCircle } from 'lucide-react';

export default function Careers() {
    const [submitted, setSubmitted] = useState(false);
    const [fileName, setFileName] = useState(null);
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFileName(e.target.files[0].name);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (submitted) {
        return (
            <section className="bg-white min-h-screen flex items-center justify-center px-6 border-t border-charcoal/10">
                <div className="text-center max-w-lg mx-auto">
                    <div className="w-20 h-20 rounded-full bg-mustard/20 flex items-center justify-center mx-auto mb-8">
                        <CheckCircle className="w-10 h-10 text-mustard" />
                    </div>
                    <h2 className="font-serif text-4xl md:text-5xl font-bold mb-5 text-charcoal">
                        Application Received!
                    </h2>
                    <p className="text-charcoal/60 text-lg leading-relaxed mb-10">
                        Thank you for reaching out. We've received your application and will be in touch within 5–7 business days. In the meantime, grab a coffee — you've earned it.
                    </p>
                    <button
                        onClick={() => setSubmitted(false)}
                        className="bg-mustard text-cream px-10 py-4 rounded-full font-bold text-lg hover:bg-mustard/90 hover:scale-105 transition-all inline-flex items-center gap-2"
                    >
                        Back to Careers
                    </button>
                </div>
            </section>
        );
    }

    return (
        <section className="bg-white pt-24 pb-32 px-6 relative w-full min-h-screen border-t border-charcoal/10">

            <div className="max-w-4xl mx-auto relative z-10 text-charcoal mt-8">
                {/* Heading */}
                <div className="text-center mb-24">
                    <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 text-charcoal tracking-tight">
                        Join Our Team
                    </h1>
                    <p className="text-lg md:text-xl text-charcoal/70 max-w-2xl mx-auto leading-relaxed">
                        We are fundamentally fueled by passion, purpose, and incredibly good coffee. We're always looking for warm, driven people to grow with us.
                    </p>
                </div>

                {/* Why Us Section */}
                <div className="mb-32">
                    <div className="flex justify-center mb-16">
                        <h3 className="font-sans font-bold text-sm tracking-[0.2em] text-charcoal uppercase text-center">
                            [ Why Caffeine & Co. ]
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <Users className="w-6 h-6 text-mustard" />,
                                title: 'Community First',
                                text: "We aren't just serving drinks; we are fostering a local hub. We prioritize our people and our neighborhood inside and out.",
                            },
                            {
                                icon: <Star className="w-6 h-6 text-mustard" />,
                                title: 'Continuous Growth',
                                text: 'From latte art workshops to management training, we invest heavily in the professional and personal development of our staff.',
                            },
                            {
                                icon: <Coffee className="w-6 h-6 text-mustard" />,
                                title: 'Artisan Craft',
                                text: "You'll work with some of the finest ethically sourced beans globally, using top-tier equipment in a stunning environment.",
                            },
                        ].map(({ icon, title, text }) => (
                            <div
                                key={title}
                                className="flex flex-col items-center text-center p-8 rounded-[24px] border border-mustard/35 bg-mustard/[0.07] shadow-sm hover:scale-[1.02] transition-transform"
                            >
                                <div className="w-14 h-14 rounded-full bg-mustard/25 flex items-center justify-center mb-6">
                                    {icon}
                                </div>
                                <h4 className="font-serif text-xl font-bold mb-3">{title}</h4>
                                <p className="text-charcoal/70 text-sm leading-relaxed">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Application Form */}
                <div className="bg-[#fdf8f2] rounded-[32px] p-8 md:p-16 border border-mustard/20 shadow-sm relative overflow-hidden">
                    <div className="max-w-2xl mx-auto relative z-10">
                        <h3 className="font-serif text-3xl font-bold mb-3 text-charcoal">Submit Your CV</h3>
                        <p className="text-charcoal/60 mb-10">
                            Don't see an exact role listed? Introduce yourself anyway. We're always eager to meet talent.
                        </p>

                        <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="flex flex-col group">
                                    <label className="text-xs font-bold uppercase tracking-wider text-charcoal/50 mb-2">First Name</label>
                                    <input required type="text" placeholder="Jane" className="bg-transparent border-b border-charcoal/30 py-2 text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-mustard transition-colors" />
                                </div>
                                <div className="flex flex-col group">
                                    <label className="text-xs font-bold uppercase tracking-wider text-charcoal/50 mb-2">Last Name</label>
                                    <input required type="text" placeholder="Doe" className="bg-transparent border-b border-charcoal/30 py-2 text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-mustard transition-colors" />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="flex flex-col group">
                                    <label className="text-xs font-bold uppercase tracking-wider text-charcoal/50 mb-2">Email</label>
                                    <input required type="email" placeholder="jane@example.com" className="bg-transparent border-b border-charcoal/30 py-2 text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-mustard transition-colors" />
                                </div>
                                <div className="flex flex-col group">
                                    <label className="text-xs font-bold uppercase tracking-wider text-charcoal/50 mb-2">Desired Role</label>
                                    <select required className="bg-transparent border-b border-charcoal/30 py-2 text-charcoal focus:outline-none focus:border-mustard transition-colors appearance-none cursor-pointer">
                                        <option value="" disabled selected>Select a position</option>
                                        <option value="barista">Head Barista</option>
                                        <option value="manager">Store Manager</option>
                                        <option value="kitchen">Kitchen / Pastry Chef</option>
                                        <option value="other">Other / General Inquiry</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex flex-col group">
                                <label className="text-xs font-bold uppercase tracking-wider text-charcoal/50 mb-2">Cover Letter / Intro</label>
                                <textarea rows="4" placeholder="Tell us a little bit about yourself and why you'd be a great fit..." className="bg-transparent border-b border-charcoal/30 py-2 text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-mustard transition-colors resize-none"></textarea>
                            </div>

                            {/* File upload — clicking the div triggers the hidden input */}
                            <div className="flex flex-col gap-3">
                                <label className="text-xs font-bold uppercase tracking-wider text-charcoal/50">Upload CV / Resume</label>
                                <div
                                    className="border border-dashed border-mustard/50 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:bg-mustard/5 hover:border-mustard transition-colors cursor-pointer group"
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    <div className="w-12 h-12 rounded-full bg-mustard/15 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                                        <Upload className="w-5 h-5 text-mustard" />
                                    </div>
                                    {fileName ? (
                                        <>
                                            <span className="text-sm font-semibold text-mustard">{fileName}</span>
                                            <span className="text-xs text-charcoal/50 mt-1">Click to change file</span>
                                        </>
                                    ) : (
                                        <>
                                            <span className="text-sm font-semibold text-charcoal">Click to upload or drag & drop</span>
                                            <span className="text-xs text-charcoal/50 mt-1">PDF or Word Doc (Max 5MB)</span>
                                        </>
                                    )}
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept=".pdf,.doc,.docx"
                                        className="hidden"
                                        onChange={handleFileChange}
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="bg-mustard text-cream w-full py-4 rounded-full font-bold text-lg mt-4 hover:bg-mustard/90 hover:scale-[1.01] transition-all flex items-center justify-center gap-2 shadow-lg"
                            >
                                Submit Application <ArrowRight className="w-5 h-5" />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
