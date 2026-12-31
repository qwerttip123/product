import axios from "axios";
import type { ProductDto, ProductInput } from "../types/Product";

const instance = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const productApi = {
  getList: () => instance.get<ProductDto[]>("/product"),

  insert: (data: ProductInput) => instance.post<string>("/product", data),
  getDetail: (num: number) => instance.get<ProductDto>(`/product/${num}`),
};
