import { create } from "zustand"

type Contact = {
  id: number
  name: string
  email: string
}

type ContactStore = {
  contacts: Contact[]
  addContact: (name: string, email: string) => void
  deleteContact: (id: number) => void
}

const useContactStore = create<ContactStore>((set) => ({
  contacts: [],

  addContact: (name, email) =>
    set((state) => ({
      contacts: [...state.contacts, { id: Date.now(), name, email }],
    })),

  deleteContact: (id) =>
    set((state) => ({
      contacts: state.contacts.filter((c) => c.id !== id),
    })),
}))

export default useContactStore