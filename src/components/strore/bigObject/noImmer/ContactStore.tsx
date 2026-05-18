import { create } from "zustand"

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

const useContactStore = create<ContactStore>((set) => ({
  contacts: [],

  addContact: (firstName, lastName, email) =>
    set((state) => ({
      contacts: [
        ...state.contacts,
        {
          id: Date.now(),
          personal: { firstName, lastName, birthDate: "", avatar: "" },
          work: { company: "", jobTitle: "", department: "" },
          address: { street: "", city: "", zipCode: "", country: "" },
          communication: { email, phone: "", mobile: "", linkedin: "" },
          meta: { createdAt: Date.now(), updatedAt: Date.now(), tags: [], isFavorite: false },
        },
      ],
    })),

  deleteContact: (id) =>
    set((state) => ({
      contacts: state.contacts.filter((c) => c.id !== id),
    })),

  // Modifier un champ profond → spread imbriqué, c'est lourd
  updatePhone: (id, phone) =>
    set((state) => ({
      contacts: state.contacts.map((c) =>
        c.id === id
          ? {
              ...c,
              communication: { ...c.communication, phone },
              meta: { ...c.meta, updatedAt: Date.now() },
            }
          : c
      ),
    })),

  // Modifier plusieurs champs d'un sous-objet → Partial + spread
  updateAddress: (id, address) =>
    set((state) => ({
      contacts: state.contacts.map((c) =>
        c.id === id
          ? {
              ...c,
              address: { ...c.address, ...address },
              meta: { ...c.meta, updatedAt: Date.now() },
            }
          : c
      ),
    })),

  // Toggle un booléen profond
  toggleFavorite: (id) =>
    set((state) => ({
      contacts: state.contacts.map((c) =>
        c.id === id
          ? {
              ...c,
              meta: { ...c.meta, isFavorite: !c.meta.isFavorite, updatedAt: Date.now() },
            }
          : c
      ),
    })),

  // Ajouter à un tableau profond
  addTag: (id, tag) =>
    set((state) => ({
      contacts: state.contacts.map((c) =>
        c.id === id
          ? {
              ...c,
              meta: { ...c.meta, tags: [...c.meta.tags, tag], updatedAt: Date.now() },
            }
          : c
      ),
    })),
}))

export default useContactStore