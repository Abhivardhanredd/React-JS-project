import React, { useState } from 'react'
import './navbar.css'
import {Link,useNavigate} from 'react-router-dom'

function Navbar({cart}) {
  const navigate=useNavigate();
  function search(){
    let s=document.getElementById("box").value
    navigate(`/products?search=${s}`)
  }
  return (
    <>
    <nav id='n'>
        <ul id='ul'>
            <li><Link to="/home" className='p'>HOME</Link></li>
            <li><Link to="/about" className='p'>ABOUT</Link></li>
            <li><Link to="/contact" className='p'>CONTACT</Link></li>
            <li><Link to="/products" className='p'>PRODUCTS</Link></li>
            <li><Link to="/products/cart" className='p'><span id='cartlogo'>🛒 {cart.length}</span> </Link></li>
            <li><input type="text" placeholder='Search the product' id='box'/></li>
            <li><button onClick={search}>SEARCH</button></li>
            
        </ul>
    </nav>
    </>
  )
}

export default Navbar
