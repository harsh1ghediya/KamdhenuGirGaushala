import axiosInstance from "./axiosInstance";

// -------------------- COMMON TYPES --------------------

export interface ApiResponse<T> {
  statusCode: number;
  message: string;
  result: T;
}

// -------------------- PRODUCT TYPES --------------------

export interface Product {
  _id: string;
  name: string;
  productType: string;
  price: number;
  quantity: number;
  quantityType: string;
  isActive: boolean;
  image?: string;
}

export interface ProductListPayload {
  search: string;
  pageNumber: number;
  perpage: number;
}

export interface ProductListResult {
  imageBase: string;
  productList: Product[];
}

export interface ProductDetailsPayload {
  id: string;
}

export interface ProductDetailsResult {
  imageBase: string;
  productData: {
    _id: string;
    name: string;
    productType: string;
    description: string;
    price: number;
    quantity: number;
    quantityType: string;
    tag: string;
    images: string[];
    isActive: boolean;
    isDeleted: boolean;
    createdAt: string;
    updatedAt: string;
  };
}

// -------------------- TESTIMONIAL TYPES --------------------

export interface Testimonial {
  _id: string;
  customerName: string;
  reattings: number;
  description: string;
  location: string;
  createdAt: string;
  updatedAt: string;
}

export interface TestimonialListPayload {
  search: string;
  pageNumber: number;
  perpage: number;
}

export type TestimonialListResult = Testimonial[];

export interface AddTestimonialPayload {
  customerName: string;
  reattings: number;
  description: string;
  location: string;
}

// -------------------- COUNT TYPE --------------------

export interface CountResult {
  totalCount: number;
}

// -------------------- API METHODS --------------------

// USER
export const fetchUserData = (): Promise<ApiResponse<any>> => {
  return axiosInstance.post("user/fetchUserData", {});
};

// PRODUCTS
export const fetchProductList = (
  payload: ProductListPayload
): Promise<ApiResponse<ProductListResult>> => {
  return axiosInstance.post("/product/productList", payload);
};

export const fetchProductDetails = (
  payload: ProductDetailsPayload
): Promise<ApiResponse<ProductDetailsResult>> => {
  return axiosInstance.post("/product/productDetails", payload);
};

export const addProduct = (
  formData: FormData
): Promise<ApiResponse<any>> => {
  return axiosInstance.post("/product/addProduct", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const deleteProduct = (data: { id: string }) => {
  return axiosInstance.post("/product/deleteProduct", data);
};

export const updateProductStatus = (data: { id: string }) => {
  return axiosInstance.post("/product/updateStatus", data);
};

// PRODUCT COUNT
export const fetchProductListCount = (): Promise<ApiResponse<CountResult>> => {
  return axiosInstance.post("/product/productListCount", {});
};

// TESTIMONIALS
export const fetchTestimonialsList = (
  payload: TestimonialListPayload
): Promise<ApiResponse<TestimonialListResult>> => {
  return axiosInstance.post("/testimonials/testimonialsList", payload);
};

export const addTestimonial = (
  data: AddTestimonialPayload
): Promise<ApiResponse<any>> => {
  return axiosInstance.post("/testimonials/addTestimonial", data);
};

export const deleteTestimonial = (data: { id: string }) => {
  return axiosInstance.post("/testimonials/deleteTestimonial", data);
};

// TESTIMONIAL COUNT
export const fetchTestimonialsListCount = (): Promise<ApiResponse<CountResult>> => {
  return axiosInstance.post("/testimonials/testimonialsListCount", {});
};

// PROFILE
export const getProfile = () => {
  return axiosInstance.get("/profile");
};

export const updateProfile = (data: any) => {
  return axiosInstance.put("/profile", data);
};
