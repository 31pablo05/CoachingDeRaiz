import React, { useState } from 'react';
import { CONTACT, WHATSAPP_DISPLAY, WHATSAPP_PHONE, WHATSAPP_URL } from '../lib/site';

const steps = [
  {
    label: 'Primer paso',
    text: 'Una conversación para entender el contexto, el desafío y lo que la organización necesita lograr.',
  },
  {
    label: 'Después',
    text: 'Te envío una propuesta con el formato sugerido, los objetivos, la duración y la inversión.',
  },
  {
    label: 'Modalidad',
    text: 'Presencial en CABA, GBA e interior del país, o virtual.',
  },
  {
    label: 'Con quiénes',
    text: 'Equipos directivos, mandos medios, equipos de operaciones y áreas en proceso de cambio.',
  },
];

const contactDetails = [
  {
    label: 'WhatsApp',
    value: WHATSAPP_DISPLAY,
    href: WHATSAPP_URL,
  },
  {
    label: 'Email',
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
  },
  {
    label: 'Instagram',
    value: CONTACT.instagramHandle,
    href: CONTACT.instagramUrl,
  },
  {
    label: 'LinkedIn',
    value: CONTACT.linkedinLabel,
    href: CONTACT.linkedinUrl,
  },
  {
    label: 'Ubicación',
    value: `${CONTACT.location} · ${CONTACT.locationDetail}`,
  },
];

const fieldClass = 'w-full rounded-xl border border-crema-dark bg-papel px-4 py-3 text-base text-tinta placeholder:text-tinta-soft/70';
const labelClass = 'mb-2 block text-sm font-semibold text-tinta';

// Key de Web3Forms (variable de entorno PUBLIC_WEB3FORMS_KEY en Vercel y en .env local).
// Si no está cargada, el formulario sigue funcionando por WhatsApp como antes.
const WEB3FORMS_KEY = import.meta.env.PUBLIC_WEB3FORMS_KEY;

const emptyForm = { name: '', email: '', company: '', role: '', phone: '', message: '' };

const Contact = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState('idle'); // idle | sending | ok | error

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendByWhatsApp = () => {
    const message = [
      'Hola Lucía, te escribo desde el sitio web.',
      '',
      `Nombre: ${formData.name}`,
      `Empresa: ${formData.company}`,
      formData.role ? `Cargo: ${formData.role}` : null,
      `Email: ${formData.email}`,
      formData.phone ? `Teléfono: ${formData.phone}` : null,
      '',
      formData.message,
    ].filter((line) => line !== null).join('\n');
    window.open(`https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (e.target.botcheck?.checked) return;

    if (!WEB3FORMS_KEY) {
      sendByWhatsApp();
      setFormData(emptyForm);
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Nueva consulta desde la web: ${formData.company || formData.name}`,
          from_name: 'Web Coaching de Raíz',
          replyto: formData.email,
          Nombre: formData.name,
          Email: formData.email,
          Empresa: formData.company,
          Cargo: formData.role || '-',
          Teléfono: formData.phone || '-',
          Mensaje: formData.message,
        }),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      setStatus('ok');
      setFormData(emptyForm);
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <section
        id="contacto"
        aria-labelledby="contacto-titulo"
        className="section-padding bg-bosque-darker text-crema"
      >
        <div className="container-custom grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow text-terracota-light">Cómo empezamos</p>
            <h2 id="contacto-titulo" className="mt-4 font-heading text-crema">De la primera charla al diseño</h2>
            <ul className="mt-10 divide-y divide-crema/15">
              {steps.map((step) => (
                <li key={step.label} className="grid gap-2 py-5 sm:grid-cols-[10.5rem_1fr] sm:items-baseline sm:gap-6">
                  <p className="font-body text-xs font-semibold uppercase tracking-[0.14em] text-terracota-light">{step.label}</p>
                  <p className="leading-relaxed text-crema">{step.text}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="rounded-[28px] bg-crema p-6 text-tinta shadow-soft sm:p-8">
              <h3 className="font-heading text-2xl font-medium text-tinta md:text-3xl">Contanos qué está pasando en tu equipo</h3>
              {status === 'ok' ? (
                <div className="mt-6 rounded-2xl bg-papel p-6 text-center" role="status">
                  <p className="font-heading text-2xl font-medium text-bosque-darker">¡Gracias!</p>
                  <p className="mt-2 leading-relaxed text-tinta-soft">
                    Recibí tu mensaje. Te respondo dentro de las próximas 48 hs hábiles.
                  </p>
                  <button type="button" onClick={() => setStatus('idle')} className="mt-5 text-sm font-semibold text-terracota-dark underline underline-offset-4">
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelClass}>Nombre y apellido *</label>
                    <input type="text" id="name" name="name" required autoComplete="name" value={formData.name} onChange={handleChange} className={fieldClass} placeholder="Tu nombre" />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass}>Email *</label>
                    <input type="email" id="email" name="email" required autoComplete="email" value={formData.email} onChange={handleChange} className={fieldClass} placeholder="tu@empresa.com" />
                  </div>
                  <div>
                    <label htmlFor="company" className={labelClass}>Empresa *</label>
                    <input type="text" id="company" name="company" required autoComplete="organization" value={formData.company} onChange={handleChange} className={fieldClass} placeholder="Tu organización" />
                  </div>
                  <div>
                    <label htmlFor="role" className={labelClass}>Cargo</label>
                    <input type="text" id="role" name="role" autoComplete="organization-title" value={formData.role} onChange={handleChange} className={fieldClass} placeholder="Ej: Gerente de RRHH" />
                  </div>
                </div>
                <div>
                  <label htmlFor="phone" className={labelClass}>Teléfono</label>
                  <input type="tel" id="phone" name="phone" autoComplete="tel" value={formData.phone} onChange={handleChange} className={fieldClass} placeholder="+54 9 11 1234-5678" />
                </div>
                <div>
                  <label htmlFor="message" className={labelClass}>¿Qué está pasando en tu equipo? *</label>
                  <textarea id="message" name="message" required value={formData.message} onChange={handleChange} rows="5" className={`${fieldClass} resize-none`} placeholder="Contanos brevemente el desafío…" />
                </div>
                {status === 'error' && (
                  <p className="rounded-xl bg-terracota/10 px-4 py-3 text-sm text-tinta" role="alert">
                    No se pudo enviar el mensaje. Probá de nuevo o{' '}
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-terracota-dark underline underline-offset-2">escribile por WhatsApp</a>.
                  </p>
                )}
                <button type="submit" className="btn-primary w-full disabled:cursor-wait disabled:opacity-70" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Enviando…' : WEB3FORMS_KEY ? 'Enviar mensaje' : 'Enviar mensaje por WhatsApp'}
                </button>
                <p className="text-center text-sm text-tinta-soft">
                  {WEB3FORMS_KEY ? (
                    <>
                      ¿Preferís WhatsApp?{' '}
                      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-bosque-dark underline underline-offset-2">Escribile directo</a>
                    </>
                  ) : (
                    'Al enviar, se abrirá WhatsApp con tu mensaje'
                  )}
                </p>
              </form>
              )}
            </div>

            <ul className="mt-8 divide-y divide-crema/15">
              {contactDetails.map((item) => (
                <li key={item.label} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:items-baseline sm:gap-4">
                  <p className="font-body text-xs font-semibold uppercase tracking-[0.14em] text-terracota-light">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                      rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                      className="break-all text-crema underline-offset-4 hover:underline"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-crema">{item.value}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="cierre-titulo" className="section-padding bg-gradient-radial from-naranja via-terracota to-terracota-dark text-center text-white">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/90">
              Coaching de equipos · Workshops · Intervenciones a medida
            </p>
            <h2 id="cierre-titulo" className="mt-4 font-heading text-white">¿Qué necesita mover tu organización?</h2>
            <p className="mt-5 text-base leading-relaxed text-white/90 md:text-lg">
              Empecemos por una conversación para entender el desafío.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-crema mt-8"
            >
              Contanos tu desafío
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
