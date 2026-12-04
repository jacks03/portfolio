
import type { Request, Response } from "express";

import {
  createContactSchema,
  contactQuerySchema,
  contactIdSchema,
  updateContactStatusSchema,
} from "./contact.schema.js";

import {
  createContactMessage,
  getContactMessages,
  getContactMessageById,
  updateContactMessageStatus,
  deleteContactMessage,
} from "./contact.service.js";

// Crear mensaje público
export const createContact = async (
  req: Request,
  res: Response
): Promise<void> => {
  const validation = createContactSchema.safeParse(req.body);

  if (!validation.success) {
    res.status(400).json({
      success: false,
      message: "Los datos enviados no son validos.",
      errors: validation.error.flatten().fieldErrors,
    });
    return;
  }

  await createContactMessage(validation.data);

  res.status(201).json({
    success: true,
    message: "Mensaje enviado correctamente.",
  });
};

// Listar mensajes (ADMIN)
export const getContacts = async (
  req: Request,
  res: Response
): Promise<void> => {
  const validation = contactQuerySchema.safeParse(req.query);

  if (!validation.success) {
    res.status(400).json({
      success: false,
      message: "Parámetros de consulta inválidos.",
      errors: validation.error.flatten().fieldErrors,
    });
    return;
  }

  const result = await getContactMessages(validation.data);

  res.status(200).json({
    success: true,
    data: result,
  });
};

// Obtener mensaje por ID (ADMIN)
export const getContactById = async (
  req: Request,
  res: Response
): Promise<void> => {
  const validation = contactIdSchema.safeParse(req.params);

  if (!validation.success) {
    res.status(400).json({
      success: false,
      message: "ID de mensaje inválido.",
    });
    return;
  }

  const contact = await getContactMessageById(validation.data.id);

  if (!contact) {
    res.status(404).json({
      success: false,
      message: "Mensaje no encontrado.",
    });
    return;
  }

  res.status(200).json({
    success: true,
    data: contact,
  });
};

// Actualizar estado (ADMIN)
export const updateContactStatus = async (
  req: Request,
  res: Response
): Promise<void> => {
  const idValidation = contactIdSchema.safeParse(req.params);
  const bodyValidation = updateContactStatusSchema.safeParse(req.body);

  if (!idValidation.success || !bodyValidation.success) {
    res.status(400).json({
      success: false,
      message: "Datos inválidos.",
      errors: {
        params: idValidation.success
          ? undefined
          : idValidation.error.flatten().fieldErrors,
        body: bodyValidation.success
          ? undefined
          : bodyValidation.error.flatten().fieldErrors,
      },
    });
    return;
  }

  const contact = await getContactMessageById(idValidation.data.id);

  if (!contact) {
    res.status(404).json({
      success: false,
      message: "Mensaje no encontrado.",
    });
    return;
  }

  const updatedContact = await updateContactMessageStatus(
    idValidation.data.id,
    bodyValidation.data
  );

  res.status(200).json({
    success: true,
    message: "Estado del mensaje actualizado correctamente.",
    data: updatedContact,
  });
};

// Eliminar mensaje (ADMIN)
export const deleteContact = async (
  req: Request,
  res: Response
): Promise<void> => {
  const validation = contactIdSchema.safeParse(req.params);

  if (!validation.success) {
    res.status(400).json({
      success: false,
      message: "ID de mensaje inválido.",
    });
    return;
  }

  const contact = await getContactMessageById(validation.data.id);

  if (!contact) {
    res.status(404).json({
      success: false,
      message: "Mensaje no encontrado.",
    });
    return;
  }

  await deleteContactMessage(validation.data.id);

  res.status(200).json({
    success: true,
    message: "Mensaje eliminado correctamente.",
  });
};
