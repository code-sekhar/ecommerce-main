import Banner from "@/Components/public_site_components/Banner.jsx";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Brand from "@/Components/public_site_components/Brand.jsx";
import Categories from "@/Components/public_site_components/Categories.jsx";
import Bike from "@/Components/public_site_components/Bike.jsx";
import BestSelling from "@/Components/public_site_components/BestSelling.jsx";
import NewArrival from "@/Components/public_site_components/NewArrival.jsx";
import Ads from "@/Components/public_site_components/Ads.jsx";
import FeatureProduct from "@/Components/public_site_components/FeatureProduct.jsx";
import HelpDesk from "@/Components/public_site_components/HelpDesk.jsx";
import Map from "@/Components/public_site_components/Map.jsx";
import Footer from "@/Components/public_site_components/Footer.jsx";
import { usePage } from "@inertiajs/react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const Home = () => {
  const { products,brands,categories,bikes } = usePage().props;
  return(
      <>
        <ToastContainer position="top-right" autoClose={2000} />
        <div className="page">
            <Banner products={products} />
            <Brand brands={brands}/>
            <Categories categories={categories}/>
            <Bike bikes={bikes} />
            <NewArrival  products={products} />
            <Ads/>
            <BestSelling  products={products} />
            <FeatureProduct/>
            <HelpDesk/>
            <Map/>
        </div>
      </>
  );
}
export default Home;
