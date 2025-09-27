import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { fetchitem } from '../state/reducer/fetchitem';
import { updateitem } from '../state/reducer/update';
import { deleteitem } from '../state/reducer/delete';
import Product from './Product';
import "./Update.css";

const Update = () => {
    const dispatch = useDispatch();
    const { data, isLoading, isError } = useSelector(state => state.fetchitem);
    const { isLoading: isUpdating, isSuccess: updateSuccess } = useSelector(state => state.updateitem);
    const { isLoading: isDeleting, isSuccess: deleteSuccess } = useSelector(state => state.deleteitem);
    const category = useSelector(state => state.category.category);
    const search = useSelector(state => state.search.search);

    const [showModal, setShowModal] = useState(false);
    const [currentItem, setCurrentItem] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        category: '',
        imageFile: null,
    });

    useEffect(() => {
        dispatch(fetchitem());
    }, [dispatch]);

    // Re-fetch items when update is successful
    useEffect(() => {
        if (updateSuccess) {
            dispatch(fetchitem());
        }
    }, [updateSuccess, dispatch]);

    // Re-fetch items when delete is successful
    useEffect(() => {
        if (deleteSuccess) {
            dispatch(fetchitem());
        }
    }, [deleteSuccess, dispatch]);

    const handleEditClick = (item) => {
        setCurrentItem(item);
        setFormData({
            title: item.title,
            description: item.description,
            price: item.price,
            category: item.category,
            imageFile: null,
        });
        setShowModal(true);
    };

    const handleFormChange = (e) => {
        const { name, value, type, files } = e.target;
        if (type === 'file') {
            setFormData({ ...formData, imageFile: files[0] });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const dataToSubmit = new FormData();
        dataToSubmit.append('title', formData.title);
        dataToSubmit.append('description', formData.description);
        dataToSubmit.append('price', formData.price);
        dataToSubmit.append('category', formData.category);

        if (formData.imageFile) {
            dataToSubmit.append('image', formData.imageFile);
        }

        try {
            await dispatch(updateitem({ id: currentItem._id, formData: dataToSubmit })).unwrap();
            
            setShowModal(false);
            setCurrentItem(null);
            setFormData({
                title: '',
                description: '',
                price: '',
                category: '',
                imageFile: null,
            });
        } catch (error) {
            console.error('Error updating item:', error);
        }
    };

    const Delete = async (id) => {
        try {
            await dispatch(deleteitem(id)).unwrap();
        } catch (error) {
            console.error('Error deleting item:', error);
        }
    };

    // Filter function to handle both category and search
    const getFilteredItems = () => {
        if (!data || data.length === 0) return [];
        
        return data.filter((item) => {
            // Handle category filtering
            const categoryMatch = category === "All" || category === item.category;
            
            // Handle search filtering (only if search term exists)
            const searchMatch = !search || search.trim() === '' || 
               ( item.title.toLowerCase().includes(search.toLowerCase())|| item.category.toLowerCase().includes(search.toLowerCase()));
        
            return categoryMatch && searchMatch;
        });
    };

    const filteredItems = getFilteredItems();

    if (isLoading) return <div className="loading-state">Loading...</div>;
    if (isError) return <div className="error-state">Error fetching items</div>;
    
    // Show different messages based on the filtering state
    const getEmptyStateMessage = () => {
        if (!data || data.length === 0) return "No items found";
        
        if (search && category !== "All") {
            return `No items found for "${search}" in ${category} category`;
        } else if (search) {
            return `No items found for "${search}"`;
        } else if (category !== "All") {
            return `No items found in ${category} category`;
        }
        
        return "No items found";
    };

    return (
        <>
            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <form onSubmit={handleSubmit}>
                            <h2>Edit Product</h2>
                            <div className="form-group">
                                <label htmlFor="title">Product Title</label>
                                <input 
                                    type="text" 
                                    id="title" 
                                    name="title" 
                                    className="form-control" 
                                    value={formData.title} 
                                    onChange={handleFormChange} 
                                    required
                                />
                            </div>
                            
                            <div className="form-group">
                                <label htmlFor="description">Description</label>
                                <textarea 
                                    id="description" 
                                    name="description" 
                                    className="form-control" 
                                    value={formData.description} 
                                    onChange={handleFormChange} 
                                    required
                                ></textarea>
                            </div>
                            
                            <div className="form-group">
                                <label htmlFor="price">Price ($)</label>
                                <input 
                                    type="number" 
                                    id="price" 
                                    name="price" 
                                    className="form-control" 
                                    step="0.01" 
                                    value={formData.price} 
                                    onChange={handleFormChange} 
                                    required
                                />
                            </div>
                            
                            <div className="form-group">
                                <label htmlFor="category">Category</label>
                                <input 
                                    type="text" 
                                    id="category" 
                                    name="category" 
                                    className="form-control" 
                                    value={formData.category} 
                                    onChange={handleFormChange} 
                                    required
                                />
                            </div>
                            
                            <div className="form-group">
                                <label>Product Image</label>
                                {currentItem && (
                                    <div className="image-preview">
                                        <img src={`http://localhost:5000${currentItem.image}`} alt="Current"/>
                                        <span>Current Image</span>
                                    </div>
                                )}
                                <label htmlFor="imageFile">Upload New Image (Optional)</label>
                                <input 
                                    type="file" 
                                    id="imageFile" 
                                    name="imageFile" 
                                    className="form-control" 
                                    accept="image/*" 
                                    onChange={handleFormChange}
                                />
                            </div>
                            
                            <div className="form-footer">
                                <button 
                                    type="button" 
                                    className="btn btn-secondary" 
                                    onClick={() => setShowModal(false)}
                                    disabled={isUpdating}
                                >
                                    Cancel
                                </button>
                                <button 
                                    type="submit" 
                                    className="btn btn-primary"
                                    disabled={isUpdating}
                                >
                                    {isUpdating ? 'Saving...' : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Show current filter status if any filters are active */}
            {(category !== "All" || search) && (
                <div className="filter-status-header">
                    <div className="filter-info">
                        <h3>
                            Showing {filteredItems.length} item{filteredItems.length !== 1 ? 's' : ''}
                            {category !== "All" && (
                                <span> in <strong>{category}</strong></span>
                            )}
                            {search && (
                                <span> for <strong>"{search}"</strong></span>
                            )}
                        </h3>
                    </div>
                </div>
            )}

            <div className='item-container'>
                {filteredItems.length > 0 ? (
                    filteredItems.map((item) => (
                        <Product  
                            key={item._id}
                            id={item._id} 
                            title={item.title} 
                            description={item.description} 
                            price={item.price} 
                            image={item.image}
                            update={() => handleEditClick(item)} 
                            Delete={() => Delete(item._id)}
                            isDeleting={isDeleting}
                        />
                    ))
                ) : (
                    <div className="empty-state-message">
                        <h3>{getEmptyStateMessage()}</h3>
                        {(search || category !== "All") && (
                            <p>Try adjusting your search or category filters.</p>
                        )}
                    </div>
                )}
            </div>
        </>
    );
};

export default Update;