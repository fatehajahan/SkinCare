"use client"
import React from 'react'

export default function ProductBanner() {
  return (
    <div className="w-full">
      <div
        className="bg-[linear-gradient(to_bottom,rgba(0,0,0,0.85),rgba(0,0,0,0.4)),url('/products/skin-care-banner.png')] bg-cover bg-no-repeat bg-center flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 md:bg-fixed"
        style={{
          minHeight: 'calc(100vh - 4rem)', // Account for navbar h-16
          '@media (min-width: 640px)': {
            minHeight: 'calc(100vh - 5rem)' // Account for navbar h-20 on larger screens
          }
        }}
      >
        {/* Content Container */}
        <div className="max-w-4xl mx-auto text-center space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Main Heading - Responsive */}
          <h1
            style={{ fontFamily: 'wargika' }}
            className="text-white text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight animate__animated animate__backInLeft"
          >
            Natural Skin Care Products
          </h1>

          {/* Description - Responsive */}
          <p className='text-white text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto animate__animated animate__backInRight px-4 sm:px-0'>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Pariatur, explicabo. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Alias hic modi saepe eveniet deserunt sequi repudiandae, accusantium sint dolorem quia, eligendi aut ullam nesciunt eos.
          </p>
        </div>
      </div>

      {/* CSS for better mobile support */}
      <style jsx>{`
        @media (max-width: 475px) {
          .banner-height {
            min-height: calc(100vh - 4rem);
          }
        }
        
        @media (min-width: 640px) {
          .banner-height {
            min-height: calc(100vh - 5rem);
          }
        }

        /* Improve text readability on mobile */
        @media (max-width: 640px) {
          .text-shadow {
            text-shadow: 2px 2px 4px rgba(0,0,0,0.8);
          }
        }
      `}</style>
    </div>
  )
}