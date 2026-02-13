const STORAGE_KEY = 'todos-mock-api';
const DELAY_MS = 400;

function getStoredTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function setStoredTodos(todos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function delay(ms = DELAY_MS) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchTodos() {
  await delay();
  try {
    const todos = getStoredTodos();
    return { data: todos, error: null };
  } catch (err) {
    return { data: [], error: err.message };
  }
}

export async function createTodo(title) {
  await delay();
  try {
    const todos = getStoredTodos();
    const newTodo = {
      id: crypto.randomUUID(),
      title: title.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    todos.push(newTodo);
    setStoredTodos(todos);
    return { data: newTodo, error: null };
  } catch (err) {
    return { data: null, error: err.message };
  }
}

export async function updateTodo(id, updates) {
  await delay();
  try {
    const todos = getStoredTodos();
    const index = todos.findIndex((t) => t.id === id);
    if (index === -1) {
      return { data: null, error: 'Todo not found' };
    }
    todos[index] = { ...todos[index], ...updates };
    setStoredTodos(todos);
    return { data: todos[index], error: null };
  } catch (err) {
    return { data: null, error: err.message };
  }
}

export async function deleteTodo(id) {
  await delay();
  try {
    const todos = getStoredTodos().filter((t) => t.id !== id);
    setStoredTodos(todos);
    return { error: null };
  } catch (err) {
    return { error: err.message };
  }
}
