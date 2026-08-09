import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import './App.css';

import PrivateRoute from "./components/PrivateRoute"; // due to this only logged in user can visit some page

import Toast from "./components/Toast"; //pop , when buyer will try to seller page acces

import Navbar from './includes/navbar.jsx'
import Footer from './includes/footer.jsx';


// pages
import Home from './pages/home/Home.jsx'
import Marketplace from './pages/marketplace/marketplace.jsx';
import WasteMarketplace from './pages/wasteMarketplace/wasterMarketplace.jsx';
import AddProduct from './pages/addProduct/addproduct.jsx';
import AddWasteFeed from './pages/addWasteFeed/addWasteFeed.jsx';
import ProductDetail from './pages/productDetail/productDetail.jsx';
import WasteDetail from './pages/productDetail/wasteDetail.jsx';
import Seller from './pages/seller/seller.jsx';

import About from './pages/About/about.jsx';
import HowItWorks from "./pages/company/HowItWorks";
import GetStart from './pages/Getstart/getStart.jsx';
import OurImpact from './pages/company/OurImpact.jsx';
import ContactUs from './pages/company/ContactUs.jsx';
import HelpDesk from "./pages/support/HelpDesk";
import FAQs from "./pages/support/FAQs";
import TermsAndConditions from "./pages/support/TermsAndConditions";
import PrivacyPolicy from "./pages/support/PrivacyPolicy";

import MyProducts from "./pages/myproduct/myproduct.jsx";
import UpdateProduct from './pages/seller/UpdateProduct.jsx';
import UpdateWasteProduct from './pages/seller/UpdateWasteProduct.jsx';
import MyWasteProducts from './pages/myproduct/myWasteProduct.jsx';
import Wishlist from './pages/wishlist.jsx/wishlist.jsx';
import Cart from './pages/cart/Cart.jsx';
import MyProfile from './pages/myProfile/MyProfile.jsx';
import EditProfile from './pages/myProfile/EditProfile.jsx';
import ChangePassword from './pages/myProfile/ChangePassword.jsx';
import ForgetPassword from './pages/auth/forgetPassword.jsx';
import ResetPassword from './pages/auth/ResetPassword.jsx';


import MyOrders from "./pages/orders/MyOrders";
import OrderDetails from "./pages/orders/OrderDetails";
import SellerOrders from "./pages/orders/sellerOrderApi";




import ScrollToTop from './components/ScrollToTop.jsx';

import Login from './pages/auth/login/login.jsx';
import Register from './pages/auth/register/register.jsx';
import NotFound from './notFound.jsx';

import { useAuth } from './context/AuthContext.jsx';




function AppContent() {
  const location = useLocation();

  const hideLayout =
    location.pathname.startsWith("/reset-password");

  return (
    <>
      {!hideLayout && <Navbar />}

      {/* Toast component to show messages */}
      <Toast />


      {/* // Automatically scroll to the top whenever the route changes. */}
      <ScrollToTop />


      <main className={`flex-1 min-h-[443px] ${!hideLayout && "mt-20"}`}>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/waste-marketplace" element={<WasteMarketplace />} />


          {/* My Orders */}
          <Route
            path="/orders"
            element={
              <PrivateRoute>
                <MyOrders />
              </PrivateRoute>
            } />

          <Route
            path="/orders/:id"
            element={
              <PrivateRoute>
                <OrderDetails />
              </PrivateRoute>
            }
          />

          <Route
            path="/seller/orders"
            element={
              <PrivateRoute>
                <SellerOrders />
              </PrivateRoute>
            }
          />


          {/*  forgot password route */}
          <Route path="/forgot-password" element={<ForgetPassword />} />

          {/*  reset password route */}
          <Route path="/reset-password/:token" element={<ResetPassword />} />

          {/* Profile and its changes */}
          <Route path="/profile"
            element={
              <PrivateRoute >
                <MyProfile />
              </PrivateRoute>
            } />


          <Route path="/profile/edit" element={
            <PrivateRoute >
              <EditProfile />
            </PrivateRoute>
          } />

          <Route path="/profile/change-password" element={
            <PrivateRoute >
              <ChangePassword />
            </PrivateRoute>
          } />


          {/* add product */}
          <Route path="/add-product" element={

            // due to role="farmer" only seller can visit this page
            <PrivateRoute role="farmer">
              <AddProduct />
            </PrivateRoute>
          } />


          <Route path="/add-waste-feed" element={
            <PrivateRoute role="farmer">
              <AddWasteFeed />
            </PrivateRoute>
          } />

          <Route path="/seller" element={
            <PrivateRoute role="farmer">
              {/* now seller page is access by logged in user , else redirect to login page */}
              <Seller />
            </PrivateRoute>
          } />

          <Route path="/seller/update-product/:id" element={
            <PrivateRoute role="farmer">
              <UpdateProduct />
            </PrivateRoute>
          } />

          <Route path="/seller/update-waste-product/:id" element={
            <PrivateRoute role="farmer">
              <UpdateWasteProduct />
            </PrivateRoute>
          } />

          <Route
            path="/seller/my-products"
            element={
              <PrivateRoute >
                <MyProducts />
              </PrivateRoute>
            }
          />

          <Route
            path="/wishlist"
            element={
              <PrivateRoute >
                <Wishlist />
              </PrivateRoute>
            }
          />

          <Route
            path="/seller/my-waste-products"
            element={
              <PrivateRoute >
                <MyWasteProducts />
              </PrivateRoute>
            }
          />
          <Route
            path="/cart"
            element={
              <PrivateRoute>
                <Cart />
              </PrivateRoute>
            }
          />


          <Route path="/getStart" element={<GetStart />} />
          <Route path="/about" element={<About />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/our-impact" element={<OurImpact />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/help-desk" element={<HelpDesk />}/>
          <Route path="/faqs" element={<FAQs />}/>
          <Route path="/terms" element={<TermsAndConditions />}/>
          <Route path="/privacy" element={<PrivacyPolicy />}/>


          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/waste/:id" element={<WasteDetail />} />


          <Route path="/auth/login" element={<Login />}></Route>
          <Route path="/auth/register" element={<Register />}></Route>

          <Route path='*' element={<NotFound />}></Route>

        </Routes>
      </main>


      {!hideLayout && <Footer />}
    </>
  );
}



function App() {

  return (

    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}


export default App
