import styles from './SearchBar.module.css'

function SearchBar() {
  return (
    <div className={styles.searchContainer}>
      <input 
        type="text" 
        placeholder="Search tasks by title..." 
        className={styles.searchInput} 
      />
    </div>
  )
}

export default SearchBar