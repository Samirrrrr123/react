import { useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useTodoStore } from '../store/todoStore'
import { TodoItem } from './TodoItem'

export function TodoList() {
  const todos = useTodoStore((state) => state.todos)
  const filter = useTodoStore((state) => state.filter)

  const filteredTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.completed)
    if (filter === 'completed') return todos.filter((t) => t.completed)
    return todos
  }, [todos, filter])

  if (todos.length === 0) {
    return (
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-slate-500 dark:text-slate-400 text-center py-8"
      >
        Список пуст. Добавьте первую задачу.
      </motion.p>
    )
  }

  if (filteredTodos.length === 0) {
    return (
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-slate-500 dark:text-slate-400 text-center py-8"
      >
        Нет задач для отображения.
      </motion.p>
    )
  }

  return (
    <ul className="flex flex-col gap-2 list-none p-0 m-0">
      <AnimatePresence mode="popLayout">
        {filteredTodos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </AnimatePresence>
    </ul>
  )
}
