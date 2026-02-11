import { View, Text } from "react-native";
import { spacing } from "../theme/spacing";
import { colors } from "../theme/colors";
import { moderateScale } from "../utils/responsive";
import { useT } from "../context/LanguageContext";

export function CollaborationIndicator() {
  const t = useT();
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#ecfdf5",
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: 20,
      }}
    >
      <View
        style={{
          width: moderateScale(8),
          height: moderateScale(8),
          backgroundColor: colors.success,
          borderRadius: moderateScale(4),
          marginRight: spacing.sm,
        }}
      />
      <Text style={{ fontSize: moderateScale(12), color: colors.textSecondary }}>
        {t("common_collaborators", { count: 2 })}
      </Text>
    </View>
  );
}
