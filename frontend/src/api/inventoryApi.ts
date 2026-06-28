import { apiClient } from "./client";
import type {
  CreateMerchandiseRequest,
  CreateSupplementRequest,
  Merchandise,
  PhysicalProduct,
  Supplement,
} from "../types/product";

export const inventoryApi = {
  getAllProducts: () => apiClient.get<PhysicalProduct[]>("/products").then((r) => r.data),

  getById: (id: number) => apiClient.get<PhysicalProduct>(`/products/${id}`).then((r) => r.data),

  getLowStock: (threshold = 5) =>
    apiClient
      .get<PhysicalProduct[]>("/products/low-stock", { params: { threshold } })
      .then((r) => r.data),

  updateStok: (id: number, jumlah: number) =>
    apiClient.patch<PhysicalProduct>(`/products/${id}/stok`, { jumlah }).then((r) => r.data),

  deleteProduct: (id: number) => apiClient.delete(`/products/${id}`),

  // ---- Supplement ----
  getAllSupplements: () =>
    apiClient.get<Supplement[]>("/products/supplements").then((r) => r.data),

  createSupplement: (payload: CreateSupplementRequest) =>
    apiClient.post<Supplement>("/products/supplements", payload).then((r) => r.data),

  // ---- Merchandise ----
  getAllMerchandise: () =>
    apiClient.get<Merchandise[]>("/products/merchandise").then((r) => r.data),

  createMerchandise: (payload: CreateMerchandiseRequest) =>
    apiClient.post<Merchandise>("/products/merchandise", payload).then((r) => r.data),
};
