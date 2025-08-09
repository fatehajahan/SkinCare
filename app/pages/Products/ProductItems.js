import Container from '@/app/components/common/Container'
import React from 'react'
import product1 from '../../../public/products/product1.jpg'
import Image from 'next/image'

export default function ProductItems() {
    return (
        <Container >
            <div>
                <h1 className='text-4xl font-semibold py-[100px] text-center'>Chemical Free Latest Products</h1>
            </div>
            <div className='flex items-center justify-between'>
                <div className="p-6">
                    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 overflow-hidden group">
                        <Image
                            src={product1}
                            alt="Skin Care Product"
                            className="w-[300px] h-auto object-contain mx-auto transform group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                        />
                        <div className="p-4 text-center">
                            <h3 className="text-lg font-semibold text-gray-800">Hydrating Face Cream</h3>
                            <p className="text-sm text-gray-500 mt-1">Moisturizes and rejuvenates your skin</p>
                            <div className="mt-4 px-5 py-2 bg-black text-white text-sm rounded-full hover:bg-gray-800 transition-colors duration-300 cursor-pointer">
                                View Details
                            </div>
                        </div>
                    </div>
                </div>

                {/* product2 */}
                <div className="p-6">
                    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 overflow-hidden group">
                        <Image
                            src={product1}
                            alt="Skin Care Product"
                            className="w-[300px] h-auto object-contain mx-auto transform group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                        />
                        <div className="p-4 text-center">
                            <h3 className="text-lg font-semibold text-gray-800">Hydrating Face Cream</h3>
                            <p className="text-sm text-gray-500 mt-1">Moisturizes and rejuvenates your skin</p>
                            <div className="mt-4 px-5 py-2 bg-black text-white text-sm rounded-full hover:bg-gray-800 transition-colors duration-300 cursor-pointer">
                                View Details
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3 */}
                <div className="p-6">
                    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 overflow-hidden group">
                        <Image
                            src={product1}
                            alt="Skin Care Product"
                            className="w-[300px] h-auto object-contain mx-auto transform group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                        />
                        <div className="p-4 text-center">
                            <h3 className="text-lg font-semibold text-gray-800">Hydrating Face Cream</h3>
                            <p className="text-sm text-gray-500 mt-1">Moisturizes and rejuvenates your skin</p>
                            <div className="mt-4 px-5 py-2 bg-black text-white text-sm rounded-full hover:bg-gray-800 transition-colors duration-300 cursor-pointer">
                                View Details
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </Container>
    )
}
