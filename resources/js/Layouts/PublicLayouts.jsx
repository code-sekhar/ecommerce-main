import { Link } from '@inertiajs/react';
import Header from "@/Components/public_site_components/Header.jsx";
import Footer from "@/Components/public_site_components/Footer.jsx";
import {BrowserRouter} from "react-router-dom";

export default function PublicLayouts({ children }) {
    return (
        <div className="site">
            <div>
                <Header/>
            </div>

            <div className="page">

                    {children}


            </div>
            <div>
                <Footer/>
            </div>
        </div>
    );
}
