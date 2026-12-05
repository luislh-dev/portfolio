import { ChevronRightIcon } from '@components/Icons';
import { Popover } from '@heroui/react';
import clsx from 'clsx';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button } from 'react-aria-components';
import NavLink from './NavLink';

type NavLinkItem = {
  href: string;
  title: string;
};

interface NavLinkDropdownProps {
  title: string;
  items: NavLinkItem[];
}

export function NavLinkDropdown({ title, items }: Readonly<NavLinkDropdownProps>) {
  // Estado controlado: el popover debe cerrarse al navegar. Next no vuelve a montar la barra
  // de navegación al cambiar de página, así que seguiría abierto y, con él, el bloqueo de
  // scroll que aplica React Aria (overflow: hidden en <html>).
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // biome-ignore lint/correctness/useExhaustiveDependencies: se cierra cada vez que cambia la ruta
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <Popover isOpen={isOpen} onOpenChange={setIsOpen}>
      {/* Button de React Aria: HeroUI v3 lo usa como disparador del popover */}
      {/* aria-expanded: atenuado y escala al abrir, como el disparador de HeroUI v2 */}
      <Button className="nav-link nav-link--label z-10 subpixel-antialiased aria-expanded:scale-[0.97] aria-expanded:opacity-70">
        {title}
        <ChevronRightIcon className="h-3 w-3 rotate-90" />
      </Button>
      {/* Mismo aspecto que el popover de HeroUI v2: radio 14px, padding 4px 10px, 7px bajo el botón */}
      <Popover.Content
        placement="bottom"
        offset={7}
        className={clsx(
          'inline-flex flex-col items-center justify-center rounded-[14px] bg-white/30 px-2.5 py-1 text-sm backdrop-blur-xs',
          'shadow-[0px_0px_15px_0px_rgb(0_0_0/0.03),0px_2px_30px_0px_rgb(0_0_0/0.08),0px_0px_1px_0px_rgb(0_0_0/0.3)]',
          'dark:shadow-[0px_0px_15px_0px_rgb(0_0_0/0.06),0px_2px_30px_0px_rgb(0_0_0/0.22),inset_0px_0px_1px_0px_rgb(255_255_255/0.15)]'
        )}
      >
        <Popover.Dialog aria-label={title} className="p-0">
          <ul>
            {items.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href} title={item.title} onClick={() => setIsOpen(false)} />
              </li>
            ))}
          </ul>
        </Popover.Dialog>
      </Popover.Content>
    </Popover>
  );
}
