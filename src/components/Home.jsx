import React from 'react'
import shoppingImage from '../assets/shopping image.jpg';
import electronics from '../assets/electronics.jpg';
import accessories from '../assets/accessories.jpg'
import fashion from '../assets/fashion.jpg'

import './home.css'
function Home() {
  return (
    <>
    <div id="maindiv">
        <img src={shoppingImage} alt="Shopping" id="shopimg" />
        <div id="textdiv">
        <h1 id="shophead">Shop Smart,<br></br>Live Better!</h1>
        <p id="ptext">Discover the best products <br></br> at unbeatable prices.</p>
        <button id="shopbtn">Shop Now →</button>
        </div>
    </div>
    <div>
      <h1 id="oc"><u>Our Categories</u></h1>
    <div id="tcards">
    
      <div className='carddiv'>
        <img src={electronics} alt="" className='proimg'/>
        <h2>Electonics</h2>
      </div>
      <div className='carddiv'>
        <img src={accessories} alt="" className='proimg'/>
        <h2>Accessories</h2>
      </div>
      <div className='carddiv'>
        <img src={fashion} alt="" className='proimg'/>
        <h2>Fashion</h2>
      </div>
    </div>
    </div>
    </>
  )
}

export default Home
