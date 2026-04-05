'use client'
import { StarIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useRef } from 'react'

const ProductCard = ({ product, index = 0 }) => {
    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '₦'
    const cardRef  = useRef(null)
    const glareRef = useRef(null)

    const rating = product.rating.length > 0
        ? Math.round(product.rating.reduce((acc, curr) => acc + curr.rating, 0) / product.rating.length)
        : 0

    const discount = product.mrp > product.price
        ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
        : 0

    const onMouseMove = (e) => {
        const card  = cardRef.current
        const glare = glareRef.current
        if (!card) return
        const rect  = card.getBoundingClientRect()
        const x     = e.clientX - rect.left
        const y     = e.clientY - rect.top
        const rotX  = ((y - rect.height / 2) / (rect.height / 2)) * -9
        const rotY  = ((x - rect.width  / 2) / (rect.width  / 2)) *  9
        card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(10px)`
        if (glare) {
            glare.style.background = `radial-gradient(circle at ${(x / rect.width) * 100}% ${(y / rect.height) * 100}%, rgba(255,255,255,0.32) 0%, transparent 65%)`
            glare.style.opacity = '1'
        }
    }

    const onMouseLeave = (e) => {
        if (cardRef.current)  cardRef.current.style.transform  = 'perspective(900px) rotateX(0) rotateY(0) translateZ(0)'
        if (glareRef.current) glareRef.current.style.opacity   = '0'
        if (e?.currentTarget) e.currentTarget.style.boxShadow = ''
    }

    return (
        <Link href={`/product/${product.id}`} className='block group max-xl:mx-auto'
            style={{ animation: `slideUp3d 0.5s ${index * 0.07}s ease-out both`, willChange: 'transform' }}>

            <div ref={cardRef} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave}
                className='relative bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer'
                style={{ transition: 'transform 0.15s ease-out, box-shadow 0.35s ease', willChange: 'transform' }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.12)' }}>

                {/* Glare overlay */}
                <div ref={glareRef} className='absolute inset-0 z-20 rounded-2xl pointer-events-none opacity-0'
                    style={{ transition: 'opacity 0.2s ease' }} />

                {/* Image zone */}
                <div className='relative bg-gradient-to-br from-slate-50 to-slate-100 h-40 sm:h-60 flex items-center justify-center p-4 overflow-hidden'>
                    {/* Glow orb on hover */}
                    <div className='absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none'>
                        <div className='w-32 h-32 bg-purple-100 rounded-full blur-2xl' />
                    </div>
                    <Image width={500} height={500}
                        className='relative z-10 max-h-28 sm:max-h-44 w-auto group-hover:scale-110 transition-transform duration-500 drop-shadow-lg'
                        src={product.images[0]} alt={product.name} />

                    {/* Discount badge */}
                    {discount > 0 && (
                        <span className='absolute top-2.5 left-2.5 z-10 bg-gradient-to-r from-red-500 to-pink-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow'>
                            -{discount}%
                        </span>
                    )}
                </div>

                {/* Info zone */}
                <div className='p-3 sm:p-4'>
                    <p className='font-semibold text-slate-800 text-sm truncate'>{product.name}</p>
                    <div className='flex items-center gap-0.5 mt-1'>
                        {Array(5).fill('').map((_, i) => (
                            <StarIcon key={i} size={11} className='text-transparent'
                                fill={rating >= i + 1 ? '#f97316' : '#e2e8f0'} />
                        ))}
                        <span className='text-[10px] text-slate-400 ml-1'>({product.rating.length})</span>
                    </div>
                    <div className='flex items-center justify-between mt-2'>
                        <p className='font-bold text-slate-900 text-sm sm:text-base'>{currency}{product.price.toLocaleString()}</p>
                        {product.mrp > product.price && (
                            <p className='text-xs text-slate-400 line-through'>{currency}{product.mrp.toLocaleString()}</p>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default ProductCard