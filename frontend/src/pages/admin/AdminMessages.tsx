import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  getContactMessages,
  updateContactStatus,
  deleteContactMessage,
  type ContactMessage,
  type ContactPagination,
} from "../../services/contact.service";

export default function AdminMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [pagination, setPagination] = useState<ContactPagination | null>(null);
  const [statusFilter, setStatusFilter] = useState<
    ContactMessage["status"] | ""
  >("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(
    null,
  );

  const [currentPage, setCurrentPage] = useState(1);

  const loadMessages = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getContactMessages(
        currentPage,
        10,
        statusFilter || undefined,
      );

      setMessages(response.messages);
      setPagination(response.pagination);
    } catch {
      setError("No se pudieron cargar los mensajes.");
    } finally {
      setLoading(false);
    }
  }, [currentPage, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadMessages();
    }, 0);

    return () => clearTimeout(timer);
  }, [loadMessages]);

  const handleUpdateStatus = async (
    message: ContactMessage,
    status: ContactMessage["status"],
  ) => {
    try {
      setError("");

      await updateContactStatus(message.id, status);
      await loadMessages();

      if (selectedMessage?.id === message.id) {
        setSelectedMessage((previous) =>
          previous ? { ...previous, status } : null,
        );
      }
    } catch {
      setError("No se pudo actualizar el estado del mensaje.");
    }
  };

  const handleDeleteMessage = async (message: ContactMessage) => {
    const confirmed = window.confirm(
      `¿Estás seguro de eliminar el mensaje de "${message.name}"? Esta acción no se puede deshacer.`,
    );

    if (!confirmed) return;

    try {
      await deleteContactMessage(message.id);

      if (selectedMessage?.id === message.id) {
        setSelectedMessage(null);
      }

      await loadMessages();
    } catch {
      setError("No se pudo eliminar el mensaje.");
    }
  };

  return (
    <main className="min-h-screen bg-[#070b14] px-6 py-10 text-white">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8">
          <Link
            to="/admin/dashboard"
            className="mb-3 inline-block text-sm text-gray-400 hover:text-white"
          >
            ← Volver al dashboard
          </Link>

          <h1 className="text-3xl font-bold">Gestión de mensajes</h1>

          <p className="mt-2 text-gray-400">
            Consulta y administra los mensajes recibidos desde tu portafolio.
          </p>
        </header>

        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-gray-400">
              Total de mensajes: {pagination?.total ?? 0}
            </p>
          </div>

          <div>
            <label
              htmlFor="message-status-filter"
              className="mr-3 text-sm text-gray-400"
            >
              Filtrar por estado:
            </label>

            <select
              id="message-status-filter"
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(
                  event.target.value as ContactMessage["status"] | "",
                );
                setCurrentPage(1);
              }}
              className="rounded-lg border border-white/10 bg-[#111827] px-4 py-3 text-sm outline-none focus:border-blue-500"
            >
              <option value="">Todos</option>
              <option value="UNREAD">No leídos</option>
              <option value="READ">Leídos</option>
              <option value="REPLIED">Respondidos</option>
            </select>
          </div>
        </div>
      </div>

      {loading && <p className="text-gray-400">Cargando mensajes...</p>}

      {error && (
        <p role="alert" className="mb-4 text-red-400">
          {error}
        </p>
      )}

      {!loading && !error && messages.length === 0 && (
        <div className="rounded-xl border border-white/10 bg-[#111827] p-8 text-center">
          <p className="text-gray-400">No hay mensajes para mostrar.</p>
        </div>
      )}

      {!loading && !error && messages.length > 0 && (
        <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#111827]">
          <table className="w-full text-left">
            <thead className="border-b border-white/10 text-sm text-gray-400">
              <tr>
                <th className="px-6 py-4">Remitente</th>
                <th className="px-6 py-4">Asunto</th>
                <th className="px-6 py-4">Fecha</th>
                <th className="px-6 py-4">Estado</th>
                <th className="px-6 py-4">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {messages.map((message) => (
                <tr
                  key={message.id}
                  className="border-b border-white/5 last:border-0"
                >
                  <td className="px-6 py-4">
                    <p className="font-medium">{message.name}</p>
                    <p className="text-sm text-gray-400">{message.email}</p>
                  </td>

                  <td className="px-6 py-4 text-gray-400">
                    {message.subject || "Sin asunto"}
                  </td>

                  <td className="px-6 py-4 text-gray-400">
                    {new Date(message.createdAt).toLocaleDateString("es-PE")}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs ${
                        message.status === "UNREAD"
                          ? "bg-yellow-500/10 text-yellow-400"
                          : message.status === "READ"
                            ? "bg-blue-500/10 text-blue-400"
                            : "bg-green-500/10 text-green-400"
                      }`}
                    >
                      {message.status === "UNREAD"
                        ? "No leído"
                        : message.status === "READ"
                          ? "Leído"
                          : "Respondido"}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => setSelectedMessage(message)}
                        className="rounded-lg bg-blue-600/10 px-3 py-2 text-sm text-blue-400 hover:bg-blue-600/20"
                      >
                        Ver
                      </button>

                      <button
                        onClick={() => handleDeleteMessage(message)}
                        className="rounded-lg bg-red-600/10 px-3 py-2 text-sm text-red-400 hover:bg-red-600/20"
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selectedMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-[#111827] p-6 shadow-2xl">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">Detalle del mensaje</h2>
                <p className="mt-1 text-sm text-gray-400">
                  Recibido el{" "}
                  {new Date(selectedMessage.createdAt).toLocaleString("es-PE")}
                </p>
              </div>

              <button
                onClick={() => setSelectedMessage(null)}
                className="text-gray-400 hover:text-white"
                aria-label="Cerrar detalle"
              >
                ✕
              </button>
            </div>

            <div className="mb-5 space-y-3">
              <div>
                <p className="text-sm text-gray-400">Nombre</p>
                <p>{selectedMessage.name}</p>
              </div>

              <div>
                <p className="text-sm text-gray-400">Correo electrónico</p>
                <a
                  href={`mailto:${selectedMessage.email}`}
                  className="text-blue-400 hover:underline"
                >
                  {selectedMessage.email}
                </a>
              </div>

              <div>
                <p className="text-sm text-gray-400">Asunto</p>
                <p>{selectedMessage.subject || "Sin asunto"}</p>
              </div>

              <div>
                <p className="mb-2 text-sm text-gray-400">Mensaje</p>
                <div className="whitespace-pre-wrap rounded-lg bg-[#070b14] p-4 text-gray-200">
                  {selectedMessage.message}
                </div>
              </div>
            </div>

            <div className="mb-6">
              <label
                htmlFor="message-status"
                className="mb-2 block text-sm text-gray-400"
              >
                Estado del mensaje
              </label>

              <select
                id="message-status"
                value={selectedMessage.status}
                onChange={(event) =>
                  handleUpdateStatus(
                    selectedMessage,
                    event.target.value as ContactMessage["status"],
                  )
                }
                className="w-full rounded-lg border border-white/10 bg-[#070b14] px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="UNREAD">No leído</option>
                <option value="READ">Leído</option>
                <option value="REPLIED">Respondido</option>
              </select>
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => setSelectedMessage(null)}
                className="rounded-lg bg-gray-700 px-5 py-2 hover:bg-gray-600"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {!loading && pagination && pagination.totalPages > 1 && (
        <div className="mt-8 flex items-center justify-between">
          <p className="text-sm text-gray-400">
            Página {pagination.page} de {pagination.totalPages}
          </p>

          <div className="flex gap-3">
            <button
              onClick={() => setCurrentPage((page) => page - 1)}
              disabled={currentPage <= 1}
              className="rounded-lg border border-white/10 px-4 py-2 text-sm hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Anterior
            </button>

            <button
              onClick={() => setCurrentPage((page) => page + 1)}
              disabled={currentPage >= pagination.totalPages}
              className="rounded-lg border border-white/10 px-4 py-2 text-sm hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Siguiente
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
