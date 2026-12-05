import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Clock, ArrowRight, Check, PhoneCall, ExternalLink } from 'lucide-react';
import { CAFE_META, STORE_LOCATIONS } from '../data/beverages';

gsap.registerPlugin(ScrollTrigger);

export const StoresFooter: React.FC = () => {
  const [phone, setPhone] = useState('');
  const [booked, setBooked] = useState(false);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.outlet-card', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    const msg = encodeURIComponent(
      `Hi Cheesy Crazy Cafe (Pratap Nagar)! Please share student combo offers & table availability on my number: ${phone.trim()}`
    );
    window.open(
      `https://wa.me/${CAFE_META.whatsappNumber}?text=${msg}`,
      '_blank',
      'noopener,noreferrer'
    );
    setBooked(true);
    setPhone('');
  };

  return (
    <footer
      id="stores"
      ref={footerRef}
      className="bg-[#090a0d] text-white border-t border-white/10 pt-20 pb-12 px-5 sm:px-8"
    >
      <div className="max-w-[1440px] mx-auto space-y-16">
        {/* Store Locations */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-bold tracking-[0.24em] uppercase text-amber-300/80 mb-2">
                VISIT US IN JAIPUR · {CAFE_META.costForTwo}
              </p>
              <h2 className="font-display text-5xl sm:text-6xl uppercase tracking-tight">
                OUR JAIPUR OUTLETS
              </h2>
            </div>
            <a
              href={`https://wa.me/${CAFE_META.whatsappNumber}?text=${encodeURIComponent(
                'Hi Cheesy Crazy Cafe! I would like to book a table / place an order.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-400 hover:bg-emerald-300 text-black font-bold text-xs tracking-[0.14em] uppercase px-5 py-3 transition-colors w-fit"
            >
              <PhoneCall className="w-4 h-4" />
              WhatsApp Table / Order
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STORE_LOCATIONS.map((store, idx) => (
              <div
                key={store.city}
                className={`outlet-card rounded-3xl border p-6 space-y-4 transition-colors ${
                  idx === 0
                    ? 'bg-amber-300/[0.08] border-amber-300/35'
                    : 'bg-white/[0.04] border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-condensed tracking-[0.16em] text-xl text-white">
                    {store.city}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                </div>

                <div className="space-y-2 text-xs text-zinc-300">
                  <p className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                    <span>{store.address}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-zinc-400 shrink-0" />
                    <span>{store.hours}</span>
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                  <p className="text-[11px] font-medium text-amber-200/90">
                    {store.specialty}
                  </p>
                  <a
                    href={store.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-3 py-1.5 text-[10px] font-bold tracking-wider uppercase text-white transition-colors"
                  >
                    Directions
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Table / Birthday Party Booking CTA */}
        <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-md">
            <h3 className="font-serif-title text-2xl sm:text-3xl text-white">
              Planning a hangout or birthday treat?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400">
              Drop your mobile number for quick table reservations and student
              combo offers at Cheesy Crazy Cafe, Pratap Nagar.
            </p>
          </div>

          {booked ? (
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-5 py-3 text-xs font-semibold text-emerald-200">
              <Check className="w-4 h-4" />
              Request received! Our Pratap Nagar café team will reach out soon.
            </div>
          ) : (
            <form
              onSubmit={handleJoin}
              className="flex flex-col sm:flex-row w-full lg:w-auto gap-3"
            >
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="w-full sm:w-72 rounded-full bg-black/50 border border-white/20 px-5 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-300"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-300 text-black hover:bg-amber-200 px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] transition-colors cursor-pointer"
              >
                Reserve / Offers
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 text-[11px] text-zinc-500">
          <p className="font-condensed tracking-[0.2em] text-base text-white/80">
            {CAFE_META.brandName}
          </p>
          <p>
            © {new Date().getFullYear()} Cheesy Crazy Cafe · Sector 18 / 11,
            Pratap Nagar, Jaipur.
          </p>
          <div className="flex gap-6">
            <a href="#home" className="hover:text-white transition-colors">
              Top
            </a>
            <a href="#menu" className="hover:text-white transition-colors">
              Menu
            </a>
            <a href="#story" className="hover:text-white transition-colors">
              Our Vibe
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
