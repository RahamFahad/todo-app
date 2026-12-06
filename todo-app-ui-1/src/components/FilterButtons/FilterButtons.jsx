import styles from './FilterButtons.module.css'

function FilterButtons() {
  return (
    <div className={styles.filterContainer}>
      <button className={`${styles.filterBtn} ${styles.active}`}>All</button>
      <button className={styles.filterBtn}>Active</button>
      <button className={styles.filterBtn}>Completed</button>
    </div>
  )
}

export default FilterButtons