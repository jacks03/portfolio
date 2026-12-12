import api from "./api";

export interface CreateContactInput {
  name: string;
  email: string;
  message: string;
  subject?: string;
}

interface ContactResponse {
  success: boolean;
  message: string;
}


export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  status: "UNREAD" | "READ" | "REPLIED";
  createdAt: string;
  updatedAt: string;
}

export interface ContactPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

interface ContactsResponse {
  success: boolean;
  data: {
    messages: ContactMessage[];
    pagination: ContactPagination;
  };
}


export const sendContactMessage = async (
  data: CreateContactInput
): Promise<ContactResponse> => {
  const response = await api.post<ContactResponse>("/contact", data);

  return response.data;
};


export const getContactMessages = async (
  page = 1,
  limit = 10,
  status?: ContactMessage["status"]
) => {
  const response = await api.get<ContactsResponse>("/contact", {
    params: {
      page,
      limit,
      ...(status ? { status } : {}),
    },
  });

  return response.data.data;
};

export const updateContactStatus = async (
  id: string,
  status: ContactMessage["status"]
): Promise<ContactMessage> => {
  const response = await api.patch<{
    success: boolean;
    message: string;
    data: ContactMessage;
  }>(`/contact/${id}/status`, { status });

  return response.data.data;
};

export const deleteContactMessage = async (
  id: string
): Promise<void> => {
  await api.delete(`/contact/${id}`);
};
