'use client'
import { assets } from '@/assets/assets'
import { ArrowRightIcon, ChevronRightIcon } from 'lucide-react'
import Image from 'next/image'
import React from 'react'
import CategoriesMarquee from './CategoriesMarquee'

const Hero = () => {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'

    return (
        <div className='mx-6'>
            <div className='flex max-xl:flex-col gap-8 max-w-7xl mx-auto my-10'>
                <div className='relative flex-1 flex flex-col bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-3xl xl:min-h-100 group overflow-hidden'>
                    <div className='relative z-10 p-5 sm:p-16'>
                        <div className='inline-flex items-center gap-3 bg-white/20 text-white border border-white/30 pr-4 p-1 rounded-full text-xs sm:text-sm shadow-lg'>
                            <span className='bg-white px-3 py-1 max-sm:ml-1 rounded-full text-purple-600 text-xs font-semibold'>NEW</span> Free Shipping on Orders Above ₦5,000! <ChevronRightIcon className='group-hover:ml-2 transition-all' size={16} />
                        </div>
                        <h2 className='text-3xl sm:text-6xl leading-[1.2] my-5 font-bold text-white drop-shadow-lg max-w-xs sm:max-w-md'>
                            Shop Smart.<br/>Live Better.
                        </h2>
                        <div className='text-white text-sm font-medium mt-4 sm:mt-8 bg-white/10 inline-block px-4 py-3 rounded-xl border border-white/20'>
                            <p className='text-white/90'>Starts from</p>
                            <p className='text-4xl font-bold'>{currency}4,900</p>
                        </div>
                        <button className='bg-white text-purple-600 text-sm font-semibold py-3 px-8 sm:py-5 sm:px-14 mt-6 sm:mt-10 rounded-full hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200'>EXPLORE NOW</button>
                    </div>
                    <Image className='relative sm:absolute bottom-0 right-0 md:right-10 w-full sm:max-w-sm' src={assets.hero_model_img} alt="" />
                </div>
                <div className='flex flex-col md:flex-row xl:flex-col gap-5 w-full xl:max-w-sm text-sm text-slate-600'>
                    <div className='flex-1 flex items-center justify-between w-full bg-gradient-to-br from-orange-400 to-pink-500 rounded-3xl p-6 px-8 group overflow-hidden relative shadow-lg hover:shadow-2xl transition-shadow'>
                        <div className='relative z-10'>
                            <p className='text-3xl font-bold text-white drop-shadow-md max-w-40'>Best Products</p>
                            <p className='flex items-center gap-1 mt-4 text-white font-medium'>View more <ArrowRightIcon className='group-hover:ml-2 transition-all' size={18} /> </p>
                        </div>
                        <Image className='w-35 group-hover:scale-110 transition-transform duration-300' src={assets.hero_product_img1} alt="" />
                        <div className='absolute inset-0 bg-gradient-to-t from-black/20 to-transparent'></div>
                    </div>
                    <div className='flex-1 flex items-center justify-between w-full bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl p-6 px-8 group overflow-hidden relative shadow-lg hover:shadow-2xl transition-shadow'>
                        <div className='relative z-10'>
                            <p className='text-3xl font-bold text-white drop-shadow-md max-w-40'>20% OFF</p>
                            <p className='flex items-center gap-1 mt-4 text-white font-medium'>View more <ArrowRightIcon className='group-hover:ml-2 transition-all' size={18} /> </p>
                        </div>
                        <Image className='w-35 group-hover:scale-110 transition-transform duration-300' src={assets.hero_product_img2} alt="" />
                        <div className='absolute inset-0 bg-gradient-to-t from-black/20 to-transparent'></div>
                    </div>
                </div>
            </div>
            <CategoriesMarquee />
        </div>

    )
}

export default Hero