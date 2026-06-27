import { Link } from 'react-router-dom';
import { ChevronRightIcon } from 'lucide-animated';
export default function Footer_link({name,path}){
    return (
        <Link to={path} className='flex gap-3 item-center mb-1'>
        <ChevronRightIcon className=''/>
            <p>{name}</p>
        </Link>
    );
}