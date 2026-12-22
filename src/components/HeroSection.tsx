import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, RefreshCw, Sliders, Sparkles } from 'lucide-react';
import CanvasIllusion from '@/components/CanvasIllusion';
import CRTInterface from '@/components/CRTInterface';
import { useMotionPreference } from '@/context/MotionPreferenceContext';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import type { ChannelName } from '@/types';

export function HeroSection({ className = '' }: { className?: string }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { preference, reduced } = useMotionPreference() ?? { preference: 'system', reduced: false };
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeChannel, setActiveChannel] = useState<ChannelName>('Cyan');
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.5 });
  const [zoom, setZoom] = useState(1);
  const [glitch, setGlitch] = useState(0.12);
  const [time, setTime] = useState(0);

  const motionReduced = reduced || prefersReduced || preference === 'reduce';

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, Math.abs(rect.top) / total));
      setScrollProgress(progress);
      setZoom(1 + progress * 0.55);
      setGlitch(motionReduced ? 0.02 : 0.08 + progress * 0.22);
      setTime(window.scrollY / 1000);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [motionReduced]);

  useEffect(() => {
    const id = window.setInterval(() => setTime((v) => v + 0.016), motionReduced ? 120 : 16);
    return () => window.clearInterval(id);
  }, [motionReduced]);

  const telemetry = useMemo(
    () =>
      (['Cyan', 'Magenta', 'Yellow', 'Key'] as ChannelName[]).map((channel, index) => ({
        channel,
        intensity: channel === activeChannel ? 1 : 0.35 + index * 0.08,
        offset: (scrollProgress * (index + 1)) % 1,
        enabled: true,
      })),
    [activeChannel, scrollProgress],
  );

  const handleChannelChange = (channel: ChannelName) => {
    setActiveChannel(channel);
    toast.message(`Channel tuned to ${channel}`);
  };

  const handleReset = () => {
    setZoom(1);
    setGlitch(motionReduced ? 0.02 : 0.12);
    setPointer({ x: 0.5, y: 0.5 });
    toast.success('Transmission reset');
  };

  return (
    <section ref={sectionRef} className={cn('relative h-[250vh] bg-[#000000] text-[#000000]', className)}>
      <div className="sticky top-0 h-screen overflow-hidden bg-[#000000]">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0)_18%,rgba(255,255,255,0.02)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-white/20" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-white/20" />
        <div className="relative grid h-full grid-cols-1 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="relative flex min-h-0 items-center justify-center px-4 py-8 sm:px-6 lg:px-10">
            <div className="absolute left-4 top-4 z-20 flex flex-col gap-2 text-[10px] uppercase tracking-[0.35em] text-white/70 sm:left-6 sm:top-6">
              <span>Revolution of Color</span>
              <span>Scroll transmission {Math.round(scrollProgress * 100)}%</span>
            </div>
            <div className="absolute right-4 top-4 z-20 flex items-center gap-2 text-[10px] uppercase tracking-[0.35em] text-white/70 sm:right-6 sm:top-6">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{activeChannel}</span>
            </div>
            <div className="relative aspect-[4/5] w-[min(82vw,34rem)] max-w-full border border-white/20 bg-[#111111] shadow-[0_0_0_1px_rgba(255,255,255,0.08)]">
              <motion.div
                className="absolute inset-0"
                animate={motionReduced ? { opacity: 1 } : { opacity: [0.92, 1, 0.94] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <CanvasIllusion
                  activeChannel={activeChannel}
                  zoom={zoom}
                  glitch={glitch}
                  pointerX={pointer.x}
                  pointerY={pointer.y}
                  time={time}
                  className="h-full w-full"
                />
              </motion.div>
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0)_12%,rgba(255,255,255,0.08)_50%,rgba(255,255,255,0)_88%,rgba(255,255,255,0.14))] mix-blend-screen" />
              <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(180deg,rgba(255,255,255,0.08)_0px,rgba(255,255,255,0.08)_1px,transparent_2px,transparent_4px)] opacity-20" />
              <div className="absolute inset-x-0 bottom-0 border-t border-white/20 bg-black/70 px-4 py-3 text-[10px] uppercase tracking-[0.3em] text-white/75">
                Live op-art renderer
              </div>
            </div>
          </div>

          <div className="relative flex min-h-0 flex-col justify-between border-t border-white/15 bg-[#F9F9F9] px-4 py-4 text-black lg:border-l lg:border-t-0 lg:px-6 lg:py-6">
            <div className="space-y-4">
              <div className="flex items-end justify-between gap-4 border-b border-black pb-4">
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.35em] text-black/60">Pinned CRT hero</p>
                  <h1 className="mt-2 font-['Space_Grotesk'] text-4xl font-medium uppercase leading-[0.9] tracking-[-0.05em] sm:text-5xl lg:text-6xl">
                    Revolution
                    <br />
                    of Color
                  </h1>
                </div>
                <div className="hidden shrink-0 flex-col items-end gap-1 text-right text-[10px] uppercase tracking-[0.3em] text-black/60 sm:flex">
                  <span>CMYK</span>
                  <span>Swiss grid</span>
                  <span>Canvas 2D</span>
                </div>
              </div>

              <p className="max-w-xl text-sm leading-6 text-black/80">
                A severe editorial transmission where modular interference, pointer tuning, and scroll zoom turn a
                monochrome archive into a live optical broadcast.
              </p>

              <CRTInterface
                activeChannel={activeChannel}
                telemetry={telemetry}
                zoom={zoom}
                glitch={glitch}
                scanlines
                reducedMotion={motionReduced}
                onChannelChange={handleChannelChange}
                onZoomChange={(value) => setZoom(value)}
                onGlitchChange={(value) => setGlitch(value)}
                onReset={handleReset}
                className="border border-black bg-white"
              />
            </div>

            <div className="mt-6 grid gap-3 border-t border-black pt-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => handleChannelChange('Cyan')}
                className="flex items-center justify-between border border-black bg-[#00B7EB] px-4 py-3 text-left text-sm font-medium uppercase tracking-[0.2em] text-black transition-transform duration-300 hover:-translate-y-0.5"
              >
                <span>Cyan lock</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="flex items-center justify-between border border-black bg-white px-4 py-3 text-left text-sm font-medium uppercase tracking-[0.2em] text-black transition-transform duration-300 hover:-translate-y-0.5"
              >
                <span>Reset field</span>
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-black/60">
              <span className="inline-flex items-center gap-2 border border-black px-3 py-2">
                <Sliders className="h-3.5 w-3.5" />
                Motion {motionReduced ? 'reduced' : 'full'}
              </span>
              <span className="border border-black px-3 py-2">Zoom {zoom.toFixed(2)}x</span>
              <span className="border border-black px-3 py-2">Glitch {glitch.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;