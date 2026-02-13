import { create } from 'zustand'
import { fetchTodos, createTodo as apiCreate, updateTodo as apiUpdate, deleteTodo as apiDelete } from '../api/mockApi'

export const useTodoStore = create((set, get) => ({
  todos: [],
  filter: 'all',
  loading: false,
  error: null,

  setFilter: (filter) => set({ filter }),

  loadTodos: async () => {
    set({ loading: true, error: null })
    try {
      const { data, error } = await fetchTodos()
      if (error) set({ todos: [], error, loading: false })
      else set({ todos: data ?? [], error: null, loading: false })
    } catch (err) {
      set({ error: err.message, loading: false })
    }
  },

  addTodo: async (title) => {
    if (!title?.trim()) return null
    try {
      const { data, error } = await apiCreate(title)
      if (error) {
        set((s) => ({ ...s, error }))
        return null
      }
      set((s) => ({ todos: [...s.todos, data], error: null }))
      return data
    } catch (err) {
      set((s) => ({ ...s, error: err.message }))
      return null
    }
  },

  toggleTodo: async (id) => {
    const todo = get().todos.find((t) => t.id === id)
    if (!todo) return
    try {
      const { data, error } = await apiUpdate(id, { completed: !todo.completed })
      if (!error && data) {
        set((s) => ({
          todos: s.todos.map((t) => (t.id === id ? data : t)),
          error: null,
        }))
      } else if (error) {
        set((s) => ({ ...s, error }))
      }
    } catch (err) {
      set((s) => ({ ...s, error: err.message }))
    }
  },

  editTodo: async (id, title) => {
    if (!title?.trim()) return
    try {
      const { data, error } = await apiUpdate(id, { title: title.trim() })
      if (!error && data) {
        set((s) => ({
          todos: s.todos.map((t) => (t.id === id ? data : t)),
          error: null,
        }))
      } else if (error) {
        set((s) => ({ ...s, error }))
      }
    } catch (err) {
      set((s) => ({ ...s, error: err.message }))
    }
  },

  removeTodo: async (id) => {
    try {
      const { error } = await apiDelete(id)
      if (!error) {
        set((s) => ({ todos: s.todos.filter((t) => t.id !== id), error: null }))
      } else {
        set((s) => ({ ...s, error }))
      }
    } catch (err) {
      set((s) => ({ ...s, error: err.message }))
    }
  },
}))
