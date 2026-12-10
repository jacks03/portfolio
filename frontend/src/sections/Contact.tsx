
import { useState } from "react";
import type { FormEvent } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import SectionTitle from "../components/ui/SectionTitle";
import { personalInfo } from "../data/portfolio";
import { sendContactMessage } from "../services/contact.service";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setLoading(true);
      setSuccess(null);
      setError(null);

      const response = await sendContactMessage({
        name,
        email,
        message,
      });

      setSuccess(response.message);

      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setError(
        "No se pudo enviar el mensaje. Inténtalo nuevamente."
      );
    } finally {
      setLoading(false);
    }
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
              <p className="text-sm text-slate-500">
                Correo electrónico
              </p>
              <p className="text-white">{personalInfo.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#0c1422] p-5">
            <MapPin className="text-cyan-400" size={25} />
            <div>
              <p className="text-sm text-slate-500">
                Ubicación
              </p>
              <p className="text-white">{personalInfo.location}</p>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-white/10 bg-[#0c1422] p-7"
        >
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm text-slate-300"
            >
              Nombre completo
            </label>

            <input
              id="name"
              type="text"
              required
              minLength={2}
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-input"
              placeholder="Tu nombre"
              disabled={loading}
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm text-slate-300"
            >
              Correo electrónico
            </label>

            <input
              id="email"
              type="email"
              required
              maxLength={150}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
              placeholder="correo@ejemplo.com"
              disabled={loading}
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="mb-2 block text-sm text-slate-300"
            >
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
              disabled={loading}
            />
          </div>

          {success && (
            <p className="text-sm text-green-400" role="status">
              {success}
            </p>
          )}

          {error && (
            <p className="text-sm text-red-400" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Enviando..." : "Enviar mensaje"}
            <Send size={18} />
          </button>
        </form>
      </div>
    </section>
  );
}
