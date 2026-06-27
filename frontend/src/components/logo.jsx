
import logo from '../assets/logo.png';
export default function Logo() {
    return (
        
            <div className='flex'>
                <img src={logo} alt="logo" className="w-20 " />
                <div className='mt-1' >
                    <h2 className='font-bold text-xl ml-3'>FarmTo</h2>
                    <p className='text-sm'>From Farm to Future</p>
                </div>
            </div>
        
    );
}