'use client';

import { Github, Globe } from '@components/Icons';
import { SectionButton } from '@components/SectionButton';
import SectionContent from '@components/SectionContent';
import SectionTitle from '@components/SectionTitle';
import AppWindow from '@components/wireframes/AppWindow';
import GitHubWireframe from '@components/wireframes/GitHub';
import { type ReactNode, useState } from 'react';

type Tab = 'site' | 'github';

export interface ProjectShowcaseProps {
  title: string;
  caption: string;
  description: string;
  /** Enlace a la página del proyecto */
  href: string;
  /** Primera pestaña: demo o landing page del proyecto */
  site: {
    title: string;
    description: string;
    /** Dominio que se muestra en la pestaña del navegador simulado */
    url: string;
    preview: ReactNode;
  };
  github: {
    /** Texto de la pestaña del navegador simulado */
    tabTitle: string;
    repository: string;
    description: string;
  };
}

/** Tarjeta de proyecto destacado: botones de sección y navegador simulado con dos pestañas */
export function ProjectShowcase({
  title,
  caption,
  description,
  href,
  site,
  github,
}: Readonly<ProjectShowcaseProps>) {
  const [currentTab, setCurrentTab] = useState<Tab>('site');

  return (
    <>
      <SectionTitle
        title={title}
        caption={caption}
        description={description}
        button={{ title: 'Ver proyecto', href }}
      />
      <SectionContent>
        <div className="flex lg:gap-12">
          <div className="hidden flex-1 flex-col gap-3 pt-8 lg:flex">
            <div className="flex flex-col gap-3">
              <SectionButton
                title={site.title}
                icon={<Globe className="my-2 h-16 w-16" />}
                description={site.description}
                active={currentTab === 'site'}
                onClick={() => setCurrentTab('site')}
              />
              <SectionButton
                title="Disponible en GitHub"
                icon={<Github className="my-2 h-16 w-16" />}
                description="El código fuente está disponible en GitHub para que puedas contribuir y analizarlo."
                active={currentTab === 'github'}
                onClick={() => setCurrentTab('github')}
              />
            </div>
          </div>
          <div className="w-full lg:w-auto">
            <div className="mt-[-41px]">
              <div className="h-[400px] w-full lg:h-[400px] lg:w-[600px]">
                <AppWindow
                  type="browser"
                  browserTabs={[
                    {
                      icon: <Globe className="h-4 w-4" />,
                      title: site.url,
                      isActive: currentTab === 'site',
                      onClick: () => setCurrentTab('site'),
                    },
                    {
                      icon: <Github className="h-4 w-4" />,
                      title: github.tabTitle,
                      isActive: currentTab === 'github',
                      onClick: () => setCurrentTab('github'),
                    },
                  ]}
                >
                  {currentTab === 'site' && site.preview}
                  {currentTab === 'github' && (
                    <GitHubWireframe
                      author="luislh-dev"
                      license="MIT"
                      repository={github.repository}
                      description={github.description}
                    />
                  )}
                </AppWindow>
              </div>
            </div>
          </div>
        </div>
      </SectionContent>
    </>
  );
}
