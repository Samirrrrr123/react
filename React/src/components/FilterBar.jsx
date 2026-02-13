import { useTodoStore } from '../store/todoStore'

const FILTERS = [
  { key: 'all', label: 'Все' },
  { key: 'active', label: 'Активные' },
  { key: 'completed', label: 'Завершённые' },
]

export function FilterBar() {
  const filter = useTodoStore((state) => state.filter)
  const setFilter = useTodoStore((state) => state.setFilter)

  return (
    <nav className="flex gap-2 flex-wrap" aria-label="Фильтр задач">
      {FILTERS.map(({ key, label }) => (
        <button
          key={key}
          type="button"
          onClick={() => setFilter(key)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            filter === key
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600'
          }`}
        >
          {label}
        </button>
      ))}
    </nav>
  )
}
