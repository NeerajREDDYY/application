import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Pressable,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../context/AuthContext";
import { getThemeColors } from "../theme/colors";
import { fonts } from "../theme/typography";
import { useTheme } from "../theme/ThemeContext";
import { moderateScale } from "../utils/responsive";
import { useLanguage, useT } from "../context/LanguageContext";

export function ProfileScreen() {
  const { logout } = useAuth();
  const { colors, isDark, toggleMode } = useTheme();
  const { language, setLanguage } = useLanguage();
  const t = useT();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [profileName, setProfileName] = useState("John Doe");
  const [profileEmail, setProfileEmail] = useState("john.doe@email.com");
  const [draftName, setDraftName] = useState(profileName);
  const [draftEmail, setDraftEmail] = useState(profileEmail);
  const [addEventOpen, setAddEventOpen] = useState(false);
  const [eventTitle, setEventTitle] = useState("");
  const [eventDate, setEventDate] = useState("");

  const stats = useMemo(
    () => ({
      members: 98,
      connections: 342,
      stories: 12,
    }),
    []
  );

  const profileInitials = useMemo(
    () =>
      profileName
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map(part => part[0]?.toUpperCase())
        .join("") || "ME",
    [profileName]
  );

  const [timelineEvents, setTimelineEvents] = useState([
    {
      id: "born",
      titleKey: "profile_born",
      date: "January 15, 1985",
      icon: "happy",
      iconColor: "#db2777",
      iconBg: "#fce7f3",
    },
    {
      id: "graduated",
      titleKey: "profile_graduated",
      date: "May 22, 2007",
      icon: "school",
      iconColor: "#0284c7",
      iconBg: "#e0f2fe",
    },
    {
      id: "married",
      titleKey: "profile_married",
      date: "September 10, 2012",
      icon: "heart",
      iconColor: "#16a34a",
      iconBg: "#dcfce7",
    },
  ]);

  const toggleSettings = () => {
    setSettingsOpen(prev => !prev);
    setEditProfileOpen(false);
  };

  const toggleEditProfile = () => {
    setEditProfileOpen(prev => !prev);
    setDraftName(profileName);
    setDraftEmail(profileEmail);
  };

  const saveProfile = () => {
    if (!draftName.trim()) return;
    setProfileName(draftName.trim());
    setProfileEmail(draftEmail.trim() || profileEmail);
    setEditProfileOpen(false);
  };

  const addEvent = () => {
    if (!eventTitle.trim()) return;
    setTimelineEvents(prev => [
      {
        id: `${Date.now()}`,
        title: eventTitle.trim(),
        date: eventDate.trim() || t("profile_event_date_now"),
        icon: "trophy",
        iconColor: "#b45309",
        iconBg: "#fef3c7",
      },
      ...prev,
    ]);
    setEventTitle("");
    setEventDate("");
    setAddEventOpen(false);
  };

  return (
    <SafeAreaView style={styles(colors).safe}>
      <ScrollView contentContainerStyle={styles(colors).container} showsVerticalScrollIndicator={false}>
        <View style={styles(colors).header}>
          <View style={styles(colors).headerGlow} />
          <View style={styles(colors).headerRow}>
            <Text style={styles(colors).headerTitle}>{t("profile_title")}</Text>
            <View style={styles(colors).headerIcons}>
              <Pressable style={styles(colors).headerIcon} onPress={toggleMode}>
                <Ionicons
                  name={isDark ? "sunny-outline" : "moon-outline"}
                  size={moderateScale(20)}
                  color={colors.textPrimary}
                />
              </Pressable>
              <Pressable style={styles(colors).headerIcon} onPress={toggleSettings}>
                <Ionicons name="settings-outline" size={moderateScale(20)} color={colors.textPrimary} />
              </Pressable>
            </View>
          </View>
        </View>

        <View style={styles(colors).profileCard}>
          <View style={styles(colors).avatar}>
            <Text style={styles(colors).avatarText}>{profileInitials}</Text>
          </View>
          <Text style={styles(colors).name}>{profileName}</Text>
          <Text style={styles(colors).email}>{profileEmail}</Text>

          <View style={styles(colors).badgeRow}>
            <View style={[styles(colors).badge, styles(colors).badgeGreen]}>
              <Ionicons name="ribbon" size={moderateScale(14)} color={colors.primary} />
              <Text style={styles(colors).badgeText}>{t("profile_badge_top")}</Text>
            </View>
            <View style={[styles(colors).badge, styles(colors).badgeBlue]}>
              <Ionicons name="checkmark-circle" size={moderateScale(14)} color="#2563eb" />
              <Text style={styles(colors).badgeText}>{t("profile_badge_verified")}</Text>
            </View>
            <View style={[styles(colors).badge, styles(colors).badgeOrange]}>
              <Ionicons name="sparkles" size={moderateScale(14)} color={colors.accent} />
              <Text style={styles(colors).badgeText}>{t("profile_badge_pro")}</Text>
            </View>
          </View>

          <View style={styles(colors).statsRow}>
            <View style={styles(colors).stat}>
              <Text style={styles(colors).statValue}>{stats.members}</Text>
              <Text style={styles(colors).statLabel}>{t("profile_stat_members")}</Text>
            </View>
            <View style={styles(colors).stat}>
              <Text style={styles(colors).statValue}>{stats.connections}</Text>
              <Text style={styles(colors).statLabel}>{t("profile_stat_connections")}</Text>
            </View>
            <View style={styles(colors).stat}>
              <Text style={styles(colors).statValue}>{stats.stories}</Text>
              <Text style={styles(colors).statLabel}>{t("profile_stat_stories")}</Text>
            </View>
          </View>
        </View>

        {settingsOpen ? (
          <View style={styles(colors).settingsCard}>
            <View style={styles(colors).settingsHeader}>
              <Text style={styles(colors).settingsTitle}>{t("profile_settings_title")}</Text>
              <Pressable style={styles(colors).settingsClose} onPress={toggleSettings}>
                <Ionicons name="close" size={moderateScale(16)} color={colors.textPrimary} />
              </Pressable>
            </View>

            <Pressable style={styles(colors).settingsRow} onPress={toggleEditProfile}>
              <View style={styles(colors).settingsRowLeft}>
                <Ionicons name="person-circle-outline" size={moderateScale(18)} color={colors.textPrimary} />
                <Text style={styles(colors).settingsLabel}>{t("profile_settings_edit")}</Text>
              </View>
              <Ionicons name={editProfileOpen ? "chevron-up" : "chevron-down"} size={moderateScale(18)} color={colors.textSecondary} />
            </Pressable>

            {editProfileOpen ? (
              <View style={styles(colors).editCard}>
                <View style={styles(colors).editRow}>
                  <Ionicons name="person-outline" size={moderateScale(16)} color={colors.textSecondary} />
                  <TextInput
                    placeholder={t("profile_settings_name")}
                    placeholderTextColor={colors.textSecondary}
                    style={styles(colors).editInput}
                    value={draftName}
                    onChangeText={setDraftName}
                  />
                </View>
                <View style={styles(colors).editRow}>
                  <Ionicons name="mail-outline" size={moderateScale(16)} color={colors.textSecondary} />
                  <TextInput
                    placeholder={t("profile_settings_email")}
                    placeholderTextColor={colors.textSecondary}
                    style={styles(colors).editInput}
                    value={draftEmail}
                    onChangeText={setDraftEmail}
                    autoCapitalize="none"
                  />
                </View>
                <View style={styles(colors).editActions}>
                  <Pressable style={styles(colors).editCancel} onPress={() => setEditProfileOpen(false)}>
                    <Text style={styles(colors).editCancelText}>{t("common_cancel")}</Text>
                  </Pressable>
                  <Pressable
                    style={[styles(colors).editSave, !draftName.trim() && styles(colors).editSaveDisabled]}
                    onPress={saveProfile}
                    disabled={!draftName.trim()}
                  >
                    <Text style={styles(colors).editSaveText}>{t("profile_settings_save")}</Text>
                  </Pressable>
                </View>
              </View>
            ) : null}

            <View style={styles(colors).settingsDivider} />

            <View style={styles(colors).settingsRow}>
              <View style={styles(colors).settingsRowLeft}>
                <Ionicons name="people-outline" size={moderateScale(18)} color={colors.textPrimary} />
                <Text style={styles(colors).settingsLabel}>{t("profile_settings_connections")}</Text>
              </View>
              <Text style={styles(colors).settingsValue}>{stats.connections}</Text>
            </View>

            <View style={styles(colors).settingsRow}>
              <View style={styles(colors).settingsRowLeft}>
                <Ionicons name="book-outline" size={moderateScale(18)} color={colors.textPrimary} />
                <Text style={styles(colors).settingsLabel}>{t("profile_settings_stories")}</Text>
              </View>
              <Text style={styles(colors).settingsValue}>{stats.stories}</Text>
            </View>

            <View style={styles(colors).settingsRow}>
              <View style={styles(colors).settingsRowLeft}>
                <Ionicons name="git-branch-outline" size={moderateScale(18)} color={colors.textPrimary} />
                <Text style={styles(colors).settingsLabel}>{t("profile_settings_members")}</Text>
              </View>
              <Text style={styles(colors).settingsValue}>{stats.members}</Text>
            </View>
          </View>
        ) : null}

        <View style={styles(colors).timelineHeader}>
          <Text style={styles(colors).timelineTitle}>{t("profile_timeline_title")}</Text>
          <Pressable onPress={() => setAddEventOpen(prev => !prev)}>
            <Text style={styles(colors).addEvent}>{t("profile_add_event")}</Text>
          </Pressable>
        </View>

        {addEventOpen ? (
          <View style={styles(colors).eventCard}>
            <View style={styles(colors).eventRow}>
              <Ionicons name="trophy-outline" size={moderateScale(16)} color={colors.textSecondary} />
              <TextInput
                placeholder={t("profile_event_title_placeholder")}
                placeholderTextColor={colors.textSecondary}
                style={styles(colors).eventInput}
                value={eventTitle}
                onChangeText={setEventTitle}
              />
            </View>
            <View style={styles(colors).eventRow}>
              <Ionicons name="calendar-outline" size={moderateScale(16)} color={colors.textSecondary} />
              <TextInput
                placeholder={t("profile_event_date_placeholder")}
                placeholderTextColor={colors.textSecondary}
                style={styles(colors).eventInput}
                value={eventDate}
                onChangeText={setEventDate}
              />
            </View>
            <View style={styles(colors).eventActions}>
              <Pressable style={styles(colors).eventCancel} onPress={() => setAddEventOpen(false)}>
                <Text style={styles(colors).eventCancelText}>{t("common_cancel")}</Text>
              </Pressable>
              <Pressable
                style={[styles(colors).eventSave, !eventTitle.trim() && styles(colors).eventSaveDisabled]}
                onPress={addEvent}
                disabled={!eventTitle.trim()}
              >
                <Text style={styles(colors).eventSaveText}>{t("profile_event_save")}</Text>
              </Pressable>
            </View>
          </View>
        ) : null}

        {timelineEvents.map(event => (
          <View key={event.id} style={styles(colors).timelineItem}>
            <View style={[styles(colors).timelineIcon, { backgroundColor: event.iconBg }]}>
              <Ionicons name={event.icon} size={moderateScale(18)} color={event.iconColor} />
            </View>
            <View style={styles(colors).timelineCard}>
              <Text style={styles(colors).timelineItemTitle}>
                {"titleKey" in event ? t(event.titleKey as string) : event.title}
              </Text>
              <Text style={styles(colors).timelineItemDate}>{event.date}</Text>
            </View>
          </View>
        ))}

        <View style={styles(colors).languageCard}>
          <Text style={styles(colors).languageTitle}>{t("profile_language")}</Text>
          <View style={styles(colors).languageRow}>
            <Pressable
              onPress={() => setLanguage("en")}
              style={[styles(colors).languageChip, language === "en" && styles(colors).languageChipActive]}
            >
              <Text style={[styles(colors).languageText, language === "en" && styles(colors).languageTextActive]}>EN</Text>
            </Pressable>
            <Pressable
              onPress={() => setLanguage("hi")}
              style={[styles(colors).languageChip, language === "hi" && styles(colors).languageChipActive]}
            >
              <Text style={[styles(colors).languageText, language === "hi" && styles(colors).languageTextActive]}>HI</Text>
            </Pressable>
            <Pressable
              onPress={() => setLanguage("ta")}
              style={[styles(colors).languageChip, language === "ta" && styles(colors).languageChipActive]}
            >
              <Text style={[styles(colors).languageText, language === "ta" && styles(colors).languageTextActive]}>TA</Text>
            </Pressable>
          </View>
        </View>

        <Pressable style={styles(colors).signOutBtn} onPress={logout}>
          <Text style={styles(colors).signOutText}>{t("profile_sign_out")}</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = (colors: ReturnType<typeof getThemeColors>) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { paddingBottom: moderateScale(32) },
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: moderateScale(20),
    paddingTop: moderateScale(20),
    paddingBottom: moderateScale(70),
    borderBottomLeftRadius: moderateScale(28),
    borderBottomRightRadius: moderateScale(28),
    overflow: "hidden",
  },
  headerGlow: {
    position: "absolute",
    width: moderateScale(200),
    height: moderateScale(200),
    borderRadius: moderateScale(100),
    backgroundColor: "rgba(255,255,255,0.2)",
    top: moderateScale(-80),
    right: moderateScale(-60),
  },
  headerRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  headerIcons: { flexDirection: "row", gap: moderateScale(10) },
  headerTitle: { color: "#ffffff", fontSize: moderateScale(22), fontFamily: fonts.bold },
  headerIcon: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(14),
    backgroundColor: "rgba(255,255,255,0.92)",
    alignItems: "center",
    justifyContent: "center",
  },
  profileCard: {
    marginTop: moderateScale(-50),
    marginHorizontal: moderateScale(20),
    backgroundColor: colors.surface,
    borderRadius: moderateScale(24),
    padding: moderateScale(20),
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatar: {
    width: moderateScale(80),
    height: moderateScale(80),
    borderRadius: moderateScale(24),
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: "#ffffff", fontSize: moderateScale(24), fontFamily: fonts.bold },
  name: {
    fontSize: moderateScale(20),
    fontFamily: fonts.bold,
    marginTop: moderateScale(12),
    color: colors.textPrimary,
  },
  email: {
    fontSize: moderateScale(12),
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    marginTop: moderateScale(4),
  },
  badgeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: moderateScale(8),
    marginTop: moderateScale(14),
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(6),
    paddingVertical: moderateScale(6),
    paddingHorizontal: moderateScale(12),
    borderRadius: 999,
  },
  badgeGreen: { backgroundColor: colors.primarySoft },
  badgeBlue: { backgroundColor: "#1e293b" },
  badgeOrange: { backgroundColor: "#3b2f1d" },
  badgeText: { fontSize: moderateScale(11), fontFamily: fonts.medium, color: colors.textPrimary },
  statsRow: {
    marginTop: moderateScale(18),
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: moderateScale(14),
  },
  stat: { alignItems: "center", flex: 1 },
  statValue: { fontSize: moderateScale(18), fontFamily: fonts.bold, color: colors.textPrimary },
  statLabel: {
    fontSize: moderateScale(11),
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    marginTop: moderateScale(4),
  },
  settingsCard: {
    marginTop: moderateScale(16),
    marginHorizontal: moderateScale(20),
    backgroundColor: colors.surface,
    borderRadius: moderateScale(18),
    padding: moderateScale(14),
    borderWidth: 1,
    borderColor: colors.border,
    gap: moderateScale(10),
  },
  settingsHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  settingsTitle: { fontSize: moderateScale(15), fontFamily: fonts.bold, color: colors.textPrimary },
  settingsClose: {
    width: moderateScale(28),
    height: moderateScale(28),
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
  },
  settingsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: moderateScale(8),
  },
  settingsRowLeft: { flexDirection: "row", alignItems: "center", gap: moderateScale(8) },
  settingsLabel: { fontSize: moderateScale(13), fontFamily: fonts.medium, color: colors.textPrimary },
  settingsValue: { fontSize: moderateScale(13), fontFamily: fonts.bold, color: colors.textPrimary },
  settingsDivider: { height: 1, backgroundColor: colors.border },
  editCard: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: moderateScale(14),
    padding: moderateScale(12),
    gap: moderateScale(8),
    borderWidth: 1,
    borderColor: colors.border,
  },
  editRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(8),
    backgroundColor: colors.surface,
    borderRadius: moderateScale(12),
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(8),
    borderWidth: 1,
    borderColor: colors.border,
  },
  editInput: { flex: 1, fontSize: moderateScale(12), fontFamily: fonts.regular, color: colors.textPrimary },
  editActions: { flexDirection: "row", justifyContent: "flex-end", gap: moderateScale(10), marginTop: moderateScale(6) },
  editCancel: {
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(8),
    borderRadius: moderateScale(10),
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  editCancelText: { fontSize: moderateScale(12), fontFamily: fonts.medium, color: colors.textSecondary },
  editSave: {
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(8),
    borderRadius: moderateScale(10),
    backgroundColor: colors.primary,
  },
  editSaveDisabled: { opacity: 0.5 },
  editSaveText: { fontSize: moderateScale(12), fontFamily: fonts.bold, color: "#ffffff" },
  timelineHeader: {
    marginTop: moderateScale(24),
    marginHorizontal: moderateScale(20),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  timelineTitle: { fontSize: moderateScale(18), fontFamily: fonts.bold, color: colors.textPrimary },
  addEvent: { color: colors.primary, fontFamily: fonts.medium },
  eventCard: {
    marginTop: moderateScale(12),
    marginHorizontal: moderateScale(20),
    backgroundColor: colors.surface,
    borderRadius: moderateScale(16),
    padding: moderateScale(12),
    borderWidth: 1,
    borderColor: colors.border,
    gap: moderateScale(8),
  },
  eventRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(8),
    backgroundColor: colors.surfaceAlt,
    borderRadius: moderateScale(12),
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(8),
    borderWidth: 1,
    borderColor: colors.border,
  },
  eventInput: { flex: 1, fontSize: moderateScale(12), fontFamily: fonts.regular, color: colors.textPrimary },
  eventActions: { flexDirection: "row", justifyContent: "flex-end", gap: moderateScale(10) },
  eventCancel: {
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(8),
    borderRadius: moderateScale(10),
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  eventCancelText: { fontSize: moderateScale(12), fontFamily: fonts.medium, color: colors.textSecondary },
  eventSave: {
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(8),
    borderRadius: moderateScale(10),
    backgroundColor: colors.primary,
  },
  eventSaveDisabled: { opacity: 0.5 },
  eventSaveText: { fontSize: moderateScale(12), fontFamily: fonts.bold, color: "#ffffff" },
  timelineItem: {
    marginTop: moderateScale(12),
    marginHorizontal: moderateScale(20),
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(12),
  },
  timelineIcon: {
    width: moderateScale(44),
    height: moderateScale(44),
    borderRadius: moderateScale(22),
    alignItems: "center",
    justifyContent: "center",
  },
  timelineCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: moderateScale(16),
    padding: moderateScale(14),
    borderWidth: 1,
    borderColor: colors.border,
  },
  timelineItemTitle: { fontSize: moderateScale(14), fontFamily: fonts.bold, color: colors.textPrimary },
  timelineItemDate: {
    fontSize: moderateScale(12),
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    marginTop: moderateScale(4),
  },
  signOutBtn: {
    marginTop: moderateScale(24),
    marginHorizontal: moderateScale(20),
    backgroundColor: "#ef4444",
    borderRadius: moderateScale(16),
    paddingVertical: moderateScale(14),
    alignItems: "center",
  },
  signOutText: { color: "#ffffff", fontFamily: fonts.bold },
  languageCard: {
    marginTop: moderateScale(18),
    marginHorizontal: moderateScale(20),
    backgroundColor: colors.surface,
    borderRadius: moderateScale(16),
    padding: moderateScale(14),
    borderWidth: 1,
    borderColor: colors.border,
  },
  languageTitle: { fontSize: moderateScale(14), fontFamily: fonts.bold, color: colors.textPrimary },
  languageRow: { flexDirection: "row", gap: moderateScale(10), marginTop: moderateScale(10) },
  languageChip: {
    paddingHorizontal: moderateScale(14),
    paddingVertical: moderateScale(8),
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceAlt,
  },
  languageChipActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  languageText: { fontSize: moderateScale(12), fontFamily: fonts.medium, color: colors.textSecondary },
  languageTextActive: { color: colors.textPrimary },
});
