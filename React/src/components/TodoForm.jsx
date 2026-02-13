import { useState, useCallback } from 'react'
import { useTodoStore } from '../store/todoStore'

export function TodoForm() {
  const [inputValue, setInputValue] = useState('')
  const addTodo = useTodoStore((state) => state.addTodo)

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault()
      const title = inputValue.trim()
      if (!title) return
      const added = await addTodo(title)
      if (added) setInputValue('')
    },
    [inputValue, addTodo]
  )

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 flex-wrap">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Новая задача..."
        className="flex-1 min-w-[200px] px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        aria-label="Текст новой задачи"
      />
      <button
        type="submit"
        className="px-5 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
      >
        Добавить
      </button>
    </form>
  )
}
