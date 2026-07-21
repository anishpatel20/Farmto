import { ChevronRightIcon } from "lucide-animated";
export default function Menuitem({ icon: Icon, text, danger,onClick }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`w-full  flex  items-center justify-between px-4 py-4 rounded-xl ${danger ? "text-red-600 hover:bg-red-50" : "text-gray-700 hover:bg-green-50"}`}>
            <div className="flex items-center gap-3">
                <Icon className="mr-2" size={20} />
                <span>{text}</span>
            </div>
            {!danger && <ChevronRightIcon size={18} />}
        </button>
    );
}