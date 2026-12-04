import { useState } from "react";
import type { FormEvent } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import SectionTitle from "../components/ui/SectionTitle";
import { personalInfo } from "../data/portfolio";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

 function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Contacto desde mi portafolio - ${name}`
    );

    const body = encodeURIComponent(
      `Nombre: ${name}\nCorreo: ${email}\n\nMensaje:\n${message}`
    );

    window.location.href =
      `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="section-container">
      <SectionTitle
        eyebrow="Hablemos"
        title="Contacto"
        description="¿Tienes una oportunidad profesional o un proyecto tecnológico? Me gustaría conversar contigo."
      />

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#0c1422] p-5">
            <Mail className="text-cyan-400" size={25} />
            <div>
              <p className="text-sm text-slate-500">Correo electrónico</p>
              <p className="text-white">{personalInfo.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#0c1422] p-5">
            <MapPin className="text-cyan-400" size={25} />
            <div>
              <p className="text-sm text-slate-500">Ubicación</p>
              <p className="text-white">{personalInfo.location}</p>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-white/10 bg-[#0c1422] p-7"
        >
          <div>
            <label htmlFor="name" className="mb-2 block text-sm text-slate-300">
              Nombre completo
            </label>

            <input
              id="name"
              type="text"
              required
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-input"
              placeholder="Tu nombre"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm text-slate-300">
              Correo electrónico
            </label>

            <input
              id="email"
              type="email"
              required
              maxLength={254}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
              placeholder="correo@ejemplo.com"
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm text-slate-300">
              Mensaje
            </label>

            <textarea
              id="message"
              required
              minLength={10}
              maxLength={3000}
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="form-input resize-none"
              placeholder="Cuéntame sobre tu propuesta..."
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-cyan-300"
          >
            Enviar mensaje
            <Send size={18} />
          </button>
        </form>
      </div>
    </section>
  );
}
