import { useRouter } from "vue-router";

export type FetchOptions<TBody = unknown> = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: TBody;
  private?: boolean;
  headers?: Record<string, string>;
};

export type ApiError = {
  message: string;
  status?: number;
};

export default function useFetch() {
  const baseUrl = import.meta.env.VITE_API_BACKEND_URL as string;
  const router = useRouter();

  const getFetch = async <TResponse = unknown, TBody = unknown>(
    endpoint: string,
    options: FetchOptions<TBody> = {},
  ): Promise<TResponse> => {
    const {
      method = "GET",
      body,
      private: isPrivate = false,
      headers = {},
    } = options;

    try {
      // Request interceptor
      const token = localStorage.getItem("token");

      const requestHeaders: Record<string, string> = {
        "Content-Type": "application/json",
        ...headers,
      };

      // Add bearer token if private request
      if (isPrivate && token) {
        requestHeaders.Authorization = `Bearer ${token}`;
      }

      const response = await fetch(`${baseUrl}${endpoint}`, {
        method,
        headers: requestHeaders,
        credentials: isPrivate ? "include" : "same-origin",
        body: body ? JSON.stringify(body) : null,
      });

      // Response interceptor
      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("token");

        // redirect to login
        router.push("/auth/login");

        throw {
          message: "Unauthorized access",
          status: response.status,
        } as ApiError;
      }

      const data = (await response.json()) as TResponse & {
        message?: string;
      };

      if (!response.ok) {
        throw {
          message: data?.message || "Something went wrong",
          status: response.status,
        } as ApiError;
      }

      return data;
    } catch (error) {
      console.error("Fetch error:", error);
      throw error as ApiError;
    }
  };

  return { getFetch };
}