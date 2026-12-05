import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Plus, Check, Flame } from 'lucide-react';
import { BEVERAGES, CAFE_FOOD_MENU, QUICK_DINE_IN_MENU, QuickMenuItem } from '../data/beverages';
import { Beverage, MenuFoodItem } from '../types/beverage';

gsap.registerPlugin(ScrollTrigger);

interface MenuShowcaseProps {
  activeIndex: number;
  onSelectBeverage: (index: number) => void;
  onQuickAdd: (beverage: Beverage) => void;
  onQuickAddFood: (food: MenuFoodItem) => void;
  onQuickAddQuickItem: (item: QuickMenuItem) => void;
}

const CATEGORIES = [
  { id: 'all', label: 'All Menu' },
  { id: 'shakes', label: 'Shakes & Cold Coffee' },
  { id: 'pizzas', label: 'Pizzas & Pasta' },
  { id: 'bites', label: 'Burgers & Momos' },
  { id: 'desserts', label: 'Desserts' },
] as const;

type FilterId = (typeof CATEGORIES)[number]['id'];

export const MenuShowcase: React.FC<MenuShowcaseProps> = ({
  activeIndex,
  onSelectBeverage,
  onQuickAdd,
  onQuickAddFood,
  onQuickAddQuickItem,
}) => {
  const [filter, setFilter] = useState<FilterId>('all');
  const [quickGroup, setQuickGroup] = useState<QuickMenuItem['group']>('Sandwiches & Wraps');
  const [addedId, setAddedId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const showShakes = filter === 'all' || filter === 'shakes';
  const visibleFoods = CAFE_FOOD_MENU.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'shakes') return false;
    return item.category === filter;
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.menu-heading-reveal', {
        y: 44,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.menu-card-item', {
        y: 48,
        scale: 0.96,
        opacity: 0,
        duration: 0.72,
        stagger: { amount: 0.42, from: 'start' },
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [filter]);

  const flashAdded = (id: string) => {
    setAddedId(id);
    setTimeout(() => setAddedId(null), 1100);
  };

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="relative bg-[#fbf4f2] text-[#141416] py-20 sm:py-28 px-5 sm:px-8"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="menu-heading-reveal">
            <p className="text-[11px] font-bold tracking-[0.24em] uppercase text-amber-700 mb-2">
              PRATAP NAGAR · SECTOR 18 / 11 · JAIPUR
            </p>
            <h2 className="font-display text-6xl sm:text-7xl md:text-8xl leading-[0.88] tracking-tight text-[#141416] uppercase">
              THE MENU
            </h2>
          </div>

          <p className="menu-heading-reveal text-sm text-zinc-600 max-w-md leading-relaxed">
            From thick café-style cold coffees and freakshakes to molten cheese
            pizzas, crispy momos, and warm choco lava — pocket-friendly comfort
            at ~₹500 for two.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => {
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                  active
                    ? 'bg-[#141416] text-white shadow-md'
                    : 'bg-white text-zinc-700 border border-zinc-200 hover:border-zinc-400'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Shakes & Cold Coffees Grid */}
        {showShakes && (
          <div className="mb-14">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-condensed tracking-[0.14em] text-2xl text-zinc-900 uppercase">
                Signature Shakes &amp; Cold Coffees
              </h3>
              <span className="text-xs font-semibold text-zinc-500">
                Click Spotlight to customize
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {BEVERAGES.map((bev, idx) => {
                const isCurrentlyHero = idx === activeIndex;
                const isAdded = addedId === bev.id;

                return (
                  <article
                    key={bev.id}
                    className="menu-card-item group relative rounded-[30px] overflow-hidden text-white p-6 flex flex-col justify-between min-h-[460px] shadow-[0_20px_50px_rgba(20,20,22,0.12)] transition-transform duration-300 hover:-translate-y-1.5"
                    style={{ background: bev.cardGradient }}
                  >
                    <div
                      className="pointer-events-none absolute -right-4 top-10 font-display text-7xl uppercase text-white/10 select-none tracking-tight"
                      aria-hidden="true"
                    >
                      {bev.kineticWord}
                    </div>

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-white/75">
                        {bev.index} / SHAKE BAR
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectBeverage(idx);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-bold tracking-wider uppercase backdrop-blur-md border transition-colors cursor-pointer ${
                          isCurrentlyHero
                            ? 'bg-white text-black border-white'
                            : 'bg-white/15 text-white border-white/25 hover:bg-white/25'
                        }`}
                      >
                        {isCurrentlyHero ? 'In Spotlight' : 'Spotlight'}
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="relative z-10 flex items-center justify-center my-4 h-56">
                      <div className="absolute bottom-2 w-28 h-5 rounded-full bg-black/35 blur-md" />
                      <img
                        src={bev.image}
                        alt={bev.name}
                        className="h-52 w-auto object-contain drop-shadow-[0_20px_28px_rgba(0,0,0,0.4)] transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-2"
                      />
                    </div>

                    <div className="relative z-10 space-y-3">
                      <div>
                        <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-white/75">
                          {bev.category}
                        </p>
                        <div className="flex items-baseline justify-between gap-2 mt-0.5">
                          <h4 className="font-serif-title text-2xl font-semibold text-white">
                            {bev.name}
                          </h4>
                          <span className="text-xl font-extrabold text-white">
                            ₹{bev.price}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-white/80 line-clamp-2 leading-relaxed">
                        {bev.description}
                      </p>

                      <div className="flex items-center justify-between pt-2 border-t border-white/15 gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {bev.tags.slice(0, 2).map((tag) => (
                            <span
                              key={tag}
                              className="text-[9px] font-bold tracking-[0.12em] uppercase px-2.5 py-1 rounded-full bg-black/20 text-white/90"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            onQuickAdd(bev);
                            flashAdded(bev.id);
                          }}
                          className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-white text-black hover:bg-white/90 px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider shadow-md transition-transform active:scale-95 cursor-pointer"
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              Added
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              Add
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* Cheesy Food Favorites Grid */}
        {visibleFoods.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-condensed tracking-[0.14em] text-2xl text-zinc-900 uppercase">
                Cheesy Pizzas, Burgers, Momos &amp; Desserts
              </h3>
              <span className="text-xs font-semibold text-amber-700">
                Hot from the kitchen
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleFoods.map((food) => {
                const isAdded = addedId === food.id;
                return (
                  <article
                    key={food.id}
                    className="menu-card-item group relative rounded-[28px] overflow-hidden text-white flex flex-col justify-between min-h-[380px] shadow-[0_20px_48px_rgba(20,20,22,0.18)] transition-transform duration-300 hover:-translate-y-1.5 bg-[#121012]"
                  >
                    {/* Full-bleed Studio Food Photo (or Trio Collage for Squad Combo) */}
                    <div className="relative h-52 overflow-hidden">
                      {food.id === 'squad-hangout-combo' ? (
                        <div className="w-full h-full grid grid-cols-2 relative">
                          <img
                            src="./assets/food/tandoori-pizza.jpg"
                            alt="Pizza in Combo"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <img
                            src="./assets/food/crispy-momos.jpg"
                            alt="Momos in Combo"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <img
                            src="./assets/drinks/coffee.png"
                            alt="Cold Coffee"
                            className="absolute left-1/2 bottom-1 -translate-x-1/2 h-36 w-auto object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.85)] z-10 pointer-events-none"
                          />
                        </div>
                      ) : (
                        <img
                          src={food.image}
                          alt={food.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#121012] via-[#121012]/25 to-black/35" />

                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-black/55 backdrop-blur-md border border-amber-300/40 px-3 py-1 text-[10px] font-bold tracking-wider uppercase text-amber-200">
                          <Flame className="w-3 h-3 text-amber-300" />
                          {food.badge}
                        </span>
                        <span className="rounded-full bg-amber-300 text-black px-3 py-1 text-xs font-extrabold shadow-md">
                          ₹{food.price}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 pt-3 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-amber-300/80">
                          {food.categoryLabel}
                        </p>
                        <h4 className="font-serif-title text-2xl font-semibold text-white mt-1">
                          {food.name}
                        </h4>
                        <p className="text-xs text-zinc-300/90 leading-relaxed mt-2">
                          {food.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-white/10 gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {food.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[9px] font-bold tracking-[0.12em] uppercase px-2.5 py-1 rounded-full bg-white/10 text-white/90"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            onQuickAddFood(food);
                            flashAdded(food.id);
                          }}
                          className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-white text-black hover:bg-amber-200 px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider shadow-md transition-transform active:scale-95 cursor-pointer"
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              Added
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              Add
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
        {/* Complete Dine-In Menu Quick-Add Section */}
        <div className="mt-16 rounded-[28px] bg-white border border-zinc-200/80 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-200">
            <div>
              <p className="text-[10px] font-bold tracking-[0.22em] uppercase text-amber-700">
                COMPLETE CAFE MENU
              </p>
              <h3 className="font-condensed tracking-[0.12em] text-3xl text-[#141416] uppercase mt-1">
                Sandwiches, Maggi, Fries &amp; More
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                ['Sandwiches & Wraps', 'Fries & Maggi', 'Hot & Cold Classics'] as const
              ).map((grp) => (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setQuickGroup(grp)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    quickGroup === grp
                      ? 'bg-[#141416] text-white'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                  }`}
                >
                  {grp}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
            {QUICK_DINE_IN_MENU.filter((q) => q.group === quickGroup).map(
              (item) => {
                const isAdded = addedId === item.id;
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-[#fbf8f6] border border-zinc-200/80 p-4 flex items-center justify-between gap-3 hover:border-amber-600/40 transition-colors"
                  >
                    <div className="min-w-0">
                      <h4 className="font-serif-title text-base font-semibold text-zinc-900 truncate">
                        {item.name}
                      </h4>
                      <p className="text-xs text-zinc-500 mt-0.5 line-clamp-1">
                        {item.note}
                      </p>
                      <span className="inline-block text-sm font-extrabold text-amber-800 mt-1.5">
                        ₹{item.price}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onQuickAddQuickItem(item);
                        flashAdded(item.id);
                      }}
                      className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#141416] hover:bg-amber-700 text-white px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Added
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          Add
                        </>
                      )}
                    </button>
                  </div>
                );
              }
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
