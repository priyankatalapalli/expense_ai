import { create } from 'zustand'

export interface Goal {
  id: string
  name: string
  type: string
  targetAmount: number
  startDate: string
  endDate: string
  suggestionsEnabled: boolean
}

interface GoalState {
  goals: Goal[]
  addGoal: (goal: Goal) => void
}

export const useGoalStore = create<GoalState>((set) => ({
  goals: [],
  addGoal: (goal) => set((state) => ({ goals: [...state.goals, goal] })),
}))