import React from 'react';

const SearchBar = ({ onSearch }) => {
    const handleChange = (e) => {
        onSearch(e.target.value);
    };
    return (
        <div className="search-container">
            <input
                type="text"
                placeholder="Buscar pelicula..."
                onChange={handleChange}
                style={{padding: '10px', width: '300px', marginRight: '10px'}}
            />
        </div>
    )
}
export default SearchBar;