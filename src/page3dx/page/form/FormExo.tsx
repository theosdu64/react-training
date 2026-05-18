import { useState, type ChangeEvent, type FormEvent } from "react"

type formData = {
    name : string,
    email : string,
    message : string
}

const FormExo = () => {
    const [formData, setFormData] = useState<formData>({
        name : "",
        email : "",
        message : ""
    })

    const handleChange = (e : ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const {name , value } = e.target
        console.log({name , value});
        console.log(e.target);
        setFormData((prev) => ({...prev, [name] : value}))
    }

    const handleSubmit = (e : FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        console.log(formData);
    }

      return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="name"           
                placeholder="Nom"
                value={formData.name}
                onChange={handleChange}
            />
            <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
            />
            <textarea
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
            />
            <button type="submit">Envoyer</button>
        </form>
    )
}

export default FormExo