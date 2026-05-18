import { useEffect, useState } from "react"

const First = () => {
  return (
    <div>
        <h1>Error Component</h1>
    </div>
  )
}

const Second = () => {
    return (
        <div>
            <h1>Data is OK component</h1>
        </div>
    )
}

const Third = () => {
    return (
        <div>
            <h1>Pas de data mais pas d'erreur</h1>
        </div>
    )
}

const Fourth = () => {
    return (
        <div>
            <h1>Is loading ...</h1>
        </div>
    )
}

const MultipleComp = () => {
    const [data, setData] = useState(null)
    const [isLoading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const url = 'https://jsonplaceholder.typicode.com/users'

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true)
                const res = await fetch(url)
                if (!res.ok) throw new Error("Erreur")
                const json = await res.json()
                console.log(json);
                
                setData(json)
            } catch {
                setError("Erreur de chargement")
            } finally {
                setTimeout(() => {
                console.log("Retardée d'une seconde.");
                setLoading(false)
                }, 2000);
            }
        }
        fetchData()
    }, [url])

    if (isLoading) return <Fourth />
    if (error) return <First />
    if (!data) return <Third />
    return <Second />
}

export default MultipleComp