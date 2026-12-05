import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface IntroCurtainProps {
  onRevealStart?: () => void;
}

export const IntroCurtain: React.FC<IntroCurtainProps> = ({ onRevealStart }) => {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const topPanelRef = useRef<HTMLDivElement>(null);
  const bottomPanelRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const cupPathRef = useRef<SVGPathElement>(null);
  const saucerPathRef = useRef<SVGPathElement>(null);
  const steam1Ref = useRef<SVGPathElement>(null);
  const steam2Ref = useRef<SVGPathElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const onRevealRef = useRef(onRevealStart);
  onRevealRef.current = onRevealStart;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setDone(true),
      });

      // Prepare SVG stroke draw
      const strokes = [
        cupPathRef.current,
        saucerPathRef.current,
        steam1Ref.current,
        steam2Ref.current,
      ];
      strokes.forEach((p) => {
        if (!p) return;
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      gsap.set(titleRef.current, { y: 14, opacity: 0 });

      // 1. Hand-drawn cup & saucer sketch
      tl.to([cupPathRef.current, saucerPathRef.current], {
        strokeDashoffset: 0,
        duration: 0.55,
        stagger: 0.12,
        ease: 'power2.out',
      })
        // 2. Warm rising steam curls + editorial title fade up
        .to(
          [steam1Ref.current, steam2Ref.current],
          {
            strokeDashoffset: 0,
            duration: 0.45,
            stagger: 0.1,
            ease: 'sine.out',
          },
          '-=0.25'
        )
        .to(
          titleRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            ease: 'power3.out',
          },
          '-=0.35'
        )
        // Brief warm pause so user enjoys the handcrafted mark
        .to(
          centerRef.current,
          {
            scale: 0.94,
            opacity: 0,
            duration: 0.35,
            ease: 'power2.in',
          },
          '+=0.32'
        )
        // 3. Soft split-curtain unveil revealing the hero underneath
        .call(() => onRevealRef.current?.())
        .to(
          topPanelRef.current,
          {
            yPercent: -102,
            duration: 0.8,
            ease: 'power4.inOut',
          },
          '-=0.12'
        )
        .to(
          bottomPanelRef.current,
          {
            yPercent: 102,
            duration: 0.8,
            ease: 'power4.inOut',
          },
          '<'
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      {/* Top & Bottom Warm Cream-Espresso Split Panels */}
      <div
        ref={topPanelRef}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#f5ede2]"
      />
      <div
        ref={bottomPanelRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#f5ede2]"
      />

      {/* Center Hand-drawn Cafe Emblem */}
      <div
        ref={centerRef}
        className="relative z-10 flex flex-col items-center text-center px-6"
      >
        <svg
          viewBox="0 0 96 96"
          className="w-20 h-20 text-[#2a1810] mb-3"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Steam curls */}
          <path
            ref={steam1Ref}
            d="M38 30C35 23 41 18 38 12"
            stroke="#b56727"
          />
          <path
            ref={steam2Ref}
            d="M52 28C49 21 55 16 52 10"
            stroke="#b56727"
          />
          {/* Warm Cafe Cup */}
          <path
            ref={cupPathRef}
            d="M24 38H64L60 63C59 69 53 73 44 73C35 73 29 69 28 63L24 38ZM64 43H70C74 43 76 46 76 50C76 54 73 57 69 57H62"
          />
          {/* Saucer */}
          <path ref={saucerPathRef} d="M20 79C30 82 58 82 68 79" />
        </svg>

        <div ref={titleRef} className="space-y-1">
          <h2 className="font-serif-title text-2xl sm:text-3xl font-semibold tracking-tight text-[#23140d]">
            Cheesy Crazy Cafe
          </h2>
          <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#8a5733]">
            Freshly poured · Pratap Nagar
          </p>
        </div>
      </div>
    </div>
  );
};
