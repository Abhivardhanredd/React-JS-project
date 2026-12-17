import React from 'react'
import { Link, Outlet } from 'react-router-dom'
// import electronics from "./data.js"
import "./products.css"
function Products() {
  console.log()
  return (
    <div >
      <div id="prodiv">
      <ul id="catul">
       <li ><Link to="electronicss" className='cata'>Electronics</Link></li> 
        <li><Link to="accessoriess" className='cata'>Accessories</Link></li>
        <li><Link to="fashions" className='cata'>Fashion</Link></li>
      </ul>
      </div>
      <Outlet/>
    </div>
  )
}

export default Products
