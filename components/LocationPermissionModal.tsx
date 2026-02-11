import { View, Text, Modal, Pressable, StyleSheet, useWindowDimensions } from "react-native";
import { getThemeColors } from "../theme/colors";
import { fonts } from "../theme/typography";
import { useTheme } from "../theme/ThemeContext";
import { moderateScale } from "../utils/responsive";
import { useT } from "../context/LanguageContext";

export function LocationPermissionModal({
  visible,
  onAllow,
}: {
  visible: boolean;
  onAllow: () => void;
}) {
  const { colors } = useTheme();
  const t = useT();
  const { width } = useWindowDimensions();
  const cardWidth = Math.min(width - moderateScale(40), moderateScale(420));

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles(colors, cardWidth).overlay}>
        <View style={styles(colors, cardWidth).card}>
          <Text style={styles(colors, cardWidth).title}>{t("location_permission_title")}</Text>
          <Text style={styles(colors, cardWidth).body}>{t("location_permission_body")}</Text>
          <Pressable onPress={onAllow}>
            <Text style={styles(colors, cardWidth).cta}>{t("common_allow")}</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = (colors: ReturnType<typeof getThemeColors>, cardWidth: number) =>
  StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: moderateScale(20),
  },
  card: {
    width: cardWidth,
    backgroundColor: colors.surface,
    padding: moderateScale(20),
    borderRadius: moderateScale(16),
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: {
    fontSize: moderateScale(18),
    fontFamily: fonts.bold,
    color: colors.textPrimary,
    marginBottom: moderateScale(10),
  },
  body: {
    color: colors.textSecondary,
    marginBottom: moderateScale(20),
    fontFamily: fonts.regular,
  },
  cta: { color: colors.primary, fontFamily: fonts.medium, textAlign: "right" },
});
