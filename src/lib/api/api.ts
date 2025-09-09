const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://dummyjson.com";

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";

interface ApiOptions extends RequestInit {
  params?: Record<string, string | number>;
  json?: unknown;
}

function buildUrl(endpoint: string, params?: Record<string, string | number>) {
  const url = new URL(endpoint, API_BASE);
  if (params) {
    Object.entries(params).forEach(([key, value]) =>
      url.searchParams.append(key, String(value))
    );
  }
  return url.toString();
}

export default async function apiBase<TResponse>(
  endpoint: string,
  method: HttpMethod = "GET",
  options: ApiOptions = {}
): Promise<TResponse> {
  const { params, json, headers, ...rest } = options;

  const url = buildUrl(endpoint, params);
  const res = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(headers || {}),
    },
    body: json ? JSON.stringify(json) : undefined,
    ...rest,
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`API Error ${res.status}: ${errorText || res.statusText}`);
  }

  return res.json() as Promise<TResponse>;
}

