'use client'
import { dummyStoreDashboardData } from "@/assets/assets"
import Loading from "@/components/Loading"
import { useAuth } from "@clerk/nextjs"
import axios from "axios"
import { CircleDollarSignIcon, ShoppingBasketIcon, StarIcon, TagsIcon, TrendingUpIcon, PackageIcon, ArrowUpIcon } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"

export default function Dashboard() {

    const {getToken} = useAuth()

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '₦'

    const router = useRouter()

    const [loading, setLoading] = useState(true)
    const [dashboardData, setDashboardData] = useState({
        totalProducts: 0,
        totalEarnings: 0,
        totalOrders: 0,
        ratings: [],
    })

    const dashboardCardsData = [
        { 
            title: 'Total Products', 
            value: dashboardData.totalProducts, 
            icon: ShoppingBasketIcon,
            gradient: 'from-blue-500 to-cyan-500',
            bgColor: 'bg-blue-50',
            textColor: 'text-blue-600'
        },
        { 
            title: 'Total Earnings', 
            value: currency + dashboardData.totalEarnings.toLocaleString(), 
            icon: CircleDollarSignIcon,
            gradient: 'from-emerald-500 to-teal-500',
            bgColor: 'bg-emerald-50',
            textColor: 'text-emerald-600'
        },
        { 
            title: 'Total Orders', 
            value: dashboardData.totalOrders, 
            icon: TagsIcon,
            gradient: 'from-purple-500 to-pink-500',
            bgColor: 'bg-purple-50',
            textColor: 'text-purple-600'
        },
        { 
            title: 'Total Ratings', 
            value: dashboardData.ratings.length, 
            icon: StarIcon,
            gradient: 'from-orange-500 to-amber-500',
            bgColor: 'bg-orange-50',
            textColor: 'text-orange-600'
        },
    ]

    const fetchDashboardData = async () => {
       try {
        const token  = await getToken()
        const { data } = await axios.get ('/api/store/dashboard', {headers:{
            Authorization:`Bearer ${token}`
        }

        })
        setDashboardData(data.dashboardData)
       } catch (error) {
        toast.error(error?.response?.data?.error || error.messsage)
       }
       setLoading(false)
    }

    useEffect(() => {
        fetchDashboardData()
    }, [])

    if (loading) return <Loading />

    return (
        <div className="p-4 sm:p-6 lg:p-8 min-h-screen bg-gradient-to-br from-slate-50 to-purple-50/30">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent mb-2">
                    Dashboard
                </h1>
                <p className="text-slate-600">Welcome back! Here's what's happening with your store today.</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
                {dashboardCardsData.map((card, index) => (
                    <div key={index} className="group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 overflow-hidden">
                        {/* Gradient Background */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                        
                        <div className="relative z-10">
                            <div className="flex items-start justify-between mb-4">
                                <div className={`p-3 rounded-xl ${card.bgColor}`}>
                                    <card.icon className={`w-6 h-6 ${card.textColor}`} />
                                </div>
                                <div className="flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                                    <ArrowUpIcon size={12} />
                                    <span>Live</span>
                                </div>
                            </div>
                            
                            <div>
                                <p className="text-slate-500 text-sm font-medium mb-1">{card.title}</p>
                                <p className="text-2xl sm:text-3xl font-bold text-slate-800">{card.value}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Reviews Section */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 mb-1">Customer Reviews</h2>
                        <p className="text-slate-500 text-sm">See what customers are saying about your products</p>
                    </div>
                    <div className={`hidden sm:flex items-center gap-2 px-4 py-2 rounded-full ${dashboardData.ratings.length > 0 ? 'bg-purple-50 text-purple-600' : 'bg-slate-100 text-slate-500'}`}>
                        <StarIcon size={18} fill="currentColor" />
                        <span className="font-semibold">{dashboardData.ratings.length} Reviews</span>
                    </div>
                </div>

                {dashboardData.ratings.length > 0 ? (
                    <div className="space-y-4">
                        {dashboardData.ratings.map((review, index) => (
                            <div key={index} className="group flex flex-col sm:flex-row gap-4 sm:gap-6 p-4 sm:p-6 rounded-xl border border-slate-100 hover:border-purple-200 hover:bg-purple-50/30 transition-all duration-200">
                                {/* User Info & Review */}
                                <div className="flex-1">
                                    <div className="flex items-start gap-3 mb-3">
                                        <Image 
                                            src={review.user.image} 
                                            alt={review.user.name} 
                                            className="w-12 h-12 rounded-full ring-2 ring-purple-100" 
                                            width={48} 
                                            height={48} 
                                        />
                                        <div className="flex-1">
                                            <p className="font-semibold text-slate-800">{review.user.name}</p>
                                            <p className="text-xs text-slate-500">{new Date(review.createdAt).toDateString()}</p>
                                            <div className='flex items-center gap-1 mt-1'>
                                                {Array(5).fill('').map((_, i) => (
                                                    <StarIcon 
                                                        key={i} 
                                                        size={14} 
                                                        className='text-transparent' 
                                                        fill={review.rating >= i + 1 ? "#f59e0b" : "#e5e7eb"} 
                                                    />
                                                ))}
                                                <span className="text-xs font-medium text-slate-600 ml-1">({review.rating}/5)</span>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="text-slate-600 leading-relaxed text-sm sm:text-base">{review.review}</p>
                                </div>

                                {/* Product Info */}
                                <div className="flex sm:flex-col items-start sm:items-end justify-between sm:justify-start gap-4 sm:min-w-[200px]">
                                    <div className="text-left sm:text-right">
                                        <p className="text-xs text-slate-400 mb-1">{review.product?.category}</p>
                                        <p className="font-semibold text-slate-800 text-sm">{review.product?.name}</p>
                                    </div>
                                    <button 
                                        onClick={() => router.push(`/product/${review.product.id}`)} 
                                        className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white text-sm font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 whitespace-nowrap">
                                        View Product
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-100 rounded-full mb-4">
                            <StarIcon size={32} className="text-slate-400" />
                        </div>
                        <h3 className="text-lg font-semibold text-slate-800 mb-2">No reviews yet</h3>
                        <p className="text-slate-500 text-sm">Reviews will appear here once customers rate your products</p>
                    </div>
                )}
            </div>
        </div>
    )
}