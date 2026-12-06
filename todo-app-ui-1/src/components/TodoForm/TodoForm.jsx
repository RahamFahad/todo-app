import styles from './TodoForm.module.css'

function TodoForm() {
  return (
    <form className={styles.form}>
      <h2 className={styles.heading}>Add New Task</h2>
      
      <div className={styles.inputGroup}>
        <label className={styles.label}>Task Title</label>
        <input 
          type="text" 
          placeholder="Enter todo title..." 
          className={styles.input} 
        />
      </div>

      <div className={styles.inputGroup}>
        <label className={styles.label}>Description</label>
        <textarea 
          placeholder="Enter task details..." 
          className={styles.textarea}
          rows="3"
        ></textarea>
      </div>

      <div className={styles.row}>
        <div className={styles.inputGroup}>
          <label className={styles.label}>Priority</label>
          <select className={styles.select}>
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
        </div>

        <button type="button" className={styles.addBtn}>
          Add Todo
        </button>
      </div>
    </form>
  )
}

export default TodoForm