import React from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Header } from '@/components/Header';
import { Footer } from '@/components/EditorialSections';
import { MotionPreferenceProvider } from '@/context/MotionPreferenceContext';
import { HomePage } from '@/pages/HomePage';

export function App() {
  return (
    <MotionPreferenceProvider>
      <HashRouter>
        <div className="min-h-screen bg-[#F9F9F9] text-black antialiased">
          <Header />
          <main className="min-h-[calc(100vh-1px)]">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <Toaster position="top-right" richColors closeButton />
        </div>
      </HashRouter>
    </MotionPreferenceProvider>
  );
}

export default App;