import React from 'react'
import styles from '../styles/searchBar.module.css'

function SearchBar({searchQuery, setSearchQuery}) {
  
  return (
    <>
      <input type="text" 
      className={styles.searchInput}
      placeholder="Search projects..." 
      value={searchQuery} 
      onChange={(e) => setSearchQuery(e.target.value)} />
    </>
  )
}

export default SearchBar