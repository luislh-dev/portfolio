import clsx from 'clsx';
import Image from 'next/image';
import type { MyContribution, MyContributionResponse } from '@/types/contributions';
import { Item } from './Item';
import Items from './Items';
import { Link } from './mdx/custom-components/Link';

interface ContributionsProps {
  contributions: MyContribution[];
}

function Contributions({ contributions }: Readonly<ContributionsProps>) {
  return (
    <>
      {contributions.map((contribution) => (
        <Items date={contribution.lastContribution} key={contribution.id}>
          <Item>
            <div className="flex flex-col gap-2">
              <div className="flex flex-row gap-4">
                <a
                  href={contribution.repository.owner.profileUrl}
                  target="_blank"
                  rel="noreferrer nofollow"
                >
                  <Image
                    className="h-10 w-10 rounded-full"
                    src={contribution.repository.owner.avatarUrl}
                    alt={contribution.repository.owner.login}
                    width={40}
                    height={40}
                  />
                </a>
                <div>
                  <div className="font-bold text-2xl text-primary-500 underline">
                    <a href={contribution.repository.url} target="_blank" rel="noreferrer nofollow">
                      {contribution.repository.name}
                    </a>
                  </div>
                </div>
              </div>
              <div className="text-lg text-slate-500">{contribution.description}</div>
              <div className="mt-2">
                <Link href={contribution.htmlUrl}>Ver PR</Link>
              </div>
            </div>
          </Item>
        </Items>
      ))}
    </>
  );
}

interface ContributionsStatsProps {
  total: number;
  uniqueRepository: number;
}

function ContributionsStats({ total, uniqueRepository }: Readonly<ContributionsStatsProps>) {
  return (
    <div className={clsx('-mt-48 hidden', 'lg:block')}>
      <div className={clsx('sticky top-24 z-10 w-64', 'xl:w-[272px]', 'fm:relative fm:top-0')}>
        <div
          className={clsx(
            'rounded-xl border border-divider-light bg-white p-6',
            'dark:border-divider-dark dark:bg-[#161e31] dark:shadow-2xl'
          )}
        >
          <div className="mb-4 pb-3 border-b border-divider-light dark:border-divider-dark">
            <div className="font-bold text-lg text-slate-800 dark:text-slate-200">
              Mis contribuciones
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex flex-row justify-between items-center py-2">
              <div className="font-medium text-sm text-slate-600 dark:text-slate-400">
                Total contribuciones
              </div>
              <div className="font-bold text-lg text-blue-600 dark:text-blue-400">{total}</div>
            </div>
            <div className="flex flex-row justify-between items-center py-2">
              <div className="font-medium text-sm text-slate-600 dark:text-slate-400">
                Repositorios únicos
              </div>
              <div className="font-bold text-lg text-green-600 dark:text-green-400">
                {uniqueRepository}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface MyContributionsProps {
  data: MyContributionResponse;
}

export default function MyContributions({ data }: Readonly<MyContributionsProps>) {
  return (
    <div className="content-wrapper">
      <div className="flex flex-row gap-4">
        <div className="flex-1">
          <Contributions contributions={data.contributions} />
        </div>
        <ContributionsStats total={data.total} uniqueRepository={data.uniqueRepository} />
      </div>
    </div>
  );
}
