import { useState } from "react"
import useContactStoreImmer from "./bigObjectWithImmer"

const ContactManagerImmer = () => {
  const { contacts, addContact, deleteContact, updatePhone, updateAddress, toggleFavorite, addTag } = useContactStoreImmer()
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [tagInput, setTagInput] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!firstName.trim() || !email.trim()) return
    addContact(firstName, lastName, email)
    setFirstName("")
    setLastName("")
    setEmail("")
  }

  return (
    <div>
      <h2>Contacts (avec immer)</h2>

      <form onSubmit={handleSubmit}>
        <input value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Prénom" />
        <input value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Nom" />
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <button type="submit">Ajouter</button>
      </form>

      {contacts.length === 0 ? (
        <p>Aucun contact</p>
      ) : (
        contacts.map((c) => (
          <div key={c.id} style={{ border: "1px solid #ccc", padding: "12px", margin: "8px 0" }}>
            <h3>
              {c.meta.isFavorite ? "⭐ " : ""}
              {c.personal.firstName} {c.personal.lastName}
            </h3>
            <p>Email : {c.communication.email}</p>
            <p>Téléphone : {c.communication.phone || "non renseigné"}</p>
            <p>Ville : {c.address.city || "non renseignée"}</p>
            <p>Tags : {c.meta.tags.length > 0 ? c.meta.tags.join(", ") : "aucun"}</p>

            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "8px" }}>
              <button onClick={() => updatePhone(c.id, prompt("Nouveau téléphone :") || "")}>
                Modifier téléphone
              </button>

              <button onClick={() => updateAddress(c.id, { city: prompt("Nouvelle ville :") || "" })}>
                Modifier ville
              </button>

              <button onClick={() => toggleFavorite(c.id)}>
                {c.meta.isFavorite ? "Retirer favori" : "Ajouter favori"}
              </button>

              <div>
                <input
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  placeholder="Tag..."
                  style={{ width: "80px" }}
                />
                <button onClick={() => { addTag(c.id, tagInput); setTagInput("") }}>
                  + Tag
                </button>
              </div>

              <button onClick={() => deleteContact(c.id)} style={{ color: "red" }}>
                Supprimer
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  )
}

export default ContactManagerImmer