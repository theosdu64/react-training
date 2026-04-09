import useContactStore from "./UseContactStore"
import { useState } from "react"

const TestUseStore = () => {
  const { contacts, addContact, deleteContact } = useContactStore()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    addContact(name, email)
    setName("")
    setEmail("")
  }

  return (
    <div>
      <h2>Contacts</h2>

      <form onSubmit={handleSubmit}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nom" />
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <button type="submit">Ajouter</button>
      </form>

      {contacts.length === 0 ? (
        <p>Aucun contact</p>
      ) : (
        contacts.map((c) => (
          <div key={c.id}>
            <span>{c.name} — {c.email}</span>
            <button onClick={() => deleteContact(c.id)}>Supprimer</button>
          </div>
        ))
      )}
    </div>
  )
}

export default TestUseStore