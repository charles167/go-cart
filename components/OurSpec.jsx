import React from 'react'
import Title from './Title'
import { ourSpecsData } from '@/assets/assets'

const OurSpecs = () => {
    return (
        <div className='px-6 my-20 max-w-6xl mx-auto'>
            <Title visibleButton={false} title='Our Specifications'
                description='Top-tier service and convenience for a smooth, secure, and completely hassle-free shopping experience.' />

            <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mt-16'>
                {ourSpecsData.map((spec, index) => (
                    <div key={index} className='spec-card h-52 cursor-pointer'
                        style={{ animation: `slideUp3d 0.55s ${0.12 + index * 0.12}s ease-out both` }}>

                        <div className='spec-card-inner'>

                            {/* ── Front face ── */}
                            <div className='spec-card-front flex flex-col items-center justify-center gap-4 border shadow-sm'
                                style={{ backgroundColor: spec.accent + '14', borderColor: spec.accent + '50' }}>
                                <div className='w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg'
                                    style={{ backgroundColor: spec.accent, animation: 'float3d 3.5s ease-in-out infinite' }}>
                                    <spec.icon size={26} color='white' />
                                </div>
                                <h3 className='text-slate-800 font-semibold text-base'>{spec.title}</h3>
                                <p className='text-[11px] text-slate-400 tracking-wide'>Hover to learn more ↻</p>
                            </div>

                            {/* ── Back face ── */}
                            <div className='spec-card-back flex flex-col items-center justify-center gap-3 px-6 text-center text-white shadow-lg'
                                style={{ background: `linear-gradient(140deg, ${spec.accent}ee, ${spec.accent}aa)` }}>
                                <div className='w-12 h-12 rounded-full bg-white/20 flex items-center justify-center'>
                                    <spec.icon size={24} color='white' />
                                </div>
                                <h3 className='font-bold text-lg'>{spec.title}</h3>
                                <p className='text-sm text-white/90 leading-relaxed'>{spec.description}</p>
                            </div>

                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default OurSpecs