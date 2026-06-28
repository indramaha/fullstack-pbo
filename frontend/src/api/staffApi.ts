import { apiClient } from "./client";
import type { CreateStaffRequest, Staff } from "../types/user";

export const staffApi = {
  getAll: () => apiClient.get<Staff[]>("/staff").then((r) => r.data),

  getById: (id: number) => apiClient.get<Staff>(`/staff/${id}`).then((r) => r.data),

  create: (payload: CreateStaffRequest) =>
    apiClient.post<Staff>("/staff", payload).then((r) => r.data),

  delete: (id: number) => apiClient.delete(`/staff/${id}`),
};
