import React, { useState, useMemo, useCallback } from "react"

// Composant enfant wrappé dans React.memo
const ContactItem = React.memo(({ name, email, onDelete, id }: {
  name: string
  email: string
  onDelete: (id: number) => void
  id: number
}) => {
  console.log("render:", name)
  return (
    <div>
      <p>{name} — {email}</p>
      <button onClick={() => onDelete(id)}>Supprimer</button>
    </div>
  )
})

// Composant parent
const ContactSearchCallBack = () => {
  const [search, setSearch] = useState("")
  const [count, setCount] = useState(0)
  const [contacts, setContacts] = useState(
    Array.from({ length: 100 }, (_, i) => ({
      id: i,
      name: `Contact ${i}`,
      email: `contact${i}@mail.com`,
    }))
  )

  // useMemo — recalcule le filtre SEULEMENT quand search ou contacts change
  const filtered = useMemo(() => {
    console.log("filtre recalculé")
    return contacts.filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase())
    )
  }, [search, contacts])

  // useCallback — la fonction ne change pas entre les renders
  // sans ça, React.memo sur ContactItem ne sert à rien
  const handleDelete = useCallback((id: number) => {
    setContacts((prev) => prev.filter((c) => c.id !== id))
  }, [])

  return (
    <div>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Recherche..."
      />
      {/* Ce bouton re-render le parent mais PAS les ContactItem */}
      <button onClick={() => setCount(count + 1)}>Compteur: {count}</button>
      <p>{filtered.length} résultats</p>

      {filtered.map((c) => (
        <ContactItem
          key={c.id}
          id={c.id}
          name={c.name}
          email={c.email}
          onDelete={handleDelete}
        />
      ))}
    </div>
  )
}

export default ContactSearchCallBack