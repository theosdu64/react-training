import { useMemo, useState } from "react"
// import ContactSansMemo from "./ContactSansMemo"

const contacts = Array.from({ length: 5000 }, (_, i) => ({
  id: i,
  name: `Contact ${i}`,
  email: `contact${i}@mail.com`,
}))

const ContactSearch = () => {
  const [search, setSearch] = useState("")
  const [count, setCount] = useState(0)

  const filtered = useMemo(() => {
  console.log("filtre...")
  return contacts.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  )
}, [search])

  return (
    <div>
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Recherche..." />
      <button onClick={() => setCount(count + 1)}>Compteur: {count}</button>
      <p>{filtered.length} résultats</p>

      <hr />
      <hr />

      {/* <ContactSansMemo /> */}
    </div>
  )
}

export default ContactSearch