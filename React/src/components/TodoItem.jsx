import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useTodoStore } from '../store/todoStore'

export function TodoItem({ todo }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(todo.title)
  const toggleTodo = useTodoStore((state) => state.toggleTodo)
  const editTodo = useTodoStore((state) => state.editTodo)
  const removeTodo = useTodoStore((state) => state.removeTodo)

  const handleSaveEdit = useCallback(() => {
    const trimmed = editTitle.trim()
    if (trimmed && trimmed !== todo.title) {
      editTodo(todo.id, trimmed)
    } else {
      setEditTitle(todo.title)
    }
    setIsEditing(false)
  }, [editTitle, todo.id, todo.title, editTodo])

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Enter') handleSaveEdit()
      if (e.key === 'Escape') {
        setEditTitle(todo.title)
        setIsEditing(false)
      }
    },
    [handleSaveEdit, todo.title]
  )

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
      className="flex items-center gap-3 py-3 px-4 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
        className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
        aria-label={`Отметить «${todo.title}»`}
      />
      {isEditing ? (
        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          onBlur={handleSaveEdit}
          onKeyDown={handleKeyDown}
          className="flex-1 px-2 py-1 rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          autoFocus
          aria-label="Редактировать задачу"
        />
      ) : (
        <span
          onClick={() => setIsEditing(true)}
          className={`flex-1 cursor-pointer select-none ${
            todo.completed ? 'line-through text-slate-500 dark:text-slate-400' : 'text-slate-800 dark:text-slate-200'
          }`}
        >
          {todo.title}
        </span>
      )}
      <button
        type="button"
        onClick={() => removeTodo(todo.id)}
        className="p-1.5 rounded text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
        aria-label={`Удалить «${todo.title}»`}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </motion.li>
  )
}
