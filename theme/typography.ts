import { Platform } from "react-native";
import { moderateScale } from "../utils/responsive";


export const fonts = {
  regular: Platform.select({
    ios: "AvenirNext-Regular",
    android: "sans-serif-condensed",
    default: "AvenirNext-Regular",
  }),
  medium: Platform.select({
    ios: "AvenirNext-Medium",
    android: "sans-serif-medium",
    default: "AvenirNext-Medium",
  }),
  bold: Platform.select({
    ios: "AvenirNext-DemiBold",
    android: "sans-serif-condensed",
    default: "AvenirNext-DemiBold",
  }),
};

export const typography = {
  title: {
    fontSize: moderateScale(28),
    fontWeight: "700" as const,
    fontFamily: fonts.bold,
  },
  subtitle: {
    fontSize: moderateScale(18),
    fontWeight: "600" as const,
    fontFamily: fonts.medium,
  },
  body: {
    fontSize: moderateScale(14),
    fontWeight: "400" as const,
    fontFamily: fonts.regular,
  },
  caption: {
    fontSize: moderateScale(12),
    color: "#64748b",
    fontFamily: fonts.regular,
  },
};

