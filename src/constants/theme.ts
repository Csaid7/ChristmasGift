/** Design tokens. See docs/DESIGN.md for how each color may be used. */
export const Colors = {
  forest: '#244638',
  sage: '#8FA68E',
  pistachio: '#DDE8D5',
  cream: '#FAF6ED',
  pink: '#E9B9BD',
  charcoal: '#242822',
  /** A pale pink photo background. */
  blush: '#F6E3E2',
  /** Slightly lighter than cream, for cards and controls. */
  paper: '#FFFDF8',
  /** Secondary text. Readable on cream, paper and pistachio. */
  muted: '#535C4E',
  /** Quiet borders. */
  line: '#D5DBC9',
  /** Behind dialogs. */
  scrim: 'rgba(36, 40, 34, 0.55)',
} as const;

export const Fonts = {
  display: 'DMSerifDisplay',
  hand: 'ShadowsIntoLightTwo',
  body: 'DMSans',
  medium: 'DMSans-Medium',
  semibold: 'DMSans-SemiBold',
} as const;

/** Passed to `useFonts` once, in the root layout. */
export const FontFiles = {
  [Fonts.display]: require('@/assets/fonts/DMSerifDisplay_400Regular.ttf'),
  [Fonts.hand]: require('@/assets/fonts/ShadowsIntoLightTwo_400Regular.ttf'),
  [Fonts.body]: require('@/assets/fonts/DMSans_400Regular.ttf'),
  [Fonts.medium]: require('@/assets/fonts/DMSans_500Medium.ttf'),
  [Fonts.semibold]: require('@/assets/fonts/DMSans_600SemiBold.ttf'),
};

export const Spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const;
export const Radius = { sm: 8, md: 14, lg: 22, pill: 999 } as const;

export const MaxContentWidth = 960;
/** At this width and above, layouts have room for a side tab bar and two columns. */
export const WideBreakpoint = 900;
/** Minimum size of anything tappable. */
export const TouchTarget = 44;
