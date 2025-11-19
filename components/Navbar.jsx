'use client'
import { PackageIcon, Search, ShoppingCart } from "lucide-react";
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
    const cartCount = useSelector(state => state.cart.total)

    const handleSearch = (e) => {
        e.preventDefault()
        router.push(`/shop?search=${search}`)
    }

    return (
        <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
            <div className="mx-6">
                <div className="flex items-center justify-between max-w-7xl mx-auto py-4 transition-all">

                    <Link href="/" className="relative flex items-center gap-2 group">
                        <div className="relative">
                            <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
                                OTASHOP
                            </div>
                            <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                        </div>
                        <Protect plan='plus'>
                            <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg animate-pulse">
                                PLUS
                            </span>
                        </Protect>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden sm:flex items-center gap-4 lg:gap-8 text-slate-700 font-medium">
                        <Link href="/" className="hover:text-purple-600 transition-colors duration-200">Home</Link>
                        <Link href="/shop" className="hover:text-purple-600 transition-colors duration-200">Shop</Link>
                        <Link href="/" className="hover:text-purple-600 transition-colors duration-200">About</Link>
                        <Link href="/" className="hover:text-purple-600 transition-colors duration-200">Contact</Link>

                        <form onSubmit={handleSearch} className="hidden xl:flex items-center w-xs text-sm gap-2 glass px-4 py-3 rounded-full shadow-sm hover:shadow-md transition-shadow">
                            <Search size={18} className="text-purple-600" />
                            <input className="w-full bg-transparent outline-none placeholder-slate-500" type="text" placeholder="Search products" value={search} onChange={(e) => setSearch(e.target.value)} required />
                        </form>

                        <Link href="/cart" className="relative flex items-center gap-2 px-4 py-2 rounded-full hover:bg-purple-50 transition-all duration-200">
                            <ShoppingCart size={18} className="text-purple-600" />
                            <span className="font-medium">Cart</span>
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 text-xs text-white bg-gradient-to-r from-pink-500 to-purple-600 px-2 py-0.5 rounded-full font-semibold">{cartCount}</span>
                            )}
                        </Link>

                        {
                            !user ? (
                                <button onClick={openSignIn} className="px-8 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition text-white rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 duration-200">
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

                    {/* Mobile User Button  */}
                    <div className="sm:hidden">

                        { user ? (
                            <div>
                                <UserButton>
                                <UserButton.MenuItems>
                                    <UserButton.Action labelIcon={<ShoppingCart size={16}/>} label="Cart"
                                     onClick={()=> router.push('/cart')}/>

                                </UserButton.MenuItems>
                                </UserButton>
                                 <UserButton>
                                <UserButton.MenuItems>
                                    <UserButton.Action labelIcon={<PackageIcon size={16}/>} label="My Orders"
                                     onClick={()=> router.push('/orders')}/>

                                </UserButton.MenuItems>
                                </UserButton>
                            </div>
                        ):(
                           <button onClick={openSignIn} className="px-7 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-sm transition text-white rounded-full font-semibold shadow-lg">
                            Login
                        </button>
                        )
                            
                        }
                        
                    </div>
                </div>
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent"></div>
        </nav>
    )
}

export default Navbar