import { useEffect, useState } from "react";
import { getWishlist, removeFromWishlist } from "../../api/wishlistApi";
import { DeleteIcon } from "lucide-animated";
import { Link } from "react-router-dom";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadWishlist();
  }, []);

  const loadWishlist = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getWishlist();
      setWishlist(data.wishlist?.products || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load wishlist. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const removeItem = async (id) => {
    // e.preventDefault();
    // e.stopPropagation();
    try {
      await removeFromWishlist(id);
      setWishlist((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.error(err);
      setError("Failed to remove item. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        <p>Loading wishlist...</p>
      </div>
    );
  }

//   console.log(wishlist);
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">My Wishlist ❤️</h1>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      {wishlist.length === 0 ? (
        <p>No products saved</p>
      ) : (
        <div className="grid md:grid-cols-4 gap-6">
          {wishlist.map((product) => (
              
              <div key={product._id} className="rounded-xl shadow-lg hover:shadow-green-700 p-4">
                <Link to={`/product/${product._id}`} key={product._id}>
              <img
                src={product.images?.[0].url || "/placeholder.png"}
                alt={product.productName}
                className="h-68 w-full object-cover rounded-lg"
              />
              <h2 className="font-bold text-xl mt-3">{product.productName}</h2>
              <p>Price: ₹{product.price?.toLocaleString("en-IN")}</p>
              <p>{product.state},{product.city},{product.area},{product.pincode}</p>
              <p className="flex gap-1">
                status:
                <p className="text-green-700">
                {product.status}
                </p>
              </p>
              </Link>
              <button
                onClick={() => removeItem(product._id)}
                className="mt-3 flex gap-2 items-center text-red-600"
              >
                <DeleteIcon  size={18} />
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}