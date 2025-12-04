'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Profile from '@/public/Constraction.png'
import { Progress } from '@/components/ui/progress'
import Link from 'next/link'
import Header from './Header'

const UnderCons = () => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => (prev >= 65 ? 65 : prev + 0.5))
    }, 50) // smoother increment
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 relative overflow-hidden">
      
      {/* Animated subtle gradient background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo-100 via-purple-50 to-pink-100 animate-[gradientShift_20s_ease-in-out_infinite]"></div>

      <div className="w-full max-w-6xl bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-gray-200 overflow-hidden relative z-10">
        
        {/* Header */}
        <Header />

        {/* Main */}
        <main className="px-12 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Left Text */}
          <section className="flex flex-col gap-6">
            <p className="text-xs font-semibold tracking-widest text-[#FF7800] uppercase">
              Under Construction
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
              Website is <br />
              <span className="text-[#FF7800] bg-gradient-to-r from-[#ffbb00] to-[#FF7800] bg-clip-text text-transparent">under construction</span>
            </h1>
            <p className="text-gray-500 text-sm max-w-md">
              এই সাইটটি নির্মাণাধীন। আমরা নতুন এবং সুন্দর একটি অভিজ্ঞতা আনার
              জন্য কাজ করছি। খুব শিগগিরই সম্পূর্ণ ভার্সন লাইভ হবে।
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 mt-4">
              <button className="px-7 py-3 rounded-full bg-[#ff7800] text-white font-semibold shadow-lg hover:bg-[#e86800] transition">
                Get started
              </button>
              {/* Optional secondary action */}
              <Link href="https://portfolio-osman-red.vercel.app/" className="mt-3 sm:mt-0 px-7 py-3 rounded-full border border-[#FF7800] text-[#FF7800] hover:bg-[#fff4e5] transition text-center">
                Learn More
              </Link>
            </div>

            {/* Progress */}
            <div className="mt-8 max-w-sm">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Development Progress</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress
                value={progress}
                className="h-2 rounded-full bg-gray-200 [&>div]:bg-gradient-to-r [&>div]:from-[#ffbb00] [&>div]:via-[#FF7800] [&>div]:to-[#ff7800] transition-all"
              />
            </div>
          </section>

          {/* Right Illustration */}
          <section className="flex justify-center md:justify-end relative">
            <div className="relative">
              <div className="absolute -inset-6 rounded-full bg-yellow-50 opacity-60 blur-3xl"></div>
              <div className="relative animate-bounce-slow">
                <Image
                  src={Profile}
                  alt="Under construction illustration"
                  width={320}
                  height={280}
                  className="object-contain"
                />
              </div>
            </div>
          </section>

        </main>

        {/* Footer */}
        <footer className="px-12 py-6 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <span>© {new Date().getFullYear()} Osman. All rights reserved.</span>
          <div className="flex items-center gap-2">
            <span>Follow me on</span>
            <Link
              href="https://www.linkedin.com/in/osman-goni-dev/"
              target="_blank"
              className="font-semibold text-[#FF7800] hover:underline"
            >
              LinkedIn
            </Link>
          </div>
        </footer>

      </div>

      {/* Custom gradient animation keyframe */}
      <style jsx global>{`
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-bounce-slow {
          animation: bounce 2.5s infinite;
        }
      `}</style>

    </div>
  )
}

export default UnderCons
