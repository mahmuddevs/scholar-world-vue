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
      const response = await fetch(`${baseUrl}${endpoint}`, {
        method,
        headers: {
          "Content-Type": "application/json",
          ...headers,
        },
        credentials: isPrivate ? "include" : "same-origin",
        body: body ? JSON.stringify(body) : null,
      });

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
