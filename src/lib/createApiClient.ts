const BASE = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/$/, '') ?? '';

function apiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return BASE ? `${BASE}${normalizedPath}` : normalizedPath;
}

interface ApiClientOptions {
  tokenKey: string;
  loginPath: string;
}

export function createApiClient({ tokenKey, loginPath }: ApiClientOptions) {
  function getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(tokenKey);
  }

  function saveToken(token: string): void {
    localStorage.setItem(tokenKey, token);
  }

  async function fetchWithAuth(path: string, init: RequestInit = {}): Promise<Response> {
    const token = getToken();
    const res = await fetch(apiUrl(path), {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...(init.headers as Record<string, string>),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });

    if (res.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem(tokenKey);
      window.location.href = loginPath;
    }

    return res;
  }

  return { fetch: fetchWithAuth, saveToken, getToken };
}
