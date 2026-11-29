const GITHUB_API_URL = 'https://api.github.com';

/** Cabeceras comunes para la API de GitHub. */
export function githubHeaders(token: string): HeadersInit {
  return {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${token}`,
    'X-GitHub-Api-Version': '2022-11-28',
  };
}

/**
 * GET a la API de GitHub con caché de datos de Next.js.
 * `revalidate` está en segundos.
 */
export function githubFetch(path: string, token: string, revalidate: number): Promise<Response> {
  return fetch(`${GITHUB_API_URL}${path}`, {
    headers: githubHeaders(token),
    next: { revalidate },
  });
}
