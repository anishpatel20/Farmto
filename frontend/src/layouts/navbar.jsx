import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import { CartIcon, SearchIcon, ChevronDownIcon, ArrowRightIcon } from 'lucide-animated';

import Logo from '../components/logo';

export default function Navbar() {
    return (
        <div className="h-28 w-full ">
            <nav className="
            fixed top-4 left-5 right-5 z-50
            h-20 w-90%  
            rounded-lg 
            text-white
            flex place-items-center 
            nav-bar 
            bg-gradient-to-r from-emerald-950 via-green-900 to-emerald-950" 
            style={{ boxShadow: "5px 5px 12px black" }}>

                <Link to="/">
                    <Logo />
                </Link>

                <div>
                    <nav className="flex gap-10 text-lg font-normal ml-80 ">
                        <Link to="/"> Home  </Link>
                        {/* <ChevronDownIcon/>  */}
                        <Link to="/marketplace">MarketPlace </Link>
                        <Link to="/waste-marketplace"> Waster To Market</Link>
                        <Link to="">About Us</Link>
                        <Link to="">
                            <CartIcon />
                        </Link>

                        <Link to="/login">
                            <button className="border-2 border-black-500 w-20 rounded-lg">Login</button>
                        </Link>

                        <Link to="">
                            <button className="border-2 border-black-500 w-30 rounded-lg">Get Started</button>
                        </Link>
                        {/* <Link to="/contact">Contact</Link> */}
                    </nav>
                </div>
            </nav>
        </div>
    );
}   