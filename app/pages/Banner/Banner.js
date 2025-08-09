// main Banner
"use client"
import BlurText from '@/effects/SubTitles';
import Link from 'next/link';
import React from 'react'
import { useEffect, useRef, useState } from "react";

export default function Banner() {
  const [isScrollingDown, setIsScrollingDown] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const videoRef = useRef(null);
  const bannerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY > lastScrollY;

      setIsScrollingDown(scrollingDown);
      setLastScrollY(currentScrollY);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && videoRef.current) {
            // Always play when visible, regardless of scroll direction
            videoRef.current.play().catch(e => console.log('Video play failed:', e));
          } else if (videoRef.current) {
            // Only pause when not visible
            videoRef.current.pause();
          }
        });
      },
      { threshold: 0.3 }
    );

    window.addEventListener('scroll', handleScroll, { passive: true });

    if (bannerRef.current) {
      observer.observe(bannerRef.current);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, [lastScrollY]);

  const handleAnimationComplete = () => {
    console.log('Animation completed!');
  };

  return (
    <div className="min-h-screen absolute inset-0 bg-white">
      {/* Video Banner */}
      <div
        ref={bannerRef}
        className="relative w-full h-screen overflow-hidden" // Changed from absolute to relative
      >
        <video
          ref={videoRef}
          className="w-full h-full object-cover" // Removed absolute positioning
          muted
          loop
          playsInline
          preload="metadata"
          autoPlay
        >
          <source src="/faceCream.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Video overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-center justify-center">
          <div className="text-center text-white flex flex-col">
            <h2 style={{ fontFamily: 'wargika' }} className="text-6xl font-bold mb-4">Love Your Skin</h2>
            <div className='mx-auto '>
              <BlurText
                text="Are you ready to transform your skin?"
                delay={150}
                animateBy="words"
                direction="top"
                onAnimationComplete={handleAnimationComplete}
                className="text-2xl mb-8 "
              />
            </div>

            <div>
              <Link href="/products"><p className='bg-[#252525] py-2.5 duration-500 hover:bg-transparent transition w-[250px] mx-auto rounded-xl'>Explore Our Products</p></Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}