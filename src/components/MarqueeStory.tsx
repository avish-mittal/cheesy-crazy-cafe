import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BEVERAGES } from '../data/beverages';

gsap.registerPlugin(ScrollTrigger);

interface MarqueeStoryProps {
  onSelectBeverage: (index: number) => void;
}

const MARQUEE_WORDS = [
  { word: 'COLD COFFEE', filled: true },
  { word: 'CHEESE PIZZA', filled: false },
  { word: 'OREO SHAKE', filled: true },
  { word: 'CRISPY MOMOS', filled: false },
  { word: 'CHOCO LAVA', filled: true },
  { word: 'PRATAP NAGAR', filled: false },
];

const CRAFT_PILLARS = [
  {
    num: '01',
    title: 'Extra-Cheesy Comfort',
    desc: 'Every pizza, cheese-burst burger, and pink-sauce pasta is loaded generously with bubbling mozzarella and house-seasoned sauces.',
  },
  {
    num: '02',
    title: 'Thick Café Shakes',
    desc: 'Spun fresh to order with real ice cream, crushed Oreos, strawberry compote, and chilled espresso — zero watery shortcuts.',
  },
  {
    num: '03',
    title: 'Jaipur’s Hangout Spot',
    desc: 'Pocket-friendly hangout near Kumbha Marg & Sector 18/11 — built for college crews, evening coffee catch-ups, and family treats.',
  },
];

export const MarqueeStory: React.FC<MarqueeStoryProps> = ({
  onSelectBeverage,
}) => {
  const storyRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.strip-pill', {
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: storyRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      gsap.to('.marquee-scroll-shift', {
        x: -110,
        ease: 'none',
        scrollTrigger: {
          trigger: storyRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.from('.story-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: storyRef.current,
          start: 'top 68%',
          once: true,
        },
      });
    }, storyRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={storyRef}
      className="relative bg-[#111318] text-white overflow-hidden pb-24"
    >
      {/* Top Flavor Strip Blocks */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {BEVERAGES.map((bev, idx) => (
            <button
              key={bev.id}
              type="button"
              onClick={() => {
                onSelectBeverage(idx);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="strip-pill group text-left rounded-2xl p-3.5 transition-transform hover:-translate-y-1 cursor-pointer border border-white/10"
              style={{ background: bev.cardGradient }}
            >
              <span className="block text-[10px] font-bold tracking-[0.2em] uppercase text-white/75">
                {bev.index} · ₹{bev.price}
              </span>
              <span className="block font-condensed text-lg tracking-wider text-white mt-0.5 group-hover:underline">
                {bev.kineticWord}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Kinetic Infinite Marquee */}
      <div className="border-y border-white/10 my-14 py-6 overflow-hidden select-none">
        <div className="marquee-scroll-shift">
          <div className="animate-marquee items-center gap-10">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((item, idx) => (
            <div key={idx} className="flex items-center gap-10 pr-10">
              <span
                className={`font-display text-6xl sm:text-7xl md:text-8xl tracking-tight uppercase whitespace-nowrap ${
                  item.filled
                    ? 'text-white'
                    : 'text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.45)]'
                }`}
              >
                {item.word}
              </span>
              <span className="text-amber-300 text-2xl sm:text-3xl">✦</span>
            </div>
          ))}
          </div>
        </div>
      </div>

      {/* Editorial Brand Philosophy */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 story-reveal">
            <p className="text-[11px] font-bold tracking-[0.24em] uppercase text-amber-300/80">
              CHEESY CRAZY CAFE · JAIPUR
            </p>
            <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-[44px] leading-[1.15] text-white mt-4">
              Good coffee, crazy cheese pulls, and your favourite table in
              Pratap Nagar.
            </h2>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {CRAFT_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="story-reveal rounded-3xl bg-white/[0.04] border border-white/10 p-6 space-y-3 hover:bg-white/[0.07] transition-colors"
              >
                <span className="inline-block text-xs font-bold tracking-[0.2em] text-amber-300">
                  {pillar.num}
                </span>
                <h3 className="font-serif-title text-xl text-white">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-[13px] leading-relaxed text-zinc-400">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
