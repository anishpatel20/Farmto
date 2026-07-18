import { useEffect } from "react";

// It gives information about the current URL.
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
    const { pathname } = useLocation();// fetech the url

    useEffect(() => {

        // window → the current browser window(current tab)
        // scrollTo() → a method that tells the browser window to scroll to a specific position

        window.scrollTo({               //scrollTo is the javascript method 
            top: 0,
            left: 0,
            behavior: "instant", // or "smooth"
        });
    }, [pathname]);// run when the pathname will change 

    return null;
}