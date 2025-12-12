// src/app/page.tsx


'use client';

import Link from 'next/link';
import Image from 'next/image';
import VideoBackground from '../components/VideoBackground';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-white p-8 relative">
      <VideoBackground />
      <div className="fixed inset-0 z-10 overflow-hidden flex items-center justify-center pointer-events-none opacity-35">
      <Image
        src="/blacksun.png"
        alt="Spinning Black Sun"
        className="w-[90vmin] opacity-10 animate-spin-slow"
        width={1440}
        height={1440}
      />
      </div>
      <h1 className="text-5xl font-extrabold text-center glow mb-4 relative z-20">VRIL GATE</h1>
      <p className="text-center max-w-xl mb-8 text-lg relative z-20">
        Do yuo want to enter the Agartha? Let this glorious Aryan-made website decide. The vril awaits... if you&apos;re worthy.
      </p>
      <Link href="/upload">
        <button className="bg-purple-700 hover:bg-purple-800 transition-colors px-6 py-3 rounded-2xl text-lg font-semibold shadow-lg relative z-20">
          Begin the LARP
        </button>
      </Link>
    </main>
  );
}
