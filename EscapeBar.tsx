import React from 'react';
import { ArrowLeft, Home } from 'lucide-react';

interface Props {
  compact?: boolean;
}

export const EscapeBar: React.FC<Props> = ({ compact = false }) => {
  const handleBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      const prev = document.referrer;
      // Only go back if there is a prior entry in session history
      if (prev || window.history.length > 1) {
        window.history.back();
        return;
      }
    }
    window.location.assign('/');
  };

  return (
    <nav
      aria-label="Post Office Navigation"
      className={`w-full border-b-2 border-[#68434A] bg-[#FFF9EB] px-3 ${compact ? 'py-1.5' : 'py-2'} sm:px-5`}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#68434A] bg-[#FFF1D6] px-2.5 py-1.5 text-xs font-bold text-[#472B30] hover:bg-[#F5D989] transition-colors whitespace-nowrap shrink-0"
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Home</span>
          </a>
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#68434A] bg-[#FFF9EB] px-2.5 py-1.5 text-xs font-bold text-[#472B30] hover:bg-[#FFF1D6] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back</span>
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#68434A] min-w-0 truncate">
          <span className="font-display font-semibold text-[#472B30] truncate">
            The Last Post
          </span>
        </div>
      </div>
    </nav>
  );
};
