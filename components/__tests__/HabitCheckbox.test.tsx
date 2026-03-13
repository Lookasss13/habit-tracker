import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import HabitCheckbox from '../HabitCheckbox'

const habit = { id: 'h1', name: 'Exercise', color: '#6366f1', createdAt: new Date() }

describe('HabitCheckbox', () => {
  it('renders habit name', () => {
    render(<HabitCheckbox habit={habit} completed={false} streak={0} onToggle={vi.fn()} />)
    expect(screen.getByText('Exercise')).toBeInTheDocument()
  })

  it('shows streak when > 0', () => {
    render(<HabitCheckbox habit={habit} completed={true} streak={5} onToggle={vi.fn()} />)
    expect(screen.getByText(/5/)).toBeInTheDocument()
  })

  it('calls onToggle when clicked', () => {
    const onToggle = vi.fn()
    render(<HabitCheckbox habit={habit} completed={false} streak={0} onToggle={onToggle} />)
    fireEvent.click(screen.getByRole('checkbox'))
    expect(onToggle).toHaveBeenCalledWith('h1', true)
  })

  it('shows checked state when completed', () => {
    render(<HabitCheckbox habit={habit} completed={true} streak={1} onToggle={vi.fn()} />)
    expect(screen.getByRole('checkbox')).toBeChecked()
  })
})
