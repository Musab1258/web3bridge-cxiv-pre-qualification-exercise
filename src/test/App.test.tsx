import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

// Clear localStorage before each test to ensure a clean slate
beforeEach(() => {
  window.localStorage.clear()
})

describe('Finance Tracker', () => {
  it('renders header', () => {
    render(<App />)
    expect(screen.getByText('Personal Finance Tracker')).toBeTruthy()
  })

  it('renders summary cards', () => {
    render(<App />)
    expect(screen.getByText('Total Income')).toBeTruthy()
    expect(screen.getByText('Total Expenses')).toBeTruthy()
    expect(screen.getByText('Balance')).toBeTruthy()
  })
})

describe('Transaction Management', () => {
  it('adds a new expense transaction and updates the summary', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Fill out the form for an expense
    await user.type(screen.getByLabelText('Amount ($)'), '50')
    await user.selectOptions(screen.getByLabelText('Category'), 'Food')
    await user.type(screen.getByLabelText('Notes (Optional)'), 'Weekly groceries')

    // Add the transaction
    await user.click(screen.getByRole('button', { name: 'Add Transaction' }))

    // Assert that the transaction appears in the list
    expect(await screen.findByText('Weekly groceries')).toBeTruthy()
    expect(screen.getByText('-$50.00')).toBeTruthy()

    // Assert that the summary cards are updated
    expect(screen.getByText('Total Expenses').nextElementSibling?.textContent).toBe('$50.00')
    expect(screen.getByText('Balance').nextElementSibling?.textContent).toBe('-$50.00')
  })

  it('adds a new income transaction and updates the summary', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Select 'Income' type
    await user.selectOptions(screen.getByLabelText('Type'), 'Income')

    // Fill out the form
    await user.type(screen.getByLabelText('Amount ($)'), '1500')
    await user.selectOptions(screen.getByLabelText('Category'), 'Salary')

    // Add the transaction
    await user.click(screen.getByRole('button', { name: 'Add Transaction' }))

    // Assert that the transaction appears in the list
    expect(await screen.findByText('Salary')).toBeTruthy()
    expect(screen.getByText('+$1500.00')).toBeTruthy()

    // Assert that the summary cards are updated
    expect(screen.getByText('Total Income').nextElementSibling?.textContent).toBe('$1500.00')
    expect(screen.getByText('Balance').nextElementSibling?.textContent).toBe('$1500.00')
  })

  it('deletes a transaction and updates the summary', async () => {
    const user = userEvent.setup()
    render(<App />)

    // First, add a transaction to be deleted
    await user.type(screen.getByLabelText('Amount ($)'), '25.50')
    await user.selectOptions(screen.getByLabelText('Category'), 'Shopping')
    await user.click(screen.getByRole('button', { name: 'Add Transaction' }))

    // Verify it was added
    const transactionAmount = await screen.findByText('-$25.50')
    expect(transactionAmount).toBeTruthy()
    expect(screen.getByText('Total Expenses').nextElementSibling?.textContent).toBe('$25.50')

    // Find and click the delete button for that transaction
    const deleteButton = screen.getByLabelText('Delete transaction')
    await user.click(deleteButton)

    // Assert that the transaction is removed from the list
    expect(screen.queryByText('-$25.50')).not.toBeTruthy()
    expect(screen.queryByText('Shopping')).not.toBeTruthy()

    // Assert that the summary is updated
    expect(screen.getByText('Total Expenses').nextElementSibling?.textContent).toBe('$0.00')
    expect(screen.getByText('Balance').nextElementSibling?.textContent).toBe('$0.00')
  })
})