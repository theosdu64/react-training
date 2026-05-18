import { useState } from "react"

const contacts = Array.from({ length: 5000 }, (_, i) => ({
  id: i,
  name: `Contact ${i}`,
  email: `contact${i}@mail.com`,
}))

const ContactSansMemo = () => {
  const [search, setSearch] = useState("")
  const [count, setCount] = useState(0)

  const filtered = contacts.filter((c) => {
    console.log("filtre...")
    return c.name.toLowerCase().includes(search.toLowerCase())
  })

  return (
    <div>
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Recherche..." />
      <button onClick={() => setCount(count + 1)}>Compteur: {count}</button>
      <p>{filtered.length} résultats</p>
    </div>
  )
}

export default ContactSansMemo