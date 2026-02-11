import React, { useMemo, useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, TextInput, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useTheme } from "../theme/ThemeContext";
import { fonts } from "../theme/typography";
import { moderateScale, scale, verticalScale } from "../utils/responsive";
import { useT } from "../context/LanguageContext";

type PostType = "story" | "photo" | "milestone";

type Post = {
  id: string;
  author: string;
  initials: string;
  time: string;
  title: string;
  excerpt: string;
  tags: string[];
  likes: number;
  comments: number;
  tone: string;
  type: PostType;
  image?: string;
};

const initialPosts: Post[] = [
  {
    id: "1",
    author: "John Doe",
    initials: "JD",
    time: "15m ago",
    title: "Grandma's garden in 1972",
    excerpt: "Found a stack of polaroids from summer 1972. The rose garden was unreal.",
    tags: ["Photos", "Memories"],
    likes: 42,
    comments: 9,
    tone: "#0f766e",
    type: "photo",
  },
  {
    id: "2",
    author: "Emma Davis",
    initials: "ED",
    time: "1h ago",
    title: "A new branch added",
    excerpt: "Welcoming our newest cousin! Updated the tree and added a short story.",
    tags: ["Milestone", "Family"],
    likes: 28,
    comments: 4,
    tone: "#1d4ed8",
    type: "milestone",
  },
  {
    id: "3",
    author: "Michael Lee",
    initials: "ML",
    time: "Yesterday",
    title: "Reunion planning notes",
    excerpt: "Draft agenda, location shortlist, and meal ideas are ready for review.",
    tags: ["Plans", "Updates"],
    likes: 16,
    comments: 6,
    tone: "#b45309",
    type: "story",
  },
];

export function FeedScreen() {
  const { colors } = useTheme();
  const t = useT();
  const [activeFilter, setActiveFilter] = useState<"all" | "stories" | "photos" | "milestones">("all");
  const [composerOpen, setComposerOpen] = useState(false);
  const [composerType, setComposerType] = useState<PostType>("story");
  const [draftTitle, setDraftTitle] = useState("");
  const [draftBody, setDraftBody] = useState("");
  const [draftImage, setDraftImage] = useState<string | null>(null);
  const [feedPosts, setFeedPosts] = useState<Post[]>(initialPosts);

  const filters = [
    { id: "all", label: t("feed_filter_all") },
    { id: "stories", label: t("feed_filter_stories") },
    { id: "photos", label: t("feed_filter_photos") },
    { id: "milestones", label: t("feed_filter_milestones") },
  ] as const;

  const typeOptions = [
    { id: "story", label: t("feed_filter_stories") },
    { id: "photo", label: t("feed_filter_photos") },
    { id: "milestone", label: t("feed_filter_milestones") },
  ] as const;

  const tagLabels: Record<PostType, string> = {
    story: t("feed_filter_stories"),
    photo: t("feed_filter_photos"),
    milestone: t("feed_filter_milestones"),
  };

  const fallbackTitles: Record<PostType, string> = {
    story: t("feed_post_fallback_story"),
    photo: t("feed_post_fallback_photo"),
    milestone: t("feed_post_fallback_milestone"),
  };

  const filteredPosts = useMemo(() => {
    if (activeFilter === "all") return feedPosts;
    if (activeFilter === "stories") return feedPosts.filter(post => post.type === "story");
    if (activeFilter === "photos") return feedPosts.filter(post => post.type === "photo");
    return feedPosts.filter(post => post.type === "milestone");
  }, [activeFilter, feedPosts]);

  const openComposer = (type: PostType) => {
    setComposerType(type);
    setComposerOpen(true);
  };

  const closeComposer = () => {
    setComposerOpen(false);
    setDraftTitle("");
    setDraftBody("");
    setDraftImage(null);
  };

  const handlePickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permission.status !== "granted") return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
      allowsEditing: true,
    });
    if (!result.canceled && result.assets.length > 0) {
      setDraftImage(result.assets[0].uri);
    }
  };

  const makeInitials = (name: string) =>
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map(part => part[0]?.toUpperCase())
      .join("");

  const handleCreatePost = () => {
    const hasContent = draftTitle.trim() || draftBody.trim() || draftImage;
    if (!hasContent) return;
    const author = t("common_you");
    const newPost: Post = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      author,
      initials: makeInitials(author) || "YO",
      time: t("feed_time_now"),
      title: draftTitle.trim() || fallbackTitles[composerType],
      excerpt: draftBody.trim() || t("feed_post_default_excerpt"),
      tags: [tagLabels[composerType]],
      likes: 0,
      comments: 0,
      tone: "#0f766e",
      type: composerType,
      image: draftImage ?? undefined,
    };
    setFeedPosts(prev => [newPost, ...prev]);
    closeComposer();
  };

  return (
    <SafeAreaView style={styles(colors).safe}>
      <ScrollView contentContainerStyle={styles(colors).container} showsVerticalScrollIndicator={false}>
        <View style={styles(colors).header}>
          <View>
            <Text style={styles(colors).title}>{t("feed_title")}</Text>
            <Text style={styles(colors).subtitle}>{t("feed_subtitle")}</Text>
          </View>
          <TouchableOpacity style={styles(colors).newPost} onPress={() => openComposer("story")}>
            <Ionicons name="add" size={moderateScale(18)} color="#ffffff" />
            <Text style={styles(colors).newPostText}>{t("feed_post")}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles(colors).filterRow}>
          {filters.map(filter => (
            <TouchableOpacity
              key={filter.id}
              style={[
                styles(colors).filterChip,
                activeFilter === filter.id ? styles(colors).filterChipActive : null,
              ]}
              onPress={() => setActiveFilter(filter.id)}
            >
              <Text style={[styles(colors).filterText, activeFilter === filter.id ? styles(colors).filterTextActive : null]}>
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {composerOpen ? (
          <View style={styles(colors).composerCard}>
            <View style={styles(colors).composerHeader}>
              <View>
                <Text style={styles(colors).composerTitle}>{t("feed_post_create_title")}</Text>
                <Text style={styles(colors).composerSubtitle}>{t("feed_post_create_hint")}</Text>
              </View>
              <TouchableOpacity style={styles(colors).composerClose} onPress={closeComposer}>
                <Ionicons name="close" size={moderateScale(16)} color={colors.textPrimary} />
              </TouchableOpacity>
            </View>

            <View style={styles(colors).typeRow}>
              {typeOptions.map(option => (
                <TouchableOpacity
                  key={option.id}
                  style={[
                    styles(colors).typeChip,
                    composerType === option.id ? styles(colors).typeChipActive : null,
                  ]}
                  onPress={() => setComposerType(option.id)}
                >
                  <Text
                    style={[
                      styles(colors).typeText,
                      composerType === option.id ? styles(colors).typeTextActive : null,
                    ]}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles(colors).inputRow}>
              <Ionicons name="text-outline" size={moderateScale(16)} color={colors.textSecondary} />
              <TextInput
                placeholder={t("feed_post_title_placeholder")}
                placeholderTextColor={colors.textSecondary}
                style={styles(colors).input}
                value={draftTitle}
                onChangeText={setDraftTitle}
              />
            </View>

            <View style={[styles(colors).inputRow, styles(colors).inputRowTall]}>
              <Ionicons name="create-outline" size={moderateScale(16)} color={colors.textSecondary} />
              <TextInput
                placeholder={t("feed_post_body_placeholder")}
                placeholderTextColor={colors.textSecondary}
                style={[styles(colors).input, styles(colors).inputMultiline]}
                value={draftBody}
                onChangeText={setDraftBody}
                multiline
              />
            </View>

            <View style={styles(colors).mediaRow}>
              {draftImage ? (
                <>
                  <Image source={{ uri: draftImage }} style={styles(colors).mediaPreview} />
                  <View style={styles(colors).mediaActions}>
                    <TouchableOpacity style={styles(colors).mediaButton} onPress={handlePickImage}>
                      <Ionicons name="image-outline" size={moderateScale(16)} color={colors.textPrimary} />
                      <Text style={styles(colors).mediaText}>{t("feed_post_change_media")}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles(colors).mediaButtonAlt} onPress={() => setDraftImage(null)}>
                      <Ionicons name="trash-outline" size={moderateScale(16)} color={colors.textSecondary} />
                      <Text style={styles(colors).mediaTextAlt}>{t("feed_post_remove_media")}</Text>
                    </TouchableOpacity>
                  </View>
                </>
              ) : (
                <TouchableOpacity style={styles(colors).mediaButton} onPress={handlePickImage}>
                  <Ionicons name="image-outline" size={moderateScale(16)} color={colors.textPrimary} />
                  <Text style={styles(colors).mediaText}>{t("feed_post_add_media")}</Text>
                </TouchableOpacity>
              )}
            </View>

            <TouchableOpacity
              style={[
                styles(colors).publishButton,
                !(draftTitle.trim() || draftBody.trim() || draftImage) && styles(colors).publishDisabled,
              ]}
              onPress={handleCreatePost}
              disabled={!(draftTitle.trim() || draftBody.trim() || draftImage)}
            >
              <Text style={styles(colors).publishText}>{t("feed_post_publish")}</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        <TouchableOpacity style={styles(colors).ctaCard} activeOpacity={0.85} onPress={() => openComposer("story")}>
          <View style={styles(colors).ctaIcon}>
            <Ionicons name="book-outline" size={moderateScale(20)} color={colors.accent} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles(colors).ctaTitle}>{t("feed_cta_title")}</Text>
            <Text style={styles(colors).ctaSubtitle}>{t("feed_cta_subtitle")}</Text>
          </View>
          <Ionicons name="chevron-forward" size={moderateScale(18)} color={colors.textSecondary} />
        </TouchableOpacity>

        {filteredPosts.map(post => (
          <View key={post.id} style={styles(colors).postCard}>
            <View style={styles(colors).postHeader}>
              <View style={[styles(colors).avatar, { backgroundColor: post.tone }]}>
                <Text style={styles(colors).avatarText}>{post.initials}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles(colors).author}>{post.author}</Text>
                <Text style={styles(colors).time}>{post.time}</Text>
              </View>
              <Ionicons name="ellipsis-horizontal" size={moderateScale(18)} color={colors.textSecondary} />
            </View>

            <Text style={styles(colors).postTitle}>{post.title}</Text>
            <Text style={styles(colors).postExcerpt}>{post.excerpt}</Text>

            {post.image ? <Image source={{ uri: post.image }} style={styles(colors).postImage} /> : null}

            <View style={styles(colors).tagRow}>
              {post.tags.map(tag => (
                <View key={tag} style={styles(colors).tag}>
                  <Text style={styles(colors).tagText}>{tag}</Text>
                </View>
              ))}
            </View>

            <View style={styles(colors).actionRow}>
              <View style={styles(colors).actionPill}>
                <Ionicons name="heart-outline" size={moderateScale(16)} color={colors.textSecondary} />
                <Text style={styles(colors).actionText}>{post.likes}</Text>
              </View>
              <View style={styles(colors).actionPill}>
                <Ionicons name="chatbubble-ellipses-outline" size={moderateScale(16)} color={colors.textSecondary} />
                <Text style={styles(colors).actionText}>{post.comments}</Text>
              </View>
              <View style={styles(colors).actionPill}>
                <Ionicons name="share-social-outline" size={moderateScale(16)} color={colors.textSecondary} />
                <Text style={styles(colors).actionText}>{t("feed_share")}</Text>
              </View>
            </View>
          </View>
        ))}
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
    newPost: {
      flexDirection: "row",
      alignItems: "center",
      gap: scale(6),
      backgroundColor: colors.primary,
      paddingHorizontal: scale(12),
      paddingVertical: verticalScale(8),
      borderRadius: 999,
    },
    newPostText: { color: "#ffffff", fontFamily: fonts.medium, fontSize: moderateScale(12) },
    filterRow: {
      marginTop: verticalScale(14),
      flexDirection: "row",
      flexWrap: "wrap",
      gap: scale(8),
    },
    filterChip: {
      backgroundColor: colors.surface,
      borderRadius: 999,
      paddingHorizontal: scale(12),
      paddingVertical: verticalScale(6),
      borderWidth: 1,
      borderColor: colors.border,
    },
    filterChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
    filterText: { fontSize: moderateScale(11), fontFamily: fonts.medium, color: colors.textPrimary },
    filterTextActive: { color: "#ffffff" },
    composerCard: {
      marginTop: verticalScale(16),
      backgroundColor: colors.surface,
      borderRadius: moderateScale(18),
      padding: scale(14),
      borderWidth: 1,
      borderColor: colors.border,
      gap: verticalScale(10),
    },
    composerHeader: {
      flexDirection: "row",
      alignItems: "flex-start",
      justifyContent: "space-between",
    },
    composerTitle: { fontSize: moderateScale(14), fontFamily: fonts.bold, color: colors.textPrimary },
    composerSubtitle: { fontSize: moderateScale(11), fontFamily: fonts.regular, color: colors.textSecondary, marginTop: verticalScale(2) },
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
    typeRow: { flexDirection: "row", flexWrap: "wrap", gap: scale(8) },
    typeChip: {
      paddingHorizontal: scale(12),
      paddingVertical: verticalScale(6),
      borderRadius: 999,
      backgroundColor: colors.surfaceAlt,
      borderWidth: 1,
      borderColor: colors.border,
    },
    typeChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
    typeText: { fontSize: moderateScale(11), fontFamily: fonts.medium, color: colors.textSecondary },
    typeTextActive: { color: "#ffffff" },
    inputRow: {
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
    inputRowTall: { minHeight: verticalScale(80), alignItems: "flex-start" },
    input: { flex: 1, fontSize: moderateScale(12), fontFamily: fonts.regular, color: colors.textPrimary },
    inputMultiline: { minHeight: verticalScale(60), textAlignVertical: "top" },
    mediaRow: { gap: verticalScale(10) },
    mediaPreview: {
      width: "100%",
      height: verticalScale(180),
      borderRadius: moderateScale(16),
      backgroundColor: colors.surfaceAlt,
    },
    mediaActions: { flexDirection: "row", gap: scale(8) },
    mediaButton: {
      flexDirection: "row",
      alignItems: "center",
      gap: scale(8),
      backgroundColor: colors.surfaceAlt,
      paddingHorizontal: scale(12),
      paddingVertical: verticalScale(8),
      borderRadius: moderateScale(12),
      borderWidth: 1,
      borderColor: colors.border,
    },
    mediaButtonAlt: {
      flexDirection: "row",
      alignItems: "center",
      gap: scale(8),
      backgroundColor: colors.surface,
      paddingHorizontal: scale(12),
      paddingVertical: verticalScale(8),
      borderRadius: moderateScale(12),
      borderWidth: 1,
      borderColor: colors.border,
    },
    mediaText: { fontSize: moderateScale(11), fontFamily: fonts.medium, color: colors.textPrimary },
    mediaTextAlt: { fontSize: moderateScale(11), fontFamily: fonts.medium, color: colors.textSecondary },
    publishButton: {
      backgroundColor: colors.primary,
      borderRadius: moderateScale(12),
      paddingVertical: verticalScale(10),
      alignItems: "center",
    },
    publishDisabled: { opacity: 0.5 },
    publishText: { fontSize: moderateScale(12), fontFamily: fonts.bold, color: "#ffffff" },
    ctaCard: {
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
    ctaIcon: {
      width: scale(42),
      height: scale(42),
      borderRadius: moderateScale(14),
      backgroundColor: colors.surface,
      alignItems: "center",
      justifyContent: "center",
    },
    ctaTitle: { fontSize: moderateScale(13), fontFamily: fonts.bold, color: colors.textPrimary },
    ctaSubtitle: { fontSize: moderateScale(11), fontFamily: fonts.regular, color: colors.textSecondary, marginTop: verticalScale(2) },
    postCard: {
      marginTop: verticalScale(16),
      backgroundColor: colors.surface,
      borderRadius: moderateScale(20),
      padding: scale(16),
      borderWidth: 1,
      borderColor: colors.border,
    },
    postHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: scale(12),
    },
    avatar: {
      width: scale(46),
      height: scale(46),
      borderRadius: moderateScale(18),
      alignItems: "center",
      justifyContent: "center",
    },
    avatarText: { color: "#ffffff", fontFamily: fonts.bold, fontSize: moderateScale(14) },
    author: { fontSize: moderateScale(13), fontFamily: fonts.bold, color: colors.textPrimary },
    time: { fontSize: moderateScale(10), fontFamily: fonts.regular, color: colors.textSecondary, marginTop: verticalScale(2) },
    postTitle: { marginTop: verticalScale(12), fontSize: moderateScale(15), fontFamily: fonts.bold, color: colors.textPrimary },
    postExcerpt: {
      marginTop: verticalScale(6),
      fontSize: moderateScale(12),
      fontFamily: fonts.regular,
      color: colors.textSecondary,
    },
    postImage: {
      marginTop: verticalScale(10),
      width: "100%",
      height: verticalScale(180),
      borderRadius: moderateScale(16),
      backgroundColor: colors.surfaceAlt,
    },
    tagRow: {
      marginTop: verticalScale(10),
      flexDirection: "row",
      flexWrap: "wrap",
      gap: scale(8),
    },
    tag: {
      backgroundColor: colors.surfaceAlt,
      borderRadius: 999,
      paddingHorizontal: scale(10),
      paddingVertical: verticalScale(4),
    },
    tagText: { fontSize: moderateScale(10), fontFamily: fonts.medium, color: colors.textSecondary },
    actionRow: {
      marginTop: verticalScale(12),
      flexDirection: "row",
      alignItems: "center",
      gap: scale(12),
    },
    actionPill: {
      flexDirection: "row",
      alignItems: "center",
      gap: scale(6),
      backgroundColor: colors.surfaceAlt,
      borderRadius: 999,
      paddingHorizontal: scale(10),
      paddingVertical: verticalScale(6),
    },
    actionText: { fontSize: moderateScale(11), fontFamily: fonts.medium, color: colors.textSecondary },
  });
