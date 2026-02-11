import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import * as Location from "expo-location";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeContext";
import { getThemeColors } from "../theme/colors";
import { fonts } from "../theme/typography";
import { moderateScale } from "../utils/responsive";
import { useT } from "../context/LanguageContext";

const lightMapStyle = [
  { elementType: "geometry", stylers: [{ color: "#f5f7fb" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#0f172a" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#ffffff" }] },
  { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#64748b" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#ffffff" }] },
  { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#e2e8f0" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#bae6fd" }] },
];

const darkMapStyle = [
  { elementType: "geometry", stylers: [{ color: "#0b1220" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#94a3b8" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#0b1220" }] },
  { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#64748b" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#1f2a3a" }] },
  { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#0b1220" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#0f172a" }] },
];

type FamilyMember = {
  id: string;
  name: string;
  initials: string;
  latitude: number;
  longitude: number;
  status?: string;
  ghostMode?: boolean;
};

export function FamilyMapScreen() {
  const { colors, isDark, toggleMode } = useTheme();
  const t = useT();
  const [location, setLocation] = useState<Location.LocationObjectCoords | null>(null);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  const familyMembers: FamilyMember[] = [
    { id: "1", name: "John Doe", initials: "JD", latitude: 12.9716, longitude: 77.5946, status: t("family_map_status_work") },
    { id: "2", name: "Sarah Johnson", initials: "SJ", latitude: 12.975, longitude: 77.6, status: t("family_map_status_move") },
    { id: "3", name: "Emma Davis", initials: "ED", latitude: 12.965, longitude: 77.585, ghostMode: true },
    { id: "4", name: "Michael Lee", initials: "ML", latitude: 12.968, longitude: 77.592, status: t("family_map_status_home") },
  ];

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setLoading(false);
        return;
      }

      const currentLocation = await Location.getCurrentPositionAsync({});
      setLocation(currentLocation.coords);
      setLoading(false);
    })();
  }, []);

  if (loading || !location) {
    return (
      <SafeAreaView style={styles(colors).center}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles(colors).loadingText}>{t("family_map_loading")}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles(colors).safe}>
      <View style={styles(colors).container}>
        <MapView
          style={StyleSheet.absoluteFillObject}
          customMapStyle={isDark ? darkMapStyle : lightMapStyle}
          initialRegion={{
            latitude: location.latitude,
            longitude: location.longitude,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
          showsUserLocation
          showsMyLocationButton={false}
        >
          {familyMembers
            .filter(member => !member.ghostMode)
            .map(member => (
              <Marker
                key={member.id}
                coordinate={{ latitude: member.latitude, longitude: member.longitude }}
              >
                <View style={styles(colors).marker}>
                  <Text style={styles(colors).markerText}>{member.initials}</Text>
                </View>
                <View style={styles(colors).markerLabel}>
                  <Text style={styles(colors).markerLabelText}>{member.name}</Text>
                </View>
              </Marker>
            ))}
        </MapView>

        <View style={styles(colors).topBar}>
          <View style={styles(colors).searchRow}>
            <Ionicons name="search" size={moderateScale(16)} color={colors.textSecondary} />
            <TextInput
              placeholder={t("family_map_search")}
              placeholderTextColor={colors.textSecondary}
              value={query}
              onChangeText={setQuery}
              style={styles(colors).searchInput}
            />
          </View>
          <View style={styles(colors).topActions}>
            <TouchableOpacity style={styles(colors).actionIcon} onPress={toggleMode}>
              <Ionicons
                name={isDark ? "sunny-outline" : "moon-outline"}
                size={moderateScale(18)}
                color={colors.textPrimary}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles(colors).actionIcon}>
              <Ionicons name="notifications-outline" size={moderateScale(18)} color={colors.textPrimary} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles(colors).fabStack}>
          <TouchableOpacity style={styles(colors).fab}>
            <Ionicons name="locate" size={moderateScale(18)} color={colors.textPrimary} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles(colors).fab, styles(colors).fabGreen]}>
            <Ionicons name="person-add" size={moderateScale(18)} color="#ffffff" />
          </TouchableOpacity>
        </View>

        <View style={styles(colors).bottomSheet}>
          <View style={styles(colors).bottomHandle} />
          <View style={styles(colors).sheetHeader}>
            <Text style={styles(colors).sheetTitle}>{t("family_map_family_nearby")}</Text>
            <TouchableOpacity>
              <Text style={styles(colors).sheetLink}>{t("family_map_view_all")}</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {familyMembers
              .filter(member => !member.ghostMode)
              .map(member => (
                <View key={member.id} style={styles(colors).sheetCard}>
                  <View style={styles(colors).sheetAvatar}>
                    <Text style={styles(colors).sheetAvatarText}>{member.initials}</Text>
                  </View>
                  <Text style={styles(colors).sheetName}>{member.name}</Text>
                  <Text style={styles(colors).sheetStatus}>{member.status || t("family_map_status_online")}</Text>
                </View>
              ))}
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = (colors: ReturnType<typeof getThemeColors>) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1 },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },
  loadingText: {
    marginTop: moderateScale(12),
    fontSize: moderateScale(14),
    fontFamily: fonts.regular,
    color: colors.textSecondary,
  },
  marker: {
    width: moderateScale(48),
    height: moderateScale(48),
    borderRadius: moderateScale(16),
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: moderateScale(3),
    borderColor: colors.surface,
  },
  markerText: {
    color: "#fff",
    fontFamily: fonts.bold,
    fontSize: moderateScale(14),
  },
  markerLabel: {
    marginTop: moderateScale(6),
    backgroundColor: colors.surface,
    paddingHorizontal: moderateScale(8),
    paddingVertical: moderateScale(4),
    borderRadius: 999,
    alignSelf: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  markerLabelText: { fontSize: moderateScale(11), fontFamily: fonts.medium, color: colors.textPrimary },
  topBar: {
    position: "absolute",
    top: moderateScale(12),
    left: moderateScale(16),
    right: moderateScale(16),
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(12),
  },
  searchRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(8),
    backgroundColor: colors.surface,
    borderRadius: moderateScale(16),
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(10),
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: { flex: 1, fontSize: moderateScale(13), fontFamily: fonts.regular, color: colors.textPrimary },
  topActions: { flexDirection: "row", gap: moderateScale(8) },
  actionIcon: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(14),
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  fabStack: {
    position: "absolute",
    right: moderateScale(16),
    bottom: moderateScale(170),
    gap: moderateScale(10),
  },
  fab: {
    width: moderateScale(44),
    height: moderateScale(44),
    borderRadius: moderateScale(16),
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  fabGreen: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  bottomSheet: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.surface,
    borderTopLeftRadius: moderateScale(28),
    borderTopRightRadius: moderateScale(28),
    padding: moderateScale(16),
    borderWidth: 1,
    borderColor: colors.border,
  },
  bottomHandle: {
    alignSelf: "center",
    width: moderateScale(44),
    height: moderateScale(4),
    borderRadius: 999,
    backgroundColor: colors.border,
    marginBottom: moderateScale(12),
  },
  sheetHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: moderateScale(12),
  },
  sheetTitle: { fontSize: moderateScale(16), fontFamily: fonts.bold, color: colors.textPrimary },
  sheetLink: { color: colors.primary, fontFamily: fonts.medium },
  sheetCard: {
    width: moderateScale(140),
    backgroundColor: colors.surfaceAlt,
    borderRadius: moderateScale(18),
    padding: moderateScale(12),
    marginRight: moderateScale(12),
    borderWidth: 1,
    borderColor: colors.border,
  },
  sheetAvatar: {
    width: moderateScale(44),
    height: moderateScale(44),
    borderRadius: moderateScale(16),
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: moderateScale(8),
  },
  sheetAvatarText: { color: "#fff", fontFamily: fonts.bold },
  sheetName: { fontSize: moderateScale(13), fontFamily: fonts.bold, color: colors.textPrimary },
  sheetStatus: {
    fontSize: moderateScale(11),
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    marginTop: moderateScale(2),
  },
});
