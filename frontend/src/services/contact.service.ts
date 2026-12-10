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

export const sendContactMessage = async (
  data: CreateContactInput
): Promise<ContactResponse> => {
  const response = await api.post<ContactResponse>("/contact", data);

  return response.data;
};