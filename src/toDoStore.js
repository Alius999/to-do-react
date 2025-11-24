import { create } from 'zustand';
import { createJSONStorage } from 'zustand/middleware';
import { persist } from 'zustand/middleware';

export const useToDoStore = create(persist((set) => ({
    tasks: [],
    completedTasks: [],

    addTask: (task) => set((state) => {

        const taskItem = task.split('\n').map((item) => item).filter(item => item !== '')

        return { 
            tasks: [...state.tasks, ...taskItem.map((item, index) => ({
                task: item, 
                id: String(Date.now() + index), 
                createdAt: Date.now() + index
            }))]
        }}),

    removeTask: (id) => set((state) => {

        const taskToMove = state.tasks.find((item) => item.id === id)
        const completedTaskToMove = state.completedTasks.find((item) => item.id === id)

        if (taskToMove) {
            return {
                tasks: state.tasks.filter((item) => item.id !== id)
            }
        } else if (completedTaskToMove) {
            return {
                completedTasks: state.completedTasks.filter((item) => item.id !== id)
            }
        }
    }),

    moveTask: (id) => set((state) => {

        const taskToMove = state.tasks.find((item) => item.id === id)
        const completedTaskToMove = state.completedTasks.find((item) => item.id === id)
        // const isCompletedTask = state.completedTasks.includes(completedTaskToMove)
        // const isTask = state.tasks.includes(taskToMove)

        if (taskToMove) {
            return {
                tasks: state.tasks.filter((item) => item.id !== id),
                completedTasks: [...state.completedTasks, taskToMove]
            }
        } else if (completedTaskToMove) {
            return {
                completedTasks: state.completedTasks.filter((item) => item.id !== id),
                tasks: [...state.tasks, completedTaskToMove]
            }
        }
    }),

    editTask: (id, newTask) => set((state) => {
        
        return {
            tasks: state.tasks.map((item) => item.id === id ? {id, task: newTask} : item)
        }
    })
}), {
    name: 'to-do-store',
    storage: createJSONStorage(() => localStorage)
}))