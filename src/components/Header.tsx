import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, Sparkles, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import ReduceMotionDrawer from '@/components/ReduceMotionDrawer';

export interface HeaderProps {
  className?: string;
}

export function Header({ className = '' }: HeaderProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b border-black bg-[#F9F9F9]/95 backdrop-blur-sm',
        className
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex min-w-0 items-center gap-2 text-black transition-transform duration-300 hover:translate-x-[1px]"
          aria-label="Revolution of Color home"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-black bg-[#00B7EB] text-black">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="min-w-0 truncate font-['Space_Grotesk'] text-sm font-bold uppercase tracking-[0.28em]">
            Revolution of Color
          </span>
        </Link>

        <nav className="hidden items-center gap-5 md:flex" aria-label="Primary">
          <a
            href="#archive"
            className="text-xs font-medium uppercase tracking-[0.24em] text-black transition-colors hover:text-[#008FB8]"
          >
            Archive
          </a>
          <a
            href="#about"
            className="text-xs font-medium uppercase tracking-[0.24em] text-black transition-colors hover:text-[#008FB8]"
          >
            About
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex h-10 items-center gap-2 border border-black bg-[#00B7EB] px-3 text-xs font-semibold uppercase tracking-[0.22em] text-black transition-colors hover:bg-[#008FB8]"
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-label="Open motion settings"
          >
            <Settings className="h-4 w-4" />
            <span className="hidden sm:inline">Motion</span>
          </button>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-black bg-[#F9F9F9] text-black md:hidden"
            aria-label="Open navigation"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>

      <ReduceMotionDrawer open={open} onOpenChange={setOpen} />
    </header>
  );
}

export default Header;