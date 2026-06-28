import { apiClient } from "./client";
import type { CreateMembershipPlanRequest, MembershipPlan } from "../types/product";

export const membershipPlanApi = {
  getAll: () => apiClient.get<MembershipPlan[]>("/membership-plans").then((r) => r.data),

  getById: (id: number) =>
    apiClient.get<MembershipPlan>(`/membership-plans/${id}`).then((r) => r.data),

  create: (payload: CreateMembershipPlanRequest) =>
    apiClient.post<MembershipPlan>("/membership-plans", payload).then((r) => r.data),

  setDiskon: (id: number, persen: number) =>
    apiClient
      .patch<MembershipPlan>(`/membership-plans/${id}/diskon`, { persen })
      .then((r) => r.data),
};
