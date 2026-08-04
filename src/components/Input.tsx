import { forwardRef } from "react";
import {
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
} from "react-native";

import { colors, radius, spacing, typography, sizes } from "../theme";

interface InputProps extends TextInputProps {
  error?: boolean;
}

const Input = forwardRef<TextInput, InputProps>(
  ({ error = false, style, ...rest }, ref) => {
    return (
      <View
        style={[
          styles.container,
          error && styles.error,
        ]}
      >
        <TextInput
          ref={ref}
          style={[styles.input, style]}
          placeholderTextColor={colors.textLight}
          {...rest}
        />
      </View>
    );
  }
);

export default Input;

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    marginVertical: spacing.md,
    height: sizes.inputHeight,
    justifyContent: "center",
  },

  input: {
    flex: 1,
    color: colors.text,
    fontSize: typography.body,
    padding: 0,
  },

  error: {
    borderColor: colors.error,
  },
});