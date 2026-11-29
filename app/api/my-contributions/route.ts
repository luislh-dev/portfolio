import { IMPORTANT_REPOS } from '@/data/ImportantRepos';
import { githubFetch } from '@/lib/github';
import type { MyContribution, MyContributionResponse } from '@/types/contributions';
import type { GitHubRepository, GitHubSearchIssuesResponse } from '@/types/github';

const ONE_HOUR = 60 * 60;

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

export async function GET(): Promise<Response> {
  const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
  const GITHUB_USERNAME = process.env.GITHUB_USERNAME;

  if (!GITHUB_TOKEN || !GITHUB_USERNAME) {
    return new Response('Credenciales de GitHub no configuradas', { status: 500 });
  }

  if (!IMPORTANT_REPOS.length) {
    return Response.json(EMPTY_RESPONSE);
  }

  try {
    // Buscar PRs mergeados del usuario en los repos importantes
    const repoQuery = IMPORTANT_REPOS.map((repo) => `repo:${repo}`).join(' ');
    const searchQuery = `author:${GITHUB_USERNAME} is:pull-request is:merged ${repoQuery}`;

    const response = await githubFetch(
      `/search/issues?q=${encodeURIComponent(searchQuery)}&sort=updated&order=desc&per_page=50`,
      GITHUB_TOKEN,
      ONE_HOUR
    );

    if (!response.ok) {
      console.warn(`Error en búsqueda de PRs: ${response.status}`);
      return Response.json(EMPTY_RESPONSE);
    }

    const data: GitHubSearchIssuesResponse = await response.json();

    if (!data.items?.length) {
      return Response.json(EMPTY_RESPONSE);
    }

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

    const responseData: MyContributionResponse = {
      total: contributions.length,
      uniqueRepository: repos.size,
      contributions,
    };

    return Response.json(responseData, {
      headers: {
        'Cache-Control': `public, s-maxage=${ONE_HOUR}, stale-while-revalidate=86400`,
      },
    });
  } catch (error) {
    console.error('Error al obtener contribuciones:', error);
    return Response.json(EMPTY_RESPONSE, { status: 500 });
  }
}
