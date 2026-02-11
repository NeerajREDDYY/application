import React, { useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from "react-native";
import { useTheme } from "../theme/ThemeContext";
import { useLanguage, useT } from "../context/LanguageContext";
import { fonts } from "../theme/typography";
import { moderateScale, scale, verticalScale } from "../utils/responsive";

export function LanguageSelectScreen() {
  const { colors } = useTheme();
  const { setLanguage } = useLanguage();
  const t = useT();
  const [selected, setSelected] = useState<"en" | "hi" | "ta">("en");

  return (
    <SafeAreaView style={styles(colors).safe}>
      <View style={styles(colors).container}>
        <Text style={styles(colors).title}>{t("language_select_title")}</Text>
        <Text style={styles(colors).subtitle}>{t("language_select_subtitle")}</Text>

        <TouchableOpacity
          style={[styles(colors).langCard, selected === "en" && styles(colors).langCardActive]}
          onPress={() => setSelected("en")}
        >
          <Text style={styles(colors).langTitle}>{t("language_english")}</Text>
          <Text style={styles(colors).langSubtitle}>English</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles(colors).langCard, selected === "hi" && styles(colors).langCardActive]}
          onPress={() => setSelected("hi")}
        >
          <Text style={styles(colors).langTitle}>{t("language_hindi")}</Text>
          <Text style={styles(colors).langSubtitle}>हिन्दी</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles(colors).langCard, selected === "ta" && styles(colors).langCardActive]}
          onPress={() => setSelected("ta")}
        >
          <Text style={styles(colors).langTitle}>{t("language_tamil")}</Text>
          <Text style={styles(colors).langSubtitle}>தமிழ்</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles(colors).continueBtn} onPress={() => setLanguage(selected)}>
          <Text style={styles(colors).continueText}>{t("language_select_continue")}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = (colors: any) =>
  StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.background },
    container: { flex: 1, padding: scale(24), justifyContent: "center" },
    title: { fontSize: moderateScale(24), fontFamily: fonts.bold, color: colors.textPrimary },
    subtitle: {
      marginTop: verticalScale(6),
      fontSize: moderateScale(12),
      fontFamily: fonts.regular,
      color: colors.textSecondary,
    },
    langCard: {
      marginTop: verticalScale(16),
      padding: scale(16),
      borderRadius: moderateScale(18),
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    langCardActive: {
      borderColor: colors.primary,
      shadowColor: colors.shadow,
      shadowOpacity: 0.06,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: moderateScale(6) },
      elevation: 2,
    },
    langTitle: { fontSize: moderateScale(16), fontFamily: fonts.bold, color: colors.textPrimary },
    langSubtitle: { marginTop: verticalScale(4), fontSize: moderateScale(12), color: colors.textSecondary },
    continueBtn: {
      marginTop: verticalScale(22),
      backgroundColor: colors.primary,
      borderRadius: moderateScale(16),
      paddingVertical: verticalScale(12),
      alignItems: "center",
    },
    continueText: { color: "#ffffff", fontFamily: fonts.bold, fontSize: moderateScale(14) },
  });
