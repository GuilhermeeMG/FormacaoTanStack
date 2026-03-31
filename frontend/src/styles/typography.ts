import { defineTokens, defineTextStyles } from "@chakra-ui/react";

export const typography = {
  fonts: defineTokens.fonts({
    heading: { value: "'Inter', sans-serif" },
    body: { value: "'Inter', sans-serif" },
    mono: { value: "monospace" },
  }),
  fontSizes: defineTokens.fontSizes({
    xs: { value: "0.75rem" },
    sm: { value: "0.875rem" },
    md: { value: "1rem" },
    lg: { value: "1.125rem" },
    xl: { value: "1.25rem" },
    "2xl": { value: "1.5rem" },
    "3xl": { value: "1.875rem" },
    "4xl": { value: "2.25rem" },
  }),
};

const baseStyle = {
  fontFamily: 'primary',
  letterSpacing: '-0.02em',
};

const baseHeadingStyle = {
  ...baseStyle,
  fontWeight: '700',
  lineHeight: '120%',
};

export const textStyles = defineTextStyles({
  // Headings
  h1: {
    value: {
      ...baseHeadingStyle,
      fontSize: '2rem',
    },
  },
  h2: {
    value: {
      ...baseHeadingStyle,
      fontSize: '1.5rem',
    },
  },
  h3: {
    value: {
      ...baseHeadingStyle,
      fontSize: '1.25rem',
    },
  },
  h4: {
    value: {
      ...baseHeadingStyle,
      fontSize: '1.125rem',
    },
  },
  h5: {
    value: {
      ...baseHeadingStyle,
      fontSize: '1rem',
    },
  },
  h6: {
    value: {
      ...baseHeadingStyle,
      fontSize: '0.875rem',
    },
  },
  h7: {
    value: {
      ...baseHeadingStyle,
      fontSize: '0.75rem',
    },
  },
  // Body Text
  calloutName: {
    value: {
      ...baseStyle,
      fontSize: '1rem',
      fontWeight: '600',
      lineHeight: '120%',
    },
  },
  regular: {
    value: {
      ...baseStyle,
      fontSize: '1rem',
      fontWeight: '400',
      lineHeight: '150%',
    },
  },
  textBlock: {
    value: {
      ...baseStyle,
      fontSize: '0.875rem',
      fontWeight: '400',
      lineHeight: '140%',
    },
  },
  footNote: {
    value: {
      ...baseStyle,
      fontSize: '0.75rem',
      fontWeight: '400',
      lineHeight: '120%',
    },
  },
});
