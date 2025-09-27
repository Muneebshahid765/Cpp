import React from 'react'
import "./Cartitem.css"
import { useDispatch } from 'react-redux'
import { removeCart,incrementQty,decrementQty } from '../state/reducer/cart';

const Cartitem = ({id ,title, price, image, qty }) => {
 const dispatch =useDispatch();

  const handleRemove = (e) => {
    e.preventDefault();
    dispatch(removeCart({id,image,title,price,qty}));
  };
 
  return (
    <div className="cart-item">
      <img src={image} alt={title} />
      <div className="item-info">
        <span className="item-name">{title}</span>
        <span className="item-price">${price}</span>
        <div className="quantity-controls">
          <button className="quantity-btn" onClick={()=> qty > 1 ? dispatch(decrementQty({id})):0}>-</button>
          <span className="quantity-value">{qty}</span>
          <button className="quantity-btn" onClick={()=> qty >=5 ? "You select the 5 item ":dispatch(incrementQty({id}))}>+</button>
        </div>
      </div>
      <button onClick={handleRemove}
       className="delete-btn" title="Remove item">×</button>
    </div>
  )
}

export default Cartitem