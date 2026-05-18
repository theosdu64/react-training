# React — Récap complet de formation

> De Angular à React — tout ce qu'il faut savoir pour être opérationnel en entreprise.

---

## 1. Composants et Props

### Composant fonctionnel

```tsx
type Props = {
  name: string
  age: number
  isOnline: boolean
}

const UserCard = ({ name, age, isOnline }: Props) => {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <span style={{ color: isOnline ? "green" : "red" }}>
        {isOnline ? "En ligne" : "Hors ligne"}
      </span>
    </div>
  )
}

export default UserCard
```

### Équivalences Angular → React

| Angular | React |
|---------|-------|
| `@Input()` | Props (données) |
| `@Output() + EventEmitter` | Props (fonctions callback) |
| `*ngFor` | `.map()` |
| `*ngIf` | Ternaire `? :` ou `&&` |
| `(click)="fn()"` | `onClick={() => fn()}` |
| `[(ngModel)]` | `value={state} onChange={handler}` |
| `{{ variable }}` | `{variable}` |
| Service injecté | `useContext` ou Zustand |
| `@ViewChild` | `useRef` |
| `ngOnInit` | `useEffect(() => {}, [])` |
| `ngOnDestroy` | `useEffect return (cleanup)` |
| `ngOnChanges` | `useEffect(() => {}, [dep])` |

---

## 2. useState

### Règles de base

```tsx
const [count, setCount] = useState(0)
const [user, setUser] = useState<User | null>(null)
const [todos, setTodos] = useState<Todo[]>([])
```

### Callback vs valeur directe

```tsx
// Valeur directe — quand le nouveau state ne dépend pas de l'ancien
setCount(0)
setUser({ name: "Alice", email: "a@b.com" })

// Callback — quand le nouveau state DÉPEND de l'ancien
setCount((prev) => prev + 1)
setTodos((prev) => [...prev, newTodo])
```

### Les 3 patterns immutables pour les tableaux

```tsx
// AJOUTER
setTodos((prev) => [...prev, newTodo])

// SUPPRIMER
setTodos((prev) => prev.filter((el) => el.id !== id))

// MODIFIER
setTodos((prev) =>
  prev.map((el) =>
    el.id === id ? { ...el, done: !el.done } : el
  )
)
```

### ⚠️ Règle d'or : JAMAIS muter le state

```tsx
// INTERDIT en React
todos.push(newTodo)
todos[0].done = true

// TOUJOURS créer une copie
setTodos([...todos, newTodo])
setTodos(todos.map(t => t.id === id ? { ...t, done: true } : t))
```

---

## 3. useEffect

### Les 4 formes

```tsx
// 1. À chaque render (rare, attention)
useEffect(() => {
  console.log("chaque render")
})

// 2. Au montage uniquement (= ngOnInit)
useEffect(() => {
  fetchData()
}, [])

// 3. Quand une dépendance change (= ngOnChanges)
useEffect(() => {
  console.log("search a changé:", search)
}, [search])

// 4. Cleanup au démontage (= ngOnDestroy)
useEffect(() => {
  const id = setInterval(() => console.log("tick"), 1000)
  return () => clearInterval(id) // cleanup
}, [])
```

### Pattern fetch API

```tsx
useEffect(() => {
  const fetchData = async () => {
    try {
      setLoading(true)
      const res = await fetch(url)
      if (!res.ok) throw new Error("Erreur")
      const data = await res.json()
      setData(data)
    } catch {
      setError("Erreur de chargement")
    } finally {
      setLoading(false)
    }
  }
  fetchData()
}, [url])
```

### Cleanup pattern (timers, listeners)

```tsx
// setInterval
useEffect(() => {
  const id = setInterval(() => { ... }, 1000)
  return () => clearInterval(id)
}, [])

// addEventListener
useEffect(() => {
  const handler = () => { ... }
  window.addEventListener("resize", handler)
  return () => window.removeEventListener("resize", handler)
}, [])
```

### ⚠️ Règle : useEffect c'est pour synchroniser avec l'extérieur

```
API, timers, event listeners, DOM → useEffect
Calcul basé sur le state → simple const ou useMemo
```

---

## 4. useRef

### Usage 1 — Accéder au DOM

```tsx
const inputRef = useRef<HTMLInputElement>(null)

useEffect(() => {
  inputRef.current?.focus()
}, [])

<input ref={inputRef} />
```

Cas d'usage : focus, scroll, play/pause vidéo, mesurer taille.

### Usage 2 — Valeur persistante sans re-render

```tsx
const timerRef = useRef<number | null>(null)

const start = () => {
  timerRef.current = setInterval(() => { ... }, 1000)
}

const stop = () => {
  clearInterval(timerRef.current!)
  timerRef.current = null
}
```

### Quand utiliser quoi

```
La valeur s'affiche à l'écran → useState (re-render)
La valeur est technique/invisible → useRef (pas de re-render)
```

---

## 5. useContext

### Créer le context

```tsx
// context/AuthContext.tsx
import { createContext } from "react"

type AuthContextType = {
  user: { name: string; email: string } | null
  login: (name: string, email: string) => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  login: () => {},
  logout: () => {},
})
```

### Créer le Provider

```tsx
// components/AuthProvider.tsx
const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)

  const login = (name: string, email: string) => setUser({ name, email })
  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
```

### Utiliser dans un composant

```tsx
const { user, login, logout } = useContext(AuthContext)
```

### Wrapper l'app

```tsx
<AuthProvider>
  <App />
</AuthProvider>
```

---

## 6. useMemo + useCallback

### useMemo — cache un résultat de calcul

```tsx
// Recalcule SEULEMENT quand search change
const filtered = useMemo(() => {
  return contacts.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  )
}, [search])
```

### useCallback — cache une fonction

```tsx
// La fonction ne change pas entre les renders
const handleDelete = useCallback((id: number) => {
  setContacts((prev) => prev.filter((c) => c.id !== id))
}, [])
```

### React.memo — cache un composant

```tsx
const ContactItem = React.memo(({ name, onDelete }: Props) => {
  return <div>{name} <button onClick={onDelete}>X</button></div>
})
```

### ⚠️ Quand les utiliser

```
Par défaut → PAS de memo/callback
Liste de 50+ items avec React.memo → useCallback sur les fonctions passées
Calcul lourd (filtre, tri, 1000+) → useMemo
Pas de problème de perf visible → tu n'optimises pas
```

---

## 7. React Router

### Setup

```bash
npm install react-router-dom
```

### Routes

```tsx
import { BrowserRouter, Routes, Route } from "react-router-dom"

<BrowserRouter>
  <Navbar />
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/users" element={<Users />} />
    <Route path="/users/:id" element={<UserDetail />} />
  </Routes>
</BrowserRouter>
```

### Navigation

```tsx
import { Link, useNavigate, useParams } from "react-router-dom"

// Lien cliquable
<Link to="/users">Users</Link>

// Passer des données via le Link
<Link to={`/users/${id}`} state={{ user }}>Voir</Link>

// Naviguer par code
const navigate = useNavigate()
navigate("/users")

// Récupérer un paramètre d'URL (/users/42 → id = "42")
const { id } = useParams()

// Récupérer le state passé via Link
const { state } = useLocation()
```

### Protéger une route

```tsx
import { Navigate } from "react-router-dom"

const { user } = useContext(AuthContext)
if (!user) return <Navigate to="/login" />
```

---

## 8. React Query (TanStack Query)

### Setup

```bash
npm install @tanstack/react-query
```

```tsx
// App.tsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
const queryClient = new QueryClient()

<QueryClientProvider client={queryClient}>
  <App />
</QueryClientProvider>
```

### Fetch des données

```tsx
import { useQuery } from "@tanstack/react-query"

const { data, isLoading, error } = useQuery({
  queryKey: ["users"],          // identifiant du cache
  queryFn: async () => {        // fonction de fetch
    const res = await fetch("/api/users")
    if (!res.ok) throw new Error("Erreur")
    return res.json()
  },
})
```

### Fetch avec paramètre

```tsx
const { data: user } = useQuery({
  queryKey: ["users", id],  // cache différent par id
  queryFn: () => fetch(`/api/users/${id}`).then(r => r.json()),
})
```

### Avantages vs useEffect + fetch

```
✅ Cache automatique (retour instantané sur une page déjà visitée)
✅ Refetch en arrière-plan
✅ Retry sur erreur
✅ Loading/error gérés automatiquement
✅ Zéro useState/useEffect à écrire
```

---

## 9. Zustand (State Global)

### Setup

```bash
npm install zustand
```

### Créer un store

```tsx
// store/useAuthStore.ts
import { create } from "zustand"

type AuthStore = {
  user: { name: string; email: string } | null
  login: (name: string, email: string) => void
  logout: () => void
}

const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  login: (name, email) => set({ user: { name, email } }),
  logout: () => set({ user: null }),
}))

export default useAuthStore
```

### Utiliser (n'importe où, sans Provider)

```tsx
const { user, login, logout } = useAuthStore()
```

### Sélecteurs (performance)

```tsx
// MAUVAIS — re-render si n'importe quoi change dans le store
const { contacts } = useContactStore()

// BON — re-render seulement quand contacts change
const contacts = useContactStore((state) => state.contacts)
```

### Avec immer (objets profonds)

```bash
npm install immer
```

```tsx
import { create } from "zustand"
import { immer } from "zustand/middleware/immer"

const useStore = create<Store>()(
  immer((set) => ({
    contacts: [],

    updatePhone: (id, phone) =>
      set((state) => {
        const contact = state.contacts.find((c) => c.id === id)
        if (contact) contact.communication.phone = phone
        // immer gère l'immutabilité, tu mutes directement
      }),
  }))
)
```

### Context vs Zustand

```
Context : besoin d'un Provider, boilerplate, ok pour 2-3 contexts
Zustand : zéro Provider, simple, scalable, recommandé pour tout le reste
```

---

## 10. React Hook Form + Zod

### Setup

```bash
npm install react-hook-form zod @hookform/resolvers
```

### Schéma de validation Zod

```tsx
import { z } from "zod"

const schema = z.object({
  firstName: z.string().min(1, "Prénom requis"),
  email: z.string().email("Email invalide"),
  phone: z.string().min(10, "Min 10 caractères").optional().or(z.literal("")),
  message: z.string().min(10, "Min 10 caractères").max(500, "Max 500"),
})

type FormData = z.infer<typeof schema> // génère le type automatiquement
```

### Formulaire complet

```tsx
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

const { register, handleSubmit, reset, control, formState: { errors, isSubmitting } } = useForm<FormData>({
  resolver: zodResolver(schema),
  defaultValues: { firstName: "", email: "", phone: "", message: "" },
})

const onSubmit = (data: FormData) => {
  console.log("validé:", data)
  reset()
}

<form onSubmit={handleSubmit(onSubmit)}>
  <input {...register("firstName")} />
  {errors.firstName && <span>{errors.firstName.message}</span>}

  <input {...register("email")} />
  {errors.email && <span>{errors.email.message}</span>}

  <button type="submit" disabled={isSubmitting}>Envoyer</button>
</form>
```

### Mémo Zod

```tsx
z.string()                  // string
z.string().min(1)           // non vide
z.string().email()          // email
z.string().regex(/.../)     // regex
z.string().optional()       // pas obligatoire
z.number().min(0).max(100)  // nombre
z.boolean()                 // booléen
z.enum(["a", "b"])          // choix
z.array(z.string())         // tableau
z.object({ ... })           // objet
```

### Mémo React Hook Form

```tsx
register("champ")           // connecte un input
handleSubmit(onSubmit)       // valide puis appelle onSubmit
reset()                      // vide les champs
watch("champ")               // écoute en temps réel
setValue("champ", val)        // change par code
getValues()                  // récupère tout
formState.errors             // erreurs
formState.isSubmitting        // en cours d'envoi
formState.isDirty             // modifié
formState.isValid             // tout valide
```

---

## 11. Tests (React Testing Library)

### Setup

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

```tsx
// vitest.config.ts
import { defineConfig } from "vitest/config"

export default defineConfig({
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
  },
})

// src/test/setup.ts
import "@testing-library/jest-dom"
```

### Exemple de test complet

```tsx
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, it, expect, vi } from "vitest"

describe("LoginForm", () => {
  it("appelle onLogin avec les bonnes valeurs", async () => {
    const mockLogin = vi.fn()
    const user = userEvent.setup()
    render(<LoginForm onLogin={mockLogin} />)

    await user.type(screen.getByLabelText("Email"), "test@mail.com")
    await user.type(screen.getByLabelText("Mot de passe"), "123456")
    await user.click(screen.getByRole("button", { name: "Se connecter" }))

    expect(mockLogin).toHaveBeenCalledWith("test@mail.com", "123456")
  })
})
```

### Mémo sélecteurs (par priorité)

```tsx
screen.getByRole("button", { name: "Envoyer" })  // le meilleur
screen.getByLabelText("Email")                     // par label
screen.getByPlaceholderText("Recherche...")         // par placeholder
screen.getByText("Bienvenue")                      // par texte
screen.getByTestId("mon-id")                       // dernier recours

// get = throw si pas trouvé
// query = retourne null si pas trouvé
// find = attend (async) que l'élément apparaisse
```

### Mémo actions

```tsx
const user = userEvent.setup()
await user.click(element)
await user.type(input, "texte")
await user.clear(input)
await user.selectOptions(select, "a")
```

### Mémo assertions

```tsx
expect(el).toBeInTheDocument()
expect(el).toHaveTextContent("X")
expect(el).toBeDisabled()
expect(el).toHaveValue("X")
expect(mockFn).toHaveBeenCalledWith(x)
expect(mockFn).toHaveBeenCalledTimes(n)
```

---

## 12. Structure de projet (Widget 3DEXPERIENCE)

```
src/
├── api/           → Appels API (fetch, endpoints)
├── components/    → UI pure réutilisable (Button, SearchInput)
├── features/      → Composants métier (PartList, PartDetail)
├── hooks/         → Custom hooks (useFetch, useDebounce)
├── store/         → Zustand stores (usePartStore)
├── types/         → Types TypeScript (Part, Document)
├── utils/         → Fonctions pures (formatDate, sortBy)
├── test/          → Setup des tests
├── App.tsx        → Point d'entrée du widget
└── main.tsx
```

### Règle de rangement

```
Appel API ?                    → api/
Composant UI réutilisable ?    → components/
Composant métier spécifique ?  → features/
Hook réutilisable ?            → hooks/
Store Zustand ?                → store/
Type TypeScript ?              → types/
Fonction pure sans React ?     → utils/
```

---

## 13. Les erreurs classiques à éviter

```tsx
// ❌ Muter le state
todos.push(newTodo)

// ❌ Oublier la key dans un .map()
{todos.map((t) => <p>{t.name}</p>)}

// ❌ Appeler une fonction au lieu de la passer
<button onClick={handleClick()}>  // exécute au render
<button onClick={handleClick}>    // exécute au clic

// ❌ useEffect sans dépendances (boucle infinie)
useEffect(() => { fetchData() })  // relance à chaque render

// ❌ Oublier le cleanup
useEffect(() => {
  setInterval(() => { ... }, 1000)  // fuite mémoire
}, [])

// ❌ any partout
const [data, setData] = useState<any>([])  // type correctement

// ❌ useState pour une valeur dérivée
const [filtered, setFiltered] = useState(...)  // juste un const
const filtered = todos.filter(...)              // suffisant
```

---

## 14. Commandes utiles

```bash
# Créer un projet
npm create vite@latest mon-projet -- --template react-ts

# Installer les dépendances courantes
npm install react-router-dom
npm install @tanstack/react-query
npm install zustand immer
npm install react-hook-form zod @hookform/resolvers
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom

# Dev
npm run dev

# Tests
npx vitest

# Build production
npm run build
```