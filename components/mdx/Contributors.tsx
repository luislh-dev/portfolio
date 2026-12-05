import { getContributors } from '@lib/contributions';
import Image from 'next/image';

interface ContribuitorProps {
  owner: string;
  repo: string;
}

/** Se renderiza en el servidor al generar la página del proyecto. */
export default async function Contributors({ owner, repo }: Readonly<ContribuitorProps>) {
  const contributors = await getContributors(owner, repo);

  return (
    <div className="flex gap-4">
      {contributors.length > 0 ? (
        contributors.map((contributor) => (
          <div key={contributor.id} className="flex">
            <a href={contributor.html_url} target="_blank" rel="noopener noreferrer">
              <Image
                src={contributor.avatar_url}
                alt={contributor.login}
                className="rounded-full"
                width={48}
                height={48}
              />
            </a>
          </div>
        ))
      ) : (
        <p className="text-gray-500">No hay contribuidores disponibles.</p>
      )}
    </div>
  );
}
