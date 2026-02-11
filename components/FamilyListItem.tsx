import { View, Text } from "react-native";
import { spacing } from "../theme/spacing";
import { colors } from "../theme/colors";
import { moderateScale } from "../utils/responsive";

export function FamilyListItem({ member }: any) {
  return (
    <View
      style={{
        backgroundColor: "#fff",
        padding: spacing.md,
        borderRadius: moderateScale(16),
        borderWidth: 1,
        borderColor: colors.border,
        marginBottom: spacing.sm,
      }}
    >
      <Text style={{ fontWeight: "600" }}>{member.name}</Text>
      <Text style={{ color: colors.textSecondary, fontSize: moderateScale(12) }}>
        {member.relation}
      </Text>
    </View>
  );
}
