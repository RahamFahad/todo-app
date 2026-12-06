import styles from './TodoCard.module.css'

function TodoCard({ title, description, priority, isCompleted }) {
  return (
    <div className={`${styles.card} ${isCompleted ? styles.completedCard : ''}`}>
      <div className={styles.cardHeader}>
        <h3 className={`${styles.title} ${isCompleted ? styles.completedText : ''}`}>
          {title}
        </h3>
        <span className={`${styles.badge} ${styles[priority]}`}>
          {priority}
        </span>
      </div>
      
      <p className={styles.description}>{description}</p>
      
      <div className={styles.actions}>
        <button className={styles.completeBtn}>
          {isCompleted ? 'Completed' : 'Complete'}
        </button>
        <button className={styles.editBtn}>Edit</button>
        <button className={styles.deleteBtn}>Delete</button>
      </div>
    </div>
  )
}

export default TodoCard