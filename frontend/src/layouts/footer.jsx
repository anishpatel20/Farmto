import Logo from "../components/logo";
export default function Footer() {
    return (
        <footer className="w-full h-30 ">
            <div className="bg-green-900 text-white h-45  w-[97.5%] mx-auto  rounded-lg bg-gradient-to-r from-emerald-950 via-green-900 to-emerald-950" 
            style={{ boxShadow: "5px 5px 12px black" }}>
                <div>
                    <div>
                        <Logo/>
                    </div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                </div>
            </div>
        </footer>
    );
}