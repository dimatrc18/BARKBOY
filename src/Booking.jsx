import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Clock, Users, MapPin, CheckCircle, Pencil } from 'lucide-react';

// ─── Café hours (0=Sun … 6=Sat) ──────────────────────────────────────────────
const CAFE_HOURS = {
    1: { open: 8, close: 19 },
    2: { open: 8, close: 19 },
    3: { open: 8, close: 19 },
    4: { open: 8, close: 19 },
    5: { open: 8, close: 19 },
    6: { open: 8, close: 19 },
    0: { open: 8, close: 19 },
};

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];
const DAY_NAMES = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

function generateSlots(dayOfWeek) {
    const h = CAFE_HOURS[dayOfWeek];
    if (!h) return [];
    const slots = [];
    for (let hr = h.open; hr < h.close - 1; hr++) {
        slots.push(`${String(hr).padStart(2, '0')}:00`);
        slots.push(`${String(hr).padStart(2, '0')}:30`);
    }
    slots.push(`${String(h.close - 1).padStart(2, '0')}:00`);
    return slots;
}

const isPast = d => { const t = new Date(); t.setHours(0, 0, 0, 0); return d < t; };

const fmtDate = d => d
    ? d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
    : '';

// ─── Step labels (for the summary chips) ────────────────────────────────────
const STEPS = ['date', 'time', 'guests', 'form'];

// ─── Fade-slide animation via inline keyframe ─────────────────────────────────
const STYLE = `
@keyframes stepIn {
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
}
.step-enter { animation: stepIn 0.38s cubic-bezier(.4,0,.2,1) both; }
`;

// ─── Mini Calendar ────────────────────────────────────────────────────────────
function MiniCalendar({ selectedDate, onSelect }) {
    const today = new Date();
    const [vy, setVy] = useState(today.getFullYear());
    const [vm, setVm] = useState(today.getMonth());

    const firstDay = new Date(vy, vm, 1).getDay();
    const daysInMonth = new Date(vy, vm + 1, 0).getDate();

    const prev = () => { if (vm === 0) { setVm(11); setVy(y => y - 1); } else setVm(m => m - 1); };
    const next = () => { if (vm === 11) { setVm(0); setVy(y => y + 1); } else setVm(m => m + 1); };

    const cells = [...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

    return (
        <div>
            {/* Month nav */}
            <div className="flex items-center justify-between mb-6">
                <button onClick={prev} className="p-2 rounded-full hover:bg-charcoal/5 cursor-pointer transition-colors">
                    <ChevronLeft className="w-4 h-4 text-charcoal" />
                </button>
                <span className="font-semibold text-charcoal">{MONTH_NAMES[vm]} {vy}</span>
                <button onClick={next} className="p-2 rounded-full hover:bg-charcoal/5 cursor-pointer transition-colors">
                    <ChevronRight className="w-4 h-4 text-charcoal" />
                </button>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 mb-2">
                {DAY_NAMES.map(d => (
                    <div key={d} className="flex justify-center">
                        <span className="text-[10px] font-bold text-charcoal/35 tracking-wider">{d}</span>
                    </div>
                ))}
            </div>

            {/* Days */}
            <div className="grid grid-cols-7 gap-y-1.5">
                {cells.map((day, i) => {
                    if (!day) return <div key={`e${i}`} />;
                    const date = new Date(vy, vm, day);
                    const dow = date.getDay();
                    const off = isPast(date) || !CAFE_HOURS[dow];
                    const sel = selectedDate &&
                        selectedDate.getDate() === day &&
                        selectedDate.getMonth() === vm &&
                        selectedDate.getFullYear() === vy;
                    const now = today.getDate() === day && today.getMonth() === vm && today.getFullYear() === vy;

                    return (
                        <button key={day} disabled={off}
                            onClick={() => onSelect(new Date(vy, vm, day))}
                            className={[
                                'flex items-center justify-center w-9 h-9 mx-auto rounded-full text-sm font-medium transition-all',
                                off ? 'text-charcoal/20 cursor-not-allowed' : 'cursor-pointer hover:bg-mustard/10',
                                sel ? 'bg-charcoal text-white hover:bg-charcoal' : '',
                                now && !sel ? 'ring-1 ring-mustard text-mustard' : '',
                            ].join(' ')}
                        >{day}</button>
                    );
                })}
            </div>

            {/* Legend */}
            <div className="flex gap-5 mt-5 text-xs text-charcoal/40">
                <span className="flex items-center gap-1.5"><span className="inline-block w-3 h-3 rounded-full ring-1 ring-mustard" />Today</span>
                <span className="flex items-center gap-1.5"><span className="inline-block w-3 h-3 rounded-full bg-charcoal/15" />Closed / past</span>
            </div>
        </div>
    );
}

// ─── Main Booking Page ────────────────────────────────────────────────────────
export default function Booking() {
    const [step, setStep] = useState('date');
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedTime, setSelectedTime] = useState(null);
    const [guests, setGuests] = useState(2);
    const [confirmed, setConfirmed] = useState(false);

    // go back to a specific step and clear everything after it
    const editStep = (s) => {
        if (s === 'date') { setSelectedDate(null); setSelectedTime(null); setGuests(2); setStep('date'); }
        if (s === 'time') { setSelectedTime(null); setGuests(2); setStep('time'); }
        if (s === 'guests') { setGuests(2); setStep('guests'); }
    };

    const handleDateSelect = (d) => {
        setSelectedDate(d);
        setSelectedTime(null);
        // small delay so calendar visually registers the selection
        setTimeout(() => setStep('time'), 320);
    };

    const handleTimeSelect = (t) => {
        setSelectedTime(t);
        setTimeout(() => setStep('guests'), 320);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setConfirmed(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // ── Confirmed ──────────────────────────────────────────────────────────────
    if (confirmed) return (
        <section className="bg-white min-h-screen flex items-center justify-center px-6 pt-24 pb-32">
            <div className="text-center max-w-sm mx-auto step-enter">
                <style>{STYLE}</style>
                <div className="w-20 h-20 rounded-full bg-mustard/15 flex items-center justify-center mx-auto mb-8">
                    <CheckCircle className="w-10 h-10 text-mustard" />
                </div>
                <h2 className="font-serif text-4xl font-bold text-charcoal mb-6">You're booked!</h2>

                <div className="bg-[#fdf8f2] rounded-2xl p-5 text-left space-y-3 border border-mustard/15 mb-8 text-sm">
                    <p className="flex items-center gap-2 text-charcoal font-medium">📅 {fmtDate(selectedDate)}</p>
                    <p className="flex items-center gap-2 text-charcoal font-medium">⏰ {selectedTime}</p>
                    <p className="flex items-center gap-2 text-charcoal font-medium">
                        <Users className="w-4 h-4 text-mustard" />{guests} {guests === 1 ? 'guest' : 'guests'}
                    </p>
                    <p className="flex items-center gap-2 text-charcoal font-medium">
                        <MapPin className="w-4 h-4 text-mustard" />BARKBOY, Brussels
                    </p>
                </div>

                <p className="text-charcoal/50 text-sm mb-8 leading-relaxed">
                    We'll see you soon. Walk-ins are always welcome too.
                </p>
                <button
                    onClick={() => { setConfirmed(false); setStep('date'); setSelectedDate(null); setSelectedTime(null); setGuests(2); }}
                    className="bg-charcoal text-cream px-8 py-3.5 rounded-full font-bold text-sm hover:bg-charcoal/80 transition-all cursor-pointer"
                >Book another table</button>
            </div>
        </section>
    );

    // ── Step slots ─────────────────────────────────────────────────────────────
    const timeSlots = selectedDate ? generateSlots(selectedDate.getDay()) : [];

    return (
        <section className="bg-white pt-24 pb-32 w-full min-h-screen">
            <style>{STYLE}</style>

            <div className="max-w-lg mx-auto px-6 mt-8">

                {/* Page title */}
                <div className="mb-10">
                    <span className="text-mustard font-bold uppercase tracking-widest text-xs">Reserve a Table</span>
                    <h1 className="font-serif text-5xl font-bold text-charcoal mt-3 leading-tight">
                        Come sit<br />with us.
                    </h1>
                    <p className="text-charcoal/50 text-base mt-3 leading-relaxed">
                        Just a few steps — we'll have a table ready.
                    </p>
                </div>

                {/* ── Summary pills (grow as user selects) ── */}
                {(selectedDate || selectedTime || (step === 'guests' && guests)) && (
                    <div className="flex flex-wrap gap-2 mb-8 step-enter">
                        {selectedDate && (
                            <button onClick={() => editStep('date')}
                                className="flex items-center gap-1.5 bg-charcoal text-cream text-xs font-semibold px-3.5 py-2 rounded-full hover:bg-charcoal/80 transition-all cursor-pointer group">
                                📅 {fmtDate(selectedDate)}
                                <Pencil className="w-3 h-3 opacity-0 group-hover:opacity-70 transition-opacity ml-0.5" />
                            </button>
                        )}
                        {selectedTime && (
                            <button onClick={() => editStep('time')}
                                className="flex items-center gap-1.5 bg-charcoal text-cream text-xs font-semibold px-3.5 py-2 rounded-full hover:bg-charcoal/80 transition-all cursor-pointer group">
                                ⏰ {selectedTime}
                                <Pencil className="w-3 h-3 opacity-0 group-hover:opacity-70 transition-opacity ml-0.5" />
                            </button>
                        )}
                        {step === 'form' && (
                            <button onClick={() => editStep('guests')}
                                className="flex items-center gap-1.5 bg-charcoal text-cream text-xs font-semibold px-3.5 py-2 rounded-full hover:bg-charcoal/80 transition-all cursor-pointer group">
                                <Users className="w-3 h-3" /> {guests} {guests === 1 ? 'guest' : 'guests'}
                                <Pencil className="w-3 h-3 opacity-0 group-hover:opacity-70 transition-opacity ml-0.5" />
                            </button>
                        )}
                    </div>
                )}

                {/* ── STEP: date ── */}
                {step === 'date' && (
                    <div key="date" className="step-enter bg-[#fdf8f2] rounded-3xl p-7 border border-mustard/15">
                        <p className="text-xs font-bold uppercase tracking-widest text-charcoal/40 mb-6">1 — Pick a date</p>
                        <MiniCalendar selectedDate={selectedDate} onSelect={handleDateSelect} />
                    </div>
                )}

                {/* ── STEP: time ── */}
                {step === 'time' && (
                    <div key="time" className="step-enter bg-[#fdf8f2] rounded-3xl p-7 border border-mustard/15">
                        <p className="text-xs font-bold uppercase tracking-widest text-charcoal/40 mb-6">2 — Choose a time</p>
                        {timeSlots.length === 0 ? (
                            <p className="text-charcoal/50 text-sm">Closed this day — tap the date above to change it.</p>
                        ) : (
                            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                                {timeSlots.map(slot => (
                                    <button key={slot} onClick={() => handleTimeSelect(slot)}
                                        className={[
                                            'py-3 px-2 rounded-xl text-sm font-medium border transition-all cursor-pointer',
                                            selectedTime === slot
                                                ? 'bg-charcoal text-white border-charcoal'
                                                : 'border-charcoal/15 text-charcoal hover:border-charcoal/40 hover:bg-charcoal/5',
                                        ].join(' ')}>
                                        {slot}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* ── STEP: guests ── */}
                {step === 'guests' && (
                    <div key="guests" className="step-enter bg-[#fdf8f2] rounded-3xl p-7 border border-mustard/15">
                        <p className="text-xs font-bold uppercase tracking-widest text-charcoal/40 mb-6">3 — How many guests?</p>

                        {/* Quick presets */}
                        <div className="flex flex-wrap gap-2 mb-6">
                            {[1, 2, 3, 4, 5, 6].map(n => (
                                <button key={n} onClick={() => setGuests(n)}
                                    className={[
                                        'w-12 h-12 rounded-xl text-sm font-bold border transition-all cursor-pointer',
                                        guests === n
                                            ? 'bg-charcoal text-white border-charcoal'
                                            : 'border-charcoal/15 text-charcoal hover:border-charcoal/40',
                                    ].join(' ')}>
                                    {n}
                                </button>
                            ))}
                            {/* Stepper for 7+ */}
                            <div className="flex items-center gap-3 ml-2">
                                <button onClick={() => setGuests(g => Math.max(1, g - 1))}
                                    className="w-10 h-10 rounded-full border border-charcoal/20 text-xl font-light hover:bg-charcoal/5 transition-colors cursor-pointer flex items-center justify-center">−</button>
                                <span className="text-xl font-bold text-charcoal w-6 text-center">{guests}</span>
                                <button onClick={() => setGuests(g => Math.min(12, g + 1))}
                                    className="w-10 h-10 rounded-full border border-charcoal/20 text-xl font-light hover:bg-charcoal/5 transition-colors cursor-pointer flex items-center justify-center">+</button>
                            </div>
                        </div>

                        {guests === 12 && (
                            <p className="text-xs text-charcoal/50 mb-4">For groups larger than 12, please call us directly.</p>
                        )}

                        <button onClick={() => setStep('form')}
                            className="bg-charcoal text-cream px-8 py-3.5 rounded-full font-bold text-sm hover:bg-charcoal/80 hover:scale-[1.02] transition-all cursor-pointer">
                            Continue →
                        </button>
                    </div>
                )}

                {/* ── STEP: form ── */}
                {step === 'form' && (
                    <div key="form" className="step-enter">
                        <h2 className="font-serif text-3xl font-bold text-charcoal mb-8">Your details</h2>
                        <form onSubmit={handleSubmit} className="flex flex-col gap-7">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="flex flex-col">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40 mb-2">First name *</label>
                                    <input required type="text" placeholder="Sophie"
                                        className="bg-transparent border-b border-charcoal/20 py-2 text-charcoal placeholder:text-charcoal/25 focus:outline-none focus:border-charcoal transition-colors" />
                                </div>
                                <div className="flex flex-col">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40 mb-2">Last name *</label>
                                    <input required type="text" placeholder="Dupont"
                                        className="bg-transparent border-b border-charcoal/20 py-2 text-charcoal placeholder:text-charcoal/25 focus:outline-none focus:border-charcoal transition-colors" />
                                </div>
                            </div>

                            <div className="flex flex-col">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40 mb-2">Email *</label>
                                <input required type="email" placeholder="sophie@example.com"
                                    className="bg-transparent border-b border-charcoal/20 py-2 text-charcoal placeholder:text-charcoal/25 focus:outline-none focus:border-charcoal transition-colors" />
                            </div>

                            <div className="flex flex-col">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40 mb-2">Phone (optional)</label>
                                <input type="tel" placeholder="+32 …"
                                    className="bg-transparent border-b border-charcoal/20 py-2 text-charcoal placeholder:text-charcoal/25 focus:outline-none focus:border-charcoal transition-colors" />
                            </div>

                            <div className="flex flex-col">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40 mb-2">Notes (allergies, high chair…)</label>
                                <textarea rows={2} placeholder="Let us know anything helpful…"
                                    className="bg-transparent border-b border-charcoal/20 py-2 text-charcoal placeholder:text-charcoal/25 focus:outline-none focus:border-charcoal transition-colors resize-none" />
                            </div>

                            <button type="submit"
                                className="bg-charcoal text-cream py-4 px-10 rounded-full font-bold text-sm hover:bg-charcoal/80 hover:scale-[1.01] transition-all cursor-pointer shadow-lg flex items-center gap-2 w-fit">
                                Confirm Reservation ☕
                            </button>
                        </form>
                    </div>
                )}

                {/* Café info below — always visible */}
                {step !== 'form' && (
                    <div className="mt-8 flex flex-col sm:flex-row gap-4 text-sm text-charcoal/50">
                        <div className="flex flex-col gap-2">
                            <div className="flex items-start gap-2">
                                <MapPin className="w-4 h-4 text-mustard mt-0.5 flex-shrink-0" />
                                <span>Rue de l'Enseignement 20 (Mon-Fri 8-18 · Sat-Sun 8-19)</span>
                            </div>
                            <div className="flex items-start gap-2">
                                <MapPin className="w-4 h-4 text-mustard mt-0.5 flex-shrink-0" />
                                <span>Cantersteen 55 (Mon-Sun 8-19)</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
