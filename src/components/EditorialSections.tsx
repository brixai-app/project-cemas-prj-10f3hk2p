import React from 'react';
import { ArrowUpRight, Globe2, Image, MapPin, Shield, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface AboutSectionProps {
  className?: string;
}

export interface EditorialImageStripProps {
  className?: string;
}

export interface FooterProps {
  className?: string;
}

const plates = [
  {
    src: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=80',
    alt: 'Architectural facade with repeating geometric lines and strong shadow rhythm',
  },
  {
    src: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80',
    alt: 'Minimal interior with crisp structural planes and a quiet editorial composition',
  },
  {
    src: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80',
    alt: 'Modern building detail with layered surfaces and precise linear geometry',
  },
];

export function AboutSection({ className = '' }: AboutSectionProps) {
  return (
    <section className={cn('border-t border-black bg-[#F9F9F9] px-4 py-10 sm:px-6 lg:px-8', className)}>
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="min-w-0">
          <p className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-[#555555]">
            <Sparkles className="h-4 w-4" />
            Method
          </p>
          <h2 className="max-w-3xl font-['Space_Grotesk'] text-3xl font-medium uppercase leading-[0.95] tracking-[-0.04em] text-black sm:text-5xl">
            A disciplined field of color, structure, and motion.
          </h2>
        </div>
        <div className="grid gap-4 text-sm leading-6 text-[#555555] sm:grid-cols-2">
          <p className="min-w-0">
            Revolution of Color treats the screen as a broadcast surface: tuned, measured, and
            intentionally unstable. The archive pairs live studies with editorial restraint.
          </p>
          <p className="min-w-0">
            Each composition is framed by Swiss grid logic, hairline rules, and CMYK accents that
            remain legible under motion, zoom, and channel interference.
          </p>
        </div>
      </div>
    </section>
  );
}

export function EditorialImageStrip({ className = '' }: EditorialImageStripProps) {
  return (
    <section className={cn('border-t border-black bg-[#F9F9F9] px-4 py-4 sm:px-6 lg:px-8', className)}>
      <div className="mx-auto grid max-w-7xl gap-3 md:grid-cols-3">
        {plates.map((plate, index) => (
          <motion.figure
            key={plate.src}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
            className="group overflow-hidden border border-black bg-white"
          >
            <div className="aspect-[4/5] overflow-hidden bg-[#222222]">
              <img
                src={plate.src}
                alt={plate.alt}
                crossOrigin="anonymous"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="flex items-start justify-between gap-3 border-t border-black px-3 py-3">
              <div className="min-w-0">
                <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#555555]">
                  <Image className="h-3.5 w-3.5" />
                  Plate 0{index + 1}
                </p>
                <p className="mt-1 text-sm leading-5 text-black">{plate.alt}</p>
              </div>
              <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-black" />
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}

export function Footer({ className = '' }: FooterProps) {
  return (
    <footer className={cn('border-t border-black bg-[#F9F9F9] px-4 py-6 sm:px-6 lg:px-8', className)}>
      <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-[#555555]">
            <Shield className="h-4 w-4" />
            Verified archive
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-black">
            Built as a public showcase with accessible motion controls, live archive studies, and
            a fixed editorial palette.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.28em] text-[#555555]">
          <span className="inline-flex items-center gap-2">
            <Globe2 className="h-4 w-4" />
            Global transmission
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            Off-white paper field
          </span>
        </div>
      </div>
    </footer>
  );
}

export function EditorialSections({ className = '' }: { className?: string }) {
  return (
    <div className={cn('bg-[#F9F9F9]', className)}>
      <AboutSection />
      <EditorialImageStrip />
      <Footer />
    </div>
  );
}

export default EditorialSections;