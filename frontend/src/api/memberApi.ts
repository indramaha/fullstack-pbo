import { apiClient } from "./client";
import type {
  CreateGymMemberRequest,
  GymMember,
  PerpanjangMembershipRequest,
} from "../types/user";

export const memberApi = {
  getAll: () => apiClient.get<GymMember[]>("/members").then((r) => r.data),

  getById: (id: number) => apiClient.get<GymMember>(`/members/${id}`).then((r) => r.data),

  create: (payload: CreateGymMemberRequest) =>
    apiClient.post<GymMember>("/members", payload).then((r) => r.data),

  perpanjang: (id: number, payload: PerpanjangMembershipRequest) =>
    apiClient.patch<GymMember>(`/members/${id}/perpanjang`, payload).then((r) => r.data),

  delete: (id: number) => apiClient.delete(`/members/${id}`),
};
