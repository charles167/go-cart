'use client'

import { usePathname } from "next/navigation"
import { HomeIcon, ShieldCheckIcon, StoreIcon, TicketPercentIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { assets } from "@/assets/assets"
import { useUser } from "@clerk/nextjs"

const AdminSidebar = () => {

    const  {user} = useUser()

    const pathname = usePathname()

    const sidebarLinks = [
        { name: 'Dashboard', href: '/admin', icon: HomeIcon },
        { name: 'Stores', href: '/admin/stores', icon: StoreIcon },
        { name: 'Approve Store', href: '/admin/approve', icon: ShieldCheckIcon },
        { name: 'Coupons', href: '/admin/coupons', icon: TicketPercentIcon  },
    ]

    return user && (
        <div className="inline-flex h-full flex-col gap-5 border-r border-purple-100 bg-gradient-to-b from-white to-purple-50/30 sm:min-w-60">
            <div className="flex flex-col gap-3 justify-center items-center pt-8 max-sm:hidden">
                <div className="relative">
                    <Image className="w-14 h-14 rounded-full ring-2 ring-purple-200 shadow-md" src={user.imageUrl} alt="" width={80} height={80} />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full border-2 border-white"></div>
                </div>
                <p className="text-slate-700 font-semibold">{user.fullName}</p>
            </div>

            <div className="max-sm:mt-6">
                {
                    sidebarLinks.map((link, index) => (
                        <Link key={index} href={link.href} className={`relative flex items-center gap-3 text-slate-600 hover:bg-purple-50 p-3 transition-all ${pathname === link.href && 'bg-gradient-to-r from-purple-50 to-pink-50 text-purple-700 font-semibold'}`}>
                            <link.icon size={18} className="sm:ml-5" />
                            <p className="max-sm:hidden">{link.name}</p>
                            {pathname === link.href && <span className="absolute bg-gradient-to-b from-purple-600 to-pink-600 right-0 top-2 bottom-2 w-1 sm:w-1.5 rounded-l shadow-lg"></span>}
                        </Link>
                    ))
                }
            </div>
        </div>
    )
}

export default AdminSidebar