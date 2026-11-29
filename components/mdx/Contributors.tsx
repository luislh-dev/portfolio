'use client';

import { Skeleton } from '@components/wireframes/Skeleton';
import type { Contributor } from '@types';
import Image from 'next/image';
import { useEffect, useState } from 'react';

interface ContribuitorProps {
  owner: string;
  repo: string;
}

export default function Contributors({ owner, repo }: Readonly<ContribuitorProps>) {
  const [contributors, setContributors] = useState<Contributor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!owner || !repo) return;

    setLoading(true);

    const params = new URLSearchParams({ owner, repo });

    fetch(`/api/contributors?${params}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Respuesta ${res.status}`);
        return res.json() as Promise<Contributor[]>;
      })
      .then((data) => {
        if (Array.isArray(data)) setContributors(data);
      })
      .catch((error) => {
        console.error('Error al obtener contribuidores', error);
      })
      .finally(() => setLoading(false));
  }, [owner, repo]);

  return (
    <div className="flex gap-4">
      {loading ? (
        // Skeleton loading state
        Array.from({ length: 2 }, (_, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: lista estática de placeholders
          <Skeleton key={index} shape="circle" w={48} h={48} isLoading={loading} />
        ))
      ) : contributors.length > 0 ? (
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
