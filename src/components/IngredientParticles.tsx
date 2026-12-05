import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { FloatingIngredient, IngredientKind } from '../types/beverage';

interface IngredientParticlesProps {
  ingredients: FloatingIngredient[];
  beverageId: string;
  mouseOffset: { x: number; y: number };
  accentColor: string;
}

const renderIngredientSvg = (kind: IngredientKind, accentColor: string) => {
  switch (kind) {
    case 'leaf':
      return (
        <svg viewBox="0 0 80 80" className="w-14 h-14 drop-shadow-[0_14px_20px_rgba(0,0,0,0.35)]">
          <defs>
            <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9be296" />
              <stop offset="55%" stopColor="#3c914d" />
              <stop offset="100%" stopColor="#1b4d27" />
            </linearGradient>
          </defs>
          <path
            d="M14 64C14 34 38 14 68 12C66 44 46 66 14 64Z"
            fill="url(#leafGrad)"
          />
          <path
            d="M16 62C30 46 46 32 64 16"
            stroke="#c7f7c2"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      );
    case 'ice':
      return (
        <svg viewBox="0 0 80 80" className="w-14 h-14 drop-shadow-[0_16px_24px_rgba(0,0,0,0.3)]">
          <defs>
            <linearGradient id="iceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.92)" />
              <stop offset="50%" stopColor="rgba(220,242,255,0.45)" />
              <stop offset="100%" stopColor="rgba(180,220,255,0.2)" />
            </linearGradient>
          </defs>
          <rect
            x="14"
            y="14"
            width="52"
            height="52"
            rx="12"
            fill="url(#iceGrad)"
            stroke="rgba(255,255,255,0.75)"
            strokeWidth="2"
          />
          <path
            d="M22 24L38 22L24 38Z"
            fill="rgba(255,255,255,0.65)"
          />
          <path
            d="M44 54L56 42L56 54Z"
            fill="rgba(255,255,255,0.35)"
          />
        </svg>
      );
    case 'bean':
      return (
        <svg viewBox="0 0 80 80" className="w-12 h-12 drop-shadow-[0_14px_20px_rgba(0,0,0,0.45)]">
          <defs>
            <radialGradient id="beanGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#8a5638" />
              <stop offset="65%" stopColor="#452312" />
              <stop offset="100%" stopColor="#1e0d05" />
            </radialGradient>
          </defs>
          <ellipse cx="40" cy="40" rx="22" ry="30" transform="rotate(-18 40 40)" fill="url(#beanGrad)" />
          <path
            d="M32 14C42 28 36 52 46 66"
            stroke="#160903"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
    case 'caramel':
      return (
        <svg viewBox="0 0 80 80" className="w-12 h-12 drop-shadow-[0_14px_20px_rgba(0,0,0,0.35)]">
          <defs>
            <linearGradient id="caramelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffd28a" />
              <stop offset="50%" stopColor="#cf7826" />
              <stop offset="100%" stopColor="#753408" />
            </linearGradient>
          </defs>
          <rect x="16" y="16" width="48" height="48" rx="14" fill="url(#caramelGrad)" />
          <path d="M24 26H42" stroke="#ffeac2" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case 'strawberry':
      return (
        <svg viewBox="0 0 80 80" className="w-14 h-14 drop-shadow-[0_14px_22px_rgba(0,0,0,0.38)]">
          <defs>
            <radialGradient id="strawGrad" cx="35%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#ff6b8b" />
              <stop offset="60%" stopColor="#d12246" />
              <stop offset="100%" stopColor="#7a0b22" />
            </radialGradient>
          </defs>
          <path
            d="M40 68C25 60 15 44 17 30C19 20 29 18 40 20C51 18 61 20 63 30C65 44 55 60 40 68Z"
            fill="url(#strawGrad)"
          />
          <path d="M28 19L40 25L52 19L44 13L40 17L36 13Z" fill="#46994d" />
          <circle cx="32" cy="34" r="1.6" fill="#ffd29e" />
          <circle cx="46" cy="36" r="1.6" fill="#ffd29e" />
          <circle cx="39" cy="46" r="1.6" fill="#ffd29e" />
          <circle cx="31" cy="48" r="1.5" fill="#ffd29e" />
          <circle cx="47" cy="50" r="1.5" fill="#ffd29e" />
        </svg>
      );
    case 'mango':
      return (
        <svg viewBox="0 0 80 80" className="w-14 h-14 drop-shadow-[0_14px_20px_rgba(0,0,0,0.32)]">
          <defs>
            <linearGradient id="mangoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffe566" />
              <stop offset="55%" stopColor="#ff9e1b" />
              <stop offset="100%" stopColor="#d95800" />
            </linearGradient>
          </defs>
          <rect x="16" y="18" width="48" height="44" rx="16" fill="url(#mangoGrad)" />
          <path d="M24 28C32 24 44 24 54 28" stroke="#fff4b8" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case 'passionfruit':
      return (
        <svg viewBox="0 0 80 80" className="w-14 h-14 drop-shadow-[0_14px_20px_rgba(0,0,0,0.35)]">
          <circle cx="40" cy="40" r="28" fill="#6d2247" />
          <circle cx="40" cy="40" r="23" fill="#ffe9ad" />
          <circle cx="40" cy="40" r="19" fill="#f5a623" />
          <circle cx="34" cy="34" r="2.3" fill="#2e1608" />
          <circle cx="46" cy="35" r="2.3" fill="#2e1608" />
          <circle cx="39" cy="43" r="2.3" fill="#2e1608" />
          <circle cx="33" cy="47" r="2.1" fill="#2e1608" />
          <circle cx="47" cy="47" r="2.1" fill="#2e1608" />
        </svg>
      );
    case 'blueberry':
      return (
        <svg viewBox="0 0 80 80" className="w-12 h-12 drop-shadow-[0_14px_20px_rgba(0,0,0,0.4)]">
          <defs>
            <radialGradient id="blueGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#8a9eff" />
              <stop offset="50%" stopColor="#3c4ca6" />
              <stop offset="100%" stopColor="#1b2154" />
            </radialGradient>
          </defs>
          <circle cx="40" cy="42" r="24" fill="url(#blueGrad)" />
          <path d="M33 20L37 24L40 18L43 24L47 20L44 26H36Z" fill="#252c66" />
          <ellipse cx="32" cy="33" rx="6" ry="3.5" transform="rotate(-25 32 33)" fill="rgba(255,255,255,0.45)" />
        </svg>
      );
    case 'lavender':
      return (
        <svg viewBox="0 0 80 80" className="w-14 h-14 drop-shadow-[0_12px_18px_rgba(0,0,0,0.35)]">
          <path d="M40 68V18" stroke="#6d8f68" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="35" cy="24" rx="5" ry="7" transform="rotate(-25 35 24)" fill="#c9b4ff" />
          <ellipse cx="45" cy="27" rx="5" ry="7" transform="rotate(25 45 27)" fill="#b296f5" />
          <ellipse cx="34" cy="36" rx="5.5" ry="7.5" transform="rotate(-25 34 36)" fill="#a582ed" />
          <ellipse cx="46" cy="39" rx="5.5" ry="7.5" transform="rotate(25 46 39)" fill="#c9b4ff" />
          <ellipse cx="40" cy="17" rx="4.5" ry="6.5" fill="#e0d2ff" />
        </svg>
      );
    case 'cacao':
      return (
        <svg viewBox="0 0 80 80" className="w-13 h-13 drop-shadow-[0_14px_22px_rgba(0,0,0,0.45)]">
          <defs>
            <linearGradient id="cacaoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7a4c36" />
              <stop offset="50%" stopColor="#3b2014" />
              <stop offset="100%" stopColor="#1b0c06" />
            </linearGradient>
          </defs>
          <polygon points="18,22 60,14 66,54 22,64" fill="url(#cacaoGrad)" rx="4" />
          <path d="M24 26L56 20" stroke="#a67258" strokeWidth="2" opacity="0.55" />
        </svg>
      );
    case 'petal':
      return (
        <svg viewBox="0 0 80 80" className="w-11 h-11 drop-shadow-[0_10px_16px_rgba(0,0,0,0.28)]">
          <path
            d="M40 12C56 22 60 48 40 68C20 48 24 22 40 12Z"
            fill={accentColor}
            opacity="0.88"
          />
        </svg>
      );
    case 'droplet':
    default:
      return (
        <svg viewBox="0 0 80 80" className="w-9 h-9 drop-shadow-[0_8px_14px_rgba(0,0,0,0.25)]">
          <path
            d="M40 12C40 12 62 38 62 52C62 64 52 72 40 72C28 72 18 64 18 52C18 38 40 12 40 12Z"
            fill={accentColor}
            opacity="0.82"
          />
          <ellipse cx="33" cy="48" rx="4" ry="8" transform="rotate(-15 33 48)" fill="#ffffff" opacity="0.55" />
        </svg>
      );
  }
};

export const IngredientParticles: React.FC<IngredientParticlesProps> = ({
  ingredients,
  beverageId,
  mouseOffset,
  accentColor,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('.hero-ingredient-item');

      // Scatter entrance animation when beverage changes
      gsap.fromTo(
        items,
        {
          x: () => gsap.utils.random(90, 220),
          y: () => gsap.utils.random(-50, 50),
          scale: 0.35,
          opacity: 0,
          rotation: () => gsap.utils.random(-65, 65),
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          rotation: 0,
          duration: 0.85,
          stagger: 0.05,
          ease: 'back.out(1.4)',
        }
      );

      // Gentle ambient vertical levitation
      items.forEach((el, idx) => {
        const dur = ingredients[idx]?.duration ?? 5;
        gsap.to(el.querySelector('.float-inner'), {
          y: idx % 2 === 0 ? -14 : 14,
          rotation: idx % 2 === 0 ? 7 : -7,
          duration: dur,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [beverageId, ingredients]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 overflow-hidden z-20"
      aria-hidden="true"
    >
      {ingredients.map((item) => {
        const px = mouseOffset.x * item.depth;
        const py = mouseOffset.y * item.depth;

        return (
          <div
            key={`${beverageId}-${item.id}`}
            className="absolute will-change-transform"
            style={{
              left: `${item.x}%`,
              top: `${item.y}%`,
              transform: `translate3d(${px}px, ${py}px, 0) scale(${item.scale}) rotate(${item.rotate}deg)`,
              filter: item.blur ? `blur(${item.blur}px)` : undefined,
            }}
          >
            <div className="hero-ingredient-item">
              <div className="float-inner">
                {renderIngredientSvg(item.kind, accentColor)}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
