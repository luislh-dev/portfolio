import type { ReactNode } from 'react';
import slug from 'slug';

export const getSlug = (children: ReactNode) => {
  if (typeof children === 'string') {
    return slug(children);
  }

  return '';
};

export const urlType = (url: string) => {
  if (['/'].includes(url[0])) {
    return 'internal';
  }

  if (['#'].includes(url[0])) {
    return 'hash';
  }

  if (url.startsWith('mailto')) {
    return 'mail';
  }

  return 'external';
};

export const generateSlug = (text: string) => slug(text);
