import { useForm } from "react-hook-form";
import { PlusIcon, CloudUploadIcon, SendIcon } from "lucide-animated";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getFreshProductById, updateFreshProduct } from "../../api/freshProductApi";
import { useToast } from "../../context/ToastContext";

export default function UpdateProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      productName: "",
      category: "",
      quantity: "",
      harvestDate: "",
      expiryDate: "",
      status: "available",
      description: "",
      price: "",
      minimumOrder: "",
      priceType: "fixed",
      state: "",
      district: "",
      city: "",
      area: "",
      landmark: "",
      pincode: "",
      agree: false,
    },
  });

  // existing images already on Cloudinary: { url, filename }
  const [existingImages, setExistingImages] = useState([]);

  // newly added files: { file, preview }
  const [newImages, setNewImages] = useState([]);

  const [imageError, setImageError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Fetch existing product and prefill form
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getFreshProductById(id);
        const product = data.product;

        reset({
          productName: product.productName || "",
          category: product.category || "",
          quantity: product.quantity || "",
          harvestDate: product.harvestDate?.slice(0, 10) || "",
          expiryDate: product.expiryDate?.slice(0, 10) || "",
          status: product.status || "available",
          description: product.description || "",
          price: product.price || "",
          minimumOrder: product.minimumOrder || "",
          priceType: product.priceType || "fixed",
          state: product.state || "",
          district: product.district || "",
          city: product.city || "",
          area: product.area || "",
          landmark: product.landmark || "",
          pincode: product.pincode || "",
          agree: true,
        });

        setExistingImages(product.images || []);
      } catch (error) {
        console.log(error.response?.data || error.message);
        showToast("Unable to load product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);


  const totalImageCount = existingImages.length + newImages.length;

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);

    if (totalImageCount + files.length > 5) {
      alert("Maximum 5 images allowed");
      return;
    }


    const imageUrls = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setNewImages((prev) => [...prev, ...imageUrls]);
    setImageError("");
  };



  const removeExistingImage = (index) => {
    setExistingImages((prev) => prev.filter((_, i) => i !== index));
  };


  const removeNewImage = (index) => {
    URL.revokeObjectURL(newImages[index].preview);
    setNewImages((prev) => prev.filter((_, i) => i !== index));
  };


  const onSubmit = async (data) => {
    try {
      setSubmitting(true);

      const formData = new FormData();

      formData.append("productName", data.productName);
      formData.append("category", data.category);
      formData.append("quantity", data.quantity);
      formData.append("harvestDate", data.harvestDate);
      formData.append("expiryDate", data.expiryDate);
      formData.append("description", data.description);
      formData.append("status", data.status);

      formData.append("price", data.price);
      formData.append("minimumOrder", data.minimumOrder);
      formData.append("priceType", data.priceType);

      formData.append("state", data.state);
      formData.append("district", data.district);
      formData.append("city", data.city);
      formData.append("area", data.area);
      formData.append("landmark", data.landmark);
      formData.append("pincode", data.pincode);

      // images the user chose to keep (backend should delete any owned image not in this list)
      formData.append("existingImages", JSON.stringify(existingImages));

      // newly added files
      newImages.forEach((image) => {
        formData.append("images", image.file);
      });


      // Update API call 
      await updateFreshProduct(id, formData);

      showToast("Product updated successfully");

      setTimeout(() => {
        navigate("/seller/my-products");
      }, 1000);

    } catch (error) {
      console.log(error.response?.data || error.message);
      showToast("Unable to update product");
    }
    finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <h1 className="text-center mt-10 text-xl">Loading product...</h1>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 p-5">
      <title>Update Product - FarmTo</title>
      <div className="lg:col-span-9 ">
        <div className="min-h-25 rounded-lg shadow-2xl shadow-[1px_1px_4px_black] flex items-center p-5 gap-5">
          <div className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 bg-green-100 flex items-center justify-center rounded-[50%]">
            <PlusIcon size={50} />
          </div>
          <div>
            <h1 className="text-xl sm:text-3xl font-semibold">Update Listing</h1>
            <p>Edit your listing details below.</p>
          </div>
        </div>

        <div className=" shadow-[1px_1px_4px_black] mt-5 rounded-lg p-7">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 flex items-center justify-center bg-green-700 text-white rounded-[50%]">1</div>
              <p className="text-lg font-bold ">Basic Information</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-5">
              <div>
                <label htmlFor="productName" className="block font-semibold">Product Name</label>
                <input
                  type="text"
                  id="productName"
                  placeholder="e.g.,Organic Tomatoes"
                  {...register("productName", {
                    required: "Product name is required",
                    minLength: { value: 3, message: "Minimum 3 characters" },
                  })}
                  className="border rounded-lg w-[80%] ml-[-10px] h-10 pl-5 mt-1"
                />
                <p className="mt-1 text-sm text-red-600">{errors.productName?.message}</p>
              </div>

              <div>
                <label htmlFor="category" className="block font-semibold">Category</label>
                <select
                  id="category"
                  {...register("category", { required: "Please select category" })}
                  className="border rounded-lg w-[80%] ml-[-10px] h-10 pl-5 mt-1"
                >
                  <option value="">Select</option>
                  <option value="Vegetables">Vegetables</option>
                  <option value="Fruits">Fruits</option>
                  <option value="Grains">Grains</option>
                </select>
                <p className="mt-1 text-sm text-red-600">{errors.category?.message}</p>
              </div>

              <div>
                <label htmlFor="quantity" className="block font-semibold">Quantity Available</label>
                <input
                  type="number"
                  id="quantity"
                  placeholder="e.g.,10/KG"
                  {...register("quantity", {
                    required: "Quantity required",
                    valueAsNumber: true,
                    min: { value: 1, message: "Minimum quantity is 1" },
                  })}
                  className="border rounded-lg w-[80%] ml-[-10px] h-10 pl-5 mt-1"
                />
                <p className="mt-1 text-sm text-red-600">{errors.quantity?.message}</p>
              </div>

              <div>
                <label htmlFor="harvestDate" className="block mt-5 font-semibold">Harvest Date</label>
                <input
                  type="date"
                  id="harvestDate"
                  {...register("harvestDate", { required: "Harvest date required" })}
                  className="border rounded-lg w-[80%] ml-[-10px] h-10 pl-5 mt-1"
                />
                <p className="mt-1 text-sm text-red-600">{errors.harvestDate?.message}</p>
              </div>

              <div>
                <label htmlFor="expiryDate" className="block mt-5 font-semibold">Expiry Date</label>
                <input
                  type="date"
                  id="expiryDate"
                  {...register("expiryDate", { required: "Expiry Date required" })}
                  className="border rounded-lg w-[80%] ml-[-10px] h-10 pl-5 mt-1"
                />
                <p className="mt-1 text-sm text-red-600">{errors.expiryDate?.message}</p>
              </div>

              <div>
                <label htmlFor="status" className="block mt-5 font-semibold">Status</label>
                <select
                  id="status"
                  {...register("status", { required: "Status is required" })}
                  className="border rounded-lg w-[80%] ml-[-10px] h-10 pl-5 mt-1"
                >
                  <option value="available">Available</option>
                  <option value="Sold">Sold</option>
                  <option value="expired">Expired</option>
                </select>
                <p className="mt-1 text-sm text-red-600">{errors.status?.message}</p>
              </div>

            </div>


            <div className="mt-5">
              <label htmlFor="description" className="font-semibold">Description</label>
              <textarea
                placeholder="Describe your product...,its quality , farming method,etc..."
                rows={4}
                id="description"
                {...register("description", {
                  required: "Description required",
                  maxLength: { value: 500, message: "Maximum 500 characters" },
                })}
                className="border rounded-lg  ml-[-10px] w-full p-2 mt-1"
              />
              <p className="mt-1 text-sm text-red-600">{errors.description?.message}</p>
            </div>

            <div className="flex items-center gap-3 mt-7">
              <div className="h-10 w-10 flex items-center justify-center bg-green-700 text-white rounded-[50%]">2</div>
              <p className="text-lg font-bold ">Pricing </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-5">
              <div>
                <label htmlFor="price" className="block font-semibold">Price per KG (&#8377;)</label>
                <input
                  type="number"
                  id="price"
                  placeholder="e.g.,25"
                  {...register("price", {
                    required: "Price required",
                    valueAsNumber: true,
                    min: { value: 1, message: "Invalid price" },
                  })}
                  className="border rounded-lg w-[90%] ml-[-10px] h-10 pl-5 mt-1"
                />
                <p className="mt-1 text-sm text-red-600">{errors.price?.message}</p>
              </div>

              <div>
                <label htmlFor="minimumOrder" className="block font-semibold">Minimum Order Quality (KG)</label>
                <input
                  type="number"
                  id="minimumOrder"
                  placeholder="e.g.,25"
                  {...register("minimumOrder", {
                    required: "Minimum Order required",
                    valueAsNumber: true,
                    min: { value: 1, message: " Enter the minimumOrder" },
                  })}
                  className="border rounded-lg w-[90%] ml-[-10px] h-10 pl-5 mt-1"
                />
                <p className="mt-1 text-sm text-red-600">{errors.minimumOrder?.message}</p>
              </div>

              <div>
                <label htmlFor="priceType" className="block font-semibold mb-2">Price Type</label>
                <input type="radio" value="fixed" {...register("priceType")} />
                <label className="ml-2 text-lg">Fixed</label>
                <input type="radio" value="negotiable" {...register("priceType")} className="ml-5" />
                <label className="ml-2 text-lg">Negotiable</label>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-7">
              <div className="h-10 w-10 flex items-center justify-center bg-green-700 text-white rounded-[50%]">3</div>
              <p className="text-lg font-bold ">Location & Address</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-7">
              <div>
                <label htmlFor="state" className="block font-semibold">State</label>
                <input
                  placeholder="Enter the State"
                  id="state"
                  {...register("state", { required: "State required" })}
                  className="border rounded-lg w-[90%] ml-[-10px] h-10 pl-5 mt-1"
                />
                <p className="mt-1 text-sm text-red-600">{errors.state?.message}</p>
              </div>

              <div>
                <label htmlFor="district" className="block font-semibold">District</label>
                <input
                  placeholder="Enter the district"
                  id="district"
                  {...register("district", { required: "district required" })}
                  className="border rounded-lg w-[90%] ml-[-10px] h-10 pl-5 mt-1"
                />
                <p className="mt-1 text-sm text-red-600">{errors.district?.message}</p>
              </div>

              <div>
                <label htmlFor="city" className="block font-semibold">City</label>
                <input
                  placeholder="Enter the Near City"
                  id="city"
                  {...register("city", { required: "City required" })}
                  className="border rounded-lg w-[90%] ml-[-10px] h-10 pl-5 mt-1"
                />
                <p className="mt-1 text-sm text-red-600">{errors.city?.message}</p>
              </div>

              <div>
                <label htmlFor="area" className="block font-semibold">Area/Village</label>
                <input
                  placeholder="Enter the Area/Village Name"
                  id="area"
                  {...register("area", { required: "Area required" })}
                  className="border rounded-lg w-[90%] ml-[-10px] h-10 pl-5 mt-1"
                />
                <p className="mt-1 text-sm text-red-600">{errors.area?.message}</p>
              </div>

              <div>
                <label htmlFor="landmark" className="block font-semibold">Landmark</label>
                <input
                  placeholder="Enter the landmark/Store or house no/name"
                  id="landmark"
                  {...register("landmark", { required: "landmark required" })}
                  className="border rounded-lg w-[90%] ml-[-10px] h-10 pl-5 mt-1"
                />
                <p className="mt-1 text-sm text-red-600">{errors.landmark?.message}</p>
              </div>

              <div>
                <label htmlFor="pincode" className="block font-bold">Pincode</label>
                <input
                  type="number"
                  id="pincode"
                  placeholder="e.g.,422191"
                  {...register("pincode", {
                    required: "Pincode required",
                    pattern: { value: /^[0-9]{6}$/, message: "Invalid pincode" },
                  })}
                  className="border rounded-lg w-[80%] ml-[-10px] h-10 pl-5 mt-1"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 mt-7">
              <div className="h-10 w-10 flex items-center justify-center bg-green-700 text-white rounded-[50%]">4</div>
              <p className="text-lg font-bold ">Photos</p>
            </div>

            <div>
              <label>Add clear photos of your product. Good photos get more buyers!</label>
              <div className="flex flex-col sm:flex-row gap-2 ">
                <label className="w-full sm:w-68 h-35 mt-5 shrink-0 border-2 border-dashed border-gray-500 rounded-xl cursor-pointer flex flex-col items-center justify-center hover:border-blue-600">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                  <CloudUploadIcon size={40} className="text-gray-500" />
                  <p className="mt-2 font-medium">Click to upload photo</p>
                  <span className="text-xs text-gray-500">JPG, PNG up to 5MB</span>
                </label>

                <div className="mt-5 min-w-0 flex gap-4 overflow-x-auto ">
                  {/* Existing images already on Cloudinary */}
                  {existingImages.map((image, index) => (
                    <div key={`existing-${image.filename || index}`} className="relative w-40 h-35 rounded-xl overflow-hidden">
                      <img src={image.url} alt="" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeExistingImage(index)}
                        className="absolute top-2 right-2 bg-white rounded-[50%] h-5 w-5  shadow"
                      >
                        ✕
                      </button>
                    </div>
                  ))}

                  {/* Newly added images (not yet uploaded) */}
                  {newImages.map((image, index) => (
                    <div key={`new-${index}`} className="relative w-40 h-35 rounded-xl overflow-hidden">
                      <img src={image.preview} alt="" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeNewImage(index)}
                        className="absolute top-2 right-2 bg-white rounded-[50%] h-5 w-5  shadow"
                      >
                        ✕
                      </button>
                    </div>
                  ))}

                  {totalImageCount > 0 && totalImageCount < 5 && (
                    <label className="w-40 h-35  border-2 border-dashed rounded-xl cursor-pointer flex flex-col items-center justify-center hover:border-green-600">
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        className="hidden"
                        onChange={handleImageUpload}
                      />
                      <PlusIcon size={40} />
                      <p>Add More</p>
                    </label>
                  )}
                </div>
              </div>
              <p className="mt-1 text-sm text-red-600">{imageError}</p>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <input
                  type="checkbox"
                  {...register("agree", { required: "Accept Terms " })}
                  className="mr-2"
                />
                <label htmlFor="agree">I agree to the <span className="inline text-green-700">Terms & Conditions</span></label>
                <p className="mt-1 text-sm text-red-600">{errors.agree?.message}</p>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="h-10 w-full sm:w-50 bg-green-700 text-white rounded-lg flex items-center gap-2 justify-center hover:bg-green-800 disabled:opacity-50"
                >
                  <SendIcon size={22} />
                  {submitting ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      <div className="lg:col-span-3">
        <div className="bg-green-100 p-7 shadow-[1px_1px_2px_black] rounded-lg">
          <span className="flex items-center gap-3">
            <p className="font-semibold">Tips for a Successful Listing</p>
          </span>
          <div className="flex items-center gap-3 mt-5 ">
            <span><i className="fa-regular fa-image text-2xl text-green-700"></i></span>
            <span>
              <p>Add clear,high-quality photos</p>
              <p className="text-sm text-gray-600">Good photos attract more buyers</p>
            </span>
          </div>
          <div className="flex items-center gap-3 mt-5 ">
            <span><i className="fa-solid fa-pen text-2xl text-green-700"></i></span>
            <span>
              <p>Write accurate description</p>
              <p className="text-sm text-gray-600">Mention quality,freshness & farming method</p>
            </span>
          </div>
          <div className="flex items-center gap-3 mt-5 ">
            <span><i className="fa-solid fa-money-bill text-2xl text-green-700"></i></span>
            <span>
              <p>Set fair price</p>
              <p className="text-sm text-gray-600">Check market rates for similar products</p>
            </span>
          </div>
          <div className="flex items-center gap-4 mt-5 ">
            <span><i className="fa-solid fa-arrow-rotate-right text-2xl text-green-700"></i></span>
            <span>
              <p>Update regularly</p>
              <p className="text-sm text-gray-600">Keep listing update for better visibility</p>
            </span>
          </div>
        </div>

        <div className="bg-green-100 p-7 shadow-[1px_1px_2px_black] rounded-lg mt-15">
          <div className="flex items-center gap-4 ">
            <span className="mb-5"><i className="fa-regular fa-user text-3xl text-green-700"></i></span>
            <span>
              <p className="font-semibold">Need Help?</p>
              <p className="text-sm text-gray-600">Our support team is here to help</p>
              <Link to={"/contact"}>
                <button type="button" className="h-10 border-1 border-green-700 rounded-lg p-2 text-green-700 mt-3 ">
                  <i className="fa-regular fa-headphones"></i> Contact Support
                </button>
              </Link>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}