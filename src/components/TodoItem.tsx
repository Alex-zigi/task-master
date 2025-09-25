import React from 'react'
import type { Todo } from '../store/todoStore'

interface Props {
    todo: Todo
    onToggle: (id: number) => void
    onDelete: (id: number) => void
}

export const TodoItem: React.FC<Props> = ({ todo, onToggle, onDelete }) => {
    return (
        <li className="todo-item">
            <span className={todo.done ? 'done' : ''} onClick={() => onToggle(todo.id)}>
                {todo.text}
            </span>
            <button onClick={() => onDelete(todo.id)}>✕</button>
        </li>
    )
}
