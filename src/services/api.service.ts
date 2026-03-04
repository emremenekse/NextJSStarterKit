"use client";

import { API_CONFIG, API_ENDPOINTS } from "@/config/api.config";
import type { ApiResponse } from "@/models/api-response.model";
import { loadingStore } from "@/utils/loading.store";
import { toast } from "@/utils/toast.util";

interface RequestOptions {
  showLoading?: boolean;
  showError?: boolean;
  showSuccess?: boolean;
  forceCsrfRefresh?: boolean;
}

class ApiService {
  private baseURL: string;
  private headers: HeadersInit;
  private isRefreshing = false;
  private refreshSubscribers: Array<(token: boolean) => void> = [];
  private csrfToken: string | null = null;
  private csrfTokenPromise: Promise<string | null> | null = null;

  constructor() {
    this.baseURL = API_CONFIG.BASE_URL;
    this.headers = {
      ...API_CONFIG.HEADERS,
    };
  }

  private async refreshToken(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseURL}${API_ENDPOINTS.AUTH.REFRESH}`, {
        method: "POST",
        headers: this.headers,
        credentials: "include",
      });

      if (response.ok) {
        return true;
      }

      this.handleRefreshFailure();
      return false;
    } catch {
      this.handleRefreshFailure();
      return false;
    }
  }

  private handleRefreshFailure(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem("user");
      window.location.href = API_CONFIG.LOGIN_PATH;
    }
  }

  private subscribeTokenRefresh(callback: (token: boolean) => void): void {
    this.refreshSubscribers.push(callback);
  }

  private onRefreshed(success: boolean): void {
    this.refreshSubscribers.forEach((callback) => callback(success));
    this.refreshSubscribers = [];
  }

  private async handleUnauthorized<T>(
    originalRequest: () => Promise<Response>,
    options: RequestOptions
  ): Promise<ApiResponse<T>> {
    if (!this.isRefreshing) {
      this.isRefreshing = true;

      const refreshSuccess = await this.refreshToken();
      this.isRefreshing = false;
      this.onRefreshed(refreshSuccess);

      if (refreshSuccess) {
        try {
          const response = await originalRequest();
          return await this.handleResponse<T>(response, options);
        } catch (error) {
          return this.handleError(error, options);
        }
      }

      return {
        success: false,
        message: "Your session has expired. Please sign in again.",
        errors: ["Unauthorized"],
      };
    }

    return new Promise((resolve) => {
      this.subscribeTokenRefresh(async (success: boolean) => {
        if (success) {
          try {
            const response = await originalRequest();
            resolve(await this.handleResponse<T>(response, options));
          } catch (error) {
            resolve(this.handleError(error, options));
          }
          return;
        }

        resolve({
          success: false,
          message: "Your session has expired. Please sign in again.",
          errors: ["Unauthorized"],
        });
      });
    });
  }

  private buildQueryString(params?: Record<string, string | number | boolean>): string {
    if (!params) return "";
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        query.append(key, String(value));
      }
    });
    const queryString = query.toString();
    return queryString ? `?${queryString}` : "";
  }

  private async ensureCsrfToken(forceRefresh = false): Promise<string | null> {
    if (forceRefresh) {
      this.csrfToken = null;
      this.csrfTokenPromise = null;
    }

    if (this.csrfToken) return this.csrfToken;
    if (this.csrfTokenPromise) return this.csrfTokenPromise;

    this.csrfTokenPromise = (async () => {
      try {
        const response = await fetch(`${this.baseURL}${API_ENDPOINTS.AUTH.GET_CSRF_TOKEN}`, {
          method: "GET",
          headers: this.headers,
          credentials: "include",
        });
        if (!response.ok) return null;

        const payload = await response.json();
        const token = payload?.data ?? payload;
        this.csrfToken = typeof token === "string" ? token : null;
        return this.csrfToken;
      } catch {
        return null;
      } finally {
        this.csrfTokenPromise = null;
      }
    })();

    return this.csrfTokenPromise;
  }

  clearCsrfToken(): void {
    this.csrfToken = null;
    this.csrfTokenPromise = null;
  }

  async get<T>(
    endpoint: string,
    params?: Record<string, string | number | boolean>,
    options: RequestOptions = { showLoading: true, showError: true }
  ): Promise<T> {
    const queryString = this.buildQueryString(params);
    const fullUrl = `${this.baseURL}${endpoint}${queryString}`;

    if (options.showLoading) loadingStore.startLoading();

    const makeRequest = () =>
      fetch(fullUrl, {
        method: "GET",
        headers: this.headers,
        credentials: "include",
      });

    try {
      const response = await makeRequest();
      if (response.status === 401) {
        const result = await this.handleUnauthorized<T>(makeRequest, options);
        if (!result.success) {
          throw new Error(result.message || "Request failed");
        }
        return result.data as T;
      }

      const result = await this.handleResponse<T>(response, options);
      if (!result.success) {
        throw new Error(result.message || "Request failed");
      }
      return result.data as T;
    } catch (error) {
      this.handleError(error, options);
      throw error;
    } finally {
      if (options.showLoading) loadingStore.stopLoading();
    }
  }

  async post<T>(
    endpoint: string,
    data: unknown,
    options: RequestOptions = { showLoading: true, showError: true, showSuccess: false }
  ): Promise<T> {
    if (options.showLoading) loadingStore.startLoading();
    const csrfToken = await this.ensureCsrfToken(Boolean(options.forceCsrfRefresh));

    const makeRequest = () => {
      const isFormData = data instanceof FormData;
      let headers: HeadersInit = isFormData ? {} : { ...this.headers };

      if (csrfToken) {
        headers = { ...headers, "X-CSRF-TOKEN": csrfToken };
      }

      return fetch(`${this.baseURL}${endpoint}`, {
        method: "POST",
        headers,
        credentials: "include",
        body: isFormData ? data : JSON.stringify(data),
      });
    };

    try {
      const response = await makeRequest();
      if (response.status === 401) {
        const result = await this.handleUnauthorized<T>(makeRequest, options);
        if (!result.success) {
          throw new Error(result.message || "Request failed");
        }
        return result.data as T;
      }

      const result = await this.handleResponse<T>(response, options);
      if (!result.success) {
        throw new Error(result.message || "Request failed");
      }

      return result.data as T;
    } finally {
      if (options.showLoading) loadingStore.stopLoading();
    }
  }

  async put<T>(
    endpoint: string,
    data: unknown,
    options: RequestOptions = { showLoading: true, showError: true, showSuccess: false }
  ): Promise<T> {
    if (options.showLoading) loadingStore.startLoading();
    const csrfToken = await this.ensureCsrfToken(Boolean(options.forceCsrfRefresh));

    let headers: HeadersInit = { ...this.headers };
    if (csrfToken) {
      headers = { ...headers, "X-CSRF-TOKEN": csrfToken };
    }

    const makeRequest = () =>
      fetch(`${this.baseURL}${endpoint}`, {
        method: "PUT",
        headers,
        credentials: "include",
        body: JSON.stringify(data),
      });

    try {
      const response = await makeRequest();
      if (response.status === 401) {
        const result = await this.handleUnauthorized<T>(makeRequest, options);
        if (!result.success) {
          throw new Error(result.message || "Request failed");
        }
        return result.data as T;
      }

      const result = await this.handleResponse<T>(response, options);
      if (!result.success) {
        throw new Error(result.message || "Request failed");
      }

      return result.data as T;
    } catch (error) {
      this.handleError(error, options);
      throw error;
    } finally {
      if (options.showLoading) loadingStore.stopLoading();
    }
  }

  async delete<T>(
    endpoint: string,
    options: RequestOptions = { showLoading: true, showError: true, showSuccess: false }
  ): Promise<T> {
    if (options.showLoading) loadingStore.startLoading();
    const csrfToken = await this.ensureCsrfToken(Boolean(options.forceCsrfRefresh));

    let headers: HeadersInit = { ...this.headers };
    if (csrfToken) {
      headers = { ...headers, "X-CSRF-TOKEN": csrfToken };
    }

    const makeRequest = () =>
      fetch(`${this.baseURL}${endpoint}`, {
        method: "DELETE",
        headers,
        credentials: "include",
      });

    try {
      const response = await makeRequest();
      if (response.status === 401) {
        const result = await this.handleUnauthorized<T>(makeRequest, options);
        if (!result.success) {
          throw new Error(result.message || "Request failed");
        }
        return result.data as T;
      }

      const result = await this.handleResponse<T>(response, options);
      if (!result.success) {
        throw new Error(result.message || "Request failed");
      }

      return result.data as T;
    } catch (error) {
      this.handleError(error, options);
      throw error;
    } finally {
      if (options.showLoading) loadingStore.stopLoading();
    }
  }

  private async handleResponse<T>(response: Response, options: RequestOptions): Promise<ApiResponse<T>> {
    try {
      if (response.status === 204) {
        const successResponse: ApiResponse<T> = {
          success: true,
          message: "Operation completed successfully",
          data: undefined as T,
        };
        if (options.showSuccess) {
          toast.success("Operation completed successfully");
        }
        return successResponse;
      }

      const data = await response.json();
      if (!response.ok) {
        const errorResponse: ApiResponse<T> = {
          success: false,
          message: data.message || "An error occurred",
          errors: data.errors || [],
        };

        if (options.showError) {
          toast.error(errorResponse.message || "An error occurred");
        }

        return errorResponse;
      }

      const successResponse: ApiResponse<T> = {
        success: true,
        message: data.message,
        data: data.data || data,
      };

      if (options.showSuccess && successResponse.message) {
        toast.success(successResponse.message);
      }

      return successResponse;
    } catch (parseError) {
      if (response.ok) {
        return {
          success: true,
          message: "Operation completed successfully",
          data: undefined as T,
        };
      }
      return this.handleError(parseError, options);
    }
  }

  private handleError<T>(error: unknown, options: RequestOptions): ApiResponse<T> {
    const err = error instanceof Error ? error : new Error(String(error));

    const errorResponse: ApiResponse<T> = {
      success: false,
      message: err.message || "A network error occurred",
      errors: [err.toString()],
    };

    if (options.showError) {
      toast.error(errorResponse.message || "Network error");
    }

    return errorResponse;
  }
}

export const apiService = new ApiService();
export type { RequestOptions };
