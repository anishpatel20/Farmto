import login_bgi from '../../assets/login_bgi.png';
import { Link } from 'react-router-dom';
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom"; // using for,get the category from the URL query parameters
import { SearchIcon, UserIcon, TruckIcon, CircleDollarSignIcon, BoxesIcon } from "lucide-animated";
import { categories } from "../../constants/categories";
import { locations } from "../../constants/location";
import { sortOptions } from "../../constants/sortOptions";
import ProductCard from '../../components/ProductCard';
import { getWishlist } from "../../api/wishlistApi";
import { getFreshProducts } from "../../api/freshProductApi";
import { useAuth } from "../../context/AuthContext";


import api from "../../api/axios";





export default function Marketplace() {
    const { user, loading: authLoading } = useAuth();
    const [search, setSearch] = useState("");

    const [selectedCategory, setSelectedCategory] = useState("All");
    const [location, setLocation] = useState("All Locations");
    const [sortBy, setSortBy] = useState("Newest");


    // Get the category from the URL query parameters
    const [searchParams, setSearchParams] = useSearchParams();
    const urlCategory = searchParams.get("category");


    // Sync selectedCategory with URL query parameter so links work
    useEffect(() => {
        if (urlCategory) {
            setSelectedCategory(urlCategory);
        } else {
            setSelectedCategory("All");
        }
    }, [urlCategory]);



    // Products from backend
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    //for check the current user , wishlist have which product in this we store the id
    const [wishlistIds, setWishlistIds] = useState([]);


    // add the current user wishlist , product id.
    const loadWishlist = async () => {

        try {
            const response = await getWishlist();
            const products = response.wishlist?.products || [];
            const ids = products.map(
                item => item._id
            );
            setWishlistIds(ids);
        }
        catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        if (authLoading) return;

        if (!user) {
            setWishlistIds([]);
            return;
        }

        loadWishlist();
    }, [user,authLoading]);


    const fetchProducts = async (params = {}) => {
        try {
            const data = await getFreshProducts(params);
            // console.log(data);
            setProducts(
                data.products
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
        fetchProducts({
            search,
            category: selectedCategory,
            city: location,
            sort: sortBy
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedCategory, location, sortBy]);


    const handleSearch = (e) => {
        e.preventDefault();
        fetchProducts({
            search,
            category: selectedCategory,
            city: location,
            sort: sortBy
        });
    };



    return (
        <div className="mb-5">
            <title>Marketplace - FarmTo</title>
            {/* Hero Section , search bar and features */}

            <div className="w-full min-h-115 bg-cover bg-center flex justify-end" style={{ opacity: 0.9, backgroundImage: `url(${login_bgi})` }}>
                <div className="flex flex-col items-start justify-center h-full w-full md:w-[50%] text-white p-6 md:p-10 ">
                    <h1 className="text-2xl md:text-4xl font-semibold mb-2">
                        Marketplace
                    </h1>

                    <p className="text-lg">Buy fresh produce directly from local verified farmers</p>

                    <div className="mt-4 w-full bg-white rounded-lg p-2 flex  text-black focus-within:ring-2 focus-within:ring-blue-500 transition-all duration-300 ">
                        <SearchIcon className="text-gray-500 ml-4 py-2" size={22} />

                        {/* Search */}

                        <form className="flex justify-between w-full" onSubmit={handleSearch}>
                            <input
                                type="text"
                                value={search}
                                placeholder="Search for fresh produce, vegetables, fruits, grains, and more..."
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full px-4 py-2 rounded-lg focus:outline-none  "
                            />

                            <button type="submit" className="bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600">
                                Search
                            </button>
                        </form>


                    </div>

                    <div className="mt-6 w-full max-w-5xl rounded-2xl bg-black-950 border border-green-800 backdrop-blur-md flex flex-wrap gap-4 items-center justify-between px-4 md:px-6 py-4 md:h-20 ">
                        <span className="flex items-center justify-center h-full gap-4 text-white text-sm font-semibold">
                            <span >
                                <BoxesIcon className='text-green-400' />
                            </span>
                            <span className="flex flex-col items-start justify-center text-sm ">
                                <p>100% Fresh</p>
                                <p>Farm to you</p>
                            </span>
                        </span>


                        <span className="flex items-center justify-center h-full gap-4 text-white text-sm font-semibold">
                            <span >
                                <UserIcon className='text-green-400' />
                            </span>
                            <span className="flex flex-col items-start justify-center text-sm ">
                                <p>Verified Farmers</p>
                                <p>Trusted & reliable</p>
                            </span>
                        </span>

                        <span className="flex items-center justify-center h-full gap-4 text-white text-sm font-semibold">
                            <span >
                                <CircleDollarSignIcon className='text-green-400' />
                            </span>
                            <span className="flex flex-col items-start justify-center text-sm ">
                                <p>Fair Prices</p>
                                <p>Best value for money</p>
                            </span>
                        </span>


                        {/* <span className="flex items-center justify-center h-full gap-4 text-white text-sm font-semibold">
                            <span >
                                <TruckIcon className='text-green-400' />
                            </span>
                            <span className="flex flex-col items-start justify-center text-sm ">
                                <p>100% Fresh</p>
                                <p>Farm to you</p>
                            </span>
                        </span> */}

                    </div>
                </div>

            </div>



            <div className="w-full">

                {/* Filters */}
                <div className="flex flex-col lg:flex-row gap-1 bg-green-100">
                    {/* filters by categories */}
                    <div className=" flex ml-2 md:ml-10 mt-5 items-center gap-4 overflow-x-auto w-full h-20 rounded-lg p-2 ">
                        {
                            categories.map((category) => (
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
                    <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center mx-2 md:mr-15 mb-4 lg:mb-0">

                        {/* location */}
                        <div className="flex flex-col w-full sm:w-auto">
                            <label className="mb-1 ml-3 font-medium text-gray-700">Location</label>

                            <select
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                className="w-full sm:w-72 rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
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
                        <div className="flex flex-col w-full sm:w-auto">
                            <label className="mb-1 ml-3 font-medium text-gray-700">Sort By</label>

                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="w-full sm:w-72 rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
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
                    {loading && (
                        <div className="col-span-full flex justify-center items-center py-10">
                            <div className="w-25 h-25 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>
                        </div>
                    )}

                    {error && (
                        <p className="col-span-full text-center text-red-600">
                            {error}
                        </p>
                    )}


                    {/* Card Design */}
                    {!loading && !error && products.map((product) => (
                        <Link key={product._id} to={`/product/${product._id}`}>
                            <ProductCard product={product} isWishlisted={wishlistIds.includes(product._id)} />
                        </Link>
                    ))}

                </div>
            </div>
        </div>
    );
}