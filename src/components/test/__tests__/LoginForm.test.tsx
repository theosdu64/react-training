import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, it, expect, vi } from "vitest"
import LoginForm from "./LoginForm"

// vi.fn() crée une fausse fonction (mock) pour espionner les appels
const mockOnLogin = vi.fn()

describe("LoginForm", () => {

  // ============================
  // 1. TESTER LE RENDU
  // ============================
  it("affiche le formulaire avec les champs et le bouton", () => {
    render(<LoginForm onLogin={mockOnLogin} />)

    // getByLabelText — cherche par le label (accessible)
    expect(screen.getByLabelText("Email")).toBeInTheDocument()
    expect(screen.getByLabelText("Mot de passe")).toBeInTheDocument()

    // getByRole — cherche par le rôle HTML (le plus recommandé)
    expect(screen.getByRole("button", { name: "Se connecter" })).toBeInTheDocument()
  })

  // ============================
  // 2. TESTER LA VALIDATION
  // ============================
  it("affiche une erreur si email vide", async () => {
    const user = userEvent.setup()
    render(<LoginForm onLogin={mockOnLogin} />)

    // Clique sur le bouton sans remplir
    await user.click(screen.getByRole("button", { name: "Se connecter" }))

    // getByRole("alert") — cherche les messages d'erreur
    expect(screen.getByRole("alert")).toHaveTextContent("Email requis")
  })

  it("affiche une erreur si mot de passe trop court", async () => {
    const user = userEvent.setup()
    render(<LoginForm onLogin={mockOnLogin} />)

    await user.type(screen.getByLabelText("Email"), "test@mail.com")
    await user.type(screen.getByLabelText("Mot de passe"), "123")
    await user.click(screen.getByRole("button", { name: "Se connecter" }))

    expect(screen.getByRole("alert")).toHaveTextContent("Minimum 6 caractères")
  })

  // ============================
  // 3. TESTER UNE SOUMISSION RÉUSSIE
  // ============================
  it("appelle onLogin avec les bonnes valeurs", async () => {
    const user = userEvent.setup()
    render(<LoginForm onLogin={mockOnLogin} />)

    await user.type(screen.getByLabelText("Email"), "test@mail.com")
    await user.type(screen.getByLabelText("Mot de passe"), "123456")
    await user.click(screen.getByRole("button", { name: "Se connecter" }))

    // Vérifie que la mock a été appelée avec les bons arguments
    expect(mockOnLogin).toHaveBeenCalledWith("test@mail.com", "123456")
    expect(mockOnLogin).toHaveBeenCalledTimes(1)
  })

  // ============================
  // 4. TESTER QU'UN ÉLÉMENT N'EXISTE PAS
  // ============================
  it("n'affiche pas d'erreur au départ", () => {
    render(<LoginForm onLogin={mockOnLogin} />)

    // queryByRole retourne null si pas trouvé (au lieu de throw)
    expect(screen.queryByRole("alert")).not.toBeInTheDocument()
  })

  // ============================
  // 5. TESTER AVEC UN MOCK RESET
  // ============================
  it("peut être soumis plusieurs fois", async () => {
    mockOnLogin.mockClear() // reset le compteur d'appels
    const user = userEvent.setup()
    render(<LoginForm onLogin={mockOnLogin} />)

    await user.type(screen.getByLabelText("Email"), "a@b.com")
    await user.type(screen.getByLabelText("Mot de passe"), "123456")
    await user.click(screen.getByRole("button", { name: "Se connecter" }))
    await user.click(screen.getByRole("button", { name: "Se connecter" }))

    expect(mockOnLogin).toHaveBeenCalledTimes(2)
  })
})