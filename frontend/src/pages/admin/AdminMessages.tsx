
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Eye,
  Inbox,
  Mail,
  MailOpen,
  MessageSquareText,
  RefreshCw,
  Trash2,
  UserRound,
  X,
} from "lucide-react";

import {
  getContactMessages,
  updateContactStatus,
  deleteContactMessage,
  type ContactMessage,
  type ContactPagination,
} from "../../services/contact.service";

const statusConfig = {
  UNREAD: {
    label: "No leído",
    className: "border-amber-400/20 bg-amber-400/10 text-amber-400",
    icon: Clock3,
  },
  READ: {
    label: "Leído",
    className: "border-blue-400/20 bg-blue-400/10 text-blue-400",
    icon: MailOpen,
  },
  REPLIED: {
    label: "Respondido",
    className: "border-emerald-400/20 bg-emerald-400/10 text-emerald-400",
    icon: CheckCircle2,
  },
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("es-PE", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatDateTime(date: string) {
  return new Date(date).toLocaleString("es-PE", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function StatusBadge({ status }: { status: ContactMessage["status"] }) {
  const config = statusConfig[status];
  const StatusIcon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${config.className}`}
    >
      <StatusIcon size={13} />
      {config.label}
    </span>
  );
}

export default function AdminMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [pagination, setPagination] = useState<ContactPagination | null>(null);

  const [statusFilter, setStatusFilter] = useState<
    ContactMessage["status"] | ""
  >("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedMessage, setSelectedMessage] =
    useState<ContactMessage | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [updatingMessageId, setUpdatingMessageId] = useState<string | null>(
    null,
  );
  const [deletingMessageId, setDeletingMessageId] = useState<string | null>(
    null,
  );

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
    if (message.status === status || updatingMessageId) return;

    try {
      setError("");
      setUpdatingMessageId(message.id);

      await updateContactStatus(message.id, status);

      setSelectedMessage((previous) =>
        previous?.id === message.id ? { ...previous, status } : previous,
      );

      await loadMessages();
    } catch {
      setError("No se pudo actualizar el estado del mensaje.");
    } finally {
      setUpdatingMessageId(null);
    }
  };

  const handleDeleteMessage = async (message: ContactMessage) => {
    const confirmed = window.confirm(
      `¿Estás seguro de eliminar el mensaje de "${message.name}"? Esta acción no se puede deshacer.`,
    );

    if (!confirmed || deletingMessageId) return;

    try {
      setError("");
      setDeletingMessageId(message.id);

      await deleteContactMessage(message.id);

      if (selectedMessage?.id === message.id) {
        setSelectedMessage(null);
      }

      await loadMessages();
    } catch {
      setError("No se pudo eliminar el mensaje.");
    } finally {
      setDeletingMessageId(null);
    }
  };

  const unreadCount = messages.filter(
    (message) => message.status === "UNREAD",
  ).length;

  const readCount = messages.filter(
    (message) => message.status === "READ",
  ).length;

  const repliedCount = messages.filter(
    (message) => message.status === "REPLIED",
  ).length;

  return (
    <main className="min-h-screen bg-[#070b14] px-4 py-6 text-white sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <header className="mb-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
                <MessageSquareText className="text-cyan-400" size={20} />
              </div>

              <div>
                <p className="font-mono text-sm font-bold tracking-wider text-white">
                  KJARIS<span className="text-cyan-400">.DEV</span>
                </p>
                <p className="text-xs text-gray-500">Panel de administración</p>
              </div>
            </div>

            <Link
              to="/admin/dashboard"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-300 transition hover:border-cyan-400/30 hover:bg-cyan-400/5 hover:text-cyan-400"
            >
              <ArrowLeft size={16} />
              Dashboard
            </Link>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                  Comunicación
                </span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Mensajes de contacto
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-400">
                Consulta, organiza y administra los mensajes recibidos desde
                tu portafolio.
              </p>
            </div>

            <button
              onClick={loadMessages}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm text-gray-300 transition hover:border-cyan-400/30 hover:text-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RefreshCw
                size={15}
                className={loading ? "animate-spin" : ""}
              />
              Actualizar
            </button>
          </div>
        </header>

        {/* Statistics */}
        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-xl border border-white/10 bg-[#111827] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-400">Total de mensajes</p>
              <Inbox size={19} className="text-cyan-400" />
            </div>
            <p className="mt-3 text-3xl font-bold tabular-nums">
              {pagination?.total ?? 0}
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Mensajes recibidos
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#111827] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-400">No leídos</p>
              <Clock3 size={19} className="text-amber-400" />
            </div>
            <p className="mt-3 text-3xl font-bold tabular-nums text-amber-400">
              {unreadCount}
            </p>
            <p className="mt-1 text-xs text-gray-500">
              En esta página
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#111827] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-400">Leídos</p>
              <MailOpen size={19} className="text-blue-400" />
            </div>
            <p className="mt-3 text-3xl font-bold tabular-nums text-blue-400">
              {readCount}
            </p>
            <p className="mt-1 text-xs text-gray-500">
              En esta página
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#111827] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-400">Respondidos</p>
              <CheckCircle2 size={19} className="text-emerald-400" />
            </div>
            <p className="mt-3 text-3xl font-bold tabular-nums text-emerald-400">
              {repliedCount}
            </p>
            <p className="mt-1 text-xs text-gray-500">
              En esta página
            </p>
          </div>
        </section>

        {/* Messages */}
        <section className="overflow-hidden rounded-xl border border-white/10 bg-[#111827]">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-semibold">Bandeja de entrada</h2>
              <p className="mt-1 text-xs text-gray-500">
                Gestiona los mensajes de tus visitantes.
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <label
                htmlFor="message-status-filter"
                className="text-xs text-gray-400"
              >
                Filtrar por estado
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
                className="rounded-lg border border-white/10 bg-[#070b14] px-4 py-2.5 text-sm text-gray-200 outline-none transition focus:border-cyan-400"
              >
                <option value="">Todos los mensajes</option>
                <option value="UNREAD">No leídos</option>
                <option value="READ">Leídos</option>
                <option value="REPLIED">Respondidos</option>
              </select>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="m-5 flex flex-col gap-3 rounded-lg border border-red-400/20 bg-red-400/5 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-3">
                <AlertCircle size={19} className="shrink-0 text-red-400" />
                <p className="text-sm text-red-400">{error}</p>
              </div>

              <button
                onClick={loadMessages}
                className="text-sm text-red-300 transition hover:text-white"
              >
                Reintentar
              </button>
            </div>
          )}

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <RefreshCw
                size={28}
                className="animate-spin text-cyan-400"
              />
              <p className="mt-4 text-sm text-gray-400">
                Cargando mensajes...
              </p>
            </div>
          ) : messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-5 py-20 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-[#070b14]">
                <Inbox size={28} className="text-gray-500" />
              </div>

              <h3 className="font-semibold text-gray-200">
                No hay mensajes
              </h3>

              <p className="mt-2 max-w-sm text-sm text-gray-500">
                {statusFilter
                  ? "No se encontraron mensajes con el estado seleccionado."
                  : "Cuando alguien complete el formulario de contacto, sus mensajes aparecerán aquí."}
              </p>
            </div>
          ) : (
            <>
              {/* Desktop table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-left">
                  <thead className="border-b border-white/10 bg-white/[0.02]">
                    <tr className="text-xs uppercase tracking-wider text-gray-500">
                      <th className="px-6 py-4 font-medium">Remitente</th>
                      <th className="px-6 py-4 font-medium">Asunto</th>
                      <th className="px-6 py-4 font-medium">Fecha</th>
                      <th className="px-6 py-4 font-medium">Estado</th>
                      <th className="px-6 py-4 text-right font-medium">
                        Acciones
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-white/5">
                    {messages.map((message) => (
                      <tr
                        key={message.id}
                        className="transition hover:bg-white/[0.02]"
                      >
                        <td className="px-6 py-4">
                          <p className="font-medium text-gray-200">
                            {message.name}
                          </p>
                          <p className="mt-1 text-xs text-gray-500">
                            {message.email}
                          </p>
                        </td>

                        <td className="max-w-xs px-6 py-4">
                          <p className="truncate text-sm text-gray-400">
                            {message.subject || "Sin asunto"}
                          </p>
                        </td>

                        <td className="px-6 py-4 text-sm text-gray-400">
                          {formatDate(message.createdAt)}
                        </td>

                        <td className="px-6 py-4">
                          <StatusBadge status={message.status} />
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => setSelectedMessage(message)}
                              aria-label={`Ver mensaje de ${message.name}`}
                              title="Ver mensaje"
                              className="rounded-lg border border-cyan-400/20 bg-cyan-400/5 p-2 text-cyan-400 transition hover:bg-cyan-400/15"
                            >
                              <Eye size={16} />
                            </button>

                            <button
                              onClick={() => handleDeleteMessage(message)}
                              disabled={deletingMessageId === message.id}
                              aria-label={`Eliminar mensaje de ${message.name}`}
                              title="Eliminar mensaje"
                              className="rounded-lg border border-red-400/20 bg-red-400/5 p-2 text-red-400 transition hover:bg-red-400/15 disabled:opacity-50"
                            >
                              {deletingMessageId === message.id ? (
                                <RefreshCw size={16} className="animate-spin" />
                              ) : (
                                <Trash2 size={16} />
                              )}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile cards */}
              <div className="space-y-3 p-4 md:hidden">
                {messages.map((message) => (
                  <article
                    key={message.id}
                    className="rounded-xl border border-white/10 bg-[#070b14] p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
                          <UserRound size={18} className="text-cyan-400" />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-gray-200">
                            {message.name}
                          </p>
                          <p className="truncate text-xs text-gray-500">
                            {message.email}
                          </p>
                        </div>
                      </div>

                      <StatusBadge status={message.status} />
                    </div>

                    <div className="mt-4 border-t border-white/5 pt-3">
                      <p className="truncate text-sm text-gray-300">
                        {message.subject || "Sin asunto"}
                      </p>

                      <p className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                        <CalendarDays size={13} />
                        {formatDate(message.createdAt)}
                      </p>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() => setSelectedMessage(message)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-cyan-400/20 bg-cyan-400/5 py-2.5 text-sm text-cyan-400 transition hover:bg-cyan-400/15"
                      >
                        <Eye size={15} />
                        Ver mensaje
                      </button>

                      <button
                        onClick={() => handleDeleteMessage(message)}
                        disabled={deletingMessageId === message.id}
                        aria-label={`Eliminar mensaje de ${message.name}`}
                        className="flex items-center justify-center rounded-lg border border-red-400/20 bg-red-400/5 px-4 text-red-400 transition hover:bg-red-400/15 disabled:opacity-50"
                      >
                        {deletingMessageId === message.id ? (
                          <RefreshCw size={16} className="animate-spin" />
                        ) : (
                          <Trash2 size={16} />
                        )}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </section>

        {/* Pagination */}
        {!loading && pagination && pagination.totalPages > 1 && (
          <div className="mt-6 flex flex-col gap-4 rounded-xl border border-white/10 bg-[#111827] p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-gray-400">
              Página{" "}
              <span className="font-semibold text-white">
                {pagination.page}
              </span>{" "}
              de{" "}
              <span className="font-semibold text-white">
                {pagination.totalPages}
              </span>
              <span className="ml-2 text-gray-500">
                ({pagination.total} mensajes)
              </span>
            </p>

            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage((page) => page - 1)}
                disabled={currentPage <= 1}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm text-gray-300 transition hover:border-cyan-400/30 hover:text-cyan-400 disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none"
              >
                <ChevronLeft size={16} />
                Anterior
              </button>

              <button
                onClick={() => setCurrentPage((page) => page + 1)}
                disabled={currentPage >= pagination.totalPages}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm text-gray-300 transition hover:border-cyan-400/30 hover:text-cyan-400 disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none"
              >
                Siguiente
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Message detail modal */}
      {selectedMessage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedMessage(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="message-modal-title"
            className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-[#111827] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-white/10 p-5 sm:p-6">
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-cyan-400" />
                  <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                    Detalle del mensaje
                  </span>
                </div>

                <h2
                  id="message-modal-title"
                  className="text-xl font-bold"
                >
                  Mensaje recibido
                </h2>

                <p className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                  <CalendarDays size={14} />
                  {formatDateTime(selectedMessage.createdAt)}
                </p>
              </div>

              <button
                onClick={() => setSelectedMessage(null)}
                aria-label="Cerrar detalle"
                className="rounded-lg border border-white/10 p-2 text-gray-400 transition hover:bg-white/5 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="max-h-[65vh] space-y-5 overflow-y-auto p-5 sm:p-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="mb-2 flex items-center gap-2 text-xs text-gray-500">
                    <UserRound size={14} />
                    Remitente
                  </p>
                  <p className="font-medium text-gray-200">
                    {selectedMessage.name}
                  </p>
                </div>

                <div>
                  <p className="mb-2 flex items-center gap-2 text-xs text-gray-500">
                    <Mail size={14} />
                    Correo electrónico
                  </p>
                  <a
                    href={`mailto:${selectedMessage.email}`}
                    className="break-all text-sm text-cyan-400 transition hover:text-cyan-300 hover:underline"
                  >
                    {selectedMessage.email}
                  </a>
                </div>
              </div>

              <div className="border-t border-white/5 pt-5">
                <p className="mb-2 text-xs text-gray-500">Asunto</p>
                <p className="text-sm text-gray-200">
                  {selectedMessage.subject || "Sin asunto"}
                </p>
              </div>

              <div className="border-t border-white/5 pt-5">
                <p className="mb-3 flex items-center gap-2 text-xs text-gray-500">
                  <MessageSquareText size={14} />
                  Contenido del mensaje
                </p>

                <div className="rounded-xl border border-white/5 bg-[#070b14] p-4 text-sm leading-relaxed whitespace-pre-wrap text-gray-300">
                  {selectedMessage.message}
                </div>
              </div>

              <div className="border-t border-white/5 pt-5">
                <label
                  htmlFor="message-status"
                  className="mb-3 block text-xs text-gray-500"
                >
                  Estado del mensaje
                </label>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <select
                    id="message-status"
                    value={selectedMessage.status}
                    disabled={updatingMessageId === selectedMessage.id}
                    onChange={(event) =>
                      handleUpdateStatus(
                        selectedMessage,
                        event.target.value as ContactMessage["status"],
                      )
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#070b14] px-4 py-3 text-sm text-gray-200 outline-none transition focus:border-cyan-400 disabled:opacity-50"
                  >
                    <option value="UNREAD">No leído</option>
                    <option value="READ">Leído</option>
                    <option value="REPLIED">Respondido</option>
                  </select>

                  {updatingMessageId === selectedMessage.id && (
                    <span className="flex shrink-0 items-center gap-2 text-xs text-gray-400">
                      <RefreshCw size={14} className="animate-spin" />
                      Actualizando...
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex justify-end border-t border-white/10 p-5 sm:p-6">
              <button
                onClick={() => setSelectedMessage(null)}
                className="rounded-lg border border-white/10 px-5 py-2.5 text-sm text-gray-300 transition hover:bg-white/5 hover:text-white"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
