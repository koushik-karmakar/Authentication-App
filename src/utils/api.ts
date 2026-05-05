const BASE = "https://api.freeapi.app/api/v1/users";

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  const json = await res.json();

  if (!res.ok || !json.success) {
    throw new Error(json.message || `HTTP ${res.status}`);
  }

  return json;
}

export const api = {
  register: (body: Record<string, string>) =>
    request("/register", { method: "POST", body: JSON.stringify(body) }),

  login: (body: Record<string, string>) =>
    request("/login", { method: "POST", body: JSON.stringify(body) }),

  logout: () => request("/logout", { method: "POST" }),

  currentUser: () => request("/current-user", { method: "GET" }),
};
