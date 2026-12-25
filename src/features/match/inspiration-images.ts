import type { InspirationImage } from './analyzer';

/** Original illustrations made for this app. */
export const INSPIRATION_IMAGES = [
  {
    id: 'plaid-moment',
    name: 'Plaid moment',
    description:
      'A shop-window mannequin in a green plaid blazer and matching mini skirt, white tee, black loafers and a pink bow headband.',
    image: require('@/assets/images/inspiration/plaid-moment.svg'),
  },
  {
    id: 'weekend-errands',
    name: 'Weekend errands',
    description:
      'A shop-window mannequin in a camel coat, striped turtleneck sweater, blue jeans and white sneakers, carrying a brown bag.',
    image: require('@/assets/images/inspiration/weekend-errands.svg'),
  },
  {
    id: 'holiday-sparkle',
    name: 'Holiday sparkle',
    description:
      'A shop-window mannequin in a green slip dress, cream coat, black heels and pearls, between two Christmas trees.',
    image: require('@/assets/images/inspiration/holiday-sparkle.svg'),
  },
  {
    id: 'garden-date',
    name: 'Garden date',
    description:
      'A shop-window mannequin in a pink floral sundress, denim jacket and pink flats, carrying a cream bag under a flower arch.',
    image: require('@/assets/images/inspiration/garden-date.svg'),
  },
] as const satisfies InspirationImage[];

export type InspirationImageId = (typeof INSPIRATION_IMAGES)[number]['id'];
