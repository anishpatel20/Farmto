import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import { CartIcon, SearchIcon, ChevronDownIcon, ArrowRightIcon, MenuIcon, XIcon } from 'lucide-animated';
import { useState, useEffect, useRef } from 'react';
import Profile_Dropdown from '../components/profile_dropdown';
import Logo from '../components/logo';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

import defaultImage from '../assets/user_default.avif'

export default function Navbar() {

    const [showProfile, setShowProfile] = useState(false);
    const [showMobileProfile, setShowMobileProfile] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const profileRef = useRef(null);
    const mobileProfileRef = useRef(null);
    const navRef = useRef(null);
    const { user, logout } = useAuth();
    const { cartlength } = useCart();

    // this handle when user can click anywhere in page where Profile DropDown is open it can close it
    useEffect(() => {
        function handleClickOutside(event) {
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setShowProfile(false);
            }
            if (mobileProfileRef.current && !mobileProfileRef.current.contains(event.target)) {
                setShowMobileProfile(false);
            }
            if (navRef.current && !navRef.current.contains(event.target)) {
                setMobileOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <nav ref={navRef} className="fixed top-0 left-0 right-0 z-50 w-full text-white nav-bar bg-gradient-to-r from-emerald-950 via-green-900 to-emerald-950"
            style={{ boxShadow: "5px 5px 12px black" }}>

            {/* Top bar row - always visible */}
            <div className="h-20 flex items-center justify-between px-4 md:px-8">
                <Link to="/">
                    <Logo />
                </Link>

                {/* Desktop links - hidden below md */}
                <div className="hidden md:flex gap-8 items-center justify-between text-lg font-normal">
                    <Link to="/"> Home  </Link>
                    <Link to="/marketplace">MarketPlace </Link>
                    <Link to="/waste-marketplace"> Waster To Market</Link>
                    <Link to="/about">About Us</Link>

                    <Link to="/cart">
                        <div className='flex'>
                            <CartIcon />
                            <sup className='text-lg font-bold text-green-400'>
                                {user ? cartlength : 0}
                            </sup>
                        </div>
                    </Link>

                    {user ? (
                        <button disabled className="border-2 border-gray-500 text-gray-400 w-22 rounded-lg cursor-not-allowed opacity-70">
                            Login
                        </button>
                    ) : (
                        <Link to="/auth/login">
                            <button className="border-2 border-white w-22 rounded-lg hover:bg-green-500">
                                Login <i className="fa-solid fa-arrow-right-to-bracket"></i>
                            </button>
                        </Link>
                    )}

                    <Link to="/getStart">
                        <button className="border-2 border-black-500 w-30 rounded-lg">Get Started </button>
                    </Link>

                    {user ? (
                        <div className="relative" ref={profileRef}>
                            <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); setShowProfile((prev) => !prev); }}
                                className="rounded-full p-0 border-0 bg-transparent"
                            >
                                <img
                                    src={user.profileImage?.url || defaultImage}
                                    alt="Profile"
                                    className="h-13 w-13 object-cover border-2 border-green-400 rounded-[50%] cursor-pointer hover:scale-105 transition"
                                />
                            </button>
                            {showProfile && <Profile_Dropdown image={user.profileImage?.url || defaultImage} onClose={() => setShowProfile(false)} />}
                        </div>
                    ) : (
                        <Link to={"/auth/register"}>
                            <button className="border-2 border-white w-22 -ml-2 rounded-lg hover:bg-green-500">
                                register
                            </button>
                        </Link>
                    )}
                </div>

                {/* Mobile: cart + hamburger, shown below md */}
                <div className="flex md:hidden items-center gap-4">
                    <Link to="/cart">
                        <div className='flex'>
                            <CartIcon />
                            <sup className='text-lg font-bold text-green-400'>
                                {user ? cartlength : 0}
                            </sup>
                        </div>
                    </Link>
                    <button onClick={() => setMobileOpen((prev) => !prev)} aria-label="Toggle menu">
                        {mobileOpen ? <XIcon size={28} /> : <MenuIcon size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile dropdown menu */}
            {mobileOpen && (
                <div className="md:hidden flex flex-col gap-4 px-4 pb-6 pt-2 text-lg bg-emerald-950 border-t border-emerald-800">
                    <Link to="/" onClick={() => setMobileOpen(false)}>Home</Link>
                    <Link to="/marketplace" onClick={() => setMobileOpen(false)}>MarketPlace</Link>
                    <Link to="/waste-marketplace" onClick={() => setMobileOpen(false)}>Waster To Market</Link>
                    <Link to="/about" onClick={() => setMobileOpen(false)}>About Us</Link>

                    {user ? (
                        <button disabled className="border-2 border-gray-500 text-gray-400 w-full py-2 rounded-lg cursor-not-allowed opacity-70">
                            Login
                        </button>
                    ) : (
                        <Link to="/auth/login" onClick={() => setMobileOpen(false)}>
                            <button className="border-2 border-white w-full py-2 rounded-lg hover:bg-green-500">Login</button>
                        </Link>
                    )}

                    <Link to="/getStart" onClick={() => setMobileOpen(false)}>
                        <button className="border-2 border-white w-full py-2 rounded-lg">Get Started</button>
                    </Link>

                    {user ? (
                        <div className="relative border-t border-emerald-800 pt-3" ref={mobileProfileRef}>
                            <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); setShowMobileProfile((prev) => !prev); }}
                                className="flex items-center gap-3"
                            >
                                <img
                                    src={user.profileImage?.url || defaultImage}
                                    alt="Profile"
                                    className="h-10 w-10 object-cover border-2 border-green-400 rounded-full"
                                />
                                <span className="text-sm">{user.fullName || "My Profile"}</span>
                            </button>
                            {showMobileProfile && <Profile_Dropdown image={user.profileImage?.url || defaultImage} onClose={() => { setShowMobileProfile(false); setMobileOpen(false); }} />}
                        </div>
                    ) : (
                        <Link to="/auth/register" onClick={() => setMobileOpen(false)}>
                            <button className="border-2 border-white w-full py-2 rounded-lg hover:bg-green-500">register</button>
                        </Link>
                    )}
                </div>
            )}
        </nav>
    );
}