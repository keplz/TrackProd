import { ReactNode } from "react";
import {
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";

import {
  colors,
  radius,
  spacing,
  shadows,
} from "../theme";

interface CardProps {
  children: ReactNode;
  style?: ViewStyle;
}

export default function Card({
  children,
  style,
}: CardProps) {
  return (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    maxWidth: 420,

    alignSelf: "center",

    backgroundColor: colors.surface,

    borderRadius: radius.lg,

    padding: spacing.lg,

    borderWidth: 1,
    borderColor: colors.border,

    ...shadows.card,
  },
});