'use client'
import { useUser ,UserButton } from "@clerk/nextjs"
import Link from "next/link"

const AdminNavbar = () => {

      const {user} = useUser()


    return (
        <div className="sticky top-0 z-50 flex items-center justify-between px-6 sm:px-12 py-4 border-b border-purple-100 bg-white shadow-sm transition-all">
            <Link href="/" className="relative text-3xl sm:text-4xl font-bold">
                <span className="gradient-text">OTASHOP</span>
                <p className="absolute text-xs font-semibold -top-1 -right-16 px-3 py-1 rounded-full flex items-center gap-2 text-white bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg">
                    Admin
                </p>
            </Link>
            <div className="flex items-center gap-4">
                <p className="text-slate-700 font-medium">Hi, <span className="text-purple-600">{user.firstName}</span></p>
                <UserButton />
            </div>
        </div>
    )
}

export default AdminNavbar