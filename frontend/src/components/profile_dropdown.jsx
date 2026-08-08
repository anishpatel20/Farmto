import Menuitem from "./Menuitems";
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from "../context/AuthContext";// for LogOUt 
import { UserIcon, HeartIcon, BoxIcon, CartIcon, IndianRupeeIcon, RocketIcon, SettingsIcon, LogoutIcon, FolderOpenIcon } from "lucide-animated";

export default function Profile_Dropdown({ image, onClose }) {

    const navigate = useNavigate();

    const { logout, user } = useAuth();
    const displayName = user?.fullName || "Guest";
    const role = user?.role || "Guest";

    //handle Logout
    const handleLogout = async () => {
        await logout();// in the api folder there logout fun is writtern
        navigate("/auth/login");// Redirect to login page
    };



    return (
        <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4
                       md:absolute md:inset-auto md:z-auto md:right-0 md:top-12 md:bg-transparent md:p-0 md:justify-normal md:items-start"
            onClick={() => onClose?.()}
        >
            <div
                className="w-full max-w-sm md:w-80 max-h-[80vh] md:max-h-[70vh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-gray-200 px-2"
                onClick={(e) => e.stopPropagation()}
            >
            <div>
                <div className="flex flex-cols items-center py-2 px-3">
                    <img src={image} alt="Profile Img" className="h-22 w-22 rounded-[50%] object-cover" />
                    <div className="text-black px-3 py-5">
                        <p className="text-xl font-bold">{displayName}</p>
                        <p className="text-green-500 text-sm"><i className="fa-solid fa-leaf"></i> {role}</p>
                    </div>

                </div>

                <Link to="/profile" onClick={() => onClose?.()}>
                    <Menuitem icon={UserIcon} text="My Profile" danger={false} />
                </Link>

                <Link to="/orders" onClick={() => onClose?.()}>
                    <Menuitem icon={BoxIcon} text="My Order" danger={false} />
                </Link>

                <Link to="/wishlist" onClick={() => onClose?.()}>
                    <Menuitem icon={HeartIcon} text="Wishlist" danger={false} />
                </Link>

                <Link to={"/cart"} onClick={() => onClose?.()}>
                    <Menuitem icon={CartIcon} text="Cart" danger={false} />
                </Link>

                <Link to="/seller" onClick={() => onClose?.()}>
                    <div className="flex flex-cols justify-between items-center px-3 bg-green-100 text-green-500 border border-green-300 rounded-lg cursor-pointer border border-green-700">
                        <IndianRupeeIcon />
                        <span className="py-2">
                            <p className="font-semibold text-lg">
                                Become a Seller
                            </p>
                            <p className="text-green-400 text-sm mt-1  ">
                                start selling your produce
                            </p>
                        </span>
                        <RocketIcon />
                    </div>
                </Link>

                <Link to="/seller/my-products" onClick={() => onClose?.()}>
                    <Menuitem icon={FolderOpenIcon} text="My Produts" danger={false} />
                </Link>

                <Link to="/seller/my-waste-products" onClick={() => onClose?.()}>
                    <Menuitem icon={FolderOpenIcon} text="My Waste Produts" danger={false} />
                </Link>

                {/* when user is logged in then only logout btn show */}
                {user &&
                    <Menuitem icon={LogoutIcon} text="Log Out" danger={true} onClick={() => { onClose?.(); handleLogout(); }} />
                }

            </div>
            </div>
        </div>
    );
}