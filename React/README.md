# Список дел (Todo App)

Веб-приложение для управления задачами на React 18+, Vite, React Router v6, Zustand, Tailwind CSS и Framer Motion.

## Стек

- **React 18+** — функциональные компоненты
- **Vite** — сборка
- **React Router v6** — маршрутизация
- **Zustand** — состояние
- **Tailwind CSS v4** — стили
- **Framer Motion** — анимации
- **Mock API** — имитация бэкенда (localStorage + задержка)

## Локальный запуск

```bash
npm install
npm run dev
```

Откройте [http://localhost:5173](http://localhost:5173).

## Сборка

```bash
npm run build
npm run preview
```

## Деплой

Проект готов к деплою на **Vercel** или **Netlify** (корень репозитория, команда `npm run build`, папка `dist`).

## Реализовано

- **Custom Hooks:** `useLocalStorage` (тема), `useFetch` (универсальный запрос)
- **Анимации:** появление/исчезновение элементов (Framer Motion)
- **Оптимизация:** `useMemo` для отфильтрованного списка, `useCallback` в формах и обработчиках
- **API:** асинхронные вызовы с try/catch, имитация задержки сети
