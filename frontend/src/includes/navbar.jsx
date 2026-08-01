import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import { CartIcon, SearchIcon, ChevronDownIcon, ArrowRightIcon } from 'lucide-animated';
import { useState, useEffect, useRef } from 'react';
import Profile_Dropdown from '../components/profile_dropdown';
import Logo from '../components/logo';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

// import photo from '../assets/photo.png'

import defaultImage from '../assets/user_default.avif'


export default function Navbar() {



    const [showProfile, setShowProfile] = useState(false);
    const profileRef = useRef(null);
    const { user, logout } = useAuth();
    const { cartlength } = useCart();



    // this handle when user can click anywhere in page where Profile DropDown is open it can close it 
    useEffect(() => {

        function handleClickOutside(event) {

            if (
                profileRef.current &&
                !profileRef.current.contains(event.target)
            ) {
                setShowProfile(false);
            }

        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
        };

    }, []);


    return (
        <nav className=" fixed top-0 left-0 right-0 z-50 h-20 w-100% text-white flex place-items-center nav-bar bg-gradient-to-r from-emerald-950 via-green-900 to-emerald-950"
            style={{ boxShadow: "5px 5px 12px black" }}>

            <Link to="/">
                <Logo />
            </Link>

            <div>
                <nav className="flex gap-8 items-center justify-between text-lg font-normal ml-80 ">
                    <Link to="/"> Home  </Link>
                    {/* <ChevronDownIcon/>  */}
                    <Link to="/marketplace">MarketPlace </Link>

                    <Link to="/waste-marketplace"> Waster To Market</Link>

                    <Link to="/about">About Us</Link>

                    <Link to="/cart">
                        <div className='flex'>
                            <CartIcon />
                            {user ?
                                (<sup className='text-lg font-bold text-green-400'>
                                    {cartlength}
                                </sup>) 
                                :
                                (<sup className='text-lg font-bold text-green-400'>
                                    0
                                </sup>)
                            }
                        </div>
                    </Link>
                    

                    {user ? (
                        <button
                            disabled
                            className="border-2 border-gray-500 text-gray-400 w-22 rounded-lg cursor-not-allowed opacity-70"
                        >
                            Login
                        </button>
                    ) :
                        (<Link to="/auth/login">
                            <button className="border-2 border-white w-22 rounded-lg hover:bg-green-500">Login <i className="fa-solid fa-arrow-right-to-bracket"></i> </button>
                        </Link>)
                    }

                    <Link to="/getStart">
                        <button className="border-2 border-black-500 w-30 rounded-lg">Get Started </button>
                    </Link>


                    {/* Profile image , DropDown Menu */}

                    {/* when user is logged in then show profile img else , register btn  */}
                    {user ?
                        <div
                            className="relative"
                            ref={profileRef}>

                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setShowProfile((prev) => !prev);
                                }}
                                className="rounded-full p-0 border-0 bg-transparent "
                            >
                                <img
                                    src={user.profileImage?.url || defaultImage}
                                    alt="Profile"
                                    className="h-13 w-13 object-cover border-2 border-green-400 rounded-[50%] cursor-pointer hover:scale-105 transition"
                                />
                            </button>
                            {(showProfile && <Profile_Dropdown image={user.profileImage?.url || defaultImage} />)}
                        </div>
                        : (
                            <Link to={"/auth/register"}>
                                <button className="border-2 border-white w-22 -ml-2 rounded-lg hover:bg-green-500  ">
                                    register
                                </button>
                            </Link>
                        )}


                    {/* <Link to="/contact">Contact</Link> */}
                </nav>
            </div>
        </nav>
    );
}   