import type { A11y, Direction, Link } from '@wix/editor-react-types';
import type { ElementState } from '@wix/react-component-utils';

export type SiteScrollHeaderProps = {
  id: string;
  className?: string;
  direction?: Direction;
  a11y?: A11y;
  brandLabel?: string;
  brandLink?: Link;
  links?: Array<{ label?: string; link?: Link }>;
  portalLabel?: string;
  portalLink?: Link;
  callLabel?: string;
  callLink?: Link;
  /** @min 0 @max 5000 */
  scrollThreshold?: number;
  isScrolled?: ElementState<boolean>;
  isOpen?: ElementState<boolean>;
  /** @ignore */
  runtimeEnabled?: boolean;
  elementProps?: {
    siteScrollHeaderSurface?: { className?: string };
    siteScrollHeaderBrand?: { className?: string };
    siteScrollHeaderNavigation?: { className?: string };
    siteScrollHeaderLink?: { className?: string };
    siteScrollHeaderPortal?: { className?: string };
    siteScrollHeaderCall?: { className?: string };
    siteScrollHeaderMenuButton?: { className?: string; a11y?: A11y };
    siteScrollHeaderPanel?: { className?: string };
    siteScrollHeaderPanelLink?: { className?: string };
    siteScrollHeaderPanelPortal?: { className?: string };
    siteScrollHeaderPanelCall?: { className?: string };
  };
};

export const defaultProps = {
  brandLabel: 'Solar Release Co.',
  brandLink: { href: '/' },
  links: [
    { label: 'Home', link: { href: '/' } },
    { label: 'About', link: { href: '/about' } },
    { label: 'Services', link: { href: '/services' } },
    { label: 'Payment', link: { href: '/payment' } },
  ],
  portalLabel: 'Portal',
  portalLink: { href: '/portal' },
  callLabel: 'Call Now',
  callLink: { href: 'tel:+18553965090' },
  scrollThreshold: 100,
  isScrolled: false,
  isOpen: false,
  elementProps: {
    siteScrollHeaderMenuButton: { a11y: { ariaLabel: 'Menu' } },
  },
} satisfies Omit<SiteScrollHeaderProps, 'id' | 'className'>;
