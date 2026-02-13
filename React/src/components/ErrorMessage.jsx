import { motion } from 'framer-motion'
import { useTodoStore } from '../store/todoStore'

export function ErrorMessage() {
  const error = useTodoStore((state) => state.error)
  if (!error) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="rounded-lg bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 px-4 py-2 text-sm"
      role="alert"
    >
      {error}
    </motion.div>
  )
}
