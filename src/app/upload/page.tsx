
'use client';

import React, { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import VideoBackground from '../../components/VideoBackground';

export default function ScanPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('Upload an image to analyze...');
  const [error, setError] = useState('');
  const router = useRouter();


  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setStatus('Image uploaded! Click "Analyze" to proceed.');
        setError('');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setStatus('Image uploaded! Click "Analyze" to proceed.');
        setError('');
      };
      reader.readAsDataURL(file);
    } else {
      setError('Please drop a valid image file!');
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };


  const handleAnalyze = async () => {
    if (!selectedImage) {
      setError('Please select an image first!');
      return;
    }

    setLoading(true);
    setStatus('Analyzing your soul...');
    setError('');

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Randomly determine worthiness (50/50 chance)
    const worthy = Math.random() > 0.5;
    router.push(`/result?worthy=${worthy}`);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-white p-4 relative">
      <VideoBackground />
      <h2 className="text-3xl font-bold mb-4 relative z-20">Face Scanning Portal</h2>

      <div className="flex flex-col items-center space-y-6 relative z-20">

        {/* Image Preview */}
        {selectedImage ? (
          <div className="relative">
            <Image
              src={selectedImage}
              alt="Selected for analysis"
              className="rounded-xl border border-purple-600 max-w-sm max-h-80 object-contain"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm"
            >
              ×
            </button>
          </div>
        ) : (
          <div 
            className="w-80 h-64 border-2 border-dashed border-purple-600 rounded-xl flex flex-col items-center justify-center text-gray-400 cursor-pointer hover:border-purple-400 hover:text-purple-300 transition-all"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={handleClick}
          >
            <svg className="w-12 h-12 mb-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
            </svg>
            <p className="text-center">Drop or click here to add...</p>
          </div>
        )}


        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleImageSelect}
          className="hidden"
        />

        {/* Analyze Button */}
        {selectedImage && (
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="bg-green-700 hover:bg-green-800 disabled:bg-gray-600 px-6 py-3 rounded-xl text-lg font-semibold transition-all"
          >
            {loading ? 'Analyzing...' : 'Analyze'}
          </button>
        )}

        {/* Status and Error Messages */}
        <p className="mt-4 text-sm text-gray-400 text-center">{status}</p>
        {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
      </div>

      {/* Background Image */}
      <div className="fixed inset-0 z-10 overflow-hidden flex items-center justify-center pointer-events-none opacity-35">
        <Image
          src="/blacksun.png"
          alt="Spinning Black Sun"
          className="w-[90vmin] opacity-10 animate-spin-slow"
          width={1440}
          height={1440}
        />
      </div>
    </div>
  );
}
