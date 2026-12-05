import { IMPORTANT_REPOS } from '@/data/ImportantRepos';
import { githubFetch } from '@/lib/github';
import type { Contributor } from '@/types';
import type { MyContribution, MyContributionResponse } from '@/types/contributions';
import type { GitHubRepository, GitHubSearchIssuesResponse } from '@/types/github';

const ONE_HOUR = 60 * 60;
const ONE_DAY = 60 * 60 * 24;

const EMPTY_RESPONSE: MyContributionResponse = {
  total: 0,
  uniqueRepository: 0,
  contributions: [],
};

/** Extrae "owner/repo" de una repository_url como https://api.github.com/repos/owner/repo */
function getFullName(repositoryUrl: string): string {
  const [ownerName, repoName] = repositoryUrl.split('/').slice(-2);
  return `${ownerName}/${repoName}`;
}

/**
 * PRs mergeados del usuario en los repos importantes.
 * Se ejecuta solo en el servidor: el token nunca llega al navegador.
 * Si falta configuración o GitHub falla, devuelve una lista vacía.
 */
export async function getMyContributions(): Promise<MyContributionResponse> {
  const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
  const GITHUB_USERNAME = process.env.GITHUB_USERNAME;

  if (!GITHUB_TOKEN || !GITHUB_USERNAME) {
    console.warn('GITHUB_TOKEN o GITHUB_USERNAME no configurados: no se cargan contribuciones');
    return EMPTY_RESPONSE;
  }

  if (!IMPORTANT_REPOS.length) return EMPTY_RESPONSE;

  try {
    const repoQuery = IMPORTANT_REPOS.map((repo) => `repo:${repo}`).join(' ');
    const searchQuery = `author:${GITHUB_USERNAME} is:pull-request is:merged ${repoQuery}`;

    const response = await githubFetch(
      `/search/issues?q=${encodeURIComponent(searchQuery)}&sort=updated&order=desc&per_page=50`,
      GITHUB_TOKEN,
      ONE_HOUR
    );

    if (!response.ok) {
      console.warn(`Error en búsqueda de PRs: ${response.status}`);
      return EMPTY_RESPONSE;
    }

    const data: GitHubSearchIssuesResponse = await response.json();

    if (!data.items?.length) return EMPTY_RESPONSE;

    // Pedir cada repositorio una sola vez, aunque tenga varios PRs
    const uniqueFullNames = [...new Set(data.items.map((pr) => getFullName(pr.repository_url)))];
    const repoEntries = await Promise.all(
      uniqueFullNames.map(async (fullName) => {
        const repoResponse = await githubFetch(`/repos/${fullName}`, GITHUB_TOKEN, ONE_HOUR);
        const repoData: GitHubRepository | null = repoResponse.ok
          ? await repoResponse.json()
          : null;
        return [fullName, repoData] as const;
      })
    );
    const repos = new Map(repoEntries);

    const contributions: MyContribution[] = data.items.map((pr) => {
      const fullName = getFullName(pr.repository_url);
      const [ownerName, repoName] = fullName.split('/');
      const repoData = repos.get(fullName);

      return {
        id: pr.id.toString(),
        repository: {
          name: repoData?.name ?? repoName,
          fullName: repoData?.full_name ?? fullName,
          url: repoData?.html_url ?? `https://github.com/${fullName}`,
          owner: {
            login: repoData?.owner.login ?? ownerName,
            avatarUrl: repoData?.owner.avatar_url ?? pr.user.avatar_url,
            profileUrl: repoData?.owner.html_url ?? `https://github.com/${ownerName}`,
          },
        },
        lastContribution: pr.pull_request.merged_at ?? pr.updated_at,
        description: pr.title,
        contributor: pr.user.login,
        htmlUrl: pr.html_url,
      };
    });

    return {
      total: contributions.length,
      uniqueRepository: repos.size,
      contributions,
    };
  } catch (error) {
    console.error('Error al obtener contribuciones:', error);
    return EMPTY_RESPONSE;
  }
}

/** Contribuidores de un repositorio. Si GitHub falla, devuelve una lista vacía. */
export async function getContributors(owner: string, repo: string): Promise<Contributor[]> {
  try {
    const response = await githubFetch(
      `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contributors`,
      process.env.GITHUB_TOKEN,
      ONE_DAY
    );

    if (!response.ok) {
      console.warn(`Error al obtener contribuidores de ${owner}/${repo}: ${response.status}`);
      return [];
    }

    const data: unknown = await response.json();
    return Array.isArray(data) ? (data as Contributor[]) : [];
  } catch (error) {
    console.error(`Error al obtener contribuidores de ${owner}/${repo}:`, error);
    return [];
  }
}
