import PageHeader from '@components/PageHeader';
import type { TBaseFrontMatter } from '@types';
import type { PropsWithChildren, ReactNode } from 'react';

interface PageProps {
  frontMatter: TBaseFrontMatter;
  headerImage?: ReactNode;
}

function PageLayout({
  frontMatter: { title, description, caption },
  children,
  headerImage,
}: PropsWithChildren<PageProps>) {
  return (
    <>
      <PageHeader
        title={title}
        description={description}
        caption={caption}
        headerImage={headerImage}
      />
      <div className="scroll-mt-[86px]" id="main-contents">
        {children}
      </div>
    </>
  );
}

export default PageLayout;
