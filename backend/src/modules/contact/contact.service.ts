
import { prisma } from "../../config/database.js";
import type {
  CreateContactInput,
  ContactQueryInput,
  UpdateContactStatusInput,
} from "./contact.schema.js";

// Crear mensaje público
export const createContactMessage = async (data: CreateContactInput) => {
  return prisma.contactMessage.create({
    data: {
      name: data.name,
      email: data.email,
      subject: data.subject || null,
      message: data.message,
    },
    select: {
      id: true,
      createdAt: true,
    },
  });
};

// Listar mensajes con paginación y filtro
export const getContactMessages = async (query: ContactQueryInput) => {
  const { page, limit, status } = query;

  const where = status ? { status } : {};

  const [messages, total] = await Promise.all([
    prisma.contactMessage.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: {
        createdAt: "desc",
      },
    }),
    prisma.contactMessage.count({ where }),
  ]);

  return {
    messages,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

// Obtener mensaje por ID
export const getContactMessageById = async (id: string) => {
  return prisma.contactMessage.findUnique({
    where: { id },
  });
};

// Actualizar estado
export const updateContactMessageStatus = async (
  id: string,
  data: UpdateContactStatusInput
) => {
  return prisma.contactMessage.update({
    where: { id },
    data: {
      status: data.status,
    },
  });
};

// Eliminar mensaje
export const deleteContactMessage = async (id: string) => {
  return prisma.contactMessage.delete({
    where: { id },
  });
};
