import { categories } from "@/assets/assets";

const CategoriesMarquee = () => {
    return (
        <div className="overflow-hidden w-full relative max-w-7xl mx-auto select-none group my-10 sm:my-20">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 h-full w-16 sm:w-24 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent" />
            <div className="absolute right-0 top-0 h-full w-16 sm:w-24 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent" />

            <div className="flex min-w-[200%] animate-[marqueeScroll_10s_linear_infinite] sm:animate-[marqueeScroll_40s_linear_infinite] group-hover:[animation-play-state:paused] gap-3">
                {[...categories, ...categories, ...categories, ...categories].map((cat, index) => (
                    <button key={index}
                        className="relative px-5 py-2 rounded-full text-xs sm:text-sm font-medium text-slate-500 bg-slate-100 border border-slate-200 hover:text-white hover:border-transparent active:scale-95 transition-all duration-300 whitespace-nowrap overflow-hidden group/pill"
                        style={{ transition: 'transform 0.3s cubic-bezier(0.23,1,0.32,1), background 0.3s, color 0.3s, box-shadow 0.3s' }}
                        onMouseEnter={e => {
                            e.currentTarget.style.background = 'linear-gradient(135deg, #7c3aed, #db2777)'
                            e.currentTarget.style.color = '#fff'
                            e.currentTarget.style.transform = 'translateY(-3px) scale(1.06)'
                            e.currentTarget.style.boxShadow = '0 8px 20px rgba(124,58,237,0.3)'
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.background = ''
                            e.currentTarget.style.color = ''
                            e.currentTarget.style.transform = ''
                            e.currentTarget.style.boxShadow = ''
                        }}>
                        {cat}
                    </button>
                ))}
            </div>
        </div>
    )
}

export default CategoriesMarquee