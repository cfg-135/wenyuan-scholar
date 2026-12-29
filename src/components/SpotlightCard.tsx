import { useRef, useState, type MouseEvent, type ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  glowRgb?: string;
  className?: string;
  onClick?: () => void;
}

/**
 * 结合 Dub.co 浅色多层微阴影与 Aceternity UI 光标跟随径向聚光灯的通用高质感卡片
 */
export function SpotlightCard({
  children,
  glowRgb = '79, 70, 229',
  className = '',
  onClick,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-editorial transition-all duration-300 dark:border-white/[0.08] dark:bg-[#0B0C10] ${
        onClick
          ? 'cursor-pointer shadow-editorial-hover hover:-translate-y-0.5 hover:border-zinc-300 dark:hover:border-white/[0.16]'
          : ''
      } ${className}`}
    >
      {/* Subtle Top Hairline Reflection (Dark Mode) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 dark:opacity-100"
      />

      {/* Cursor-tracking Spotlight Radial Glow (Desktop pointer only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(360px circle at ${pos.x}px ${pos.y}px, rgba(${glowRgb}, 0.11), transparent 65%)`,
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
