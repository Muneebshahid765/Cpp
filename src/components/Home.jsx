import React,{useEffect} from 'react'
import {Link} from "react-router-dom"
// import  ProfilePage from './ProfilePage'
import { useSelector,useDispatch} from 'react-redux'
import { fetchUser } from '../state/reducer/fetchuser'
import "./Home.css"

const Home = () => {
   
  const dispatch = useDispatch();
  // const navigate = useNavigate();
const { user, loading} = useSelector(state => state.user);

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

  // if (error) {
  //   return (
  //     <div className="profile-error">
  //       <p>Error loading profile: {error}</p>
  //       <button onClick={() => window.location.reload()}>Try Again</button>
  //     </div>
  //   );
  // }


  return (
    
    <div className='home-body'>
      <section className="hero">
        <div className="hero-content">
          {/* <ProfilePage/> */}

        {authToken && user ? (
            <>
              <h1>Welcome {user.name} in E-Shop</h1>
              <p>Discover amazing products at unbeatable prices</p>
            </>
          ) : (
            <>
              <h1>Welcome to E-Shop</h1>
              <p>Discover amazing products at unbeatable prices</p>
              <Link to="/login" className="cta-button">Shop Now</Link>
              <Link to="/sign" className="cta-button">Get Started Free</Link>
            </>
          )}
        </div>
      </section>

      <section className="featured">
        <h2 className="section-title">Featured Products</h2>
        <div className="products-grid">
          <div className="product-card">
            <div 
              className="product-image" 
              style={{backgroundImage: "url('https://images.unsplash.com/photo-1546868871-7041f2a55e12')"}}
            ></div>
            <div className="product-info">
              <h3 className="product-title">Wireless Headphones</h3>
              <p className="product-price">$99.99</p>
            </div>
          </div>
          <div className="product-card">
            <div 
              className="product-image" 
              style={{backgroundImage: "url('https://images.unsplash.com/photo-1517336714731-489689fd1ca8')"}}
            ></div>
            <div className="product-info">
              <h3 className="product-title">Premium Laptop</h3>
              <p className="product-price">$1299.99</p>
            </div>
          </div>
          <div className="product-card">
            <div 
              className="product-image" 
              style={{backgroundImage: "url('https://images.unsplash.com/photo-1523275335684-37898b6baf30')"}}
            ></div>
            <div className="product-info">
              <h3 className="product-title">Smart Watch</h3>
              <p className="product-price">$249.99</p>
            </div>
          </div>
        </div>
      </section>

      <section className="categories">
        <h2 className="section-title">Shop by Category</h2>
        <div className="categories-grid">
          <div className="categories-card">
            <div className="category-icon">
              <i className="fas fa-laptop"></i>
            </div>
            <h3>Electronics</h3>
          </div>
          <div className="categories-card">
            <div className="category-icon">
              <i className="fas fa-tshirt"></i>
            </div>
            <h3>Fashion</h3>
          </div>
          <div className="categories-card">
            <div className="category-icon">
              <i className="fas fa-home"></i>
            </div>
            <h3>Home & Garden</h3>
          </div>
          <div className="categories-card">
            <div className="category-icon">
              <i className="fas fa-book"></i>
            </div>
            <h3>Books</h3>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home