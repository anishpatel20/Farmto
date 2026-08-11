import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyWasteProducts, deleteWasteProduct } from "../../api/wasteProductApi";
import {useToast} from "../../context/ToastContext";
import {PlusIcon} from "lucide-animated"


export default function MyWasteProducts() {
    const { showToast } = useToast();
    const [WasteProducts, setWasteProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deletingId, setDeletingId] = useState(null);


    useEffect(() => {
        const fetchWasteProducts = async () => {
            try {
                const data = await getMyWasteProducts();
                setWasteProducts(data.wastes);
            } catch (error) {
                console.log(error);
                setError("Unable to load your products");
            } finally {
                setLoading(false);
            }
        };
        fetchWasteProducts();
    }, []);



    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmed) return;

        try {
            setDeletingId(id);
            await deleteWasteProduct(id);
            setWasteProducts((prev) => prev.filter((wasteProduct) => wasteProduct._id !== id));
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
            <title>My Waste Products</title>
            <h1 className="text-3xl font-bold mb-8">My Waste Products</h1>

            {WasteProducts.length === 0 ? (
                <p className="text-gray-500">You have not added any products yet.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {WasteProducts.map((WasteProduct) => (
                        <div key={WasteProduct._id} className=" rounded-xl shadow-2xl border-2  border-gray-300 p-4 transition-transform duration-300 hover:scale-105">
                            {/* Image */}
                            <img
                                src={WasteProduct.images?.[0]?.url || "/placeholder.png"}
                                alt={WasteProduct.WasteName}
                                className="w-full h-52 object-cover rounded-lg"
                            />

                            <h2 className="text-xl font-bold mt-4">{WasteProduct.WasteName}</h2>

                            <p className="text-gray-600">₹{WasteProduct.price}/Kg</p>

                            <p className="text-sm text-gray-500">
                                Quantity: {WasteProduct.quantity} Kg
                            </p>

                            <p className="mt-2">
                                Status:{" "}
                                <span className={`ml-2 font-semibold ${WasteProduct.status=== "available" ?"text-green-600" : "text-red-600"}`}>
                                    {WasteProduct.status=== "available" ? "Available" : "Sold"}
                                </span>
                            </p>

                            {/* Buttons */}
                            <div className="flex gap-3 mt-5">
                                {/* View */}
                                <Link
                                    to={`/waste/${WasteProduct._id}`}
                                    className="flex-1 bg-blue-500 text-white text-center py-2 rounded-lg"
                                >
                                    View
                                </Link>
                                {/* Update */}
                                <Link
                                    to={`/seller/update-waste-product/${WasteProduct._id}`}
                                    className="flex-1 bg-green-600 text-white text-center py-2 rounded-lg"
                                >
                                    Update
                                </Link>

                                {/* Delete */}
                                <button
                                    onClick={() => handleDelete(WasteProduct._id)}
                                    disabled={deletingId === WasteProduct._id}
                                    className="flex-1 bg-red-500 text-white py-2 rounded-lg disabled:opacity-50"
                                >
                                    {deletingId === WasteProduct._id ? "Deleting..." : "Delete"}
                                </button>
                            </div>
                        </div>
                    ))}

                    <Link to="/add-waste-feed">
                    <div className=" rounded-xl border-3 border-dotted  border-gray-500 p-4 flex items-center justify-center gap-3 h-full w-full hover:border-blue-400">
                        <span><PlusIcon size={50}/></span>
                        <div>
                            <h1 className="text-3xl font-bold text-green-700"> ADD Waste Product</h1>
                        </div>
                    </div>
                    </Link>

                </div>
            )}
        </div>
    );
}