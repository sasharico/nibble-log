import React, { createContext, useContext, useState } from 'react'
import { MealCategory } from '../types'

interface ModalContextType {
  isOpen: boolean
  defaultCategory: MealCategory | null
  openModal: (category?: MealCategory) => void
  closeModal: () => void
}

const ModalContext = createContext<ModalContextType | null>(null)

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [defaultCategory, setDefaultCategory] = useState<MealCategory | null>(null)

  const openModal = (category?: MealCategory) => {
    setDefaultCategory(category ?? null)
    setIsOpen(true)
  }

  const closeModal = () => {
    setIsOpen(false)
    setDefaultCategory(null)
  }

  return (
    <ModalContext.Provider value={{ isOpen, defaultCategory, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  )
}

export function useModal() {
  const ctx = useContext(ModalContext)
  if (!ctx) throw new Error('useModal must be used within ModalProvider')
  return ctx
}
