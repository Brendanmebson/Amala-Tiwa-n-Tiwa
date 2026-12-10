/*
 * tailwind-merge must know our custom theme keys, or it mistakes `text-small`
 * (a font size) for a text colour and drops one of `text-small text-paper`.
 */
export const twMergeConfig = {
  extend: {
    theme: {
      text: ['display-xl', 'display', 'title', 'body', 'small'],
      color: ['vermilion', 'ata', 'ata-deep', 'ink', 'ink-deep', 'paper', 'peach', 'peach-deep', 'clay', 'halo', 'gbegiri', 'ewedu', 'muted', 'line', 'cream'],
      radius: ['panel'],
      shadow: ['float'],
    },
  },
} as const
