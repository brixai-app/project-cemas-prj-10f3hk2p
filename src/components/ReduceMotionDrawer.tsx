import React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { motion } from 'framer-motion';
import { Check, ChevronRight, X } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { useMotionPreference } from '@/context/MotionPreferenceContext';
import type { MotionPreference } from '@/types';

export interface ReduceMotionDrawerProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

export function ReduceMotionDrawer({
  open = false,
  onOpenChange = () => undefined,
  className = '',
}: ReduceMotionDrawerProps) {
  const { preference = 'system', setPreference = () => undefined } = useMotionPreference();

  const choosePreference = (next: MotionPreference) => {
    setPreference(next);
    toast.success(`Motion preference set to ${next}`);
  };

  const options: { value: MotionPreference; label: string; detail: string }[] = [
    { value: 'system', label: 'System', detail: 'Follow the device setting.' },
    { value: 'reduce', label: 'Reduce', detail: 'Minimize motion and transitions.' },
    { value: 'full', label: 'Full', detail: 'Enable the complete animated experience.' },
  ];

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/60 backdrop-blur-[1px]" />
        <Dialog.Content
          className={cn(
            'fixed right-0 top-0 z-50 flex h-full w-full max-w-[22rem] flex-col border-l border-black bg-[#F9F9F9] text-black shadow-[0_0_0_1px_rgba(0,0,0,1)] outline-none',
            className,
          )}
        >
          <div className="flex items-center justify-between border-b border-black px-4 py-3">
            <div className="min-w-0">
              <Dialog.Title className="font-['Space_Grotesk'] text-sm uppercase tracking-[0.22em]">
                Motion Preference
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-xs text-[#555555]">
                Choose how the archive responds to movement.
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                className="inline-flex h-9 w-9 items-center justify-center border border-black bg-[#F9F9F9] transition-colors hover:bg-[#00B7EB] focus:outline-none focus:ring-2 focus:ring-black"
                aria-label="Close motion drawer"
              >
                <X className="h-4 w-4" />
              </button>
            </Dialog.Close>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4">
            <div className="flex flex-col gap-2.5">
              {options.map((option) => {
                const active = preference === option.value;
                return (
                  <motion.button
                    key={option.value}
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    onClick={() => choosePreference(option.value)}
                    className={cn(
                      'flex items-start justify-between gap-3 border border-black px-3 py-3 text-left transition-colors focus:outline-none focus:ring-2 focus:ring-black',
                      active ? 'bg-[#00B7EB]' : 'bg-white hover:bg-black hover:text-white',
                    )}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block font-['Space_Grotesk'] text-sm uppercase tracking-[0.18em]">
                        {option.label}
                      </span>
                      <span className={cn('mt-1 block text-xs', active ? 'text-black' : 'text-[#555555]')}>
                        {option.detail}
                      </span>
                    </span>
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-black">
                      {active ? <Check className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-4 border-t border-black pt-4 text-xs leading-5 text-[#555555]">
              <p className="font-['Space_Grotesk'] uppercase tracking-[0.18em] text-black">Persistence</p>
              <p className="mt-2">
                Your choice is stored locally and announced immediately for accessibility feedback.
              </p>
            </div>
          </div>

          <div className="border-t border-black p-4">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="inline-flex w-full items-center justify-between border border-black bg-[#F9F9F9] px-3 py-3 text-left text-sm uppercase tracking-[0.18em] transition-colors hover:bg-[#00B7EB] focus:outline-none focus:ring-2 focus:ring-black"
            >
              <span>Done</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export default ReduceMotionDrawer;