'use client'
import { assets } from '@/assets/assets'
import { ArrowRightIcon, ChevronRightIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import CategoriesMarquee from './CategoriesMarquee'

const Hero = () => {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'

    return (
        <div className='px-4 sm:px-6'>
            <div className='flex flex-col xl:flex-row gap-4 sm:gap-8 max-w-7xl mx-auto my-6 sm:my-10'>
                <div className='relative flex-1 flex flex-col bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-2xl sm:rounded-3xl xl:min-h-100 group overflow-hidden'>
                    <div className='relative z-10 p-4 sm:p-8 lg:p-16'>
                        <div className='inline-flex items-center gap-2 sm:gap-3 bg-white/20 text-white border border-white/30 pr-3 sm:pr-4 p-1 rounded-full text-xs sm:text-sm shadow-lg'>
                            <span className='bg-white px-2 sm:px-3 py-1 rounded-full text-purple-600 text-xs font-semibold'>NEW</span> 
                            <span className='hidden sm:inline'>Free Shipping on Orders Above ₦5,000!</span>
                            <span className='sm:hidden'>Free Shipping ₦5,000+</span>
                            <ChevronRightIcon className='group-hover:ml-2 transition-all' size={16} />
                        </div>
                        <h2 className='text-2xl sm:text-4xl lg:text-6xl leading-[1.2] my-4 sm:my-5 font-bold text-white drop-shadow-lg max-w-xs sm:max-w-md'>
                            Shop Smart.<br/>Live Better.
                        </h2>
                        <div className='text-white text-sm font-medium mt-3 sm:mt-8 bg-white/10 inline-block px-3 sm:px-4 py-2 sm:py-3 rounded-xl border border-white/20'>
                            <p className='text-white/90 text-xs sm:text-sm'>Starts from</p>
                            <p className='text-2xl sm:text-4xl font-bold'>{currency}4,900</p>
                        </div>
                        <button className='bg-white text-purple-600 text-xs sm:text-sm font-semibold py-2.5 px-6 sm:py-5 sm:px-14 mt-4 sm:mt-10 rounded-full hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200'>
                            EXPLORE NOW
                        </button>
                    </div>
                    <Image className='relative sm:absolute bottom-0 right-0 md:right-10 w-full sm:max-w-xs lg:max-w-sm' src={assets.hero_model_img} alt="" />
                </div>
                <div className='flex flex-row xl:flex-col gap-3 sm:gap-5 w-full xl:max-w-sm text-sm text-slate-600'>
                    <div className='flex-1 flex items-center justify-between w-full bg-gradient-to-br from-orange-400 to-pink-500 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 group overflow-hidden relative shadow-lg hover:shadow-2xl transition-shadow'>
                        <div className='relative z-10'>
                            <p className='text-xl sm:text-2xl lg:text-3xl font-bold text-white drop-shadow-md max-w-28 sm:max-w-40'>Best Products</p>
                            <p className='flex items-center gap-1 mt-2 sm:mt-4 text-white font-medium text-xs sm:text-sm'>
                                View more <ArrowRightIcon className='group-hover:ml-2 transition-all' size={16} /> 
                            </p>
                        </div>
                        <Image className='w-20 sm:w-28 lg:w-35 group-hover:scale-110 transition-transform duration-300' src={assets.hero_product_img1} alt="" />
                        <div className='absolute inset-0 bg-gradient-to-t from-black/20 to-transparent'></div>
                    </div>
                    <Link href='/create-store' className='flex-1 flex flex-col justify-center w-full bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 group overflow-hidden relative shadow-lg hover:shadow-2xl transition-all cursor-pointer'>
                        <div className='relative z-10 text-center'>
                            <div className='inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-white/20 rounded-full mb-2 sm:mb-4'>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 sm:w-8 sm:h-8 text-white">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .415.336.75.75.75z" />
                                </svg>
                            </div>
                            <p className='text-lg sm:text-2xl lg:text-3xl font-bold text-white drop-shadow-md mb-1 sm:mb-2'>Start Selling</p>
                            <p className='text-white/90 text-xs sm:text-sm mb-2 sm:mb-4 hidden sm:block'>Create your store & reach millions</p>
                            <span className='inline-flex items-center gap-1 sm:gap-2 bg-white text-emerald-600 px-3 sm:px-5 py-1.5 sm:py-2 rounded-full font-semibold text-xs sm:text-sm group-hover:gap-3 transition-all'>
                                Get Started <ArrowRightIcon size={14} className="sm:w-4 sm:h-4" />
                            </span>
                        </div>
                        <div className='absolute inset-0 bg-gradient-to-t from-black/10 to-transparent'></div>
                    </Link>
                </div>
            </div>
            <CategoriesMarquee />
        </div>

    )
}

export default Hero