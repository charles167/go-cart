'use client'
import React from 'react'
import toast from 'react-hot-toast'

export default function Banner() {
    const [isOpen, setIsOpen] = React.useState(true)

    const handleClaim = () => {
        navigator.clipboard.writeText('NEW20')
        toast.success('Coupon NEW20 copied to clipboard!')
        setIsOpen(false)
    }

    if (!isOpen) return null

    return (
        <div className='w-full overflow-hidden'
            style={{ animation: 'slideUp3d 0.5s ease-out both' }}>
            <div className='relative w-full px-4 sm:px-6 py-2 text-sm text-white text-center overflow-hidden'
                style={{ background: 'linear-gradient(90deg, #7c3aed 0%, #9938ca 40%, #e0724a 100%)', backgroundSize: '200% 100%', animation: 'gradientShift 5s ease-in-out infinite' }}>

                {/* Shimmer sweep */}
                <div className='absolute inset-0 pointer-events-none'
                    style={{ background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.12) 50%, transparent 60%)', animation: 'shimmer 3s 1s infinite', backgroundSize: '200% 100%' }} />

                <div className='flex items-center justify-between max-w-7xl mx-auto relative z-10'>
                    <p className='font-medium text-xs sm:text-sm'>
                        🎉 Get <strong>20% OFF</strong> on your first order — use code{' '}
                        <span className='bg-white/20 border border-white/30 px-2 py-0.5 rounded-md font-bold tracking-wider text-xs'>NEW20</span>
                    </p>
                    <div className='flex items-center gap-3 sm:gap-5 shrink-0 ml-4'>
                        <button onClick={handleClaim} type='button'
                            className='hidden sm:inline-flex items-center gap-1.5 bg-white text-purple-700 font-bold text-xs px-5 py-1.5 rounded-full hover:scale-105 active:scale-95 transition-all duration-200 shadow'>
                            Claim Offer
                        </button>
                        <button onClick={() => setIsOpen(false)} type='button'
                            className='text-white/80 hover:text-white transition-colors p-1'>
                            <svg width='12' height='12' viewBox='0 0 14 14' fill='none' xmlns='http://www.w3.org/2000/svg'>
                                <rect y='12.532' width='17.498' height='2.1' rx='1.05' transform='rotate(-45.74 0 12.532)' fill='currentColor' />
                                <rect x='12.533' y='13.915' width='17.498' height='2.1' rx='1.05' transform='rotate(-135.74 12.533 13.915)' fill='currentColor' />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}