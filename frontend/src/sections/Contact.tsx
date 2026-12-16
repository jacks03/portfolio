
import { useState } from "react";
import type { FormEvent } from "react";
import {
  Mail,
  MapPin,
  Send,
  CheckCircle2,
} from "lucide-react";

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
        "No se pudo enviar el mensaje. Inténtalo nuevamente.",
      );
    } finally {
      setLoading(false);
    }
  }

  function clearFeedback() {
    if (success) setSuccess(null);
    if (error) setError(null);
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-container"
    >
      <SectionTitle
        id="contact-heading"
        eyebrow="Hablemos"
        title="Contacto"
        description="¿Tienes una oportunidad profesional o un proyecto tecnológico? Me gustaría conversar contigo."
      />

      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-5">
          <article className="rounded-2xl border border-white/10 bg-[#0c1422] p-6 transition-colors hover:border-cyan-400/30 sm:p-7">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10">
                <Mail
                  className="text-cyan-400"
                  size={23}
                  aria-hidden="true"
                />
              </div>

              <div className="min-w-0">
                <p className="text-sm text-slate-500">
                  Correo electrónico
                </p>

                <a
                  href={`mailto:${personalInfo.email}`}
                  className="mt-1 block break-all font-medium text-white transition-colors hover:text-cyan-300"
                >
                  {personalInfo.email}
                </a>
              </div>
            </div>
          </article>

          <article className="rounded-2xl border border-white/10 bg-[#0c1422] p-6 transition-colors hover:border-cyan-400/30 sm:p-7">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10">
                <MapPin
                  className="text-cyan-400"
                  size={23}
                  aria-hidden="true"
                />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Ubicación
                </p>

                <p className="mt-1 font-medium text-white">
                  {personalInfo.location}
                </p>
              </div>
            </div>
          </article>

          <div className="rounded-2xl border border-cyan-400/10 bg-cyan-400/5 p-6">
            <h3 className="font-semibold text-white">
              ¿Trabajamos juntos?
            </h3>

            <p className="mt-2 text-sm leading-7 text-slate-400">
              Estoy abierto a conversar sobre oportunidades
              laborales, proyectos de desarrollo web y
              soluciones tecnológicas.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          aria-label="Formulario de contacto"
          className="space-y-5 rounded-2xl border border-white/10 bg-[#0c1422] p-6 sm:p-8"
        >
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              Nombre completo
            </label>

            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              minLength={2}
              maxLength={100}
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                clearFeedback();
              }}
              className="form-input"
              placeholder="Tu nombre"
              disabled={loading}
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              Correo electrónico
            </label>

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={150}
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                clearFeedback();
              }}
              className="form-input"
              placeholder="correo@ejemplo.com"
              disabled={loading}
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between gap-3">
              <label
                htmlFor="message"
                className="text-sm font-medium text-slate-300"
              >
                Mensaje
              </label>

              <span
                className="text-xs text-slate-500"
                aria-live="polite"
              >
                {message.length}/3000
              </span>
            </div>

            <textarea
              id="message"
              name="message"
              required
              minLength={10}
              maxLength={3000}
              rows={6}
              value={message}
              onChange={(event) => {
                setMessage(event.target.value);
                clearFeedback();
              }}
              className="form-input resize-y"
              placeholder="Cuéntame sobre tu propuesta..."
              disabled={loading}
            />
          </div>

          {success && (
            <div
              role="status"
              aria-live="polite"
              className="flex items-start gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-4"
            >
              <CheckCircle2
                size={20}
                className="mt-0.5 shrink-0 text-emerald-400"
                aria-hidden="true"
              />

              <p className="text-sm leading-6 text-emerald-400">
                {success}
              </p>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-400/20 bg-red-400/5 p-4"
            >
              <p className="text-sm leading-6 text-red-400">
                {error}
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-950 transition-colors hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Enviando mensaje..." : "Enviar mensaje"}

            <Send
              size={18}
              aria-hidden="true"
              className={loading ? "animate-pulse" : ""}
            />
          </button>

          <p className="text-center text-xs leading-5 text-slate-500">
            Tus datos se utilizarán únicamente para responder
            a tu mensaje.
          </p>
        </form>
      </div>
    </section>
  );
}
