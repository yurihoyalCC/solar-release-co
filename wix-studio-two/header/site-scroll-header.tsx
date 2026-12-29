import { useEffect, useState } from 'react';
import type { FC, KeyboardEvent } from 'react';
import clsx from 'clsx';
import { useCurrentPageId, useCurrentUrl, useMainPageId } from '@wix/react-component-utils';
import type { Link } from '@wix/editor-react-types';
import styles from './site-scroll-header.module.css';
import type { SiteScrollHeaderProps } from './site-scroll-header.props';

const pathOf = (href: string | undefined, base: string): string | undefined => {
  if (!href || !base) return undefined;
  try {
    return new URL(href, base).pathname.replace(/\/+$/, '');
  } catch {
    return undefined;
  }
};

const relOf = (link: Link | undefined): string | undefined =>
  link?.target === '_blank' ? 'noopener noreferrer' : link?.rel;

const SiteScrollHeader: FC<SiteScrollHeaderProps> = (props) => {
  const {
    id, className, direction, brandLabel, brandLink, links, portalLabel, portalLink,
    callLabel, callLink, scrollThreshold, isScrolled, isOpen, runtimeEnabled = true, elementProps,
  } = props;
  const currentPageId = useCurrentPageId();
  const mainPageId = useMainPageId();
  const currentUrl = useCurrentUrl();
  const [pastThreshold, setPastThreshold] = useState(false);
  const [open, setOpen] = useState(Boolean(isOpen));
  const threshold = Number.isFinite(scrollThreshold) ? Math.max(0, scrollThreshold ?? 0) : 100;

  useEffect(() => setOpen(Boolean(isOpen)), [isOpen]);

  useEffect(() => {
    if (!runtimeEnabled) return;
    let frame: number | undefined;
    const update = () => {
      frame = undefined;
      setPastThreshold(Math.max(0, window.scrollY) > threshold);
    };
    const schedule = () => {
      if (frame === undefined) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('pageshow', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('pageshow', schedule);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, [threshold, runtimeEnabled]);

  // The see-through bar belongs to the home page; every other page keeps the solid bar and its own space.
  const isHome = currentPageId === mainPageId;
  const solid = Boolean(isScrolled || (runtimeEnabled && (pastThreshold || !isHome)));
  const reserve = runtimeEnabled && !isHome;
  const currentPath = pathOf(currentUrl, currentUrl);
  const isCurrent = (link: Link | undefined): boolean => {
    const path = pathOf(link?.href, currentUrl);
    return path !== undefined && path === currentPath;
  };
  const items = links ?? [];
  const panelId = `${id}-panel`;
  const { a11y: menuA11y, ...menuButtonProps } = elementProps?.siteScrollHeaderMenuButton ?? {};
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') setOpen(false);
  };

  return (
    <header
      id={id}
      dir={direction}
      onKeyDown={onKeyDown}
      className={clsx(
        'site-scroll-header', styles.root, styles.fallbackDirection,
        solid && 'site-scroll-header--is-scrolled', className,
      )}
    >
      <div className={styles.spacerBox} hidden={!reserve} aria-hidden="true">
        <div className={styles.spacer} />
      </div>
      <div
        {...elementProps?.siteScrollHeaderSurface}
        className={clsx(
          'site-scroll-header-surface', styles.surface, runtimeEnabled && styles.pinned,
          solid && 'site-scroll-header-surface--solid', elementProps?.siteScrollHeaderSurface?.className,
        )}
      >
        <div className={styles.bar}>
          <a
            {...elementProps?.siteScrollHeaderBrand}
            className={clsx(
              'site-scroll-header-brand', styles.brand, solid && 'site-scroll-header-brand--light',
              elementProps?.siteScrollHeaderBrand?.className,
            )}
            href={brandLink?.href}
            target={brandLink?.target}
            rel={relOf(brandLink)}
          >
            {brandLabel}
          </a>
          <div className={styles.desktop}>
            <nav
              {...elementProps?.siteScrollHeaderNavigation}
              className={clsx(
                'site-scroll-header-navigation', styles.navigation,
                elementProps?.siteScrollHeaderNavigation?.className,
              )}
            >
              {items.map((item, index) => (
                <a
                  {...elementProps?.siteScrollHeaderLink}
                  key={`${item.link?.href ?? ''}-${item.label ?? ''}-${index}`}
                  className={clsx(
                    'site-scroll-header-link', styles.link, solid && 'site-scroll-header-link--light',
                    isCurrent(item.link) && 'site-scroll-header-link--current',
                    elementProps?.siteScrollHeaderLink?.className,
                  )}
                  href={item.link?.href}
                  target={item.link?.target}
                  rel={relOf(item.link)}
                  aria-current={isCurrent(item.link) ? 'page' : undefined}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <a
              {...elementProps?.siteScrollHeaderPortal}
              className={clsx(
                'site-scroll-header-portal', styles.portal, solid && 'site-scroll-header-portal--light',
                elementProps?.siteScrollHeaderPortal?.className,
              )}
              href={portalLink?.href}
              target={portalLink?.target}
              rel={relOf(portalLink)}
            >
              <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              {portalLabel}
            </a>
            <a
              {...elementProps?.siteScrollHeaderCall}
              className={clsx('site-scroll-header-call', styles.call, elementProps?.siteScrollHeaderCall?.className)}
              href={callLink?.href}
              target={callLink?.target}
              rel={relOf(callLink)}
            >
              <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
              </svg>
              {callLabel}
            </a>
          </div>
          <button
            type="button"
            {...menuButtonProps}
            className={clsx(
              'site-scroll-header-menu-button', styles.menuButton, solid && 'site-scroll-header-menu-button--light',
              menuButtonProps.className,
            )}
            aria-label={menuA11y?.ariaLabel}
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((value) => !value)}
          >
            <svg className={clsx(styles.icon, open && styles.iconHidden)} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M4 5h16" />
              <path d="M4 12h16" />
              <path d="M4 19h16" />
            </svg>
            <svg className={clsx(styles.icon, !open && styles.iconHidden)} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
        <div
          {...elementProps?.siteScrollHeaderPanel}
          id={panelId}
          aria-hidden={!open}
          {...(!open && { inert: '' })}
          className={clsx(
            'site-scroll-header-panel', styles.panel, open && styles.panelOpen,
            elementProps?.siteScrollHeaderPanel?.className,
          )}
        >
          {items.map((item, index) => (
            <a
              {...elementProps?.siteScrollHeaderPanelLink}
              key={`${item.link?.href ?? ''}-${item.label ?? ''}-${index}`}
              className={clsx(
                'site-scroll-header-panel-link', styles.panelLink,
                elementProps?.siteScrollHeaderPanelLink?.className,
              )}
              href={item.link?.href}
              target={item.link?.target}
              rel={relOf(item.link)}
              aria-current={isCurrent(item.link) ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            {...elementProps?.siteScrollHeaderPanelPortal}
            className={clsx(
              'site-scroll-header-panel-portal', styles.panelPortal,
              elementProps?.siteScrollHeaderPanelPortal?.className,
            )}
            href={portalLink?.href}
            target={portalLink?.target}
            rel={relOf(portalLink)}
            onClick={() => setOpen(false)}
          >
            <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            {portalLabel}
          </a>
          <a
            {...elementProps?.siteScrollHeaderPanelCall}
            className={clsx(
              'site-scroll-header-panel-call', styles.panelCall,
              elementProps?.siteScrollHeaderPanelCall?.className,
            )}
            href={callLink?.href}
            target={callLink?.target}
            rel={relOf(callLink)}
          >
            <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
            </svg>
            {callLabel}
          </a>
        </div>
      </div>
    </header>
  );
};

export default SiteScrollHeader;
