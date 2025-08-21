'use client'
import Container from '@/app/components/common/Container'
import React, { useState, useEffect } from 'react'
import Image from 'next/image'

export default function ProductItems() {
    const [products, setProducts] = useState([])

    useEffect(() => {
        const loadProducts = async () => {
            try {
                const response = await fetch('https://fakestoreapi.com/products')

                const products = await response.json()
                console.log(products)
                setProducts(products)
            } catch (err) {
                setError(err.message)
                console.error('Error loading products:', err)
            } finally {
                setLoading(false)
            }
        }

        loadProducts()
    }, [])

    return (
        <Container><div className="text-center py-12 sm:py-16 lg:py-20 xl:py-24">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-800 leading-tight px-4">
                Chemical Free Latest Products
            </h1>
        </div>
            <div className='flex justify-between'>
                <div className='w-[30%]'>vxb</div>
                <div className='w-[70%]'>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 xl:gap-10 px-4 sm:px-6 lg:px-0 pb-12 sm:pb-16 lg:pb-20 cursor-pointer">
                        {products.map((product) => (
                            <div key={product.id} className="w-full max-w-sm mx-auto lg:max-w-none">
                                <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group h-full relative">

                                    <div className="absolute inset-0 bg-[#4d4848] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out z-10"></div>

                                    <div className="p-4 sm:p-6 relative z-20">
                                        <Image
                                            src={product.image}
                                            alt={product.title}
                                            width={300}
                                            height={300}
                                            className="w-full max-w-[250px] sm:max-w-[280px] lg:max-w-[300px] h-[200px] object-contain mx-auto transform group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                                            priority={product.id === 1}
                                        />
                                    </div>

                                    <div className="p-4 sm:p-6 text-center relative z-20">
                                        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 group-hover:text-white mb-2 leading-tight transition-colors duration-500">
                                            {product.title}
                                        </h3>
                                        <p className="text-sm sm:text-base text-gray-500 group-hover:text-gray-300 mb-4 sm:mb-3 leading-relaxed px-2 sm:px-0 transition-colors duration-500 line-clamp-3">
                                            {product.description}
                                        </p>
                                        <p className="text-sm sm:text-base text-gray-500 group-hover:text-gray-300 mb-4 sm:mb-6 leading-relaxed px-2 sm:px-0 transition-colors duration-500 font-semibold">
                                            ${product.price}
                                        </p>
                                        <button className="w-full sm:w-auto px-6 py-2.5 sm:py-3 bg-black group-hover:bg-white text-white group-hover:text-black text-sm sm:text-base rounded-full hover:scale-105 transition-all duration-300 cursor-pointer font-medium shadow-md hover:shadow-lg relative z-10">
                                            View Details
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Container>
    )
}