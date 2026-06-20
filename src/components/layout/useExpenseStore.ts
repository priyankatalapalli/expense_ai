import { create } from 'zustand'

const API_URL = 'http://localhost:3000/api'

export interface Expense {
  id: string | number
  date: string // ISO string
  amount: number
  type: string
  notes: string
  accountId: string | number
}

interface ExpenseState {
  expenses: Expense[]
  fetchExpenses: () => Promise<void>
  addExpense: (expense: Omit<Expense, 'id'>) => Promise<void>
  updateExpense: (expense: Expense) => Promise<void>
  deleteExpense: (id: string | number) => Promise<void>
}

export const useExpenseStore = create<ExpenseState>((set) => ({
  expenses: [],
  fetchExpenses: async () => {
    try {
      const res = await fetch(`${API_URL}/expenses`)
      const data = await res.json()
      const mapped = data.map((exp: any) => ({ ...exp, id: exp.expenseId }))
      set({ expenses: mapped })
    } catch (error) {
      console.error('Failed to fetch expenses', error)
    }
  },
  addExpense: async (expense) => {
    try {
      const res = await fetch(`${API_URL}/expenses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expense),
      })
      const newExpense = await res.json()
      set((state) => ({ expenses: [...state.expenses, { ...newExpense, id: newExpense.expenseId }] }))
    } catch (error) {
      console.error('Failed to create expense', error)
    }
  },
  updateExpense: async (updatedExpense) => {
    try {
      const res = await fetch(`${API_URL}/expenses/${updatedExpense.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedExpense),
      })
      const data = await res.json()
      set((state) => ({
        expenses: state.expenses.map((exp) => (exp.id === updatedExpense.id ? { ...data, id: data.expenseId } : exp)),
      }))
    } catch (error) {
      console.error('Failed to update expense', error)
    }
  },
  deleteExpense: async (id) => {
    try {
      await fetch(`${API_URL}/expenses/${id}`, { method: 'DELETE' })
      set((state) => ({ expenses: state.expenses.filter((exp) => exp.id !== id) }))
    } catch (error) {
      console.error('Failed to delete expense', error)
    }
  },
}))
