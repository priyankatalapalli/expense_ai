import { create } from 'zustand'

const API_URL = 'http://localhost:3000/api' // Your NestJS backend URL

export interface Account {
  id: string | number
  name: string
  type: string
  balance: number
}

export interface AccountState {
  accounts: Account[]
  fetchAccounts: () => Promise<void>
  addAccount: (account: Omit<Account, 'id'>) => Promise<void>
  updateAccount: (account: Account) => Promise<void>
  deleteAccount: (id: string | number) => Promise<void>
  updateBalance: (accountId: string | number, amount: number) => void
}

export const useAccountStore = create<AccountState>((set) => ({
  accounts: [],
  fetchAccounts: async () => {
    try {
      const res = await fetch(`${API_URL}/accounts`)
      const data = await res.json()
      const mapped = data.map((acc: any) => ({ ...acc, id: acc.accountId }))
      set({ accounts: mapped })
    } catch (error) {
      console.error('Failed to fetch accounts', error)
    }
  },
  addAccount: async (account) => {
    try {
      const res = await fetch(`${API_URL}/accounts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(account),
      })
      const newAccount = await res.json()
      set((state) => ({ accounts: [...state.accounts, { ...newAccount, id: newAccount.accountId }] }))
    } catch (error) {
      console.error('Failed to create account', error)
    }
  },
  updateAccount: async (updatedAccount) => {
    try {
      const res = await fetch(`${API_URL}/accounts/${updatedAccount.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedAccount),
      })
      const data = await res.json()
      set((state) => ({
        accounts: state.accounts.map((acc) => (acc.id === updatedAccount.id ? { ...data, id: data.accountId } : acc)),
      }))
    } catch (error) {
      console.error('Failed to update account', error)
    }
  },
  deleteAccount: async (id) => {
    try {
      await fetch(`${API_URL}/accounts/${id}`, { method: 'DELETE' })
      set((state) => ({ accounts: state.accounts.filter((acc) => acc.id !== id) }))
    } catch (error) {
      console.error('Failed to delete account', error)
    }
  },
  updateBalance: (accountId, amount) =>
    set((state) => ({
      accounts: state.accounts.map((acc) => (acc.id === accountId ? { ...acc, balance: Number(acc.balance) + Number(amount) } : acc)),
    })),
}))