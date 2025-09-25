import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Filter = 'all' | 'active' | 'done'

export interface Todo { id: number; text: string; done: boolean }

interface TodoStore {
    todos: Todo[]
    filter: Filter
    addTodo: (text: string) => void
    toggleTodo: (id: number) => void
    removeTodo: (id: number) => void
    setFilter: (f: Filter) => void
}

export const useTodoStore = create<TodoStore>()(
    persist(
        (set) => ({
            todos: [],
            filter: 'all',
            addTodo: (text) => set((s) => ({ todos: [...s.todos, { id: Date.now(), text, done: false }] })),
            toggleTodo: (id) => set((s) => ({ todos: s.todos.map(t => t.id === id ? { ...t, done: !t.done } : t) })),
            removeTodo: (id) => set((s) => ({ todos: s.todos.filter(t => t.id !== id) })),
            setFilter: (f) => set({ filter: f }),
        }),
        { name: 'todo-storage-v1' }
    )
)