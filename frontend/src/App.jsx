import {BrowserRouter,Routes,Route} from 'react-router-dom';
import { useState } from 'react'
import './App.css'


import Navbar from './includes/navbar.jsx'
import Footer from './includes/footer.jsx';

//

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
import GetStart from './pages/Getstart/getStart.jsx';

import ScrollToTop from './components/ScrollToTop.jsx';

import Login from './pages/auth/login/login.jsx';
import Register from './pages/auth/register/register.jsx';
import NotFound from './notFound.jsx';

function App() {

  return (

    <BrowserRouter>
      <Navbar/>

      {/* // Automatically scroll to the top whenever the route changes. */}
      <ScrollToTop/>


      <main className='flex-1 min-h-[443px] mt-20'>
      <Routes> 
        <Route path="/" element={<Home/>}></Route>
         <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/waste-marketplace" element={<WasteMarketplace />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/add-waste-feed" element={<AddWasteFeed />} />
          <Route path="/seller" element={<Seller />} />
          <Route path="/getStart" element={<GetStart/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/product/:id" element={<ProductDetail/>}/>
          <Route path="/product/waste/:id" element={<WasteDetail/>}/>
          
    

        <Route path="/auth/login" element={<Login/>}></Route>
        <Route path="/auth/register" element={<Register/>}></Route>

        <Route path='*' element={<NotFound/>}></Route>

      </Routes>
      </main>

      <Footer/>
    </BrowserRouter>
  )
}


export default App
