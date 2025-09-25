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
            <div className="todo-content">
                <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => onToggle(todo.id)}
                />
                <span className={todo.done ? 'done' : ''}>{todo.text}</span>
            </div>

            <button className="delete-btn" onClick={() => onDelete(todo.id)}>✕</button>
        </li>
    )
}
