import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { useTheme } from "../theme/ThemeContext";
import { fonts } from "../theme/typography";
import { scale, verticalScale, moderateScale } from "../utils/responsive";
import { useT } from "../context/LanguageContext";

const logo = require("../assets/logo.png");

type Props = BottomTabScreenProps<any>;

type ActionCardProps = {
  title: string;
  icon: any;
  color: string;
  subtitle: string;
  onPress: () => void;
};

function ActionCard({ title, icon, color, subtitle, onPress }: ActionCardProps) {
  const { colors } = useTheme();
  return (
    <TouchableOpacity onPress={onPress} style={styles(colors).card} activeOpacity={0.9}>
      <View style={[styles(colors).cardIcon, { backgroundColor: color }]}>
        <Ionicons name={icon} size={moderateScale(22)} color="#fff" />
      </View>
      <Text style={styles(colors).cardTitle}>{title}</Text>
      <Text style={styles(colors).cardSubtitle}>{subtitle}</Text>
    </TouchableOpacity>
  );
}

export default function HomeScreen({ navigation }: Props) {
  const { colors, toggleMode, isDark } = useTheme();
  const t = useT();
  return (
    <SafeAreaView style={styles(colors).safe}>
      <ScrollView contentContainerStyle={styles(colors).content} showsVerticalScrollIndicator={false}>
        <View style={styles(colors).hero}>
          <View style={styles(colors).heroGlow} />
          <View style={styles(colors).heroGlowTwo} />
          <View style={styles(colors).heroRow}>
            <View style={styles(colors).brandBadge}>
              <Image source={logo} style={styles(colors).brandLogo} />
            </View>
            <View style={styles(colors).heroText}>
              <Text style={styles(colors).welcome}>{t("home_welcome")}</Text>
              <Text style={styles(colors).name}>{t("home_user")}</Text>
              <Text style={styles(colors).subtitle}>{t("home_subtitle")}</Text>
            </View>
            <View style={styles(colors).heroActions}>
              <TouchableOpacity style={styles(colors).heroIcon} onPress={toggleMode}>
                <Ionicons
                  name={isDark ? "sunny-outline" : "moon-outline"}
                  size={moderateScale(18)}
                  color={colors.textPrimary}
                />
              </TouchableOpacity>
              <TouchableOpacity style={styles(colors).heroIcon}>
                <Ionicons name="notifications-outline" size={moderateScale(18)} color={colors.textPrimary} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles(colors).heroStats}>
            <View style={styles(colors).statPill}>
              <Ionicons name="people" size={moderateScale(16)} color={colors.primary} />
              <Text style={styles(colors).statText}>{t("home_members", { count: 98 })}</Text>
            </View>
            <View style={styles(colors).statPill}>
              <Ionicons name="sparkles" size={moderateScale(16)} color={colors.accent} />
              <Text style={styles(colors).statText}>{t("home_stories", { count: 12 })}</Text>
            </View>
          </View>
        </View>

        <View style={styles(colors).sectionHeader}>
          <Text style={styles(colors).sectionTitle}>{t("home_quick_actions")}</Text>
          <Text style={styles(colors).sectionHint}>{t("home_quick_hint")}</Text>
        </View>

        <View style={styles(colors).grid}>
          <ActionCard
            title={t("home_action_tree")}
            icon="people"
            color="#0f766e"
            subtitle={t("home_action_tree_sub")}
            onPress={() => navigation.navigate("Tree")}
          />
          <ActionCard
            title={t("home_action_map")}
            icon="map"
            color="#1d4ed8"
            subtitle={t("home_action_map_sub")}
            onPress={() => navigation.navigate("FamilyMap")}
          />
          <ActionCard
            title={t("home_action_messages")}
            icon="chatbubbles"
            color="#2563eb"
            subtitle={t("home_action_messages_sub")}
            onPress={() => navigation.navigate("Messages")}
          />
          <ActionCard
            title={t("home_action_leaderboard")}
            icon="trophy"
            color="#b45309"
            subtitle={t("home_action_leaderboard_sub")}
            onPress={() => navigation.navigate("Board")}
          />
        </View>

        <View style={styles(colors).insightCard}>
          <View style={styles(colors).insightIcon}>
            <Ionicons name="flash" size={moderateScale(20)} color={colors.accent} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles(colors).insightTitle}>{t("home_insight_title")}</Text>
            <Text style={styles(colors).insightSubtitle}>{t("home_insight_subtitle")}</Text>
          </View>
          <Ionicons name="chevron-forward" size={moderateScale(18)} color={colors.textSecondary} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = (colors: ReturnType<typeof getThemeColors>) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingBottom: verticalScale(32) },
  hero: {
    backgroundColor: colors.primary,
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(18),
    paddingBottom: verticalScale(28),
    borderBottomLeftRadius: moderateScale(28),
    borderBottomRightRadius: moderateScale(28),
    overflow: "hidden",
  },
  heroGlow: {
    position: "absolute",
    width: scale(220),
    height: scale(220),
    borderRadius: scale(110),
    backgroundColor: "rgba(255,255,255,0.2)",
    top: verticalScale(-80),
    right: scale(-60),
  },
  heroGlowTwo: {
    position: "absolute",
    width: scale(160),
    height: scale(160),
    borderRadius: scale(80),
    backgroundColor: "rgba(255,255,255,0.18)",
    bottom: verticalScale(-60),
    left: scale(-40),
  },
  heroRow: { flexDirection: "row", alignItems: "center" },
  brandBadge: {
    width: scale(56),
    height: scale(56),
    borderRadius: moderateScale(18),
    backgroundColor: "rgba(255,255,255,0.85)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: scale(12),
  },
  brandLogo: { width: scale(36), height: scale(36), resizeMode: "contain" },
  heroText: { flex: 1 },
  welcome: { color: "#d1fae5", fontSize: moderateScale(12), fontFamily: fonts.medium },
  name: { color: "#ffffff", fontSize: moderateScale(22), fontFamily: fonts.bold, marginTop: verticalScale(2) },
  subtitle: { color: "#e2f8f0", fontSize: moderateScale(12), fontFamily: fonts.regular, marginTop: verticalScale(4) },
  heroActions: { flexDirection: "row", gap: scale(10), marginLeft: scale(8) },
  heroIcon: {
    width: scale(40),
    height: scale(40),
    borderRadius: moderateScale(14),
    backgroundColor: "rgba(255,255,255,0.9)",
    alignItems: "center",
    justifyContent: "center",
  },
  heroStats: {
    flexDirection: "row",
    gap: scale(10),
    marginTop: verticalScale(16),
  },
  statPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(6),
    backgroundColor: "rgba(255,255,255,0.92)",
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
    borderRadius: 999,
  },
  statText: { fontSize: moderateScale(12), fontFamily: fonts.medium, color: colors.textPrimary },
  sectionHeader: {
    marginTop: verticalScale(18),
    paddingHorizontal: scale(20),
  },
  sectionTitle: { fontSize: moderateScale(18), fontFamily: fonts.bold, color: colors.textPrimary },
  sectionHint: { fontSize: moderateScale(12), fontFamily: fonts.regular, color: colors.textSecondary, marginTop: verticalScale(4) },
  grid: {
    marginTop: verticalScale(14),
    paddingHorizontal: scale(20),
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: scale(14),
  },
  card: {
    width: "48%",
    backgroundColor: colors.surface,
    borderRadius: moderateScale(20),
    paddingVertical: verticalScale(16),
    paddingHorizontal: scale(12),
    alignItems: "flex-start",
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.shadow,
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: moderateScale(6) },
    elevation: 2,
  },
  cardIcon: {
    width: scale(42),
    height: scale(42),
    borderRadius: moderateScale(14),
    alignItems: "center",
    justifyContent: "center",
    marginBottom: verticalScale(10),
  },
  cardTitle: { fontSize: moderateScale(14), fontFamily: fonts.bold, color: colors.textPrimary },
  cardSubtitle: { fontSize: moderateScale(11), fontFamily: fonts.regular, color: colors.textSecondary, marginTop: verticalScale(4) },
  insightCard: {
    marginTop: verticalScale(18),
    marginHorizontal: scale(20),
    backgroundColor: colors.surface,
    borderRadius: moderateScale(20),
    padding: scale(16),
    flexDirection: "row",
    alignItems: "center",
    gap: scale(12),
    borderWidth: 1,
    borderColor: colors.border,
  },
  insightIcon: {
    width: scale(44),
    height: scale(44),
    borderRadius: moderateScale(14),
    backgroundColor: "#fef3c7",
    alignItems: "center",
    justifyContent: "center",
  },
  insightTitle: { fontSize: moderateScale(15), fontFamily: fonts.bold, color: colors.textPrimary },
  insightSubtitle: { fontSize: moderateScale(12), fontFamily: fonts.regular, color: colors.textSecondary, marginTop: verticalScale(4) },
});

