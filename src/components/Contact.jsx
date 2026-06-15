import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'

const IG_USER = 'santaballaarquitetura'

function greeting() {
  const h = new Date().getHours()
  if (h >= 5  && h < 12) return 'Bom dia'
  if (h >= 12 && h < 18) return 'Boa tarde'
  return 'Boa noite'
}

function buildMessage({ nome, tipo, mensagem }) {
  const lines = [`${greeting()}, Maria Clara!`, '']
  if (nome)     lines.push(`Me chamo ${nome} e vim pelo seu site.`)
  else          lines.push('Vim pelo seu site.')
  if (tipo)     lines.push(`Tenho interesse em ${tipo.toLowerCase()}.`)
  if (mensagem) lines.push('', mensagem)
  lines.push('', 'Poderia me passar mais informações?')
  return lines.join('\n')
}

const IconInstagram = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r=".5" fill="currentColor" stroke="none"/>
  </svg>
)

const IconMail = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="m2 7 10 7 10-7"/>
  </svg>
)

export default function Contact() {
  const leftRef  = useReveal()
  const formRef  = useReveal()

  const [fields, setFields] = useState({ nome: '', tipo: '', mensagem: '' })
  const [errors, setErrors] = useState({})
  const [sent,   setSent]   = useState(false)

  const preview = fields.nome || fields.mensagem ? buildMessage(fields) : ''

  const set = (k) => (e) => {
    setFields(f => ({ ...f, [k]: e.target.value }))
    if (errors[k]) setErrors(er => ({ ...er, [k]: false }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = {}
    if (!fields.nome.trim())     errs.nome = true
    if (!fields.mensagem.trim()) errs.mensagem = true
    if (Object.keys(errs).length) { setErrors(errs); return }

    const text = buildMessage(fields)
    const url  = `https://ig.me/m/${IG_USER}?text=${encodeURIComponent(text)}`
    setSent(true)
    setTimeout(() => window.open(url, '_blank', 'noopener,noreferrer'), 300)
  }

  return (
    <section id="contato" className="py-24 md:py-32 border-t border-ink-8">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-[2fr_3fr] gap-14 md:gap-20">

          {/* Left */}
          <div ref={leftRef} className="reveal">
            <p className="text-[.65rem] tracking-widest2 uppercase text-ink-40 mb-8">Contato</p>
            <h2 className="font-display font-light text-[clamp(2.2rem,4vw,3.2rem)] leading-[1.1] tracking-[-0.02em]">
              <em className="italic">Vamos criar</em><br />
              algo juntos?
            </h2>
            <p className="mt-5 text-ink-55 text-sm leading-[1.8] max-w-xs">
              Compartilhe sua ideia e conversamos sobre como posso ajudar a
              transformá-la em um espaço verdadeiramente seu.
            </p>

            <div className="mt-10 flex flex-col gap-4">
              <a
                href="https://www.instagram.com/santaballaarquitetura/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-ink-55 hover:text-ink transition-colors group"
              >
                <span className="w-8 h-8 border border-ink-14 rounded-full flex items-center justify-center group-hover:border-ink group-hover:bg-ink group-hover:text-canvas transition-all duration-200">
                  <IconInstagram />
                </span>
                @santaballaarquitetura
              </a>
              <a
                href="mailto:contato@santaballaarquitetura.com.br"
                className="flex items-center gap-3 text-sm text-ink-55 hover:text-ink transition-colors group"
              >
                <span className="w-8 h-8 border border-ink-14 rounded-full flex items-center justify-center group-hover:border-ink group-hover:bg-ink group-hover:text-canvas transition-all duration-200">
                  <IconMail />
                </span>
                contato@santaballaarquitetura.com.br
              </a>
            </div>
          </div>

          {/* Form */}
          <div ref={formRef} className="reveal" style={{ transitionDelay: '100ms' }}>
            {sent ? (
              <div className="flex flex-col items-start justify-center h-full gap-4 py-10">
                <div className="w-10 h-10 border border-ink rounded-full flex items-center justify-center text-ink text-lg">✓</div>
                <p className="font-display text-2xl font-light">Mensagem pronta!</p>
                <p className="text-ink-55 text-sm leading-relaxed max-w-xs">
                  O Instagram foi aberto com a mensagem já preenchida.<br />
                  É só apertar <strong>Enviar</strong>.
                </p>
                <button
                  onClick={() => { setSent(false); setFields({ nome: '', tipo: '', mensagem: '' }) }}
                  className="mt-2 text-xs tracking-[.1em] uppercase text-ink-40 hover:text-ink transition-colors underline underline-offset-4"
                >
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                {/* Row: nome + tipo */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Seu nome"
                      value={fields.nome}
                      onChange={set('nome')}
                      className={`w-full border-b py-3 text-sm bg-transparent outline-none placeholder:text-ink-40 transition-colors focus:border-ink ${errors.nome ? 'border-red-400 placeholder:text-red-300' : 'border-ink-14'}`}
                    />
                    {errors.nome && <p className="text-red-400 text-xs mt-1">Informe seu nome.</p>}
                  </div>
                  <div>
                    <select
                      value={fields.tipo}
                      onChange={set('tipo')}
                      className="w-full border-b border-ink-14 py-3 text-sm bg-transparent outline-none text-ink-55 focus:border-ink transition-colors appearance-none cursor-pointer"
                    >
                      <option value="" disabled>Tipo de projeto</option>
                      <option value="Projeto residencial">Projeto residencial</option>
                      <option value="Projeto comercial">Projeto comercial</option>
                      <option value="Reforma e interiores">Reforma e interiores</option>
                      <option value="Consultoria de espaço">Consultoria de espaço</option>
                      <option value="Outro">Outro</option>
                    </select>
                  </div>
                </div>

                {/* Mensagem */}
                <div>
                  <textarea
                    rows={4}
                    placeholder="Conte um pouco sobre seu projeto — tamanho, estilo, prazo…"
                    value={fields.mensagem}
                    onChange={set('mensagem')}
                    className={`w-full border-b py-3 text-sm bg-transparent outline-none placeholder:text-ink-40 resize-none transition-colors focus:border-ink ${errors.mensagem ? 'border-red-400 placeholder:text-red-300' : 'border-ink-14'}`}
                  />
                  {errors.mensagem && <p className="text-red-400 text-xs mt-1">Escreva uma mensagem.</p>}
                </div>

                {/* Preview */}
                {preview && (
                  <div className="bg-mist border-l-2 border-ink-14 px-4 py-3">
                    <p className="text-[.62rem] tracking-[.14em] uppercase text-ink-40 mb-2">Mensagem que será enviada</p>
                    <pre className="text-xs text-ink-55 leading-[1.75] whitespace-pre-wrap font-body">{preview}</pre>
                  </div>
                )}

                {/* Submit */}
                <div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 bg-ink text-canvas text-[.75rem] tracking-[.1em] uppercase px-7 py-3.5 rounded-full hover:opacity-80 transition-opacity duration-200"
                  >
                    Enviar pelo Instagram
                    <IconInstagram />
                  </button>
                  <p className="text-ink-40 text-xs mt-3 leading-relaxed">
                    Você será direcionado(a) para o Instagram com a mensagem já pronta — é só enviar.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
