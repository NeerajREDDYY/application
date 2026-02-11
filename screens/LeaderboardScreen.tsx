import React from "react";
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getThemeColors } from "../theme/colors";
import { fonts } from "../theme/typography";
import { useTheme } from "../theme/ThemeContext";
import { moderateScale } from "../utils/responsive";
import { useT } from "../context/LanguageContext";

const topContributors = [
  { name: "John Doe", points: 1240, medal: "#f59e0b" },
  { name: "Sarah Johnson", points: 980, medal: "#94a3b8" },
  { name: "Emma Davis", points: 860, medal: "#f97316" },
  { name: "Michael Lee", points: 760, medal: "#60a5fa" },
];

export default function LeaderboardScreen() {
  const { colors } = useTheme();
  const t = useT();

  return (
    <SafeAreaView style={styles(colors).safe}>
      <ScrollView contentContainerStyle={styles(colors).container}>
        <View style={styles(colors).hero}>
          <Text style={styles(colors).heroTitle}>{t("leaderboard_title")}</Text>
          <Text style={styles(colors).heroSubtitle}>{t("leaderboard_subtitle")}</Text>
          <View style={styles(colors).heroBadge}>
            <Ionicons name="trophy" size={moderateScale(16)} color={colors.accent} />
            <Text style={styles(colors).heroBadgeText}>{t("leaderboard_badge")}</Text>
          </View>
        </View>

        {topContributors.map((item, idx) => (
          <View key={item.name} style={styles(colors).card}>
            <View style={[styles(colors).rankCircle, { backgroundColor: item.medal }]}>
              <Text style={styles(colors).rankText}>{idx + 1}</Text>
            </View>
            <View style={styles(colors).cardText}>
              <Text style={styles(colors).name}>{item.name}</Text>
              <Text style={styles(colors).points}>{t("leaderboard_points", { points: item.points })}</Text>
            </View>
            <Ionicons name="chevron-forward" size={moderateScale(16)} color={colors.textSecondary} />
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = (colors: ReturnType<typeof getThemeColors>) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { padding: moderateScale(20) },
  hero: {
    backgroundColor: colors.primary,
    borderRadius: moderateScale(24),
    padding: moderateScale(20),
    marginBottom: moderateScale(16),
  },
  heroTitle: { fontSize: moderateScale(22), fontFamily: fonts.bold, color: "#ffffff" },
  heroSubtitle: {
    fontSize: moderateScale(12),
    fontFamily: fonts.regular,
    color: "#d1fae5",
    marginTop: moderateScale(6),
  },
  heroBadge: {
    marginTop: moderateScale(12),
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(8),
    backgroundColor: colors.surface,
    borderRadius: 999,
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(6),
  },
  heroBadgeText: { color: colors.textPrimary, fontFamily: fonts.medium, fontSize: moderateScale(12) },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: moderateScale(18),
    padding: moderateScale(16),
    marginBottom: moderateScale(12),
    borderWidth: 1,
    borderColor: colors.border,
  },
  rankCircle: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: moderateScale(12),
    alignItems: "center",
    justifyContent: "center",
    marginRight: moderateScale(12),
  },
  rankText: { color: "#ffffff", fontFamily: fonts.bold },
  cardText: { flex: 1 },
  name: { fontSize: moderateScale(15), fontFamily: fonts.bold, color: colors.textPrimary },
  points: {
    fontSize: moderateScale(12),
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    marginTop: moderateScale(2),
  },
});
