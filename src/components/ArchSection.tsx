import type { ReactNode } from 'react';

interface ArchSectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  showTopCrosshairs?: boolean;
  showBottomBorder?: boolean;
}

/**
 * 借鉴 Dub.co / Fumadocs / Vercel 的 1200px 建筑网格框架容器：
 * 左右 1px 极细垂线贯通 + 板块交界处精致的 `+` 十字准星刻度点，赋予全站瑞士工程手册级视觉秩序感
 */
export function ArchSection({
  id,
  children,
  className = '',
  innerClassName = '',
  showTopCrosshairs = true,
  showBottomBorder = true,
}: ArchSectionProps) {
  return (
    <section
      id={id}
      className={`relative ${
        showBottomBorder
          ? 'border-b border-zinc-200/80 dark:border-white/[0.07]'
          : ''
      } ${className}`}
    >
      <div
        className={`relative mx-auto max-w-[1200px] border-x border-zinc-200/80 dark:border-white/[0.07] ${innerClassName}`}
      >
        {showTopCrosshairs && (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none select-none hidden sm:flex absolute -top-[9px] -left-[7px] z-20 h-4 w-4 items-center justify-center font-mono text-[13px] leading-none text-zinc-400/80 dark:text-zinc-600"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none select-none hidden sm:flex absolute -top-[9px] -right-[7px] z-20 h-4 w-4 items-center justify-center font-mono text-[13px] leading-none text-zinc-400/80 dark:text-zinc-600"
            >
              +
            </span>
          </>
        )}
        {children}
      </div>
    </section>
  );
}
