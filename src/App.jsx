
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Products from './components/Products'
import Errorpage from './components/Errorpage'
import Footer from './components/Footer'
import DisplayProducts from './components/DisplayProducts'
import { useEffect, useState } from 'react'
import Cart from './components/Cart'
import FallBack from './components/FallBack'
import {ErrorBoundary} from 'react-error-boundary'
function App() {
  const [cart,setCart]=useState(()=>{
    return JSON.parse(localStorage.getItem('cart'))||[];
  });
  useEffect(()=>{
    localStorage.setItem('cart',JSON.stringify(cart));
  },[cart])

  return (
    <>
      <BrowserRouter>
      <Navbar cart={cart}/>
      <Routes>
        <Route path='/home' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/products' element={<Products/>}>
        <Route index element={<ErrorBoundary fallback={<FallBack/>}><DisplayProducts cart={cart} setCart={setCart}/></ErrorBoundary>}/>
        <Route path=':categoryname' element={<ErrorBoundary fallback={<FallBack/>}><DisplayProducts cart={cart} setCart={setCart}/></ErrorBoundary>}/>
        
        </Route>
        <Route path='/products/cart' element={<Cart cart={cart} setCart={setCart}/>}/>
        <Route path='*' element={<Errorpage/>}/>
        <Route path='/' element={<Home/>}/>
      </Routes>
      <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App
