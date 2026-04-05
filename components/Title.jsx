'use client'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const Title = ({ title, description, visibleButton = true, href = '' }) => {
    return (
        <div className='flex flex-col items-center' style={{ animation: 'slideUp3d 0.55s ease-out both' }}>
            {/* Heading with animated underline */}
            <div className='relative inline-block'>
                <h2 className='text-2xl sm:text-3xl font-bold text-slate-800 text-center'>{title}</h2>
                <span className='absolute -bottom-2 left-1/2 -translate-x-1/2 h-[3px] rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400'
                    style={{ animation: 'expandWidth 0.7s 0.25s ease-out both', width: 0 }} />
            </div>

            {/* Description + optional button */}
            <div className='mt-5 flex items-center gap-5 text-sm text-slate-500'>
                <p className='max-w-lg text-center leading-relaxed'>{description}</p>
                {visibleButton && (
                    <Link href={href}>
                        <button className='whitespace-nowrap flex items-center gap-1 text-purple-600 font-semibold hover:gap-2 transition-all duration-200'>
                            View more <ArrowRight size={14} />
                        </button>
                    </Link>
                )}
            </div>
        </div>
    )
}

export default Title