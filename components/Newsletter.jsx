'use client'
import React, { useRef } from 'react'
import Title from './Title'
import { SendIcon, SparklesIcon } from 'lucide-react'

const Newsletter = () => {
    const cardRef = useRef(null)

    const onMouseMove = (e) => {
        const card = cardRef.current
        if (!card) return
        const rect = card.getBoundingClientRect()
        const rotX = ((e.clientY - rect.top  - rect.height / 2) / (rect.height / 2)) * -4
        const rotY = ((e.clientX - rect.left - rect.width  / 2) / (rect.width  / 2)) *  4
        card.style.transform = `perspective(1400px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(4px)`
    }

    const onMouseLeave = () => {
        if (cardRef.current) cardRef.current.style.transform = 'perspective(1400px) rotateX(0) rotateY(0) translateZ(0)'
    }

    return (
        <div className='relative flex flex-col items-center mx-4 my-24 overflow-hidden'>
            {/* Ambient orbs */}
            <div className='absolute top-0 left-1/4 w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-25 pointer-events-none'
                style={{ animation: 'morphBlob 9s ease-in-out infinite' }} />
            <div className='absolute bottom-0 right-1/4 w-56 h-56 bg-pink-200 rounded-full blur-3xl opacity-25 pointer-events-none'
                style={{ animation: 'morphBlob 11s ease-in-out infinite reverse' }} />

            {/* Glassmorphism card */}
            <div ref={cardRef} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave}
                className='relative z-10 w-full max-w-2xl rounded-3xl px-7 sm:px-12 py-10 sm:py-14 text-center overflow-hidden'
                style={{
                    background: 'rgba(255,255,255,0.75)',
                    backdropFilter: 'blur(24px)',
                    WebkitBackdropFilter: 'blur(24px)',
                    border: '1px solid rgba(255,255,255,0.6)',
                    boxShadow: '0 24px 64px rgba(139,92,246,0.12), 0 4px 16px rgba(0,0,0,0.06)',
                    transition: 'transform 0.18s ease-out',
                    willChange: 'transform',
                }}>

                {/* Gradient border inset */}
                <div className='absolute inset-0 rounded-3xl pointer-events-none'
                    style={{ background: 'linear-gradient(135deg,rgba(139,92,246,.18),rgba(236,72,153,.12),rgba(249,115,22,.1))', mask: 'linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0)', maskComposite: 'exclude', padding: '1px' }} />

                <div className='flex items-center justify-center gap-2 mb-5'>
                    <SparklesIcon size={16} className='text-purple-500' />
                    <span className='text-xs font-bold text-purple-600 uppercase tracking-[0.2em]'>Newsletter</span>
                    <SparklesIcon size={16} className='text-pink-500' />
                </div>

                <Title
                    title='Join Newsletter'
                    description='Subscribe to get exclusive deals, new arrivals, and insider updates delivered straight to your inbox every week.'
                    visibleButton={false}
                />

                <div className='flex bg-slate-50 border border-slate-200 p-1.5 rounded-2xl w-full mt-8 focus-within:ring-2 focus-within:ring-purple-300 transition-all'>
                    <input
                        className='flex-1 pl-4 outline-none bg-transparent text-slate-700 placeholder:text-slate-400 text-sm'
                        type='email'
                        placeholder='Enter your email address'
                    />
                    <button
                        className='flex items-center gap-2 font-semibold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-5 py-2.5 rounded-xl text-sm transition-all hover:shadow-lg hover:shadow-purple-200 active:scale-95'>
                        <SendIcon size={14} />
                        <span>Subscribe</span>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Newsletter