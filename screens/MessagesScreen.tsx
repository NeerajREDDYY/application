import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as Speech from "expo-speech";
import { useTheme } from "../theme/ThemeContext";
import { fonts } from "../theme/typography";
import { moderateScale, scale, verticalScale } from "../utils/responsive";
import { useT } from "../context/LanguageContext";

type Conversation = {
  id: string;
  name: string;
  initials: string;
  preview: string;
  time: string;
  unread: number;
  online: boolean;
  tone: string;
};

type MessageRequest = {
  id: string;
  name: string;
  preview: string;
  mutual: string;
  tone: string;
};

const conversations: Conversation[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    initials: "SJ",
    preview: "Sent 6 photos to the family album.",
    time: "2m",
    unread: 2,
    online: true,
    tone: "#1d4ed8",
  },
  {
    id: "2",
    name: "Michael Lee",
    initials: "ML",
    preview: "Can we pin the reunion schedule?",
    time: "18m",
    unread: 0,
    online: true,
    tone: "#0f766e",
  },
  {
    id: "3",
    name: "Emma Davis",
    initials: "ED",
    preview: "Added a new story from 1968.",
    time: "1h",
    unread: 1,
    online: false,
    tone: "#b45309",
  },
  {
    id: "4",
    name: "Cousins Group",
    initials: "CG",
    preview: "Voice note: trip planning updates.",
    time: "3h",
    unread: 0,
    online: false,
    tone: "#7c3aed",
  },
  {
    id: "5",
    name: "Grandparents",
    initials: "GP",
    preview: "Shared a new recipe and story.",
    time: "Yesterday",
    unread: 0,
    online: false,
    tone: "#0369a1",
  },
];

const messageRequests: MessageRequest[] = [
  {
    id: "r1",
    name: "Aisha Khan",
    preview: "Wants to join the cousins chat.",
    mutual: "3 mutual relatives",
    tone: "#0ea5e9",
  },
  {
    id: "r2",
    name: "Luis Ramirez",
    preview: "Sent a request to connect about the reunion.",
    mutual: "2 mutual relatives",
    tone: "#16a34a",
  },
  {
    id: "r3",
    name: "Priya Patel",
    preview: "Asked to start a direct chat.",
    mutual: "1 mutual relative",
    tone: "#db2777",
  },
];

export function MessagesScreen() {
  const { colors } = useTheme();
  const t = useT();
  const [mode, setMode] = useState<"inbox" | "requests" | "archived">("inbox");
  const [chatList, setChatList] = useState(conversations);
  const [archivedChats, setArchivedChats] = useState<Conversation[]>([]);
  const [requests, setRequests] = useState(messageRequests);
  const [composer, setComposer] = useState<null | "direct" | "group">(null);
  const [draftName, setDraftName] = useState("");
  const [draftMessage, setDraftMessage] = useState("");
  const [draftGroupName, setDraftGroupName] = useState("");
  const [draftMember, setDraftMember] = useState("");

  const speakPreview = (name: string, preview: string) => {
    Speech.stop();
    Speech.speak(`${name}. ${preview}`, { rate: 0.95, pitch: 1.0 });
  };

  const tones = ["#1d4ed8", "#0f766e", "#b45309", "#7c3aed", "#0369a1", "#0ea5e9"];

  const makeInitials = (name: string) =>
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map(part => part[0]?.toUpperCase())
      .join("");

  const createConversation = (name: string, preview: string, isGroup = false): Conversation => ({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name,
    initials: makeInitials(name) || "NA",
    preview,
    time: "Now",
    unread: 0,
    online: !isGroup,
    tone: tones[Math.floor(Math.random() * tones.length)],
  });

  const resetComposer = () => {
    setComposer(null);
    setDraftName("");
    setDraftMessage("");
    setDraftGroupName("");
    setDraftMember("");
  };

  const startComposer = (type: "direct" | "group") => {
    setMode("inbox");
    setComposer(type);
  };

  const handleStartChat = () => {
    const name = draftName.trim();
    if (!name) return;
    const preview = draftMessage.trim() || "Started a new chat.";
    setChatList(prev => [createConversation(name, preview), ...prev]);
    resetComposer();
  };

  const handleCreateGroup = () => {
    const name = draftGroupName.trim();
    if (!name) return;
    const member = draftMember.trim();
    const preview = member ? `Group created with ${member}.` : "Group created.";
    setChatList(prev => [createConversation(name, preview, true), ...prev]);
    resetComposer();
  };

  const handleArchive = (chat: Conversation) => {
    setChatList(prev => prev.filter(item => item.id !== chat.id));
    setArchivedChats(prev => [{ ...chat, unread: 0 }, ...prev]);
  };

  const handleUnarchive = (chat: Conversation) => {
    setArchivedChats(prev => prev.filter(item => item.id !== chat.id));
    setChatList(prev => [{ ...chat, time: "Now" }, ...prev]);
  };

  const handleAcceptRequest = (request: MessageRequest) => {
    setRequests(prev => prev.filter(item => item.id !== request.id));
    setChatList(prev => [createConversation(request.name, request.preview), ...prev]);
    setMode("inbox");
  };

  const handleIgnoreRequest = (requestId: string) => {
    setRequests(prev => prev.filter(item => item.id !== requestId));
  };

  const quickActions = [
    { id: "new", label: t("messages_action_new"), icon: "create-outline", tone: "#0f766e" },
    { id: "group", label: t("messages_action_group"), icon: "people-outline", tone: "#1d4ed8" },
    { id: "requests", label: t("messages_action_requests"), icon: "mail-unread-outline", tone: "#b45309" },
    { id: "archived", label: t("messages_action_archived"), icon: "archive-outline", tone: "#475569" },
  ];

  const filters = [
    { id: "inbox", label: t("messages_inbox") },
    { id: "requests", label: t("messages_action_requests") },
    { id: "archived", label: t("messages_action_archived") },
  ] as const;

  return (
    <SafeAreaView style={styles(colors).safe}>
      <ScrollView contentContainerStyle={styles(colors).container} showsVerticalScrollIndicator={false}>
        <View style={styles(colors).header}>
          <View>
          <Text style={styles(colors).title}>{t("messages_title")}</Text>
          <Text style={styles(colors).subtitle}>{t("messages_subtitle")}</Text>
        </View>
        <TouchableOpacity style={styles(colors).newButton} onPress={() => startComposer("direct")}>
          <Ionicons name="add" size={moderateScale(18)} color="#ffffff" />
          <Text style={styles(colors).newButtonText}>{t("messages_new")}</Text>
        </TouchableOpacity>
      </View>

        <View style={styles(colors).searchRow}>
          <Ionicons name="search" size={moderateScale(16)} color={colors.textSecondary} />
          <TextInput
            placeholder={t("messages_search")}
            placeholderTextColor={colors.textSecondary}
            style={styles(colors).searchInput}
          />
        </View>

        <View style={styles(colors).quickRow}>
          {quickActions.map(action => (
            <TouchableOpacity
              key={action.id}
              style={[
                styles(colors).quickCard,
                (action.id === "requests" && mode === "requests") ||
                (action.id === "archived" && mode === "archived")
                  ? styles(colors).quickCardActive
                  : null,
              ]}
              onPress={() => {
                if (action.id === "new") startComposer("direct");
                if (action.id === "group") startComposer("group");
                if (action.id === "requests") {
                  setComposer(null);
                  setMode("requests");
                }
                if (action.id === "archived") {
                  setComposer(null);
                  setMode("archived");
                }
              }}
            >
              <View style={[styles(colors).quickIcon, { backgroundColor: action.tone }]}>
                <Ionicons name={action.icon} size={moderateScale(18)} color="#ffffff" />
              </View>
              <Text style={styles(colors).quickLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles(colors).filterRow}>
          {filters.map(filter => (
            <TouchableOpacity
              key={filter.id}
              style={[
                styles(colors).filterPill,
                mode === filter.id ? styles(colors).filterPillActive : null,
              ]}
              onPress={() => {
                setMode(filter.id);
                if (filter.id !== "inbox") setComposer(null);
              }}
            >
              <Text
                style={[
                  styles(colors).filterText,
                  mode === filter.id ? styles(colors).filterTextActive : null,
                ]}
              >
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {composer === "direct" ? (
          <View style={styles(colors).composerCard}>
            <View style={styles(colors).composerHeader}>
              <View>
                <Text style={styles(colors).composerTitle}>{t("messages_new_chat_title")}</Text>
                <Text style={styles(colors).composerHint}>{t("messages_new_chat_hint")}</Text>
              </View>
              <TouchableOpacity onPress={resetComposer} style={styles(colors).composerClose}>
                <Ionicons name="close" size={moderateScale(16)} color={colors.textPrimary} />
              </TouchableOpacity>
            </View>
            <View style={styles(colors).formRow}>
              <Ionicons name="person-outline" size={moderateScale(16)} color={colors.textSecondary} />
              <TextInput
                placeholder={t("messages_new_chat_name")}
                placeholderTextColor={colors.textSecondary}
                style={styles(colors).formInput}
                value={draftName}
                onChangeText={setDraftName}
              />
            </View>
            <View style={styles(colors).formRow}>
              <Ionicons name="chatbubble-ellipses-outline" size={moderateScale(16)} color={colors.textSecondary} />
              <TextInput
                placeholder={t("messages_new_chat_message")}
                placeholderTextColor={colors.textSecondary}
                style={styles(colors).formInput}
                value={draftMessage}
                onChangeText={setDraftMessage}
              />
            </View>
            <TouchableOpacity
              style={[styles(colors).primaryButton, !draftName.trim() && styles(colors).buttonDisabled]}
              onPress={handleStartChat}
              disabled={!draftName.trim()}
            >
              <Text style={styles(colors).primaryButtonText}>{t("messages_new_chat_start")}</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        {composer === "group" ? (
          <View style={styles(colors).composerCard}>
            <View style={styles(colors).composerHeader}>
              <View>
                <Text style={styles(colors).composerTitle}>{t("messages_group_title")}</Text>
                <Text style={styles(colors).composerHint}>{t("messages_group_hint")}</Text>
              </View>
              <TouchableOpacity onPress={resetComposer} style={styles(colors).composerClose}>
                <Ionicons name="close" size={moderateScale(16)} color={colors.textPrimary} />
              </TouchableOpacity>
            </View>
            <View style={styles(colors).formRow}>
              <Ionicons name="people-outline" size={moderateScale(16)} color={colors.textSecondary} />
              <TextInput
                placeholder={t("messages_group_name")}
                placeholderTextColor={colors.textSecondary}
                style={styles(colors).formInput}
                value={draftGroupName}
                onChangeText={setDraftGroupName}
              />
            </View>
            <View style={styles(colors).formRow}>
              <Ionicons name="person-add-outline" size={moderateScale(16)} color={colors.textSecondary} />
              <TextInput
                placeholder={t("messages_group_member")}
                placeholderTextColor={colors.textSecondary}
                style={styles(colors).formInput}
                value={draftMember}
                onChangeText={setDraftMember}
              />
            </View>
            <TouchableOpacity
              style={[styles(colors).primaryButton, !draftGroupName.trim() && styles(colors).buttonDisabled]}
              onPress={handleCreateGroup}
              disabled={!draftGroupName.trim()}
            >
              <Text style={styles(colors).primaryButtonText}>{t("messages_group_create")}</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        {mode === "inbox" ? (
          <TouchableOpacity
            style={styles(colors).requestCard}
            onPress={() => {
              setComposer(null);
              setMode("requests");
            }}
            activeOpacity={0.85}
          >
            <View style={styles(colors).requestIcon}>
              <Ionicons name="mail-open-outline" size={moderateScale(20)} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles(colors).requestTitle}>{t("messages_requests_title")}</Text>
              <Text style={styles(colors).requestSubtitle}>
                {requests.length > 0
                  ? t("messages_requests_subtitle", { count: requests.length })
                  : t("messages_requests_empty")}
              </Text>
            </View>
            <View style={styles(colors).requestBadge}>
              <Text style={styles(colors).requestBadgeText}>{requests.length}</Text>
            </View>
          </TouchableOpacity>
        ) : null}

        {mode === "requests" ? (
          <>
            <View style={styles(colors).sectionHeader}>
              <Text style={styles(colors).sectionTitle}>{t("messages_requests_title")}</Text>
              <Text style={styles(colors).sectionHint}>{requests.length}</Text>
            </View>
            {requests.length === 0 ? (
              <View style={styles(colors).emptyCard}>
                <Text style={styles(colors).emptyText}>{t("messages_requests_empty")}</Text>
              </View>
            ) : (
              requests.map(request => (
                <View key={request.id} style={styles(colors).requestItem}>
                  <View style={[styles(colors).avatar, { backgroundColor: request.tone }]}>
                    <Text style={styles(colors).avatarText}>{makeInitials(request.name)}</Text>
                  </View>
                  <View style={styles(colors).conversationBody}>
                    <Text style={styles(colors).name}>{request.name}</Text>
                    <Text style={styles(colors).preview} numberOfLines={2}>
                      {request.preview}
                    </Text>
                    <Text style={styles(colors).mutualText}>{request.mutual}</Text>
                  </View>
                  <View style={styles(colors).requestActions}>
                    <TouchableOpacity
                      style={styles(colors).requestAccept}
                      onPress={() => handleAcceptRequest(request)}
                    >
                      <Text style={styles(colors).requestActionText}>{t("messages_request_accept")}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles(colors).requestIgnore}
                      onPress={() => handleIgnoreRequest(request.id)}
                    >
                      <Text style={styles(colors).requestIgnoreText}>{t("messages_request_ignore")}</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))
            )}
          </>
        ) : null}

        {mode === "archived" ? (
          <>
            <View style={styles(colors).sectionHeader}>
              <Text style={styles(colors).sectionTitle}>{t("messages_archived_title")}</Text>
              <Text style={styles(colors).sectionHint}>{archivedChats.length}</Text>
            </View>
            {archivedChats.length === 0 ? (
              <View style={styles(colors).emptyCard}>
                <Text style={styles(colors).emptyText}>{t("messages_archived_empty")}</Text>
              </View>
            ) : (
              archivedChats.map(item => (
                <TouchableOpacity key={item.id} style={styles(colors).conversation} activeOpacity={0.9}>
                  <View style={[styles(colors).avatar, { backgroundColor: item.tone }]}>
                    <Text style={styles(colors).avatarText}>{item.initials}</Text>
                  </View>
                  <View style={styles(colors).conversationBody}>
                    <View style={styles(colors).conversationTop}>
                      <Text style={styles(colors).name}>{item.name}</Text>
                      <Text style={styles(colors).time}>{item.time}</Text>
                    </View>
                    <Text style={styles(colors).preview} numberOfLines={1}>
                      {item.preview}
                    </Text>
                  </View>
                  <View style={styles(colors).conversationActions}>
                    <TouchableOpacity
                      onPress={() => handleUnarchive(item)}
                      style={styles(colors).miniAction}
                      accessibilityLabel={t("messages_unarchive")}
                    >
                      <Ionicons name="arrow-undo-outline" size={moderateScale(16)} color={colors.textSecondary} />
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => speakPreview(item.name, item.preview)}
                      style={styles(colors).listenBtn}
                      accessibilityLabel={`Play message preview from ${item.name}`}
                    >
                      <Ionicons name="volume-high" size={moderateScale(16)} color={colors.textSecondary} />
                    </TouchableOpacity>
                    <Ionicons name="chevron-forward" size={moderateScale(18)} color={colors.textSecondary} />
                  </View>
                </TouchableOpacity>
              ))
            )}
          </>
        ) : null}

        {mode === "inbox" ? (
          <>
            <View style={styles(colors).sectionHeader}>
              <Text style={styles(colors).sectionTitle}>{t("messages_recent")}</Text>
              <Text style={styles(colors).sectionHint}>{t("messages_recent_hint", { count: chatList.length })}</Text>
            </View>

            {chatList.map(item => (
              <TouchableOpacity key={item.id} style={styles(colors).conversation} activeOpacity={0.9}>
                <View style={[styles(colors).avatar, { backgroundColor: item.tone }]}>
                  <Text style={styles(colors).avatarText}>{item.initials}</Text>
                  {item.online ? <View style={styles(colors).onlineDot} /> : null}
                </View>
                <View style={styles(colors).conversationBody}>
                  <View style={styles(colors).conversationTop}>
                    <Text style={styles(colors).name}>{item.name}</Text>
                    <Text style={styles(colors).time}>{item.time}</Text>
                  </View>
                  <Text style={styles(colors).preview} numberOfLines={1}>
                    {item.preview}
                  </Text>
                </View>
                <View style={styles(colors).conversationActions}>
                  <TouchableOpacity
                    onPress={() => handleArchive(item)}
                    style={styles(colors).miniAction}
                    accessibilityLabel={t("messages_archive")}
                  >
                    <Ionicons name="archive-outline" size={moderateScale(16)} color={colors.textSecondary} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => speakPreview(item.name, item.preview)}
                    style={styles(colors).listenBtn}
                    accessibilityLabel={`Play message preview from ${item.name}`}
                  >
                    <Ionicons name="volume-high" size={moderateScale(16)} color={colors.textSecondary} />
                  </TouchableOpacity>
                  {item.unread > 0 ? (
                    <View style={styles(colors).unreadBadge}>
                      <Text style={styles(colors).unreadText}>{item.unread}</Text>
                    </View>
                  ) : (
                    <Ionicons name="chevron-forward" size={moderateScale(18)} color={colors.textSecondary} />
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = (colors: any) =>
  StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.background },
    container: { padding: scale(20), paddingBottom: verticalScale(32) },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    title: { fontSize: moderateScale(22), fontFamily: fonts.bold, color: colors.textPrimary },
    subtitle: {
      marginTop: verticalScale(4),
      fontSize: moderateScale(12),
      fontFamily: fonts.regular,
      color: colors.textSecondary,
    },
    newButton: {
      flexDirection: "row",
      alignItems: "center",
      gap: scale(6),
      backgroundColor: colors.primary,
      paddingHorizontal: scale(12),
      paddingVertical: verticalScale(8),
      borderRadius: 999,
    },
    newButtonText: { color: "#ffffff", fontFamily: fonts.medium, fontSize: moderateScale(12) },
    searchRow: {
      marginTop: verticalScale(16),
      flexDirection: "row",
      alignItems: "center",
      gap: scale(8),
      backgroundColor: colors.surface,
      borderRadius: moderateScale(16),
      paddingHorizontal: scale(12),
      paddingVertical: verticalScale(10),
      borderWidth: 1,
      borderColor: colors.border,
    },
    searchInput: { flex: 1, fontSize: moderateScale(13), fontFamily: fonts.regular, color: colors.textPrimary },
    quickRow: {
      marginTop: verticalScale(14),
      flexDirection: "row",
      flexWrap: "wrap",
      gap: scale(12),
      justifyContent: "space-between",
    },
    quickCard: {
      width: "48%",
      backgroundColor: colors.surface,
      borderRadius: moderateScale(16),
      padding: scale(12),
      borderWidth: 1,
      borderColor: colors.border,
    },
    quickCardActive: {
      borderColor: colors.primary,
      shadowColor: colors.primary,
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 2,
    },
    quickIcon: {
      width: scale(40),
      height: scale(40),
      borderRadius: moderateScale(14),
      alignItems: "center",
      justifyContent: "center",
      marginBottom: verticalScale(10),
    },
    quickLabel: { fontSize: moderateScale(12), fontFamily: fonts.medium, color: colors.textPrimary },
    filterRow: {
      marginTop: verticalScale(12),
      flexDirection: "row",
      gap: scale(8),
      flexWrap: "wrap",
    },
    filterPill: {
      paddingHorizontal: scale(12),
      paddingVertical: verticalScale(6),
      borderRadius: 999,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    filterPillActive: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    filterText: { fontSize: moderateScale(11), fontFamily: fonts.medium, color: colors.textSecondary },
    filterTextActive: { color: "#ffffff" },
    composerCard: {
      marginTop: verticalScale(16),
      padding: scale(14),
      borderRadius: moderateScale(18),
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      gap: verticalScale(10),
    },
    composerHeader: {
      flexDirection: "row",
      alignItems: "flex-start",
      justifyContent: "space-between",
      gap: scale(10),
    },
    composerTitle: { fontSize: moderateScale(14), fontFamily: fonts.bold, color: colors.textPrimary },
    composerHint: { fontSize: moderateScale(11), fontFamily: fonts.regular, color: colors.textSecondary, marginTop: verticalScale(2) },
    composerClose: {
      width: scale(28),
      height: scale(28),
      borderRadius: 999,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.surfaceAlt,
      borderWidth: 1,
      borderColor: colors.border,
    },
    formRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: scale(8),
      backgroundColor: colors.surfaceAlt,
      borderRadius: moderateScale(14),
      paddingHorizontal: scale(12),
      paddingVertical: verticalScale(10),
      borderWidth: 1,
      borderColor: colors.border,
    },
    formInput: { flex: 1, fontSize: moderateScale(12), fontFamily: fonts.regular, color: colors.textPrimary },
    primaryButton: {
      marginTop: verticalScale(2),
      backgroundColor: colors.primary,
      paddingVertical: verticalScale(10),
      borderRadius: moderateScale(12),
      alignItems: "center",
    },
    primaryButtonText: { color: "#ffffff", fontFamily: fonts.bold, fontSize: moderateScale(12) },
    buttonDisabled: { opacity: 0.5 },
    requestCard: {
      marginTop: verticalScale(16),
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.surfaceAlt,
      borderRadius: moderateScale(18),
      padding: scale(14),
      borderWidth: 1,
      borderColor: colors.border,
      gap: scale(12),
    },
    requestIcon: {
      width: scale(42),
      height: scale(42),
      borderRadius: moderateScale(14),
      backgroundColor: colors.surface,
      alignItems: "center",
      justifyContent: "center",
    },
    requestTitle: { fontSize: moderateScale(13), fontFamily: fonts.bold, color: colors.textPrimary },
    requestSubtitle: { fontSize: moderateScale(11), fontFamily: fonts.regular, color: colors.textSecondary, marginTop: verticalScale(2) },
    requestBadge: {
      backgroundColor: colors.primary,
      paddingHorizontal: scale(10),
      paddingVertical: verticalScale(4),
      borderRadius: 999,
    },
    requestBadgeText: { color: "#ffffff", fontFamily: fonts.bold, fontSize: moderateScale(12) },
    sectionHeader: {
      marginTop: verticalScale(20),
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    sectionTitle: { fontSize: moderateScale(16), fontFamily: fonts.bold, color: colors.textPrimary },
    sectionHint: { fontSize: moderateScale(11), fontFamily: fonts.regular, color: colors.textSecondary },
    emptyCard: {
      marginTop: verticalScale(12),
      backgroundColor: colors.surface,
      borderRadius: moderateScale(16),
      padding: scale(14),
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: "center",
    },
    emptyText: { fontSize: moderateScale(12), fontFamily: fonts.medium, color: colors.textSecondary },
    conversation: {
      marginTop: verticalScale(12),
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.surface,
      borderRadius: moderateScale(18),
      padding: scale(14),
      borderWidth: 1,
      borderColor: colors.border,
      gap: scale(12),
    },
    avatar: {
      width: scale(48),
      height: scale(48),
      borderRadius: moderateScale(18),
      alignItems: "center",
      justifyContent: "center",
    },
    avatarText: { color: "#ffffff", fontFamily: fonts.bold, fontSize: moderateScale(14) },
    onlineDot: {
      position: "absolute",
      right: scale(-2),
      bottom: scale(-2),
      width: scale(12),
      height: scale(12),
      borderRadius: 999,
      backgroundColor: colors.success,
      borderWidth: 2,
      borderColor: colors.surface,
    },
    conversationBody: { flex: 1 },
    conversationTop: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
    name: { fontSize: moderateScale(13), fontFamily: fonts.bold, color: colors.textPrimary },
    time: { fontSize: moderateScale(10), fontFamily: fonts.regular, color: colors.textSecondary },
    preview: { marginTop: verticalScale(4), fontSize: moderateScale(12), fontFamily: fonts.regular, color: colors.textSecondary },
    mutualText: { marginTop: verticalScale(4), fontSize: moderateScale(10), fontFamily: fonts.medium, color: colors.textSecondary },
    conversationActions: { flexDirection: "row", alignItems: "center", gap: scale(8) },
    miniAction: {
      width: scale(32),
      height: scale(32),
      borderRadius: 999,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.surfaceAlt,
      borderWidth: 1,
      borderColor: colors.border,
    },
    listenBtn: {
      width: scale(34),
      height: scale(34),
      borderRadius: 999,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.surfaceAlt,
      borderWidth: 1,
      borderColor: colors.border,
    },
    unreadBadge: {
      minWidth: scale(22),
      height: scale(22),
      borderRadius: 999,
      backgroundColor: colors.primary,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: scale(6),
    },
    unreadText: { color: "#ffffff", fontFamily: fonts.bold, fontSize: moderateScale(11) },
    requestItem: {
      marginTop: verticalScale(12),
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.surface,
      borderRadius: moderateScale(18),
      padding: scale(14),
      borderWidth: 1,
      borderColor: colors.border,
      gap: scale(12),
    },
    requestActions: {
      alignItems: "flex-end",
      gap: verticalScale(6),
    },
    requestAccept: {
      backgroundColor: colors.primary,
      paddingHorizontal: scale(10),
      paddingVertical: verticalScale(6),
      borderRadius: moderateScale(10),
    },
    requestActionText: { color: "#ffffff", fontFamily: fonts.bold, fontSize: moderateScale(11) },
    requestIgnore: {
      backgroundColor: colors.surfaceAlt,
      paddingHorizontal: scale(10),
      paddingVertical: verticalScale(6),
      borderRadius: moderateScale(10),
      borderWidth: 1,
      borderColor: colors.border,
    },
    requestIgnoreText: { color: colors.textSecondary, fontFamily: fonts.medium, fontSize: moderateScale(11) },
  });
