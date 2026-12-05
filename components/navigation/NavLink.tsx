import clsx from 'clsx';
import Link from 'next/link';

import type { ReactNode } from 'react';

export type NavLinkProps = {
  title: string;
  href: string;
  icon?: ReactNode;
  onClick?: () => void;
};

function NavLink({ title, href, icon = null, onClick }: Readonly<NavLinkProps>) {
  return (
    <Link href={href} className={clsx('nav-link')} onClick={onClick}>
      {title}
      {icon}
    </Link>
  );
}

export default NavLink;
