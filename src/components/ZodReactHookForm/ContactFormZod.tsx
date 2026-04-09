import { useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

const contactSchema = z.object({
  firstName: z.string().min(1, "Prénom requis"),
  lastName: z.string().min(1, "Nom requis"),
  email: z.string().email("Email invalide"),
  phone: z.string().min(10, "Minimum 10 caractères").optional().or(z.literal("")),
  company: z.string().optional(),
  message: z.string().min(10, "Minimum 10 caractères").max(500, "Maximum 500 caractères"),
})

type ContactFormData = z.infer<typeof contactSchema>

const ContactForm = () => {
  const {
  register,
  handleSubmit,
  reset,
  control,
  formState: { errors, isSubmitting },
} = useForm<ContactFormData>({
  resolver: zodResolver(contactSchema),
  defaultValues: {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  },
})

  const messageValue = useWatch({ control, name: "message", defaultValue: "" })

  const onSubmit = async (data: ContactFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    console.log("données validées:", data)
    reset()
  }

  return (
    <div>
      <h2>Formulaire de contact</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Prénom *</label>
          <input {...register("firstName")} placeholder="Prénom" />
          {errors.firstName && <span style={{ color: "red" }}>{errors.firstName.message}</span>}
        </div>

        <div>
          <label>Nom *</label>
          <input {...register("lastName")} placeholder="Nom" />
          {errors.lastName && <span style={{ color: "red" }}>{errors.lastName.message}</span>}
        </div>

        <div>
          <label>Email *</label>
          <input {...register("email")} placeholder="email@exemple.com" />
          {errors.email && <span style={{ color: "red" }}>{errors.email.message}</span>}
        </div>

        <div>
          <label>Téléphone</label>
          <input {...register("phone")} placeholder="0612345678" />
          {errors.phone && <span style={{ color: "red" }}>{errors.phone.message}</span>}
        </div>

        <div>
          <label>Entreprise</label>
          <input {...register("company")} placeholder="Entreprise (optionnel)" />
        </div>

        <div>
          <label>Message *</label>
          <textarea {...register("message")} placeholder="Votre message..." rows={4} />
          <span>{messageValue.length}/500</span>
          {errors.message && <span style={{ color: "red" }}>{errors.message.message}</span>}
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Envoi en cours..." : "Envoyer"}
        </button>
      </form>
    </div>
  )
}

export default ContactForm