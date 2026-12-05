import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  Beverage,
  CartItem,
  CustomizationSelection,
  MenuFoodItem,
} from './types/beverage';
import { QuickMenuItem } from './data/beverages';
import { Navbar } from './components/Navbar';
import { IntroCurtain } from './components/IntroCurtain';
import { BeverageHero } from './components/BeverageHero';
import { MenuShowcase } from './components/MenuShowcase';
import { VibesShowcase } from './components/VibesShowcase';
import { MarqueeStory } from './components/MarqueeStory';
import { StoresFooter } from './components/StoresFooter';
import { CartDrawer } from './components/CartDrawer';

export function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [heroRevealed, setHeroRevealed] = useState(false);
  const [tableNumber, setTableNumber] = useState<string | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tbl = params.get('table');
    if (tbl) setTableNumber(tbl);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    });
    lenisRef.current = lenis;

    const onScroll = ({ scroll }: { scroll: number }) => {
      ScrollTrigger.update();
      setScrolled(scroll > 40);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, scroll / maxScroll) : 0);
    };

    lenis.on('scroll', onScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Smooth anchor navigation via Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('a[href^="#"]');
      if (!target) return;
      const id = target.getAttribute('href');
      if (!id || id === '#') return;
      const el = document.querySelector(id);
      if (el instanceof HTMLElement) {
        e.preventDefault();
        lenis.scrollTo(el, { offset: -20 });
      }
    };
    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (cartOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [cartOpen]);

  const addToBag = (
    beverage: Beverage,
    customization: CustomizationSelection,
    unitPrice: number
  ) => {
    const signature = `${beverage.id}-${customization.size}-${customization.milk}-${customization.sweetness}-${customization.ice}-${[...customization.addons].sort().join(',')}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.cartId === signature);
      if (existing) {
        return prev.map((i) =>
          i.cartId === signature ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          cartId: signature,
          beverage,
          customization,
          quantity: 1,
          unitPrice,
        },
      ];
    });
  };

  const quickAddBeverage = (beverage: Beverage) => {
    addToBag(
      beverage,
      {
        size: 'Regular',
        milk: 'Regular Milk',
        sweetness: 'Classic',
        ice: 'Regular Ice',
        addons: [],
      },
      beverage.price
    );
  };

  const quickAddFood = (food: MenuFoodItem) => {
    const pseudoBeverage: Beverage = {
      id: food.id,
      index: '00',
      name: food.name,
      category: 'FOOD_ITEM',
      kineticWord: food.name,
      tagline: food.categoryLabel,
      description: food.description,
      tags: food.tags,
      price: food.price,
      image: food.image,
      bgGradient: food.accentGradient,
      cardGradient: food.accentGradient,
      accentColor: '#fde68a',
      glowColor: 'rgba(251, 191, 36, 0.35)',
      pillTextColor: '#1f100a',
      ingredients: [],
    };
    addToBag(
      pseudoBeverage,
      {
        size: 'Regular',
        milk: 'Regular Milk',
        sweetness: 'Classic',
        ice: 'Regular Ice',
        addons: [],
      },
      food.price
    );
  };

  const quickAddQuickItem = (item: QuickMenuItem) => {
    const pseudoBeverage: Beverage = {
      id: item.id,
      index: '00',
      name: item.name,
      category: 'FOOD_ITEM',
      kineticWord: item.name,
      tagline: item.note,
      description: item.note,
      tags: [item.group],
      price: item.price,
      image: '',
      bgGradient: 'linear-gradient(155deg, #2b1810 0%, #140c08 100%)',
      cardGradient: 'linear-gradient(155deg, #3b2216 0%, #170d08 100%)',
      accentColor: '#fde68a',
      glowColor: 'rgba(251, 191, 36, 0.35)',
      pillTextColor: '#1f100a',
      ingredients: [],
    };
    addToBag(
      pseudoBeverage,
      {
        size: 'Regular',
        milk: 'Regular Milk',
        sweetness: 'Classic',
        ice: 'Regular Ice',
        addons: [],
      },
      item.price
    );
  };

  const toggleDrinkSize = (cartId: string) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.cartId !== cartId || item.beverage.category === 'FOOD_ITEM') {
          return item;
        }
        const nextSize =
          item.customization.size === 'Regular' ? 'Large' : 'Regular';
        const nextPrice =
          nextSize === 'Large' ? item.beverage.price + 40 : item.beverage.price;
        return {
          ...item,
          customization: { ...item.customization, size: nextSize },
          unitPrice: nextPrice,
        };
      })
    );
  };
  const updateQty = (cartId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (cartId: string) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
  const totalAmount = cart.reduce(
    (sum, i) => sum + i.unitPrice * i.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-[#0b0d0e] text-white">
      {/* Warm Gold Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] pointer-events-none bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-amber-200 via-amber-400 to-emerald-300 origin-left transition-transform duration-75"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
      <IntroCurtain onRevealStart={() => setHeroRevealed(true)} />
      <Navbar
        cartCount={totalItems}
        tableNumber={tableNumber}
        onOpenCart={() => setCartOpen(true)}
        scrolled={scrolled}
      />

      <main
        className={`transition-transform duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          heroRevealed ? 'scale-100' : 'scale-[1.03]'
        }`}
      >
        <BeverageHero
          activeIndex={activeIndex}
          onSelectIndex={setActiveIndex}
          onAddToBag={addToBag}
        />

        <MenuShowcase
          activeIndex={activeIndex}
          onSelectBeverage={setActiveIndex}
          onQuickAdd={quickAddBeverage}
          onQuickAddFood={quickAddFood}
          onQuickAddQuickItem={quickAddQuickItem}
        />

        <VibesShowcase />

        <MarqueeStory onSelectBeverage={setActiveIndex} />
      </main>

      <StoresFooter />

      <CartDrawer
        open={cartOpen}
        items={cart}
        initialTable={tableNumber}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateQty}
        onToggleDrinkSize={toggleDrinkSize}
        onRemoveItem={removeItem}
        onClearCart={() => setCart([])}
      />

      {/* Sticky Mobile Action Bar */}
      {scrolled && !cartOpen && (
        <div className="md:hidden fixed bottom-3 left-3 right-3 z-40 rounded-2xl bg-[#121419]/92 backdrop-blur-xl border border-white/15 px-3 py-2.5 shadow-2xl flex items-center justify-between gap-2">
          <a
            href="#menu"
            className="flex-1 text-center py-2 rounded-xl bg-white/10 text-[11px] font-bold uppercase tracking-wider text-white"
          >
            Menu
          </a>
          <a
            href="#vibes"
            className="flex-1 text-center py-2 rounded-xl bg-white/10 text-[11px] font-bold uppercase tracking-wider text-white"
          >
            Book Table
          </a>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex-[1.3] py-2 px-3 rounded-xl bg-amber-300 text-black text-[11px] font-extrabold uppercase tracking-wider cursor-pointer"
          >
            Bag ({totalItems}) · ₹{totalAmount}
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
