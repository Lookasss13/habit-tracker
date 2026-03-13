import { render } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import HabitHeatmap from '../HabitHeatmap'

describe('HabitHeatmap', () => {
  it('renders without crashing', () => {
    render(<HabitHeatmap completedDates={[]} color="#6366f1" />)
    expect(document.querySelector('.grid')).toBeTruthy()
  })

  it('renders correct number of cells (180 days)', () => {
    const { container } = render(<HabitHeatmap completedDates={[]} color="#6366f1" />)
    const cells = container.querySelectorAll('[data-date]')
    expect(cells.length).toBe(180)
  })
})
