import { create } from "zustand"
import { immer } from "zustand/middleware/immer"

type Contact = {
  id: number
  personal: {
    firstName: string
    lastName: string
    birthDate: string
    avatar: string
  }
  work: {
    company: string
    jobTitle: string
    department: string
  }
  address: {
    street: string
    city: string
    zipCode: string
    country: string
  }
  communication: {
    email: string
    phone: string
    mobile: string
    linkedin: string
  }
  meta: {
    createdAt: number
    updatedAt: number
    tags: string[]
    isFavorite: boolean
  }
}

type ContactStore = {
  contacts: Contact[]
  addContact: (firstName: string, lastName: string, email: string) => void
  deleteContact: (id: number) => void
  updatePhone: (id: number, phone: string) => void
  updateAddress: (id: number, address: Partial<Contact["address"]>) => void
  toggleFavorite: (id: number) => void
  addTag: (id: number, tag: string) => void
}

const useContactStoreImmer = create<ContactStore>()(
  immer((set) => ({
    contacts: [],

    addContact: (firstName, lastName, email) =>
      set((state) => {
        state.contacts.push({
          id: Date.now(),
          personal: { firstName, lastName, birthDate: "", avatar: "" },
          work: { company: "", jobTitle: "", department: "" },
          address: { street: "", city: "", zipCode: "", country: "" },
          communication: { email, phone: "", mobile: "", linkedin: "" },
          meta: { createdAt: Date.now(), updatedAt: Date.now(), tags: [], isFavorite: false },
        })
      }),

    deleteContact: (id) =>
      set((state) => {
        const index = state.contacts.findIndex((c) => c.id === id)
        if (index !== -1) state.contacts.splice(index, 1)
      }),

    // Même action — regarde la différence
    updatePhone: (id, phone) =>
      set((state) => {
        const contact = state.contacts.find((c) => c.id === id)
        if (contact) {
          contact.communication.phone = phone
          contact.meta.updatedAt = Date.now()
        }
      }),

    updateAddress: (id, address) =>
      set((state) => {
        const contact = state.contacts.find((c) => c.id === id)
        if (contact) {
          Object.assign(contact.address, address)
          contact.meta.updatedAt = Date.now()
        }
      }),

    toggleFavorite: (id) =>
      set((state) => {
        const contact = state.contacts.find((c) => c.id === id)
        if (contact) {
          contact.meta.isFavorite = !contact.meta.isFavorite
          contact.meta.updatedAt = Date.now()
        }
      }),

    addTag: (id, tag) =>
      set((state) => {
        const contact = state.contacts.find((c) => c.id === id)
        if (contact) {
          contact.meta.tags.push(tag)
          contact.meta.updatedAt = Date.now()
        }
      }),
  }))
)

export default useContactStoreImmer