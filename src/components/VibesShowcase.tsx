import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Sparkles,
  CalendarClock,
  Users,
  MessageCircle,
  Star,
  Flame,
  Zap,
} from 'lucide-react';
import { CAFE_META } from '../data/beverages';

gsap.registerPlugin(ScrollTrigger);

const TIME_SLOTS = ['4:30 PM', '6:30 PM', '8:00 PM', '9:30 PM'] as const;
const OCCASIONS = ['Chill Hangout', 'Birthday Setup', 'College Squad'] as const;
const GUEST_COUNTS = ['2 Guests', '4 Guests', '6 Guests', '10+ Party'] as const;

export const VibesShowcase: React.FC = () => {
  const [guests, setGuests] = useState<(typeof GUEST_COUNTS)[number]>('4 Guests');
  const [slot, setSlot] = useState<(typeof TIME_SLOTS)[number]>('8:00 PM');
  const [occasion, setOccasion] = useState<(typeof OCCASIONS)[number]>('Chill Hangout');
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.vibes-left-card', {
        x: -44,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.from('.vibes-right-card', {
        x: 44,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      // Scrub wave on the 3 food preview cards as user scrolls
      gsap.to('.vibes-trio-side', {
        y: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to('.vibes-trio-center', {
        y: -22,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleBookTable = () => {
    const msg = encodeURIComponent(
      `Hi Cheesy Crazy Cafe (Pratap Nagar, Jaipur)! I'd like to reserve a table:\n• Guests: ${guests}\n• Time: Today at ${slot}\n• Occasion: ${occasion}`
    );
    window.open(
      `https://wa.me/${CAFE_META.whatsappNumber}?text=${msg}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section
      id="vibes"
      ref={sectionRef}
      className="relative bg-[#0c0d11] text-white py-20 sm:py-24 px-5 sm:px-8 border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[11px] font-bold tracking-[0.26em] uppercase text-amber-300 mb-2">
              PRATAP NAGAR&apos;S FAVOURITE HANGOUT
            </p>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.9] tracking-tight uppercase">
              CRAVINGS. VIBES. ZERO WAIT.
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
            Skip delivery app markups and weekend table waits — order fresh from
            our kitchen or lock in your squad&apos;s corner booth in 10 seconds.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Feature Visual Card */}
          <div className="vibes-left-card lg:col-span-7 relative rounded-[32px] overflow-hidden border border-white/15 bg-gradient-to-br from-[#23150e] via-[#141114] to-[#0a0b0e] p-7 sm:p-9 flex flex-col justify-between min-h-[420px] group">
            <div className="pointer-events-none absolute -right-16 -top-16 w-80 h-80 rounded-full bg-amber-400/15 blur-[90px] group-hover:bg-amber-400/25 transition-colors duration-700" />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-300/15 border border-amber-300/35 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.16em] uppercase text-amber-200">
                <Zap className="w-3.5 h-3.5" />
                Direct Kitchen Express
              </span>
              <span className="text-xs font-semibold text-zinc-400">
                Kumbha Marg · Sector 18 / 11
              </span>
            </div>

            {/* Layered Food Preview Trio */}
            <div className="relative z-10 grid grid-cols-3 gap-3 sm:gap-4 my-7">
              <div className="vibes-trio-side rounded-2xl overflow-hidden border border-white/15 aspect-[4/3] bg-black/40">
                <img
                  src="./assets/food/tandoori-pizza.jpg"
                  alt="Tandoori Paneer Pizza"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="vibes-trio-center rounded-2xl overflow-hidden border border-amber-300/35 aspect-[4/3] bg-black/40 -translate-y-2 shadow-2xl">
                <img
                  src="./assets/food/cheese-burger.jpg"
                  alt="Cheese Burst Veg Burger"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="vibes-trio-side rounded-2xl overflow-hidden border border-white/15 aspect-[4/3] bg-black/40">
                <img
                  src="./assets/food/choco-lava.jpg"
                  alt="Choco Lava & Ice Cream"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2 border-t border-white/10">
              <div>
                <h3 className="font-serif-title text-2xl sm:text-3xl text-white">
                  Hot out of the oven. No aggregator markup.
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                  Same café menu prices as dine-in — ready for pickup or local
                  Pratap Nagar drop in ~15 mins.
                </p>
              </div>
              <a
                href="#menu"
                className="shrink-0 inline-flex items-center gap-2 rounded-full bg-white text-black hover:bg-amber-200 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition-colors w-fit"
              >
                <Flame className="w-3.5 h-3.5" />
                Explore Full Menu
              </a>
            </div>
          </div>

          {/* Right Interactive Table & Birthday Reservation Card */}
          <div className="vibes-right-card lg:col-span-5 flex flex-col gap-6">
            <div className="flex-1 rounded-[32px] border border-amber-300/25 bg-gradient-to-b from-white/[0.07] to-white/[0.02] backdrop-blur-xl p-6 sm:p-7 flex flex-col justify-between space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CalendarClock className="w-5 h-5 text-amber-300" />
                  <h3 className="font-condensed tracking-[0.16em] text-2xl text-white">
                    BOOK A TABLE IN 10 SEC
                  </h3>
                </div>
                <span className="text-[10px] font-bold tracking-[0.16em] uppercase px-2.5 py-1 rounded-full bg-emerald-400/15 text-emerald-300 border border-emerald-400/30">
                  Instant WhatsApp
                </span>
              </div>

              {/* Guests */}
              <div className="space-y-2">
                <label className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400">
                  <Users className="w-3.5 h-3.5 text-amber-300" />
                  Party Size
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {GUEST_COUNTS.map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGuests(g)}
                      className={`py-2 rounded-xl text-[11px] font-semibold border transition-all cursor-pointer ${
                        guests === g
                          ? 'bg-amber-300 text-black border-amber-300 shadow-sm'
                          : 'bg-white/5 text-zinc-300 border-white/15 hover:bg-white/10'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Slot */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 block">
                  Evening Slot
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {TIME_SLOTS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSlot(t)}
                      className={`py-2 rounded-xl text-[11px] font-semibold border transition-all cursor-pointer ${
                        slot === t
                          ? 'bg-white text-black border-white'
                          : 'bg-white/5 text-zinc-300 border-white/15 hover:bg-white/10'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Occasion */}
              <div className="space-y-2">
                <label className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  Vibe / Occasion
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {OCCASIONS.map((occ) => (
                    <button
                      key={occ}
                      type="button"
                      onClick={() => setOccasion(occ)}
                      className={`py-2 px-2 rounded-xl text-[11px] font-semibold border transition-all cursor-pointer truncate ${
                        occasion === occ
                          ? 'bg-white text-black border-white'
                          : 'bg-white/5 text-zinc-300 border-white/15 hover:bg-white/10'
                      }`}
                    >
                      {occ}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={handleBookTable}
                className="shimmer-cta w-full py-3.5 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-black font-bold text-xs tracking-[0.15em] uppercase transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                Confirm Booth on WhatsApp
              </button>
            </div>

            {/* Bottom Social Proof Mini Row */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 text-center">
                <div className="inline-flex items-center justify-center gap-1 text-amber-300 font-extrabold text-xl">
                  4.8 <Star className="w-4 h-4 fill-amber-300" />
                </div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-400 mt-1">
                  Jaipur Favourite
                </p>
              </div>
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 text-center">
                <div className="text-white font-extrabold text-xl">₹500</div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-400 mt-1">
                  Avg For Two
                </p>
              </div>
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 text-center">
                <div className="text-emerald-300 font-extrabold text-xl">
                  11–11
                </div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-400 mt-1">
                  Open Daily
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
