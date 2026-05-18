2. Error Boundaries
Quand un composant crash en React, toute l'app devient blanche. Un Error Boundary attrape l'erreur et affiche un fallback propre.
C'est le seul cas où on utilise une classe en React (pas de hook pour ça) :
tsx// components/ErrorBoundary.tsx
import { Component } from "react"
import type { ReactNode } from "react"

type Props = {
  children: ReactNode
  fallback?: ReactNode
}

type State = {
  hasError: boolean
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: Error) {
    console.error("Erreur attrapée:", error)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div>
          <h2>Quelque chose s'est mal passé</h2>
          <button onClick={() => this.setState({ hasError: false })}>
            Réessayer
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

export default ErrorBoundary
Utilisation — tu wraps les zones à risque :
tsx// Autour de toute l'app
<ErrorBoundary>
  <App />
</ErrorBoundary>

// Ou autour d'un widget spécifique
<ErrorBoundary fallback={<p>Ce widget a crashé</p>}>
  <PartList />
</ErrorBoundary>

// Tu peux en mettre plusieurs
<div>
  <ErrorBoundary fallback={<p>Widget A en erreur</p>}>
    <WidgetA />
  </ErrorBoundary>
  <ErrorBoundary fallback={<p>Widget B en erreur</p>}>
    <WidgetB />
  </ErrorBoundary>
</div>