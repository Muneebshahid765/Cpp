import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import "./category.css"
import { setCategory } from '../state/reducer/category';
import { setSearch } from '../state/reducer/search';

const Category = () => {
    const dispatch = useDispatch();
    const [categories, setCategories] = useState([]);
    
    const { data, isLoading, isSuccess } = useSelector(state => state.fetchitem);
    const selectedCategory = useSelector(state => state.category.category);
    const currentSearch = useSelector(state => state.search.search);
    
    const listofCategory = () => {
        if (data && data.length > 0) {
            const uniqueCategory = [...new Set(data.map(food => food.category))];
            setCategories(uniqueCategory);
        }
    }
    
    useEffect(() => {
        if (isSuccess && data) {
            listofCategory();
        }
    }, [isSuccess, data]);
    
    // Handle category selection
    const handleCategorySelect = (categoryName) => {
        dispatch(setCategory(categoryName));
        
        // If there's an active search and we're not going to "All"
        if (currentSearch && categoryName !== "All") {
            // Check if the current search matches any items in the new category
            const matchingItems = data.filter(product => 
                product.category === categoryName && 

                (product.title.toLowerCase().includes(currentSearch.toLowerCase())||product.category.toLowerCase().includes(currentSearch.toLowerCase()))
            );
            
            // If no matching items, clear the search
            if (matchingItems.length === 0) {
                dispatch(setSearch(''));
            }
        }
    };
    
    if (isLoading) {
        return <div>Loading categories...</div>;
    }
    
    if (!data || data.length === 0) {
        return <div>No categories available</div>;
    }
    
    return (
        <div>
            <main className="category-container">
                <header className="page-header">
                    <h1>All Product Categories</h1>
                    <p>Find what you're looking for by browsing our organized categories below.</p>
                </header>
                
                <section className="category-section">
                    <div className="category-grid">
                        <button
                            className={`category-card ${selectedCategory === "All" ? "active" : ""}`}
                            onClick={() => handleCategorySelect("All")}
                        >
                            <h3>All</h3>
                            <span className="item-count">
                                {data.length} items
                            </span>
                        </button>
                        
                        {categories.map((category, index) => {
                            const itemCount = data.filter(item => item.category === category).length;
                            return (
                                <button
                                    className={`category-card ${selectedCategory === category ? "active" : ""}`}
                                    key={index}
                                    onClick={() => handleCategorySelect(category)}
                                >
                                    <h3>{category}</h3>
                                    <span className="item-count">
                                        {itemCount} items
                                    </span>
                                </button>
                            )
                        })}
                    </div>
                </section>
                
                {/* Show current filter status */}
                {(selectedCategory !== "All" || currentSearch) && (
                    <div className="filter-status">
                        <p>
                            {selectedCategory !== "All" && (
                                <span>Category: <strong>{selectedCategory}</strong></span>
                            )}
                            {selectedCategory !== "All" && currentSearch && " | "}
                            {currentSearch && (
                                <span>Search: <strong>"{currentSearch}"</strong></span>
                            )}
                        </p>
                        <button 
                            onClick={() => {
                                dispatch(setCategory("All"));
                                dispatch(setSearch(''));
                            }}
                            className="clear-filters-btn"
                        >
                            Clear All Filters
                        </button>
                    </div>
                )}
            </main>
        </div>
    )
}

export default Category