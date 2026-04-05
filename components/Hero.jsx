'use client'
import { assets } from '@/assets/assets'
import { ArrowRightIcon, ShieldCheckIcon, TruckIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useRef } from 'react'
import CategoriesMarquee from './CategoriesMarquee'

const Hero = () => {
    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '₦'
    const heroRef = useRef(null)

    // Subtle mouse-parallax — moves layered blobs against cursor
    useEffect(() => {
        const hero = heroRef.current
        if (!hero) return
        const onMove = (e) => {
            const rect = hero.getBoundingClientRect()
            const x = (e.clientX - rect.left) / rect.width - 0.5
            const y = (e.clientY - rect.top)  / rect.height - 0.5
            hero.querySelectorAll('[data-depth]').forEach(el => {
                const d = parseFloat(el.getAttribute('data-depth'))
                el.style.transform = `translate(${x * d}px, ${y * d}px)`
            })
        }
        hero.addEventListener('mousemove', onMove)
        return () => hero.removeEventListener('mousemove', onMove)
    }, [])

    return (
        <div className='px-4 sm:px-6 overflow-hidden' ref={heroRef}>
            <div className='flex flex-col xl:flex-row gap-4 sm:gap-6 max-w-7xl mx-auto my-6 sm:my-10'>

                {/* ── Main hero card ── */}
                <div className='relative flex-1 flex flex-col bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-3xl xl:min-h-[460px] overflow-hidden'>

                    {/* Animated blob layers (parallax) */}
                    <div className='absolute inset-0 overflow-hidden pointer-events-none'>
                        <div data-depth="-22" className='absolute -top-10 -left-10 w-56 h-56 bg-white/15 rounded-full blur-3xl'
                            style={{ animation: 'morphBlob 9s ease-in-out infinite', willChange: 'transform' }} />
                        <div data-depth="18" className='absolute bottom-0 right-0 w-72 h-72 bg-yellow-300/20 rounded-full blur-3xl'
                            style={{ animation: 'morphBlob 12s ease-in-out infinite reverse', willChange: 'transform' }} />
                        <div data-depth="-10" className='absolute top-1/2 left-1/3 w-36 h-36 bg-purple-300/20 rounded-full blur-2xl'
                            style={{ animation: 'morphBlob 7s ease-in-out infinite', willChange: 'transform' }} />
                    </div>

                    {/* Floating particles */}
                    {[...Array(8)].map((_, i) => (
                        <div key={i} className='absolute rounded-full bg-white/20 pointer-events-none'
                            style={{
                                width:  `${4 + (i % 3) * 4}px`,
                                height: `${4 + (i % 3) * 4}px`,
                                top:    `${10 + i * 10}%`,
                                left:   `${5  + i * 11}%`,
                                animation: `particleFloat ${4 + i * 0.6}s ${i * 0.4}s ease-in-out infinite`,
                            }} />
                    ))}

                    {/* Subtle grid texture */}
                    <div className='absolute inset-0 opacity-[0.07] pointer-events-none'
                        style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)', backgroundSize: '44px 44px' }} />

                    {/* Content */}
                    <div className='relative z-10 p-6 sm:p-10 lg:p-14 flex-1'>

                        {/* Badge */}
                        <div className='inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 pl-1.5 pr-4 py-1.5 rounded-full text-white text-xs sm:text-sm shadow-lg mb-5 sm:mb-8'
                            style={{ animation: 'slideUp3d 0.55s ease-out both' }}>
                            <span className='bg-white px-2.5 py-0.5 rounded-full text-purple-600 font-bold text-xs'>NEW</span>
                            <span className='hidden sm:inline'>Free Shipping on Orders Above ₦5,000!</span>
                            <span className='sm:hidden'>Free Shipping ₦5,000+</span>
                        </div>

                        {/* Headline */}
                        <h1 className='text-3xl sm:text-5xl lg:text-6xl leading-[1.1] font-extrabold text-white drop-shadow-xl max-w-sm sm:max-w-md'
                            style={{ animation: 'slideUp3d 0.6s 0.08s ease-out both' }}>
                            Shop Smart.<br />Live Better.
                        </h1>

                        {/* Price tag */}
                        <div className='mt-5 sm:mt-8 inline-block bg-white/15 backdrop-blur-sm border border-white/25 px-4 py-3 rounded-2xl'
                            style={{ animation: 'slideUp3d 0.6s 0.16s ease-out both' }}>
                            <p className='text-white/75 text-xs'>Starts from</p>
                            <p className='text-2xl sm:text-4xl font-bold text-white'>{currency}4,900</p>
                        </div>

                        {/* CTA */}
                        <div style={{ animation: 'slideUp3d 0.6s 0.24s ease-out both' }} className='mt-6 sm:mt-10'>
                            <Link href='/shop'
                                className='inline-flex items-center gap-2 bg-white text-purple-700 font-bold px-7 py-3.5 rounded-full shadow-xl hover:shadow-purple-500/40 hover:scale-105 active:scale-95 transition-all duration-300 group/cta'>
                                EXPLORE NOW
                                <ArrowRightIcon size={16} className='group-hover/cta:translate-x-1 transition-transform duration-200' />
                            </Link>
                        </div>

                        {/* Trust pills */}
                        <div className='flex gap-3 mt-6 sm:mt-10' style={{ animation: 'slideUp3d 0.6s 0.32s ease-out both' }}>
                            {[{ Icon: TruckIcon, label: 'Free Delivery' }, { Icon: ShieldCheckIcon, label: 'Secure Pay' }].map(({ Icon, label }, i) => (
                                <div key={i} className='flex items-center gap-1.5 bg-white/15 backdrop-blur-sm border border-white/20 px-3 py-1.5 rounded-full text-white text-xs'>
                                    <Icon size={12} /><span>{label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Hero model — floating */}
                    <div className='relative sm:absolute bottom-0 right-0 md:right-6 w-full sm:max-w-[270px] lg:max-w-xs'
                        style={{ animation: 'float3d 5s ease-in-out infinite', willChange: 'transform' }}>
                        <Image className='w-full h-auto drop-shadow-2xl' src={assets.hero_model_img} alt='Hero model' priority />
                    </div>

                    {/* Floating product bubble */}
                    <div className='hidden sm:flex absolute top-7 right-3 items-center gap-3 bg-white/90 backdrop-blur-sm shadow-2xl rounded-2xl px-3.5 py-2.5'
                        style={{ animation: 'float3d 4s 1.1s ease-in-out infinite', willChange: 'transform' }}>
                        <div className='w-9 h-9 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl flex items-center justify-center overflow-hidden'>
                            <Image src={assets.hero_product_img1} alt='' width={32} height={32} className='object-contain' />
                        </div>
                        <div>
                            <p className='text-xs font-semibold text-slate-800'>Best Seller</p>
                            <p className='text-xs font-bold text-purple-600'>{currency}12,500</p>
                        </div>
                    </div>
                </div>

                {/* ── Side cards ── */}
                <div className='flex flex-row xl:flex-col gap-3 sm:gap-5 w-full xl:max-w-[310px]'>

                    {/* Best Products */}
                    <div className='flex-1 relative flex items-center justify-between bg-gradient-to-br from-orange-400 to-pink-500 rounded-3xl p-4 sm:p-6 lg:p-8 overflow-hidden group shadow-lg'
                        style={{ transition: 'transform 0.45s cubic-bezier(0.23,1,0.32,1), box-shadow 0.45s cubic-bezier(0.23,1,0.32,1)' }}
                        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px) scale(1.01)'; e.currentTarget.style.boxShadow = '0 20px 50px rgba(249,115,22,0.35)' }}
                        onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '' }}>
                        <div className='absolute -top-6 -right-6 w-24 h-24 bg-white/15 rounded-full blur-2xl pointer-events-none' />
                        <div className='relative z-10'>
                            <p className='text-xl sm:text-2xl lg:text-3xl font-bold text-white drop-shadow max-w-28 sm:max-w-36 leading-tight'>Best<br />Products</p>
                            <Link href='/shop' className='flex items-center gap-1 mt-3 text-white/90 font-medium text-xs sm:text-sm group-hover:gap-2 transition-all'>
                                View more <ArrowRightIcon size={14} />
                            </Link>
                        </div>
                        <Image className='w-20 sm:w-26 lg:w-30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 drop-shadow-xl' src={assets.hero_product_img1} alt='' />
                    </div>

                    {/* Start Selling */}
                    <Link href='/create-store'
                        className='flex-1 relative flex flex-col justify-center w-full bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-4 sm:p-6 lg:p-8 overflow-hidden group shadow-lg'
                        style={{ transition: 'transform 0.45s cubic-bezier(0.23,1,0.32,1), box-shadow 0.45s cubic-bezier(0.23,1,0.32,1)' }}
                        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px) scale(1.01)'; e.currentTarget.style.boxShadow = '0 20px 50px rgba(16,185,129,0.35)' }}
                        onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '' }}>
                        <div className='absolute -bottom-6 -left-6 w-24 h-24 bg-white/15 rounded-full blur-2xl pointer-events-none' />
                        <div className='relative z-10 text-center'>
                            <div className='inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-white/20 rounded-2xl mb-3 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500'>
                                <svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={2} stroke='currentColor' className='w-6 h-6 sm:w-7 sm:h-7 text-white'>
                                    <path strokeLinecap='round' strokeLinejoin='round' d='M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .415.336.75.75.75z' />
                                </svg>
                            </div>
                            <p className='text-xl sm:text-2xl lg:text-3xl font-bold text-white drop-shadow mb-1'>Start Selling</p>
                            <p className='text-white/80 text-xs sm:text-sm hidden sm:block mb-3'>Reach millions of buyers</p>
                            <span className='inline-flex items-center gap-1.5 bg-white text-emerald-600 px-4 py-1.5 rounded-full font-bold text-xs sm:text-sm group-hover:bg-emerald-50 transition-colors'>
                                Get Started <ArrowRightIcon size={12} />
                            </span>
                        </div>
                    </Link>
                </div>
            </div>

            <CategoriesMarquee />
        </div>
    )
}

export default Hero