export const MAX_BRACKET = 2n ** 63n;
export const WIDTH_TO_SHOW_DOUBLE_HEIGHT = 768;
export const SCROLLBAR_WIDTH = 24;
export const ITEM_HEIGHT = 80;

export const querySmallScreen = `(max-width: ${WIDTH_TO_SHOW_DOUBLE_HEIGHT}px)`;
export const queryVerySmallScreen = `(max-width: 550px)`;

// Scroll speed multiplier - fast because there are 2^63 brackets
export const SCROLL_MULTIPLIER = 100n;
