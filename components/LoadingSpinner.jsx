'use client'

// Inline loader component for buttons and small sections
const LoadingSpinner = ({ size = 'md', color = 'white' }) => {
    
    const sizes = {
        sm: 'w-4 h-4 border-2',
        md: 'w-6 h-6 border-2',
        lg: 'w-8 h-8 border-3'
    }

    const colors = {
        white: 'border-white/30 border-t-white',
        purple: 'border-purple-200 border-t-purple-600',
        pink: 'border-pink-200 border-t-pink-600',
        orange: 'border-orange-200 border-t-orange-500'
    }

    return (
        <div className={`${sizes[size]} ${colors[color]} rounded-full animate-spin`}></div>
    )
}

export default LoadingSpinner
