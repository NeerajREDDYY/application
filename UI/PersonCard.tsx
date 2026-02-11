import React from "react";
import { View, Text, Image, StyleSheet, Pressable, useColorScheme } from "react-native";
import { getThemeColors } from "../theme/colors";
import { fonts } from "../theme/typography";
import { moderateScale } from "../utils/responsive";
import { useT } from "../context/LanguageContext";

export default function PersonCard({ node, selected, onPress }: { node: any; selected: boolean; onPress: (node: any) => void }) {
  const colors = getThemeColors(useColorScheme());
  const t = useT();
  const isMale = node.data.gender === "M";
  const accentColor = isMale ? "#60a5fa" : "#f472b6";

  return (
    <Pressable
      onPress={() => onPress(node)}
      style={[
        styles(colors).card,
        {
          left: node.x,
          top: node.y,
          borderColor: selected ? colors.primary : colors.border,
        },
      ]}
    >
      <View style={[styles(colors).avatarRing, { borderColor: accentColor }]}>
        {node.data.image ? (
          <Image source={{ uri: node.data.image }} style={styles(colors).avatar} />
        ) : (
          <View style={[styles(colors).placeholder, { backgroundColor: accentColor }]}>
            <Text style={styles(colors).initial}>{node.data.fn[0]}</Text>
          </View>
        )}
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles(colors).name} numberOfLines={1}>
          {node.data.fn} {node.data.ln}
        </Text>
        <Text style={styles(colors).caption}>{t("common_member")}</Text>
      </View>
    </Pressable>
  );
}

const styles = (colors: ReturnType<typeof getThemeColors>) => StyleSheet.create({
  card: {
    position: "absolute",
    width: moderateScale(170),
    height: moderateScale(64),
    backgroundColor: colors.surface,
    borderRadius: moderateScale(12),
    flexDirection: "row",
    alignItems: "center",
    padding: moderateScale(8),
    borderWidth: 1,
  },
  avatarRing: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(16),
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    marginRight: moderateScale(10),
    backgroundColor: colors.surface,
  },
  avatar: { width: moderateScale(34), height: moderateScale(34), borderRadius: moderateScale(14) },
  placeholder: {
    width: moderateScale(34),
    height: moderateScale(34),
    borderRadius: moderateScale(14),
    alignItems: "center",
    justifyContent: "center",
  },
  initial: { color: "#ffffff", fontFamily: fonts.bold },
  name: { fontSize: moderateScale(12), fontFamily: fonts.bold, color: colors.textPrimary },
  caption: {
    fontSize: moderateScale(10),
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    marginTop: moderateScale(2),
  },
});
