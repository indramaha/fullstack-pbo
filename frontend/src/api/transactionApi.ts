import { apiClient } from "./client";
import type {
  CheckoutRequest,
  CreateTransactionRequest,
  Transaction,
} from "../types/transaction";

export const transactionApi = {
  getAll: () => apiClient.get<Transaction[]>("/transactions").then((r) => r.data),

  getById: (id: number) => apiClient.get<Transaction>(`/transactions/${id}`).then((r) => r.data),

  create: (payload: CreateTransactionRequest) =>
    apiClient.post<Transaction>("/transactions", payload).then((r) => r.data),

  checkout: (id: number, payload: CheckoutRequest) =>
    apiClient.post<Transaction>(`/transactions/${id}/checkout`, payload).then((r) => r.data),

  getStruk: (id: number) =>
    apiClient.get<string>(`/transactions/${id}/struk`, { responseType: "text" }).then((r) => r.data),
};
