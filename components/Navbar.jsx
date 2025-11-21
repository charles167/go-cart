'use client'
import { Menu, PackageIcon, Search, ShoppingCart, Store, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useUser,useClerk,UserButton, Protect } from "@clerk/nextjs";

const Navbar = () => {

    const {user} = useUser()

    const {openSignIn} = useClerk()

    const router = useRouter();

    const [search, setSearch] = useState('')
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const cartCount = useSelector(state => state.cart.total)

    const handleSearch = (e) => {
        e.preventDefault()
        router.push(`/shop?search=${search}`)
    }

    return (
        <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
            <div className="px-4 sm:px-6">
                <div className="flex items-center justify-between max-w-7xl mx-auto py-3 sm:py-4">

                    {/* Logo */}
                    <Link href="/" className="relative flex items-center gap-2 group">
                        <div className="relative">
                            <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
                                OTASHOP
                            </div>
                            <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                        </div>
                        <Protect plan='plus'>
                            <span className="hidden sm:inline-block px-2 py-0.5 text-xs font-semibold rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg">
                                PLUS
                            </span>
                        </Protect>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center gap-3 xl:gap-6 text-slate-700 font-medium text-sm">
                        <Link href="/" className="hover:text-purple-600 transition-colors duration-200">Home</Link>
                        <Link href="/shop" className="hover:text-purple-600 transition-colors duration-200">Shop</Link>
                        <Link href="/create-store" className="flex items-center gap-1 px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white rounded-full font-semibold shadow-md hover:shadow-lg transition-all duration-200">
                            <Store size={16} />
                            <span className="hidden xl:inline">Sell</span>
                        </Link>

                        <Link href="/cart" className="relative flex items-center gap-1 px-3 py-2 rounded-full hover:bg-purple-50 transition-all duration-200">
                            <ShoppingCart size={18} className="text-purple-600" />
                            <span className="hidden xl:inline font-medium">Cart</span>
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 text-xs text-white bg-gradient-to-r from-pink-500 to-purple-600 px-1.5 py-0.5 rounded-full font-semibold min-w-[20px] text-center">{cartCount}</span>
                            )}
                        </Link>

                        {
                            !user ? (
                                <button onClick={openSignIn} className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition text-white rounded-full font-semibold shadow-lg hover:shadow-xl">
                                    Login
                                </button>
                            ):(
                                <UserButton>
                                <UserButton.MenuItems>
                                    <UserButton.Action labelIcon={<PackageIcon size={16}/>} label="My Orders"
                                     onClick={()=> router.push('/orders')}/>

                                </UserButton.MenuItems>
                                </UserButton>
                            )
                        }
                    </div>

                    {/* Mobile Right Side */}
                    <div className="flex lg:hidden items-center gap-2">
                        <Link href="/cart" className="relative p-2">
                            <ShoppingCart size={20} className="text-purple-600" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 text-xs text-white bg-gradient-to-r from-pink-500 to-purple-600 px-1.5 py-0.5 rounded-full font-semibold min-w-[18px] text-center">{cartCount}</span>
                            )}
                        </Link>

                        { user ? (
                            <UserButton>
                                <UserButton.MenuItems>
                                    <UserButton.Action labelIcon={<PackageIcon size={16}/>} label="My Orders"
                                     onClick={()=> router.push('/orders')}/>
                                    <UserButton.Action labelIcon={<Store size={16}/>} label="Sell on OTASHOP"
                                     onClick={()=> router.push('/create-store')}/>
                                </UserButton.MenuItems>
                            </UserButton>
                        ):(
                           <button onClick={openSignIn} className="px-5 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-sm text-white rounded-full font-semibold shadow-lg">
                            Login
                        </button>
                        )}

                        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 hover:bg-purple-50 rounded-lg transition-colors">
                            {mobileMenuOpen ? <X size={24} className="text-slate-700" /> : <Menu size={24} className="text-slate-700" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="lg:hidden border-t border-slate-200 py-4 space-y-3">
                        <Link href="/" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-2 hover:bg-purple-50 rounded-lg text-slate-700 font-medium transition-colors">
                            Home
                        </Link>
                        <Link href="/shop" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-2 hover:bg-purple-50 rounded-lg text-slate-700 font-medium transition-colors">
                            Shop
                        </Link>
                        <Link href="/create-store" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 mx-4 px-4 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg font-semibold shadow-md">
                            <Store size={18} />
                            Start Selling on OTASHOP
                        </Link>
                        <form onSubmit={(e) => {handleSearch(e); setMobileMenuOpen(false)}} className="mx-4">
                            <div className="flex items-center gap-2 bg-slate-100 px-4 py-3 rounded-lg">
                                <Search size={18} className="text-purple-600" />
                                <input className="w-full bg-transparent outline-none placeholder-slate-500 text-sm" type="text" placeholder="Search products" value={search} onChange={(e) => setSearch(e.target.value)} required />
                            </div>
                        </form>
                    </div>
                )}
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent"></div>
        </nav>
    )
}

export default Navbar