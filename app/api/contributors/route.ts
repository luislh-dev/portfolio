import { PROJECT_REPOS } from '@/data/ProjectRepos';
import { githubFetch } from '@/lib/github';

const ONE_DAY = 60 * 60 * 24;

export async function GET(req: Request): Promise<Response> {
  const { searchParams } = new URL(req.url);
  const owner = searchParams.get('owner');
  const repo = searchParams.get('repo');
  const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

  if (!owner || !repo) {
    return new Response('Faltan parámetros owner y repo', { status: 400 });
  }

  // Solo se permiten los repos de los proyectos, para que nadie use el token con repos arbitrarios
  const fullName = `${owner}/${repo}`.toLowerCase();
  const allowedRepo = PROJECT_REPOS.find((r) => r.toLowerCase() === fullName);
  if (!allowedRepo) {
    return new Response('Repositorio no permitido', { status: 403 });
  }

  if (!GITHUB_TOKEN) {
    return new Response('Credenciales de GitHub no configuradas', { status: 500 });
  }

  try {
    const response = await githubFetch(`/repos/${allowedRepo}/contributors`, GITHUB_TOKEN, ONE_DAY);

    if (!response.ok) {
      return new Response(`Error al obtener contribuidores (${response.status})`, {
        status: response.status,
      });
    }

    const contributors = await response.json();
    return Response.json(contributors, {
      headers: {
        'Cache-Control': `public, s-maxage=${ONE_DAY}, stale-while-revalidate=${ONE_DAY}`,
      },
    });
  } catch {
    return new Response('Error interno del servidor', { status: 500 });
  }
}
