import React, { useEffect, useMemo, useRef } from 'react';
import { cn } from '@/lib/utils';
import { canvasRenderers, resizeCanvas } from '@/lib/canvasRenderers';
import { useMotionPreference } from '@/context/MotionPreferenceContext';
import type { ChannelName, CanvasRendererFrame } from '@/types';

type CanvasIllusionProps = {
  className?: string;
  activeChannel?: ChannelName;
  zoom?: number;
  glitch?: number;
  pointerX?: number;
  pointerY?: number;
  time?: number;
};

export function CanvasIllusion({
  className = '',
  activeChannel = 'Cyan',
  zoom = 1,
  glitch = 0,
  pointerX = 0.5,
  pointerY = 0.5,
  time = 0,
}: CanvasIllusionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const pointerRef = useRef({ x: pointerX, y: pointerY });
  const zoomRef = useRef(zoom);
  const glitchRef = useRef(glitch);
  const timeRef = useRef(time);
  const { reduced } = useMotionPreference?.() ?? { reduced: false };

  const renderer = useMemo(() => {
    return canvasRenderers.find((item) => item.id === activeChannel.toLowerCase()) ?? canvasRenderers[0];
  }, [activeChannel]);

  useEffect(() => {
    pointerRef.current = { x: pointerX, y: pointerY };
  }, [pointerX, pointerY]);

  useEffect(() => {
    zoomRef.current = zoom;
  }, [zoom]);

  useEffect(() => {
    glitchRef.current = glitch;
  }, [glitch]);

  useEffect(() => {
    timeRef.current = time;
  }, [time]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = (now: number) => {
      const width = canvas.clientWidth || 1;
      const height = canvas.clientHeight || 1;
      resizeCanvas(canvas, width, height);
      const frame: CanvasRendererFrame = {
        width,
        height,
        time: reduced ? timeRef.current : now * 0.001,
        pointerX: pointerRef.current.x,
        pointerY: pointerRef.current.y,
        zoom: zoomRef.current,
        glitch: glitchRef.current,
      };
      ctx.clearRect(0, 0, width, height);
      renderer?.render?.(ctx, frame);
      if (!reduced) rafRef.current = window.requestAnimationFrame(draw);
    };

    if (reduced) {
      draw(timeRef.current * 1000);
      return;
    }

    rafRef.current = window.requestAnimationFrame(draw);
    return () => {
      if (rafRef.current != null) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [renderer, reduced]);

  return (
    <div className={cn('relative h-full w-full overflow-hidden bg-[#F9F9F9]', className)}>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.18),rgba(255,255,255,0)_18%,rgba(0,0,0,0.08)_52%,rgba(255,255,255,0.12)_100%)] mix-blend-screen" />
      <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(to_bottom,rgba(0,0,0,0.08)_0px,rgba(0,0,0,0.08)_1px,transparent_2px,transparent_4px)] opacity-35" />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-black/10" />
    </div>
  );
}

export default CanvasIllusion;