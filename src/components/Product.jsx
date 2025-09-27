import React,{useEffect} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUser } from '../state/reducer/fetchuser';
import "./Product.css";
import { addToCart } from '../state/reducer/cart';

const Product = (props) => {
    const dispatch = useDispatch();
    const cartItems = useSelector(state => state.cart.cart);
    const imageUrl = `http://localhost:5000${props.image}`;

    const { user, loading, error } = useSelector(state => state.user);
    const authToken = localStorage.getItem('token');
    
    useEffect(() => {
      if (authToken && !user) {
        dispatch(fetchUser());
      }
    }, [dispatch, authToken, user]);
    
    
      if (loading) {
        return (
          <div className="profile-loading">
            <div className="spinner"></div>
            <p>Loading your profile...</p>
          </div>
        );
      }
    
      if (error) {
        return (
          <div className="profile-error">
            <p>Error loading profile: {error}</p>
            <button onClick={() => window.location.reload()}>Try Again</button>
          </div>
        );
      }
    // Find current quantity in cart for this product
    const currentItem = cartItems.find(item => item.id === props.id);
    const currentQty = currentItem ? currentItem.qty : 0;

    const handleAddToCart = () => {
        if (currentQty < 5) {
            dispatch(addToCart({
                id: props.id,
                title: props.title,
                price: props.price,
                image: imageUrl,
                qty: 1
            }));
        }

    };


const isAdmin = user?.role === "admin";  
const isAuthenticated = localStorage.getItem('token') !== null
    return (
        <div className='product-container'>
            <div className="product-card">
                <img src={imageUrl} alt={props.title} className="card-image"/> 
                <div className="product-info">
                    <h3 className="product-title">{props.title}</h3>
                    <p className="product-description">
                        {props.description}
                    </p>
                    <span className="product-price">${props.price}</span>
                    <div className="product-actions">
                         {isAdmin && (
                        <div className="dropdown">
                            <button className="action-btn">
                                <i className="fas fa-ellipsis-v"></i>
                            </button>
                            
                            <div className="dropdown-content">
                              
                                    <>
                                        <button className="edit-option" onClick={props.update}>
                                            <i className="fas fa-edit"></i> Edit Product
                                        </button>
                                        <button className="delete-option" onClick={props.Delete}>
                                            <i className="fas fa-trash-alt"></i> Delete Product
                                        </button>
                                    </>
                               
                            </div>
                            
                        </div>
                         )}
                    {isAuthenticated && (
                        <button
                            onClick={handleAddToCart}
                            disabled={currentQty >= 5}
                            className="add-to-cart-btn"
                        >
                            <i className="fas fa-shopping-cart"></i> 
                            {currentQty >= 5 ? 'Max Reached' : 'Add to Cart'}
                        </button>  
                    )
                    }
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Product;