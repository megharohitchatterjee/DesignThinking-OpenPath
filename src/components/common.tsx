import { useEffect, useRef, useState } from 'react';
import { Bookmark, Check, RotateCcw, Type, X } from 'lucide-react';
import { useStore } from '@/data/store';

export function BookmarkButton({
  id,
  className = '',
  label = true,
}: {
  id: string;
  className?: string;
  label?: boolean;
}) {
  const { bookmarks, toggleBookmark } = useStore();
  const saved = bookmarks.includes(id);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        toggleBookmark(id);
      }}
      aria-pressed={saved}
      aria-label={saved ? 'Remove bookmark' : 'Bookmark this resource'}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
        saved
          ? 'border-transparent bg-ink text-cream'
          : 'border-ink/20 bg-white text-ink hover:border-ink/40'
      } ${className}`}
    >
      {saved ? <Check size={14} aria-hidden /> : <Bookmark size={14} aria-hidden />}
      {label && (saved ? 'Saved' : 'Save')}
    </button>
  );
}

export function TextSizeControl() {
  const { textSize, setTextSize } = useStore();
  const next = textSize === 'normal' ? 'large' : textSize === 'large' ? 'xlarge' : 'normal';
  return (
    <button
      type="button"
      onClick={() => setTextSize(next)}
      className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 px-3 py-1.5 text-xs font-medium text-ink transition hover:border-ink/40"
      aria-label={`Increase text size (current: ${textSize})`}
      title="Text size"
    >
      <Type size={14} aria-hidden />
      <span className="capitalize">{textSize}</span>
    </button>
  );
}

export function ResetDemoButton({ className = '' }: { className?: string }) {
  const { resetDemoData } = useStore();
  const [confirming, setConfirming] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => {
          setConfirming(true);
          timer.current = setTimeout(() => setConfirming(false), 4000);
        }}
        className={`inline-flex items-center gap-1.5 rounded-full border border-ink/20 px-3 py-1.5 text-xs font-medium text-ink transition hover:border-ink/40 ${className}`}
      >
        <RotateCcw size={13} aria-hidden />
        Reset demo data
      </button>
    );
  }
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className="text-xs text-ink/70">Reset everything?</span>
      <button
        type="button"
        onClick={() => {
          resetDemoData();
          setConfirming(false);
        }}
        className="rounded-full bg-ink px-3 py-1.5 text-xs font-medium text-cream"
      >
        Yes, reset
      </button>
      <button
        type="button"
        onClick={() => setConfirming(false)}
        className="inline-flex items-center rounded-full border border-ink/20 px-2.5 py-1.5 text-xs text-ink"
        aria-label="Cancel reset"
      >
        <X size={12} aria-hidden />
      </button>
    </span>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2">
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden>
        <rect width="32" height="32" rx="9" fill="#172C35" />
        <path d="M8 20 L16 8 L24 20" stroke="#A6B99A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="16" cy="23" r="2.2" fill="#D6A979" />
      </svg>
      <span className="font-display text-xl font-bold tracking-tight text-ink">OpenPath</span>
    </span>
  );
}
