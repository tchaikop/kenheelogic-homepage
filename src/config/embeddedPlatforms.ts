export const embeddedPlatforms = {
  ipStrategy: 'https://kenheelogic-ip-platform.netlify.app/',
  gold: 'https://kenheelogic-gold.tchaikop.chatgpt.site/',
} as const;

// Intentionally excludes allow-top-navigation and allow-top-navigation-by-user-activation.
// Embedded apps keep their normal runtime features but cannot replace the KenheeLogic page.
export const embeddedPlatformSandbox = [
  'allow-downloads',
  'allow-forms',
  'allow-modals',
  'allow-popups',
  'allow-same-origin',
  'allow-scripts',
].join(' ');
