import React from "react";
import { View, Text, StyleSheet, ViewStyle } from "react-native";
import { colors } from "../theme/colors";
import { fonts } from "../theme/typography";
import { moderateScale } from "../utils/responsive";

type SpeechBubbleProps = {
  text: string;
  position?: "left" | "right";
  style?: ViewStyle;
};

export default function SpeechBubble({ text, position = "left", style }: SpeechBubbleProps) {
  const isLeft = position === "left";

  return (
    <View style={[styles.container, isLeft ? styles.containerLeft : styles.containerRight, style]}>
      <View style={[styles.bubble, isLeft ? styles.bubbleLeft : styles.bubbleRight]}>
        <Text style={styles.text}>{text}</Text>
      </View>
      <View style={[styles.tail, isLeft ? styles.tailLeft : styles.tailRight]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    maxWidth: moderateScale(260),
  },
  containerLeft: {
    alignSelf: "flex-start",
  },
  containerRight: {
    alignSelf: "flex-end",
  },
  bubble: {
    backgroundColor: colors.surface,
    paddingHorizontal: moderateScale(14),
    paddingVertical: moderateScale(10),
    borderRadius: moderateScale(16),
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: moderateScale(2) },
    shadowOpacity: 0.08,
    shadowRadius: moderateScale(6),
    elevation: 2,
  },
  bubbleLeft: {
    borderBottomLeftRadius: moderateScale(4),
  },
  bubbleRight: {
    borderBottomRightRadius: moderateScale(4),
  },
  text: {
    fontSize: moderateScale(12),
    lineHeight: moderateScale(18),
    color: colors.textPrimary,
    fontFamily: fonts.regular,
  },
  tail: {
    width: 0,
    height: 0,
    backgroundColor: "transparent",
    borderStyle: "solid",
    borderLeftWidth: moderateScale(9),
    borderRightWidth: moderateScale(9),
    borderTopWidth: moderateScale(12),
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderTopColor: colors.surface,
    position: "absolute",
    bottom: moderateScale(-12),
  },
  tailLeft: {
    left: moderateScale(12),
  },
  tailRight: {
    right: moderateScale(12),
    transform: [{ scaleX: -1 }],
  },
});
