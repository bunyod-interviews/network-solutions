import axios, { AxiosError } from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL;

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

type ErrorDetail = string | { msg?: string }[] | undefined;

const readErrorDetail = (detail: ErrorDetail): string | undefined => {
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail)) {
    return detail
      .map((item) => item.msg)
      .filter(Boolean)
      .join(", ");
  }
  return undefined;
};

export const toFriendlyApiError = (
  error: unknown,
  fallback = "Request failed. Please try again.",
): string => {
  if (!axios.isAxiosError(error)) return fallback;
  const axiosError = error as AxiosError<{
    detail?: ErrorDetail;
    message?: string;
  }>;
  const detail = readErrorDetail(axiosError.response?.data?.detail);
  if (detail) return detail;
  if (axiosError.response?.data?.message)
    return axiosError.response.data.message;
  if (axiosError.message) return axiosError.message;
  return fallback;
};

export const buildBasicAuthHeader = (
  username: string,
  password: string,
): Record<string, string> => ({
  Authorization: `Basic ${btoa(`${username}:${password}`)}`,
});
