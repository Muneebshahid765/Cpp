import React from 'react'
import Cartitem from './Cartitem'
import { useSelector } from 'react-redux'
import {loadStripe} from '@stripe/stripe-js'
import "./Cart.css"

const Cart = () => {

  const cartItems = useSelector((state) => state.cart.cart)
 

  const totalItems = cartItems.reduce((sum,item)=> sum+item.qty,0)
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0)

 
const makePayment = async () => {

  const stripe = await loadStripe('pk_test_51R9MOyE8zZBhB3txRGFFI5oUbGO1tpV9gDRJMcCzxImPZ1A0qsOr0zJEMQtw2IWQ9JmhjjC3iXXosAwb64iSjIEh00rQ7jHhCL',{locale: '/en' });
  
  try {
    const body = {
      product: cartItems  
    };
    
    const response = await fetch('http://localhost:5000/payment/stripe-check', {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    });
    
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    
    const session = await response.json();
    const result = await stripe.redirectToCheckout({
      sessionId: session.id
    });
    
    if (result.error) {
      console.log(result.error);
    }
  } catch (error) {
    console.error('Payment error:', error);
  }
}

  return (
    <>
      {localStorage.getItem('token') && (
        <>
      <input type="checkbox" id="cart-toggle" className="cart-toggle-checkbox"/>
     
      <label htmlFor="cart-toggle" className = {`open-cart-btn  ${totalItems > 0 ? "bounce-icon" : ""}`} >
        <i className="fas fa-shopping-cart"></i>
        {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
      </label>
      </>
)}

      
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>Your Cart</h2>
          <label htmlFor="cart-toggle" className="close-btn">×</label>
        </div>
         
        <div className="cart-items">
          {cartItems.length > 0 ?cartItems.map((item) => (
            <Cartitem 
              key={item.id} 
              id={item.id} 
              title={item.title} 
              price={item.price} 
              image={item.image} 
              qty={item.qty}
            />
          )):<h2>No item in the cart</h2>}
        </div>
        
        <div className="sidebar-footer">
          <div className="cart-total">
            <span>Total ({totalItems} items)</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <button className="buy-btn" onClick={makePayment}  disabled={totalItems <= 0}>{totalItems <= 0 ?"Select to Buy":"Proceed to Buy" }</button>
        </div>
      </aside>

      <label htmlFor="cart-toggle" className="overlay"></label>
    </>
  )
}

export default Cart