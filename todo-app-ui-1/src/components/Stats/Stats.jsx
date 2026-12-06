import styles from './Stats.module.css'

function Stats() {
  return (
    <div className={styles.statsContainer}>
      <div className={styles.statBox}>
        <span className={styles.number}>4</span>
        <span className={styles.label}>Total Tasks</span>
      </div>
      <div className={styles.statBox}>
        <span className={styles.number}>3</span>
        <span className={styles.label}>Active</span>
      </div>
      <div className={styles.statBox}>
        <span className={styles.number}>1</span>
        <span className={styles.label}>Completed</span>
      </div>
    </div>
  )
}

export default Stats