import React from 'react'

export default function ProductBanner() {
  return (
    <div>
      <div className="bg-[linear-gradient(to_bottom,rgba(0,0,0,0.9),rgba(0,0,0,0.3)),url('/products/skin-care-banner.png')] bg-cover bg-no-repeat bg-center md:pt-[100px] md:pb-[80px] h-screen flex flex-col items-center md:justify-center md:bg-fixed ">
        <h1 style={{ fontFamily: 'wargika' }} className="text-white text-4xl font-bold animate__animated animate__backInLeft">Natural Skin Care Products</h1>
        <p className='text-white w-[600px] text-center py-[15px] animate__animated animate__backInRight'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Pariatur, explicabo. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Alias hic modi saepe eveniet deserunt sequi repudiandae, accusantium sint dolorem quia, eligendi aut ullam nesciunt eos.</p>
      </div>
      
    </div>
  )
}
