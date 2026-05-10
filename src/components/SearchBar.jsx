import React from 'react'

function SearchBar({searchQuery, setSearchQuery}) {
  return (
    <>
      <input type="text" 
      className="search-input"
      placeholder="Search projects..." 
      value={searchQuery} 
      onChange={(e) => setSearchQuery(e.target.value)} />
    </>
  )
}

export default SearchBar