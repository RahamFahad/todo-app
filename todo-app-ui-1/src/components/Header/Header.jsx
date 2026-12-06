import styles from "./Header.module.css"

function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>My Todo App</h1>
      <p className={styles.subtitle}>Organize your daily tasks easily</p>
    </header>
  )
}

export default Header