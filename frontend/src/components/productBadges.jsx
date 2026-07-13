// import { Icon } from "lucide-react";

export default function ProductBages({icon:Icon,text}) {
    return (
        <div className="h-8 w-40 bg-green-100  text-green-500 rounded-xl flex justify-center items-center">
            <Icon className="mr-2" size={20} />
            <p className="text-black">
                {text}
            </p>
        </div>
    );
}