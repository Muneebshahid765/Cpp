// src/components/Search.jsx

import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setSearch } from '../state/reducer/search';
import "./Search.css";

const Search = () => {
    const dispatch = useDispatch();
    
    // Get all products from the store to create suggestions
    const allProducts = useSelector(state => state.fetchitem.data);
    const currentSearch = useSelector(state => state.search.search);
    const currentCategory = useSelector(state => state.category.category);

    // Local state to manage the input field's text
    const [inputValue, setInputValue] = useState('');
    // Local state to hold the filtered suggestions
    const [suggestions, setSuggestions] = useState([]);
    // Local state to control the visibility of the suggestions dropdown
    const [showSuggestions, setShowSuggestions] = useState(false);

    // Clear search when category changes (except when going to "All")
    useEffect(() => {
        if (currentCategory !== "All" && currentSearch) {
            // Check if current search matches any items in the new category
            const matchingItems = allProducts.filter(product => 
                product.category === currentCategory && 
                (product.title.toLowerCase().includes(currentSearch.toLowerCase()) ||
                 product.category.toLowerCase().includes(currentSearch.toLowerCase()))
            );
            
            // If no matching items, clear the search
            if (matchingItems.length === 0) {
                setInputValue('');
                dispatch(setSearch(''));
            }
        }
    }, [currentCategory, currentSearch, allProducts, dispatch]);

    // Sync input value with Redux search state
    useEffect(() => {
        setInputValue(currentSearch);
    }, [currentSearch]);

    // Filter suggestions based on current category
    useEffect(() => {
        const timer = setTimeout(() => {
            if (inputValue && allProducts) {
                let filteredSuggestions;
                
                if (currentCategory === "All") {
                    filteredSuggestions = allProducts.filter(product =>
                        product.title.toLowerCase().includes(inputValue.toLowerCase()) ||
                        product.category.toLowerCase().includes(inputValue.toLowerCase())
                    );
                } else {
                    filteredSuggestions = allProducts.filter(product =>
                        product.category === currentCategory &&
                        (product.title.toLowerCase().includes(inputValue.toLowerCase()) ||
                         product.category.toLowerCase().includes(inputValue.toLowerCase()))
                    );
                }
                
                setSuggestions(filteredSuggestions);
                setShowSuggestions(filteredSuggestions.length > 0);
            } else {
                setShowSuggestions(false);
            }
        }, 300); // 300ms delay

        return () => clearTimeout(timer);
    }, [inputValue, allProducts, currentCategory]);

    const handleInputChange = (e) => {
        setInputValue(e.target.value);
    };

    // This function runs when the user clicks on a suggestion
    const handleSuggestionClick = (product) => {
        const displayText = `${product.title} (${product.category})`;
        setInputValue(displayText); // Put the full title and category in the search bar
        dispatch(setSearch(product.title)); // Update the global search state with just the title
        setShowSuggestions(false); // Hide the suggestions
    };

    // This function runs when the user clicks the search button or presses Enter
    const handleSearch = () => {
        // Extract just the title if the input contains category in parentheses
        const searchValue = inputValue.includes('(') 
            ? inputValue.split('(')[0].trim()
            : inputValue;
        dispatch(setSearch(searchValue)); // Search for the title part
        setShowSuggestions(false);
    };
    
    // Handle "Enter" key press
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    // Clear search function
    const handleClearSearch = () => {
        setInputValue('');
        dispatch(setSearch(''));
        setShowSuggestions(false);
    };

    return (
        <div className='nav-search'>
            <div className="search-wrapper">
                <div className="search-container">
                    <input
                        type="text"
                        placeholder={`Search in ${currentCategory === "All" ? "all categories" : currentCategory}...`}
                        value={inputValue}
                        onChange={handleInputChange}
                        onKeyPress={handleKeyPress}
                    />
                    {inputValue && (
                        <button type="button" onClick={handleClearSearch} className="clear-button">
                            <i className="fas fa-times"></i>
                        </button>
                    )}
                    <button type="button" onClick={handleSearch} id='search-button'>
                        <i className="fas fa-search"></i>
                    </button>
                </div>

                {/* Suggestions Dropdown */}
                {showSuggestions && suggestions.length > 0 && (
                    <ul className="search-suggestions">
                        {suggestions.map(product => (
                            <li key={product._id} onClick={() => handleSuggestionClick(product)}>
                                <span className="suggestion-title">{product.title}</span>
                                <span className="suggestion-category">{product.category}</span>
                            </li>
                        ))}
                    </ul>
                )}
                
                {/* Show message when no suggestions found */}
                {showSuggestions && suggestions.length === 0 && inputValue && (
                    <div className="no-suggestions">
                        No products found in {currentCategory === "All" ? "any category" : currentCategory}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Search;