export default function IconDetail({icon:Icon,heading,text}){
    return(
        <div className="flex items-center gap-2">
            <span className="h-12 w-30 bg-green-300 rounded-[50%] flex items-center justify-center">
                <Icon className="text-green-700 hover:text-yellow-500" size={35}/>
            </span>
            <div>
                <h3 className="text-md font-semibold mb-1">{heading}</h3>
                <p className="text-sm">{text}</p>
            </div>
        </div>
    );
}