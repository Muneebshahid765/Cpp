import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { additem, resetSignupState } from '../state/reducer/additem';
import { useNavigate } from 'react-router-dom';
import "./Upload.css";

const Upload = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    category: ""
  });
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, isSuccess, isError, error } = useSelector(state => state.additem);

  // List of all e-commerce categories
  const categories = [
    "Electronics",
    "Fashion & Apparel",
    "Home & Kitchen",
    "Beauty & Personal Care",
    "Health & Wellness",
    "Toys & Games",
    "Sports & Outdoors",
    "Automotive",
    "Books & Stationery",
    "Groceries & Gourmet Food",
    "Digital Products",
    "Pet Supplies",
    "Baby Products",
    "Industrial & Scientific",
    "Handmade & Crafts"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!file) {
      setFileError("Please select an image file");
      return;
    }

    const formDataToSend = new FormData();
    formDataToSend.append('title', formData.title);
    formDataToSend.append('description', formData.description);
    formDataToSend.append('price', formData.price);
    formDataToSend.append('category', formData.category);
    formDataToSend.append('image', file); // Field name must match backend
    
    dispatch(additem(formDataToSend));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (!selectedFile.type.startsWith('image/')) {
        setFileError("Please select an image file");
      } else if (selectedFile.size > 5 * 1024 * 1024) {
        setFileError("File size must be less than 5MB");
      } else {
        setFile(selectedFile);
        setFileError("");
      }
    }
  };

  useEffect(() => {
    if (isSuccess) {
      navigate('/product');
      dispatch(resetSignupState());
    }
  }, [isSuccess, navigate, dispatch]);

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h2 className="form-title">Add New Product</h2>
      
      <div className="form-group">
        <label htmlFor="title">Product Title</label>
        <input 
          type="text" 
          id="title" 
          name="title"  
          value={formData.title} 
          onChange={handleChange} 
          required 
          minLength="8"
          placeholder="Enter product title (min 8 chars)"
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea 
          id="description" 
          name="description" 
          value={formData.description} 
          onChange={handleChange} 
          required 
          minLength="15"
          placeholder="Enter product description (min 15 chars)"
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="price">Price ($)</label>
        <input 
          type="number" 
          id="price" 
          name="price" 
          value={formData.price} 
          onChange={handleChange} 
          required 
          placeholder="0.00" 
          min="0" 
          step="0.01"
        />
      </div>

      <div className="form-group" >
        <label htmlFor="category">Category</label>
        <select
        className='form-category'
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select a category</option>
          {categories.map((category, index) => (
            <option key={index} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>
      
      <div className="form-group file-upload">
        <label>Product Image</label>
        <label className="file-upload-label">
          <div>📷</div>
          <span>Click to upload image (max 5MB)</span>
          <input 
            type="file" 
            name="image" 
            accept="image/*" 
            onChange={handleFileChange} 
            required
          />
        </label>
        {fileError && <p className="error-message">{fileError}</p>}
      </div>
      
      <button 
        type="submit" 
        className="submit-btn" 
        disabled={isLoading}
      >
        {isLoading ? 'Adding...' : 'Add Item'}
      </button>
      {isError && <p className="error-message">{error || 'Error occurred during upload'}</p>}
    </form>
  );
};

export default Upload;