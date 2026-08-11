import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyFreshProducts, deleteFreshProduct } from "../api/freshProductApi";
import { useToast } from "../context/ToastContext";
import {PlusIcon} from "lucide-animated"


export default function MyProducts() {
    const { showToast } = useToast();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deletingId, setDeletingId] = useState(null);


    useEffect(() => {
        const fetchMyProducts = async () => {
            try {
                const data = await getMyFreshProducts();
                setProducts(data.products);
            } catch (error) {
                console.log(error);
                setError("Unable to load your products");
            } finally {
                setLoading(false);
            }
        };
        fetchMyProducts();
    }, []);



    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmed) return;

        try {
            setDeletingId(id);
            await deleteFreshProduct(id);
            setProducts((prev) => prev.filter((product) => product._id !== id));
            showToast(
                "Product Deleted successfully"
            );

        }
        catch (error) {
            console.log(error);
            showToast("Unable to delete product. Please try again.",
                "error");
        }
        finally {
            setDeletingId(null);
        }
    };



    if (loading) {
        return (
            <h1 className="text-center mt-10 text-xl">
                Loading your products...
            </h1>
        );
    }


    if (error) {
        return (
            <h1 className="text-center text-red-500 mt-10">{error}</h1>
        );
    }

    return (
        <div className="p-10">
            <h1 className="text-3xl font-bold mb-8">My Products</h1>

            {products.length === 0 ? (
                <p className="text-gray-500">You have not added any products yet.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {products.map((product) => (
                        <div key={product._id} className=" rounded-xl shadow-2xl border-2  border-gray-300 p-4 transition-transform duration-300 hover:scale-105">
                            {/* Image */}
                            <img
                                src={product.images?.[0]?.url || "/placeholder.png"}
                                alt={product.productName}
                                className="w-full h-52 object-cover rounded-lg"
                            />

                            <h2 className="text-xl font-bold mt-4">{product.productName}</h2>

                            <p className="text-gray-600">₹{product.price}/Kg</p>

                            <p className="text-sm text-gray-500">
                                Quantity: {product.quantity} Kg
                            </p>

                            <p className="mt-2">
                                Status:{" "}
                                <span className={`ml-2 font-semibold ${product.status === "available" ? "text-green-600" : "text-red-600"}`}>
                                    {product.status === "available" ? "Available" : "Sold"}
                                </span>
                            </p>

                            {/* Buttons */}
                            <div className="flex gap-3 mt-5">
                                {/* View */}
                                <Link
                                    to={`/product/${product._id}`}
                                    className="flex-1 bg-blue-500 text-white text-center py-2 rounded-lg"
                                >
                                    View
                                </Link>

                                {/* Update */}
                                <Link
                                    to={`/seller/update-product/${product._id}`}
                                    className="flex-1 bg-green-600 text-white text-center py-2 rounded-lg"
                                >
                                    Update
                                </Link>

                                {/* Delete */}
                                <button
                                    onClick={() => handleDelete(product._id)}
                                    disabled={deletingId === product._id}
                                    className="flex-1 bg-red-500 text-white py-2 rounded-lg disabled:opacity-50"
                                >
                                    {deletingId === product._id ? "Deleting..." : "Delete"}
                                </button>
                            </div>
                        </div>
                    ))}

                    <Link to="/add-product">
                    <div className=" rounded-xl border-3 border-dotted  border-gray-500 p-4 flex items-center justify-center gap-3 h-full w-full hover:border-blue-400">
                        <span><PlusIcon size={50}/></span>
                        <div>
                            <h1 className="text-3xl font-bold text-green-700"> ADD Product</h1>
                        </div>
                    </div>
                    </Link>

                </div>
            )}
        </div>
    );
}