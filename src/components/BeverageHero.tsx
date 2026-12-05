import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ChevronLeft,
  ChevronRight,
  MoveHorizontal,
  Check,
  Star,
  ShoppingBag,
  ArrowDown,
} from 'lucide-react';
import { BEVERAGES } from '../data/beverages';
import { Beverage, CustomizationSelection } from '../types/beverage';
import { IngredientParticles } from './IngredientParticles';

gsap.registerPlugin(ScrollTrigger);

interface BeverageHeroProps {
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  onAddToBag: (
    beverage: Beverage,
    customization: CustomizationSelection,
    unitPrice: number
  ) => void;
}

const DEFAULT_CUSTOMIZATION: CustomizationSelection = {
  size: 'Regular',
  milk: 'Regular Milk',
  sweetness: 'Classic',
  ice: 'Regular Ice',
  addons: [],
};

const isCafeOpenIST = (): boolean => {
  const now = new Date();
  const utcMinutes = now.getUTCHours() * 60 + now.getUTCMinutes();
  const istMinutes = (utcMinutes + 330) % 1440;
  return istMinutes >= 11 * 60 && istMinutes < 23 * 60;
};

export const BeverageHero: React.FC<BeverageHeroProps> = ({
  activeIndex,
  onSelectIndex,
  onAddToBag,
}) => {
  const active = BEVERAGES[activeIndex];
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const openNow = isCafeOpenIST();

  const dragStartRef = useRef<number | null>(null);
  const heroSectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cupEntranceRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);

  const navigate = useCallback(
    (dir: 'next' | 'prev') => {
      setDirection(dir);
      const nextIdx =
        dir === 'next'
          ? (activeIndex + 1) % BEVERAGES.length
          : (activeIndex - 1 + BEVERAGES.length) % BEVERAGES.length;
      onSelectIndex(nextIdx);
    },
    [activeIndex, onSelectIndex]
  );

  const jumpTo = (idx: number) => {
    if (idx === activeIndex) return;
    setDirection(idx > activeIndex ? 'next' : 'prev');
    onSelectIndex(idx);
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') navigate('next');
      if (e.key === 'ArrowLeft') navigate('prev');
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [navigate]);

  useEffect(() => {
    const enterX = direction === 'next' ? 140 : -140;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cupEntranceRef.current,
        {
          x: enterX,
          opacity: 0,
          scale: 0.86,
          rotation: direction === 'next' ? 6 : -6,
        },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      gsap.fromTo(
        wordRef.current,
        {
          x: enterX * 1.4,
          opacity: 0,
          scale: 0.94,
        },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      gsap.fromTo(
        infoRef.current,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out' }
      );
    }, stageRef);

    return () => ctx.revert();
  }, [activeIndex, direction]);

  // Smooth scroll-linked crane parallax as user scrolls down to Menu
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(wordRef.current, {
        y: -90,
        ease: 'none',
        scrollTrigger: {
          trigger: heroSectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(stageRef.current, {
        y: -45,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: heroSectionRef.current,
          start: '20% top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(dockRef.current, {
        y: 30,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: heroSectionRef.current,
          start: '35% top',
          end: '85% top',
          scrub: true,
        },
      });
    }, heroSectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: nx, y: ny });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    dragStartRef.current = e.clientX;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartRef.current === null) return;
    const delta = e.clientX - dragStartRef.current;
    setDragOffset(Math.max(-140, Math.min(140, delta)));
  };

  const endDrag = (e?: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartRef.current === null) return;
    if (e && e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (dragOffset < -50) {
      navigate('next');
    } else if (dragOffset > 50) {
      navigate('prev');
    }
    dragStartRef.current = null;
    setIsDragging(false);
    setDragOffset(0);
  };

  const handleAdd = () => {
    onAddToBag(active, DEFAULT_CUSTOMIZATION, active.price);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <section
      id="home"
      ref={heroSectionRef}
      onMouseMove={handleMouseMove}
      onDragStart={(e) => e.preventDefault()}
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between pt-20 pb-8 transition-all duration-700 select-none"
      style={{ background: active.bgGradient }}
    >
      {/* Subtle grain + ambient glow */}
      <div className="pointer-events-none absolute inset-0 noise-overlay opacity-35" />
      <div
        className="pointer-events-none absolute left-[55%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[580px] rounded-full blur-[130px] transition-colors duration-700"
        style={{ backgroundColor: active.glowColor }}
      />

      {/* Giant Kinetic Background Typography */}
      <div
        ref={wordRef}
        className="pointer-events-none absolute inset-0 flex items-center justify-center select-none z-10 overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-display uppercase tracking-[-0.02em] leading-none text-white/[0.17] whitespace-nowrap will-change-transform"
          style={{
            fontSize: 'clamp(7.5rem, 25vw, 26rem)',
            transform: `translate3d(${mouseOffset.x * -18}px, ${mouseOffset.y * -12}px, 0)`,
          }}
        >
          {active.kineticWord}
        </span>
      </div>

      {/* Floating Parallax Ingredients */}
      <IngredientParticles
        ingredients={active.ingredients}
        beverageId={active.id}
        mouseOffset={mouseOffset}
        accentColor={active.accentColor}
      />

      {/* Clean 2-Column Editorial Hero Stage */}
      <div
        ref={stageRef}
        className="relative z-30 flex-1 max-w-[1360px] w-full mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto py-4"
      >
        {/* Left: Flavor Editorial Details & Clean CTA */}
        <div
          ref={infoRef}
          className="lg:col-span-5 space-y-5 text-left order-2 lg:order-1"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-black/30 border border-white/20 backdrop-blur-md px-3.5 py-1.5 text-[10px] font-bold tracking-[0.16em] uppercase text-white/95">
            <span
              className={`w-2 h-2 rounded-full ${
                openNow ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
              }`}
            />
            <span>
              {openNow
                ? 'Open Now · Pratap Nagar'
                : 'Opens 11 AM · Pratap Nagar'}
            </span>
            <span className="text-white/40">|</span>
            <span className="inline-flex items-center gap-1 text-amber-300">
              4.8 <Star className="w-3 h-3 fill-amber-300" />
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px] font-bold tracking-[0.22em] uppercase text-white/75">
            <span>{active.index}</span>
            <span className="h-px w-6 bg-white/40" />
            <span>{active.category}</span>
          </div>

          <div>
            <h1 className="font-serif-title text-4xl sm:text-5xl xl:text-[64px] font-semibold tracking-tight text-white leading-[1.02]">
              {active.name}
            </h1>
            <p
              className="font-condensed tracking-[0.06em] text-2xl sm:text-3xl mt-2"
              style={{ color: active.accentColor }}
            >
              {active.tagline}
            </p>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-white/85 max-w-md">
            {active.description}
          </p>

          {/* Ingredient Pills */}
          <div className="flex flex-wrap gap-2 pt-1">
            {active.tags.map((tag) => (
              <span
                key={tag}
                className="px-3.5 py-1.5 rounded-full bg-white/12 border border-white/20 backdrop-blur-sm text-[10px] font-bold tracking-[0.14em] uppercase text-white/90"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Price + Clean Action Buttons */}
          <div className="pt-3 flex flex-wrap items-center gap-4">
            <div className="pr-2">
              <span className="block text-[10px] uppercase tracking-[0.22em] text-white/65 font-semibold">
                Price
              </span>
              <span className="text-4xl font-extrabold tracking-tight text-white">
                ₹{active.price}
              </span>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="shimmer-cta rounded-full bg-white hover:bg-amber-100 text-black font-bold text-xs tracking-[0.15em] uppercase px-7 py-4 shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all inline-flex items-center gap-2 cursor-pointer"
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  Added to Bag
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  Add to Bag — ₹{active.price}
                </>
              )}
            </button>

            <a
              href="#menu"
              className="rounded-full bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-md text-white font-semibold text-xs tracking-[0.14em] uppercase px-6 py-4 transition-all inline-flex items-center gap-2"
            >
              Full Menu
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Center-Right: Interactive 3D Draggable Beverage Cup */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center order-1 lg:order-2">
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onDragStart={(e) => e.preventDefault()}
            className="relative w-full max-w-[420px] sm:max-w-[480px] h-[410px] sm:h-[540px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none touch-pan-y"
            title="Drag left or right to switch flavors"
          >
            {/* Orbital Aura Rings behind the cup */}
            <div className="pointer-events-none absolute w-[320px] h-[320px] sm:w-[410px] sm:h-[410px] rounded-full border border-white/15 animate-slow-spin" />
            <div className="pointer-events-none absolute w-[260px] h-[260px] sm:w-[330px] sm:h-[330px] rounded-full border border-dashed border-white/20" />

            {/* Floor shadow */}
            <div className="pointer-events-none absolute bottom-5 w-52 h-9 rounded-full bg-black/50 blur-xl" />

            {/* GSAP-only entrance wrapper */}
            <div
              ref={cupEntranceRef}
              className="relative h-full flex items-center justify-center pointer-events-none"
            >
              {/* Separate pointer-tilt + drag wrapper so GSAP never fights React transform */}
              <div
                className={`h-full flex items-center justify-center will-change-transform ${
                  isDragging ? '' : 'transition-transform duration-200 ease-out'
                }`}
                style={{
                  transform: `perspective(1000px) rotateX(${mouseOffset.y * -9}deg) rotateY(${mouseOffset.x * 13}deg) translate3d(${dragOffset + mouseOffset.x * 16}px, ${mouseOffset.y * 10}px, 0) rotate(${dragOffset * 0.06}deg)`,
                }}
              >
                <img
                  src={active.image}
                  alt={active.name}
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                  className="h-[385px] sm:h-[510px] w-auto object-contain drop-shadow-[0_34px_55px_rgba(0,0,0,0.52)] pointer-events-none select-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Flavor Selector Dock */}
      <div
        ref={dockRef}
        className="relative z-30 max-w-[1440px] w-full mx-auto px-5 sm:px-8 pt-2 flex flex-col items-center gap-2.5"
      >
        <div className="flex items-center gap-2.5 sm:gap-3 bg-black/25 backdrop-blur-xl border border-white/15 rounded-full px-3 py-2 shadow-xl">
          <button
            type="button"
            onClick={() => navigate('prev')}
            aria-label="Previous flavor"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {BEVERAGES.map((bev, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={bev.id}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  aria-label={`Select ${bev.name}`}
                  className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border-2 transition-all duration-300 cursor-pointer flex items-center justify-center ${
                    isSelected
                      ? 'border-white scale-115 shadow-[0_0_20px_rgba(255,255,255,0.45)]'
                      : 'border-white/25 opacity-65 hover:opacity-100 hover:scale-105'
                  }`}
                  style={{ background: bev.cardGradient }}
                >
                  <img
                    src={bev.image}
                    alt={bev.name}
                    draggable={false}
                    className="h-9 w-auto object-contain translate-y-0.5 pointer-events-none"
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => navigate('next')}
            aria-label="Next flavor"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-3 text-[10px] font-bold tracking-[0.22em] uppercase text-white/60">
          <span>
            {activeIndex + 1} / {BEVERAGES.length}
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <MoveHorizontal className="w-3.5 h-3.5" />
            Drag or use arrows to explore
          </span>
        </div>
      </div>
    </section>
  );
};
