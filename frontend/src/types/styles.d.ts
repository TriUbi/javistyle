import 'react';

declare module 'react' {
  interface CSSProperties {
    '--slide-position'?: string;
    '--slide-mobile-position'?: string;
    '--button-photo'?: string;
  }
}
