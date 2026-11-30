import Logo from '@components/Logo';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavLogoProps {
  href: string;
  title: string;
}

function NavLogo({ href, title }: Readonly<NavLogoProps>) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link href={href} className={'flex h-9 items-center gap-2 rounded-xl px-2'} aria-label={title}>
      <Logo active={isActive} />
    </Link>
  );
}

export default NavLogo;
