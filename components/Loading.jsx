'use client'

const Loading = () => {

    return (
        <div className='flex flex-col items-center justify-center h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50'>
            <div className="relative">
                {/* Outer spinning ring */}
                <div className='w-20 h-20 rounded-full border-4 border-purple-100 border-t-purple-600 animate-spin'></div>
                
                {/* Middle spinning ring */}
                <div className='absolute top-2 left-2 w-16 h-16 rounded-full border-4 border-pink-100 border-t-pink-600 animate-spin' style={{animationDirection: 'reverse', animationDuration: '1s'}}></div>
                
                {/* Inner spinning ring */}
                <div className='absolute top-4 left-4 w-12 h-12 rounded-full border-4 border-orange-100 border-t-orange-500 animate-spin' style={{animationDuration: '0.8s'}}></div>
                
                {/* Center gradient dot */}
                <div className='absolute top-7 left-7 w-6 h-6 rounded-full bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 animate-pulse'></div>
            </div>
            
            {/* Loading text */}
            <div className="mt-8 text-center">
                <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent mb-2">
                    OTASHOP
                </h2>
                <div className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{animationDelay: '0s'}}></span>
                    <span className="w-2 h-2 bg-pink-600 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
                    <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></span>
                </div>
            </div>
        </div>
    )
}

export default Loading