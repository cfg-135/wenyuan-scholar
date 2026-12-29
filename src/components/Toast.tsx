import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] md:bottom-6 left-1/2 z-[110] -translate-x-1/2 pointer-events-none"
    >
      <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-900 px-4 py-2 text-xs font-semibold text-white shadow-xl dark:border-white/15 dark:bg-white dark:text-zinc-950">
        <CheckCircle2 className="h-4 w-4 text-emerald-400 dark:text-emerald-600 shrink-0" />
        <span>{message}</span>
      </div>
    </div>
  );
}
