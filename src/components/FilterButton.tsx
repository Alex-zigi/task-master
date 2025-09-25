import React from 'react'

interface Props {
    active: boolean
    onClick: () => void
    children: React.ReactNode
}

export const FilterButton: React.FC<Props> = ({ active, onClick, children }) => {
    return (
        <button
            onClick={onClick}
            className={`filter-button ${active ? 'active' : ''}`}> {children}
        </button>
    )
}
