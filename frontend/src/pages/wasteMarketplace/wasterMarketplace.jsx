import wasteMarket_bgi from '../../assets/wasteMarket_bgi.png';
import { Link } from 'react-router-dom';
import { useState,useEffect } from "react";
import { SearchIcon, UserIcon, TruckIcon, CircleDollarSignIcon, BoxesIcon } from "lucide-animated";

import { wasteCategories } from '../../constants/wastecategories';
import { locations } from "../../constants/location";
import { sortOptions } from "../../constants/sortOptions";
import api from "../../api/axios";

// import ProductCard from '../../components/ProductCard';
import WasteProductCard from '../../components/wasteProductCard';



export default function WasteMarketplace() {

    const [search, setSearch] = useState("");
    // suitableFor
    const[suitableFor,setSuitableFor] = useState("All");


    const [selectedCategory, setSelectedCategory] = useState("All");
    const [location, setLocation] = useState("All Locations");
    const [sortBy, setSortBy] = useState("Newest");

     // Products from backend
    const [wasteProducts, setwasteProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const WasteProducts = async (params = {}) => {
        try {
            const response = await api.get("/waste", { params });
            // console.log(response);
            setwasteProducts(
                response.data.wastes
            );
        }
        catch (error) {
            console.log(error);
            setError(
                "Unable to load products"
            );
        }
        finally {
            setLoading(false);
        }
    };


    // Initial load + refetch whenever a filter (category/location/sort) changes
    useEffect(() => {
        WasteProducts({
            search,
            category: selectedCategory,
            city: location,
            sort: sortBy
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedCategory, location, sortBy]);


    const handleSearch = (e) => {
        e.preventDefault();
        WasteProducts({
            search,
            category: selectedCategory,
            city: location,
            sort: sortBy
        });
    };


    return (
        <div className="">

            {/* Hero Section , search bar and features */}

            <div className="w-full h-115 bg-cover bg-center flex justify-end" style={{ opacity: 0.9, backgroundImage: `url(${wasteMarket_bgi})` }}>
                <div className="flex flex-col items-start justify-center h-full w-[50%] text-white p-10 ">
                    <h1 className="text-5xl font-semibold mb-2 flex">
                        Waste &nbsp;
                        <p className='text-green-500'>
                            Market
                        </p>
                    </h1>

                    <p className="text-lg ">Buy and sell farm waste for animal feed, compost, <br/> biogas or other sustainable uses.</p>

                    <div className="mt-4 w-full bg-white rounded-lg p-2 flex  text-black focus-within:ring-2 focus-within:ring-blue-500 transition-all duration-300 ">
                        <SearchIcon className="text-gray-500 ml-4 py-2" size={22} />

                        {/* Search */}
                        <form className="flex justify-between w-full" onSubmit={handleSearch}>
                            <input
                                type="text"
                                value={search}
                                placeholder="Search for waste (eg., vegatable waste,straw,husk,feeds,more...)"
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full px-4 py-2 rounded-lg focus:outline-none  "
                            />

                            <button type="submit" className="bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600">
                                Search
                            </button>

                        </form>


                    </div>

                    <div className="mt-6 w-full max-w-5xl rounded-2xl bg-black-950 border border-green-800 backdrop-blur-md h-20 flex items-center justify-between px-6 ">
                        <span className="flex items-center justify-center h-full gap-3 text-white text-sm font-semibold">
                            <span >
                                <i className="fa-solid fa-recycle text-xl text-green-500"></i>
                            </span>
                            <span className="flex flex-col items-start justify-center text-sm ">
                                <p >Sustainable</p>
                                <p className='text-[12px]'>Reduce waste</p>
                            </span>
                        </span>


                        <span className="flex items-center justify-center h-full gap-3 text-white text-sm font-semibold">
                            <span >
                                <UserIcon className='text-green-400' />
                            </span>
                            <span className="flex flex-col items-start justify-center text-sm ">
                                <p>Verified Seller</p>
                                <p className='text-[12px]'>Trusted & reliable</p>
                            </span>
                        </span>

                        <span className="flex items-center justify-center h-full gap-3 text-white text-sm font-semibold">
                            <span>
                                <i className="fa-solid fa-leaf text-xl text-green-500"></i>
                            </span>
                            <span className="flex flex-col items-start justify-center text-sm ">
                                <p>Eco Friendly</p>
                                <p className='text-[12px]'>Better for environment</p>
                            </span>
                        </span>


                        <span className="flex items-center justify-center h-full gap-3 text-white text-sm font-semibold">
                            <span >
                                <TruckIcon className='text-green-400' />
                            </span>
                            <span className="flex flex-col items-start justify-center text-sm ">
                                <p>Quick Delivery</p>
                                <p className='text-[12px]'>Farm to you</p>
                            </span>
                        </span>

                    </div>
                </div>

            </div>



            <div className="w-full">

                {/* Filters */}
                <div className="flex flex-row  gap-1 bg-green-100">
                    {/* filters by categories */}
                    <div className=" flex ml-10 mt-5 items-center gap-4 overflow-x-auto scrollbar-hide w-full h-20 rounded-lg p-2 ">
                        {
                            wasteCategories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`px-6 py-2 rounded-full font-medium transition-all duration-300
                                    ${selectedCategory === category ? "bg-green-100 text-green-700 border-2 border-green-600"
                                            : "bg-white border border-gray-300 hover:border-green-500"}`}
                                >
                                    {category}
                                </button>
                            ))
                        }
                    </div>

                    {/* fliers by location and sort by date */}
                    <div className="flex gap-5 items-center mr-15">
                        {/* location */}
                        <div className="flex flex-col">
                            <label className="mb-1 ml-3 font-medium text-gray-700">Location</label>

                            <select
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                className="w-72 rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
                            >
                                {
                                    locations.map((location) => (
                                        <option key={location} value={location}>
                                            {location}
                                        </option>
                                    ))
                                }
                            </select>
                        </div>

                        {/* sort by */}
                        <div className="flex flex-col">
                            <label className="mb-1 ml-3 font-medium text-gray-700">Sort By</label>

                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="w-72 rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
                            >

                                {
                                    sortOptions.map((option) => (
                                        <option key={option} value={option}>
                                            {option}
                                        </option>
                                    ))
                                }
                            </select>
                        </div>

                    </div>

                </div>

                {/* Listings */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                    {/* Card Design */}
                    {wasteProducts.map((product) => (
                        <Link key={product._id} to={`/waste/${product._id}`}>
                            <WasteProductCard product={product} />
                        </Link>
                    ))}

                </div>
            </div>
        </div>
    );
}