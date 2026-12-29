// This file is the Editor preview entry point for your component.
// Override or extend it when you need Editor-specific behavior or rendering
// (e.g. mock data, Editor-only interactions, or a different visual state).

import React from 'react';
import type { ComponentProps, FC } from 'react';
import {
  useIsEditMode,
  withDefaults,
  withFallbackPlaceholder,
} from '@wix/react-component-utils';
import Component from './site-scroll-header';
import { defaultProps } from './site-scroll-header.props';

const SiteScrollHeaderPreview: FC<ComponentProps<typeof Component>> = (props) => {
  const isEditMode = useIsEditMode();
  return <Component {...props} runtimeEnabled={!isEditMode} />;
};

const SiteScrollHeaderPreviewWithFallback = withFallbackPlaceholder(SiteScrollHeaderPreview, {
  requiredDataFields: ['brandLabel'],
  rootClassName: 'site-scroll-header',
});

export default withDefaults(
  SiteScrollHeaderPreviewWithFallback,
  defaultProps
);
