import { useToast } from "../context/ToastContext";

export default function Toast() {

    const { toast } = useToast();


    if (!toast) {
        return null;
    }


    return (
        <div
            className={`
                fixed
                top-5
                right-5
                z-50
                px-5
                py-4
                rounded-xl
                shadow-lg
                text-white
                ${
                    toast.type === "error"
                    ? "bg-red-600"
                    : "bg-green-600"
                }
            `}
        >

            <p className="font-semibold">
                {toast.message}
            </p>

        </div>
    );
}