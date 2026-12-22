import React from 'react';
import { Toaster } from 'sonner';
import { HeroSection } from '@/components/HeroSection';
import { ArchiveSection } from '@/components/ArchiveSection';
import { EditorialSections } from '@/components/EditorialSections';

export function HomePage({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      
      <main className="min-h-screen bg-[#F9F9F9] text-black">
        <HeroSection />
        <ArchiveSection />
        <EditorialSections />
      </main>
      <Toaster position="top-right" richColors closeButton />
    </div>
  );
}

export default HomePage;