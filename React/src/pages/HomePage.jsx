import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useTodoStore } from '../store/todoStore'
import { TodoForm, TodoList, FilterBar, ErrorMessage } from '../components'

export function HomePage() {
  const loadTodos = useTodoStore((state) => state.loadTodos)
  const loading = useTodoStore((state) => state.loading)

  useEffect(() => {
    loadTodos()
  }, [loadTodos])

  return (
    <motion.div
      className="flex flex-col gap-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      <ErrorMessage />
      <TodoForm />
      {loading ? (
        <p className="text-slate-500 dark:text-slate-400 text-center py-4">Загрузка...</p>
      ) : (
        <>
          <FilterBar />
          <TodoList />
        </>
      )}
    </motion.div>
  )
}
