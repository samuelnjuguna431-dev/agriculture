import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';

import Register  from './components/Signup';
import Login from './components/Signin';
import Addproducts from './components/Addproducts';
import Getproducts from './components/Getproducts';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Videos from './components/Videos';
import Makepayments from './components/Makepayment';
const App=()=>{
  return(
    <BrowserRouter>
    {/* Navigation goes here */}
     <Navbar/>
    {/* Routes goes here */}
    <Routes>
     <Route path='/' element={<Getproducts/>}/>
     <Route path="/signup" element={<Register />} />
     <Route path="/signin" element={<Login />} />
     <Route path="/addproducts" element={<Addproducts />} />
     <Route path="/makepayments" element={<Makepayments />} />
     <Route path="/videos" element={<Videos />} />

    </Routes>
    {/* footer goes here */}
    <Footer/>
    </BrowserRouter>
  )
}
export default App