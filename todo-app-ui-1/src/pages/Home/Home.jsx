import Header from '../../components/Header/Header'
import Stats from '../../components/Stats/Stats'
import TodoForm from '../../components/TodoForm/TodoForm'
import SearchBar from '../../components/SearchBar/SearchBar'
import FilterButtons from '../../components/FilterButtons/FilterButtons'
import TodoCard from '../../components/TodoCard/TodoCard'
import styles from './Home.module.css'

function Home() {
  const dummyTodos = [
    {
      id: 1,
      title: 'Complete React Assignment',
      description: 'Build the Todo App UI using Vite and CSS Modules without any hooks.',
      priority: 'high',
      isCompleted: false
    },
    {
      id: 2,
      title: 'Buy Groceries',
      description: 'Get milk, bread, eggs, and fruits from the supermarket.',
      priority: 'medium',
      isCompleted: false
    },
    {
      id: 3,
      title: 'Morning Workout',
      description: '30 minutes of running and stretching exercises.',
      priority: 'low',
      isCompleted: true
    },
    {
      id: 4,
      title: 'Read a Book',
      description: 'Read 20 pages of Clean Code before going to sleep.',
      priority: 'low',
      isCompleted: false
    }
  ]

  return (
    <div className={styles.container}>
      <Header />
      <Stats />
      <TodoForm />
      <SearchBar />
      <FilterButtons />
      
      <div className={styles.todoList}>
        {dummyTodos.map((todo) => (
          <TodoCard 
            key={todo.id}
            title={todo.title}
            description={todo.description}
            priority={todo.priority}
            isCompleted={todo.isCompleted}
          />
        ))}
      </div>
    </div>
  )
}

export default Home