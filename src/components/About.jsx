import React from 'react'
import './about.css'
function About() {
  return (
    <div id="aboutdiv">
      <h1 id='abus'><u>About Us</u></h1>
      <h2 className='headabout'>Welcome to ShopEasy!</h2>
      <p className='paraabout'>ShopEasy is your one-stop destination for online shopping. Our goal is to make shopping simple, convenient, and enjoyable for everyone. We offer a wide range of products, including electronics, fashion, accessories, and home essentials, all in one place.</p>
       <p className='paraabout'>We believe in providing quality products at affordable prices with a smooth and secure shopping experience.</p>
       <h2 className='headabout'>Our Mission</h2>   
       <p className='paraabout'>Our mission is to make online shopping easy and accessible for everyone by offering quality products, affordable prices, and excellent customer service.</p>
       <h2 className='headabout'>Our Vision</h2>
       <p className='paraabout'>Our vision is to become a trusted online shopping platform where customers can find everything they need with just a few clicks.</p>
       <h2 className='headabout'>Why Choose ShopEasy?</h2>
       <ul id="ulabout">
        <li><b>Quality Products:</b> We focus on providing quality products.</li>
        <li><b>Affordable Prices:</b> Shop your favourite products at reasonable prices.</li>
        <li><b>Fast Delivery:</b> Get your orders delivered to your doorstep.</li>
        <li><b>Secure Shopping:</b> Enjoy a safe and secure shopping experience.</li>
        <li><b>Customer Support:</b> We are always ready to help our customers.</li>
       </ul>
       <h2 className='headabout'>Our Promise</h2>
       <p className='paraabout'>At ShopEasy, customer satisfaction is our top priority. We make every effort to provide a better shopping experience.</p>
    </div>
  )
}

export default About
