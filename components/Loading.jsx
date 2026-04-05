'use client'

const Loading = () => {
    return (
        <div className='flex flex-col items-center justify-center h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50'>

            {/* 3D orbital rings */}
            <div className='relative w-24 h-24' style={{ perspective: '600px' }}>
                {/* Outer ring — tilted on X */}
                <div className='absolute inset-0 rounded-full border-[3px] border-transparent border-t-purple-500 border-b-purple-200'
                    style={{ animation: 'spin 1.4s linear infinite', transform: 'rotateX(65deg)', willChange: 'transform' }} />

                {/* Middle ring — tilted on Y */}
                <div className='absolute inset-[8px] rounded-full border-[3px] border-transparent border-t-pink-500 border-b-pink-200'
                    style={{ animation: 'spin 1s linear infinite reverse', transform: 'rotateY(65deg)', willChange: 'transform' }} />

                {/* Inner ring — flat spin */}
                <div className='absolute inset-[16px] rounded-full border-[3px] border-transparent border-t-orange-500 border-b-orange-200'
                    style={{ animation: 'spin 0.75s linear infinite', willChange: 'transform' }} />

                {/* Core dot */}
                <div className='absolute inset-0 flex items-center justify-center'>
                    <div className='w-5 h-5 rounded-full bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500'
                        style={{ animation: 'pulse 1.5s ease-in-out infinite', willChange: 'transform' }} />
                </div>
            </div>

            {/* Brand + dots */}
            <div className='mt-10 text-center'>
                <h2 className='text-2xl font-extrabold gradient-text tracking-wide mb-3'>OTASHOP</h2>
                <div className='flex items-center justify-center gap-1.5'>
                    {['#7c3aed', '#db2777', '#f97316'].map((color, i) => (
                        <span key={i} className='w-2 h-2 rounded-full animate-bounce'
                            style={{ backgroundColor: color, animationDelay: `${i * 0.18}s` }} />
                    ))}
                </div>
            </div>

            {/* Inline keyframe for spin (complements globals.css) */}
            <style>{`
                @keyframes spin   { to { transform: rotate(360deg); } }
                @keyframes pulse  { 0%,100%{transform:scale(1)} 50%{transform:scale(1.25)} }
            `}</style>
        </div>
    )
}

export default Loading