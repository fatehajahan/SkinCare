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
    <div className="relative w-full">
      {/* Video Banner - Account for fixed navbar */}
      <div
        ref={bannerRef}
        className="relative w-full h-screen overflow-hidden"
        style={{ height: 'calc(100vh - 4rem)' }} // Account for navbar h-16 (4rem)
      >
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          muted
          loop
          playsInline
          preload="metadata"
          autoPlay
        >
          <source src="/faceCream.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Video overlay with responsive content */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white flex flex-col max-w-4xl mx-auto">
            {/* Main Heading - Responsive */}
            <h2 
              style={{ fontFamily: 'wargika' }} 
              className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-6xl font-bold mb-4 sm:mb-6 lg:mb-3 leading-tight"
            >
              Love Your Skin
            </h2>
            
            {/* Subtitle with BlurText - Responsive */}
            <div className='mx-auto mb-6 sm:mb-8 lg:mb-10'>
              <BlurText
                text="Are you ready to transform your skin?"
                delay={150}
                animateBy="words"
                direction="top"
                onAnimationComplete={handleAnimationComplete}
                className="text-base xs:text-lg sm:text-xl md:text-2xl lg:text-xl px-4 leading-relaxed"
              />
            </div>

            {/* CTA Button - Responsive */}
            <div className="w-full flex justify-center">
              <Link href="/products" className="group">
                <div className='bg-black/70 hover:bg-transparent border-2 border-transparent hover:border-white/30 backdrop-blur-sm py-3 sm:py-4 px-6 sm:px-8 duration-500 transition-all w-full sm:w-[280px] md:w-[320px] rounded-xl text-sm sm:text-base md:text-lg font-medium hover:scale-105 transform'>
                  Explore Our Products
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Media Queries for very small devices */}
      <style jsx>{`
        @media (max-width: 475px) {
          .banner-container {
            height: calc(100vh - 4rem);
          }
        }
        
        @media (min-width: 640px) {
          .banner-container {
            height: calc(100vh - 5rem);
          }
        }
      `}</style>
    </div>
  )
}