'use client';

import { m, useAnimationControls } from 'framer-motion';
import { getImageProps } from 'next/image';
import { useEffect } from 'react';
import { preload } from 'react-dom';

/** La foto solo se muestra desde lg; en pantallas menores no se descarga. */
const DESKTOP_MEDIA = '(min-width: 1024px)';

/** Gif transparente de 1x1: evita que el <img> descargue la foto cuando no aplica el <source>. */
const EMPTY_IMAGE =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

function HeaderImage() {
  const controlsHeaderImage = useAnimationControls();
  const {
    props: { alt, srcSet, src, ...imageProps },
  } = getImageProps({
    alt: 'Luis Lopez foto',
    src: '/images/me.webp',
    width: 500,
    height: 538,
    quality: 100,
    loading: 'eager',
  });

  // Es la imagen LCP en escritorio: se precarga con prioridad alta, solo en escritorio
  preload(src, { as: 'image', imageSrcSet: srcSet, fetchPriority: 'high', media: DESKTOP_MEDIA });

  useEffect(() => {
    controlsHeaderImage.start({
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      transition: { duration: 1.5, ease: 'easeInOut' },
    });
  }, [controlsHeaderImage]);

  return (
    <div className="relative h-[590px] w-[603px]">
      <div className="absolute bottom-0 right-0 rotate-14 overflow-hidden">
        <m.div
          animate={controlsHeaderImage}
          initial={{ clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)' }}
        >
          <picture>
            <source media={DESKTOP_MEDIA} srcSet={srcSet} />
            <img
              {...imageProps}
              alt={alt}
              src={EMPTY_IMAGE}
              className="hidden dark:brightness-[.82] lg:block"
              fetchPriority="high"
            />
          </picture>
        </m.div>
      </div>
    </div>
  );
}

export default HeaderImage;
