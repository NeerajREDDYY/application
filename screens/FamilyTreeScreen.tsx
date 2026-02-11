import React, { useRef, useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ViewShot, { captureRef } from "react-native-view-shot";
import * as LegacyFileSystem from "expo-file-system/legacy";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import FamilyTree from "../components/FamilyTree";
import FamilyTreeEditor from "../context/FamilyTreeEditor";
import { initialTree } from "../data/initialTree";
import { getThemeColors } from "../theme/colors";
import { fonts } from "../theme/typography";
import { useTheme } from "../theme/ThemeContext";
import { moderateScale } from "../utils/responsive";
import { useT } from "../context/LanguageContext";

export default function FamilyTreeScreen() {
  const [tree, setTree] = useState(initialTree);
  const [selected, setSelected] = useState(null);
  const [isExporting, setIsExporting] = useState(false);
  const treeShotRef = useRef<ViewShot>(null);
  const { colors } = useTheme();
  const t = useT();

  const shareFile = async (uri: string, mimeType: string) => {
    const canShare = await Sharing.isAvailableAsync();
    if (!canShare) {
      Alert.alert(t("family_tree_download_unavailable"), t("family_tree_download_unavailable_body"));
      return;
    }
    await Sharing.shareAsync(uri, { mimeType, dialogTitle: t("family_tree_download_share") });
  };

  const exportImage = async () => {
    if (!treeShotRef.current || isExporting) {
      Alert.alert(t("family_tree_download_error"), t("family_tree_download_error_body"));
      return;
    }
    try {
      setIsExporting(true);
      const uri =
        (await treeShotRef.current.capture?.({ format: "png", quality: 0.9, result: "tmpfile" })) ??
        (await captureRef(treeShotRef, { format: "png", quality: 0.9, result: "tmpfile" }));
      if (!uri) return;
      const fileUri = `${LegacyFileSystem.documentDirectory}family-tree-${Date.now()}.png`;
      await LegacyFileSystem.copyAsync({ from: uri, to: fileUri });
      await shareFile(fileUri, "image/png");
    } catch (error) {
      Alert.alert(t("family_tree_download_error"), t("family_tree_download_error_body"));
    } finally {
      setIsExporting(false);
    }
  };

  const exportPdf = async () => {
    if (!treeShotRef.current || isExporting) {
      Alert.alert(t("family_tree_download_error"), t("family_tree_download_error_body"));
      return;
    }
    try {
      setIsExporting(true);
      const base64 =
        (await treeShotRef.current.capture?.({ format: "png", quality: 0.9, result: "base64" })) ??
        (await captureRef(treeShotRef, { format: "png", quality: 0.9, result: "base64" }));
      if (!base64) return;
      const html = `
        <html>
          <body style="margin:0;padding:24px;font-family:sans-serif;">
            <img src="data:image/png;base64,${base64}" style="width:100%;height:auto;" />
          </body>
        </html>
      `;
      const pdf = await Print.printToFileAsync({ html });
      const fileUri = `${LegacyFileSystem.documentDirectory}family-tree-${Date.now()}.pdf`;
      await LegacyFileSystem.copyAsync({ from: pdf.uri, to: fileUri });
      await shareFile(fileUri, "application/pdf");
    } catch (error) {
      Alert.alert(t("family_tree_download_error"), t("family_tree_download_error_body"));
    } finally {
      setIsExporting(false);
    }
  };

  const openDownloadOptions = () => {
    Alert.alert(t("family_tree_download_title"), t("family_tree_download_subtitle"), [
      { text: t("family_tree_download_image"), onPress: exportImage },
      { text: t("family_tree_download_pdf"), onPress: exportPdf },
      { text: t("common_cancel"), style: "cancel" },
    ]);
  };

  return (
    <SafeAreaView style={styles(colors).safe}>
      <View style={styles(colors).header}>
        <View>
          <Text style={styles(colors).title}>{t("family_tree_title")}</Text>
          <Text style={styles(colors).subtitle}>{t("family_tree_subtitle")}</Text>
        </View>
        <TouchableOpacity style={styles(colors).headerIcon} onPress={openDownloadOptions} disabled={isExporting}>
          <Ionicons name="download-outline" size={moderateScale(20)} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <View style={styles(colors).treeWrap}>
        <ViewShot ref={treeShotRef} style={styles(colors).treeShot} options={{ format: "png", quality: 0.9 }}>
          <FamilyTree tree={tree} selected={selected} onSelect={setSelected} />
        </ViewShot>
        <FamilyTreeEditor
          selected={selected}
          tree={tree}
          setTree={setTree}
          onRemove={() => setSelected(null)}
          onClose={() => setSelected(null)}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = (colors: ReturnType<typeof getThemeColors>) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: {
    paddingHorizontal: moderateScale(20),
    paddingTop: moderateScale(12),
    paddingBottom: moderateScale(12),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: { fontSize: moderateScale(22), fontFamily: fonts.bold, color: colors.textPrimary },
  subtitle: {
    fontSize: moderateScale(12),
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    marginTop: moderateScale(4),
  },
  headerIcon: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(14),
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  treeWrap: {
    flex: 1,
    backgroundColor: colors.surface,
    margin: moderateScale(16),
    borderRadius: moderateScale(24),
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.border,
  },
  treeShot: {
    flex: 1,
    backgroundColor: colors.surface,
  },
});
