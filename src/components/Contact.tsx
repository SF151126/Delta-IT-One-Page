
import { useRef, useState, type SubmitEvent } from 'react'
import emailjs from '@emailjs/browser'

function Contact() {
  const form = useRef<HTMLFormElement>(null)

  const [isSending, setIsSending] = useState(false)
  const [status, setStatus] = useState('')

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!form.current) return

    setIsSending(true)
    setStatus('')

    console.log(
    'Public Key carregada:',
    Boolean(import.meta.env.VITE_EMAILJS_PUBLIC_KEY)
    )

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      )

      setStatus('Mensagem enviada com sucesso!')
      form.current.reset()

    } catch (error) {
      console.error('Erro ao enviar mensagem:', error)
      setStatus('Não foi possível enviar sua mensagem. Tente novamente.')

    } finally {
      setIsSending(false)
    }
  }

  return (
    <section id="contato" className="section contact">
      <div className="container contact-content">
        <div>
          <p className="eyebrow">ENTRE EM CONTATO</p>

          <h2>Vamos conversar?</h2>

          <p>
            Conte-nos um pouco sobre sua necessidade. Estamos prontos
            para conversar sobre como a tecnologia pode ajudar o seu
            negócio.
          </p>
        </div>

        <form ref={form} onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="nome">Nome</label>

            <input
              id="nome"
              name="name"
              type="text"
              placeholder="Seu nome"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">E-mail</label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="seu@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="empresa">Empresa</label>

            <input
              id="empresa"
              name="company"
              type="text"
              placeholder="Nome da empresa"
            />
          </div>

          <div className="form-group">
            <label htmlFor="mensagem">Mensagem</label>

            <textarea
              id="mensagem"
              name="message"
              rows={5}
              placeholder="Como podemos ajudar?"
              required
            />
          </div>

          <button type="submit" disabled={isSending}>
            {isSending ? 'Enviando...' : 'Enviar mensagem'}
          </button>

          {status && (
            <p role="status" aria-live="polite">
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

export default Contact
