'use client'

// Skeleton loader for product cards and content
const LoadingCard = ({ count = 1 }) => {
    return (
        <>
            {[...Array(count)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl p-4 shadow-sm animate-pulse">
                    {/* Image skeleton */}
                    <div className="w-full h-48 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 rounded-xl mb-4" 
                         style={{backgroundSize: '200% 100%', animation: 'shimmer 2s infinite'}}>
                    </div>
                    
                    {/* Title skeleton */}
                    <div className="h-4 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 rounded-full mb-3 w-3/4"
                         style={{backgroundSize: '200% 100%', animation: 'shimmer 2s infinite', animationDelay: '0.1s'}}>
                    </div>
                    
                    {/* Description skeleton */}
                    <div className="h-3 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 rounded-full mb-2 w-full"
                         style={{backgroundSize: '200% 100%', animation: 'shimmer 2s infinite', animationDelay: '0.2s'}}>
                    </div>
                    <div className="h-3 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 rounded-full mb-4 w-5/6"
                         style={{backgroundSize: '200% 100%', animation: 'shimmer 2s infinite', animationDelay: '0.3s'}}>
                    </div>
                    
                    {/* Price skeleton */}
                    <div className="flex items-center justify-between">
                        <div className="h-5 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 rounded-full w-20"
                             style={{backgroundSize: '200% 100%', animation: 'shimmer 2s infinite', animationDelay: '0.4s'}}>
                        </div>
                        <div className="h-9 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 rounded-full w-24"
                             style={{backgroundSize: '200% 100%', animation: 'shimmer 2s infinite', animationDelay: '0.5s'}}>
                        </div>
                    </div>
                </div>
            ))}
            
            <style jsx>{`
                @keyframes shimmer {
                    0% {
                        background-position: -200% 0;
                    }
                    100% {
                        background-position: 200% 0;
                    }
                }
            `}</style>
        </>
    )
}

export default LoadingCard
