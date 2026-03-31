import { createSystem, defaultConfig } from "@chakra-ui/react";
import { colors } from "./colors";
import { radii } from "./radii";
import { spacing } from "./spacing";
import { typography, textStyles } from "./typography";

export const system = createSystem(defaultConfig, {
  theme: {
    tokens: {
      colors,
      radii,
      spacing,
      fonts: typography.fonts,
      fontSizes: typography.fontSizes,
    },
    textStyles,
  },
});
