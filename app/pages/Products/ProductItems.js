import Container from '@/app/components/common/Container'
import React from 'react'
import product1 from '../../../public/products/product1.jpg'
import Image from 'next/image'

export default function ProductItems() {
    // Product data array to eliminate repetition
    const products = [
        {
            id: 1,
            image: product1,
            title: "Hydrating Face Cream",
            description: "Moisturizes and rejuvenates your skin",
            alt: "Hydrating Face Cream"
        },
        {
            id: 2,
            image: product1, // Replace with actual product2 image when available
            title: "Anti-Aging Serum",
            description: "Reduces fine lines and wrinkles",
            alt: "Anti-Aging Serum"
        },
        {
            id: 3,
            image: product1, // Replace with actual product3 image when available
            title: "Vitamin C Cleanser",
            description: "Brightens and cleanses your skin",
            alt: "Vitamin C Cleanser"
        }
    ];

    return (
        <Container>
            {/* Section Header - Responsive */}
            <div className="text-center py-12 sm:py-16 lg:py-20 xl:py-24">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-800 leading-tight px-4">
                    Chemical Free Latest Products
                </h1>
            </div>

            {/* Products Grid - Responsive Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 xl:gap-10 px-4 sm:px-6 lg:px-0 pb-12 sm:pb-16 lg:pb-20">
                {products.map((product) => (
                    <div key={product.id} className="w-full max-w-sm mx-auto lg:max-w-none">
                        <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group h-full">
                            {/* Image Container - Responsive */}
                            <div className="p-4 sm:p-6">
                                <Image
                                    src={product.image}
                                    alt={product.alt}
                                    className="w-full max-w-[250px] sm:max-w-[280px] lg:max-w-[300px] h-auto object-contain mx-auto transform group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                                    priority={product.id === 1} // Optimize loading for first image
                                />
                            </div>

                            {/* Content - Responsive Typography */}
                            <div className="p-4 sm:p-6 text-center">
                                <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 leading-tight">
                                    {product.title}
                                </h3>
                                <p className="text-sm sm:text-base text-gray-500 mb-4 sm:mb-6 leading-relaxed px-2 sm:px-0">
                                    {product.description}
                                </p>
                                <button className="w-full sm:w-auto px-6 py-2.5 sm:py-3 bg-black text-white text-sm sm:text-base rounded-full hover:bg-gray-800 hover:scale-105 transition-all duration-300 cursor-pointer font-medium shadow-md hover:shadow-lg">
                                    View Details
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </Container>
    )
}