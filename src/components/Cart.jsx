import React from 'react'
import './cart.css'
function Cart({cart,setCart}) {
   function remove(id) {
  setCart((prevCart) => prevCart.filter((item) => item.id !== id));
}
function changeQuantity(id, amount) {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.id !== id) return item;

        const quantity = Math.max(1, (item.quantity || 1) + amount);
        return { ...item, quantity };
      })
    );
  }
  function buy(){
    alert("payment successful")
  }
  let grandTotal = cart.reduce((total,x)=>
    total + (Number(x.price) * (Number(x.quantity) || 1)),0
);
function payment() {
    alert("🎉 Payment Successful! Thank you for shopping with us.");

    setCart([]);
}
  return (
    <>
    <div id='orgdiv'>
      {cart.map((x)=>{
          const quantity = x.quantity || 1;
        const totalPrice = x.price * quantity;
        return(
          
            <div id='cartdiv' key={x.id}> 
                <img src={x.image} alt="" id='cartimg' />
                <h2>{x.name}</h2>
                <h3>{x.category}</h3>
                <p>{x.inStock}</p>
                <p>{x.description}</p>
                <h2><b>PRICE: <span id='cost'>₹{totalPrice}</span></b></h2>
                <div>
              <button onClick={() => changeQuantity(x.id, -1)}>-</button>
              <span> {quantity} </span>
              <button onClick={() => changeQuantity(x.id, 1)}>+</button>
            </div>
            <button id='btnrem' onClick={()=>{buy()}}>Buy Now →</button>
                <button id='btnrem' onClick={()=>{remove(x.id)}}>Remove</button>
            </div>
            
              );
      })}
      <div className="cart-total">
            <h2>Grand Total:<span id='cost'>  ₹ {grandTotal}</span> </h2>

          <button
    className="checkout-btn"
    onClick={payment}
    disabled={cart.length === 0}
>
    Proceed to Payment
</button>
          </div>
    </div>
  </>
  );
}

export default Cart
