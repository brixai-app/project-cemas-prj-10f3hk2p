import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, RefreshCw, Sliders, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ChannelName, ChannelTelemetry } from '@/types';

export interface CRTInterfaceProps {
  activeChannel?: ChannelName;
  telemetry?: ChannelTelemetry[];
  zoom?: number;
  glitch?: number;
  scanlines?: boolean;
  reducedMotion?: boolean;
  onChannelChange?: (channel: ChannelName) => void;
  onZoomChange?: (zoom: number) => void;
  onGlitchChange?: (glitch: number) => void;
  onReset?: () => void;
  className?: string;
}

const channels: ChannelName[] = ['Cyan', 'Magenta', 'Yellow', 'Key'];

const channelSwatches: Record<ChannelName, string> = {
  Cyan: 'bg-cyan-400',
  Magenta: 'bg-fuchsia-500',
  Yellow: 'bg-yellow-300',
  Key: 'bg-black',
};

export function CRTInterface({
  activeChannel = 'Cyan',
  telemetry = [],
  zoom = 1,
  glitch = 0,
  scanlines = true,
  reducedMotion = false,
  onChannelChange = () => undefined,
  onZoomChange = () => undefined,
  onGlitchChange = () => undefined,
  onReset = () => undefined,
  className = '',
}: CRTInterfaceProps) {
  const activeTelemetry = useMemo(
    () => telemetry?.find((item) => item?.channel === activeChannel) ?? null,
    [telemetry, activeChannel],
  );

  const zoomValue = Math.round((zoom ?? 1) * 100);
  const glitchValue = Math.round((glitch ?? 0) * 100);

  return (
    <div
      className={cn(
        'relative w-full border border-black bg-[#222222] text-white shadow-[0_0_0_1px_#000] overflow-hidden',
        className,
      )}
      aria-label="CRT control interface"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_58%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),transparent_18%,transparent_82%,rgba(0,0,0,0.22))]" />
        {scanlines ? (
          <div className="absolute inset-0 bg-[repeating-linear-gradient(180deg,rgba(255,255,255,0.08)_0px,rgba(255,255,255,0.08)_1px,transparent_2px,transparent_4px)] opacity-30 mix-blend-screen" />
        ) : null}
      </div>

      <div className="relative grid gap-4 p-4 md:grid-cols-[1.2fr_0.8fr]">
        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-['Space_Grotesk'] text-[11px] uppercase tracking-[0.35em] text-white/70">
                Channel Telemetry
              </p>
              <h3 className="min-w-0 truncate font-['Space_Grotesk'] text-lg uppercase tracking-[0.18em] text-white">
                {activeChannel} Transmission
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onReset?.()}
              className="inline-flex h-10 items-center justify-center gap-2 border border-white/20 bg-white/5 px-3 text-[11px] uppercase tracking-[0.22em] text-white transition-colors hover:bg-[#00B7EB] hover:text-black focus:outline-none focus:ring-2 focus:ring-[#00B7EB]"
            >
              <RefreshCw className="h-4 w-4" />
              Reset
            </button>
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            <label className="flex min-w-0 flex-col gap-2">
              <span className="text-[11px] uppercase tracking-[0.28em] text-white/70">Zoom</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onZoomChange?.(Math.max(0.75, Number((zoom - 0.05).toFixed(2))))}
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/20 bg-white/5 text-white transition-colors hover:bg-[#00B7EB] hover:text-black focus:outline-none focus:ring-2 focus:ring-[#00B7EB]"
                  aria-label="Decrease zoom"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
                <input
                  type="range"
                  min="0.75"
                  max="1.5"
                  step="0.01"
                  value={zoom}
                  onChange={(e) => onZoomChange?.(Number(e.target.value))}
                  className="h-10 w-full cursor-pointer accent-[#00B7EB]"
                  aria-label="Zoom control"
                />
                <button
                  type="button"
                  onClick={() => onZoomChange?.(Math.min(1.5, Number((zoom + 0.05).toFixed(2))))}
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/20 bg-white/5 text-white transition-colors hover:bg-[#00B7EB] hover:text-black focus:outline-none focus:ring-2 focus:ring-[#00B7EB]"
                  aria-label="Increase zoom"
                >
                  <ChevronUp className="h-4 w-4" />
                </button>
              </div>
            </label>

            <label className="flex min-w-0 flex-col gap-2">
              <span className="text-[11px] uppercase tracking-[0.28em] text-white/70">Glitch</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={glitch}
                onChange={(e) => onGlitchChange?.(Number(e.target.value))}
                className="h-10 w-full cursor-pointer accent-[#00B7EB]"
                aria-label="Glitch control"
              />
            </label>
          </div>

          <div className="flex flex-wrap gap-2">
            {channels.map((channel) => {
              const isActive = channel === activeChannel;
              return (
                <button
                  key={channel}
                  type="button"
                  onClick={() => onChannelChange?.(channel)}
                  className={cn(
                    'inline-flex h-10 items-center gap-2 border px-3 text-[11px] uppercase tracking-[0.22em] transition-colors focus:outline-none focus:ring-2 focus:ring-[#00B7EB]',
                    isActive
                      ? 'border-[#00B7EB] bg-[#00B7EB] text-black'
                      : 'border-white/20 bg-white/5 text-white hover:bg-white/10',
                  )}
                  aria-pressed={isActive}
                >
                  <span className={cn('h-2.5 w-2.5 border border-black', channelSwatches[channel])} />
                  {channel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-3 border-t border-white/15 pt-4 md:border-t-0 md:border-l md:pl-4 md:pt-0">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2">
              <Sliders className="h-4 w-4 text-[#00B7EB]" />
              <p className="min-w-0 truncate text-[11px] uppercase tracking-[0.28em] text-white/70">
                Live Status
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-white/70">
              <Zap className="h-4 w-4 text-[#00B7EB]" />
              {reducedMotion ? 'Reduced Motion' : 'Full Motion'}
            </div>
          </div>

          <div
            className="border border-white/15 bg-black/30 p-3 text-[12px] leading-6 text-white/85"
            aria-live="polite"
            aria-atomic="true"
          >
            <p className="uppercase tracking-[0.22em] text-white/60">Telemetry</p>
            <p className="mt-1">
              Channel {activeChannel} is active at {zoomValue}% zoom with {glitchValue}% glitch intensity.
            </p>
            <p className="mt-2 text-white/70">
              Offset {Math.round((activeTelemetry?.offset ?? 0) * 100)} · Intensity{' '}
              {Math.round((activeTelemetry?.intensity ?? 0) * 100)} ·{' '}
              {activeTelemetry?.enabled ? 'Enabled' : 'Muted'}
            </p>
          </div>

          <div className="grid gap-2">
            {telemetry?.length ? (
              telemetry.map((item) => {
                const active = item?.channel === activeChannel;
                return (
                  <motion.div
                    key={item?.channel}
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className={cn(
                      'flex items-center justify-between gap-3 border px-3 py-2 text-[11px] uppercase tracking-[0.22em]',
                      active ? 'border-[#00B7EB] bg-[#00B7EB] text-black' : 'border-white/15 bg-white/5 text-white',
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span className={cn('h-2.5 w-2.5 border border-black', channelSwatches[item?.channel ?? 'Cyan'])} />
                      <span className="truncate">{item?.channel}</span>
                    </span>
                    <span className="shrink-0">
                      {Math.round((item?.intensity ?? 0) * 100)} / {Math.round((item?.offset ?? 0) * 100)}
                    </span>
                  </motion.div>
                );
              })
            ) : (
              <div className="border border-white/15 bg-white/5 px-3 py-2 text-[11px] uppercase tracking-[0.22em] text-white/60">
                No telemetry available
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CRTInterface;