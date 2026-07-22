import { Minus, Plus } from "lucide-react";


export default function QuantitySelector({ quantity, setQuantity }) {
  const increase = () => {
    setQuantity((prev) => prev + 1);
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  return (
    <div className="mt-6">
      <h3 className="text-md font-medium  mb-3">
        Quantity / MinimunOrder
      </h3>

      <div className="flex items-center border border-gray-300 rounded-lg w-fit overflow-hidden">

        <button
          onClick={decrease}
          className="w-12 h-12 flex items-center justify-center hover:bg-gray-100 transition"
        >
          {/* <Minus size={18} /> */}
          -
        </button>

        <div className="w-20 h-12 flex items-center justify-center border-x border-gray-300 font-semibold">
          {quantity} kg
        </div>

        <button
          onClick={increase}
          className="w-12 h-12 flex items-center justify-center hover:bg-gray-100 transition"
        >
          {/* <Plus size={18} /> */}
          +
        </button>

      </div>
    </div>
  );
}