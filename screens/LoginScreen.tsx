import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Image,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../context/AuthContext";
import { isValidEmail } from "../utils/validators";
import { getThemeColors } from "../theme/colors";
import { fonts } from "../theme/typography";
import { useTheme } from "../theme/ThemeContext";
import { moderateScale } from "../utils/responsive";
import { useT } from "../context/LanguageContext";

const logo = require("../assets/logo.png");

export function LoginScreen() {
  const { login } = useAuth();
  const navigation = useNavigation<any>();
  const { colors } = useTheme();
  const t = useT();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!isValidEmail(email)) {
      setError(t("login_error_email"));
      return;
    }
    if (password.length < 6) {
      setError(t("login_error_password"));
      return;
    }
    setError("");
    login();
  };

  return (
    <SafeAreaView style={styles(colors).safe}>
      <ScrollView contentContainerStyle={styles(colors).container} keyboardShouldPersistTaps="handled">
        <View style={styles(colors).header}>
          <View style={styles(colors).logoWrap}>
            <Image source={logo} style={styles(colors).logo} />
          </View>
          <Text style={styles(colors).brand}>MyOrigins</Text>
          <Text style={styles(colors).tagline}>{t("home_subtitle")}</Text>
        </View>

        <View style={styles(colors).card}>
          <Text style={styles(colors).cardTitle}>{t("login_title")}</Text>
          <Text style={styles(colors).cardSubtitle}>{t("login_subtitle")}</Text>

          <Text style={styles(colors).label}>{t("login_email")}</Text>
          <View style={styles(colors).inputRow}>
            <Ionicons name="mail-outline" size={moderateScale(18)} color={colors.textSecondary} />
            <TextInput
              placeholder="your@email.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles(colors).input}
              placeholderTextColor={colors.textSecondary}
            />
          </View>

          <Text style={styles(colors).label}>{t("login_password")}</Text>
          <View style={styles(colors).inputRow}>
            <Ionicons name="lock-closed-outline" size={moderateScale(18)} color={colors.textSecondary} />
            <TextInput
              placeholder="????????"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              style={styles(colors).input}
              placeholderTextColor={colors.textSecondary}
            />
          </View>

          <View style={styles(colors).rowBetween}>
            <Pressable style={styles(colors).rememberRow} onPress={() => setRemember(!remember)}>
              <View style={[styles(colors).checkbox, remember && styles(colors).checkboxChecked]}>
                {remember ? <Ionicons name="checkmark" size={moderateScale(12)} color="#fff" /> : null}
              </View>
              <Text style={styles(colors).rememberText}>{t("login_remember")}</Text>
            </Pressable>
            <Pressable>
              <Text style={styles(colors).link}>{t("login_forgot")}</Text>
            </Pressable>
          </View>

          {error ? <Text style={styles(colors).error}>{error}</Text> : null}

          <Pressable style={styles(colors).primaryBtn} onPress={handleLogin}>
            <Text style={styles(colors).primaryText}>{t("login_sign_in")}</Text>
          </Pressable>
        </View>

        <View style={styles(colors).footerRow}>
          <Text style={styles(colors).footerText}>{t("login_no_account")}</Text>
          <Pressable onPress={() => navigation.navigate("Signup")}>
            <Text style={styles(colors).link}>{t("login_sign_up")}</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = (colors: ReturnType<typeof getThemeColors>) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { padding: moderateScale(20), paddingBottom: moderateScale(32) },
  header: { alignItems: "center", marginTop: moderateScale(12), marginBottom: moderateScale(24) },
  logoWrap: {
    width: moderateScale(78),
    height: moderateScale(78),
    borderRadius: moderateScale(24),
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  logo: { width: moderateScale(44), height: moderateScale(44), resizeMode: "contain" },
  brand: {
    fontSize: moderateScale(26),
    fontFamily: fonts.bold,
    color: colors.textPrimary,
    marginTop: moderateScale(12),
  },
  tagline: {
    fontSize: moderateScale(12),
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    marginTop: moderateScale(4),
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: moderateScale(22),
    padding: moderateScale(20),
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardTitle: { fontSize: moderateScale(20), fontFamily: fonts.bold, color: colors.textPrimary },
  cardSubtitle: {
    fontSize: moderateScale(12),
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    marginTop: moderateScale(6),
  },
  label: {
    fontSize: moderateScale(12),
    fontFamily: fonts.medium,
    color: colors.textPrimary,
    marginTop: moderateScale(16),
    marginBottom: moderateScale(8),
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(10),
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceAlt,
    borderRadius: moderateScale(14),
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(12),
  },
  input: { flex: 1, fontSize: moderateScale(14), fontFamily: fonts.regular, color: colors.textPrimary },
  rowBetween: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: moderateScale(14),
  },
  rememberRow: { flexDirection: "row", alignItems: "center", gap: moderateScale(8) },
  checkbox: {
    width: moderateScale(18),
    height: moderateScale(18),
    borderRadius: moderateScale(5),
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxChecked: { backgroundColor: colors.primary, borderColor: colors.primary },
  rememberText: { fontSize: moderateScale(12), fontFamily: fonts.regular, color: colors.textSecondary },
  link: { color: colors.primary, fontFamily: fonts.medium },
  error: {
    color: "#ef4444",
    marginTop: moderateScale(10),
    fontSize: moderateScale(12),
    fontFamily: fonts.regular,
  },
  primaryBtn: {
    backgroundColor: colors.primary,
    borderRadius: moderateScale(16),
    paddingVertical: moderateScale(14),
    alignItems: "center",
    marginTop: moderateScale(18),
  },
  primaryText: { color: "#ffffff", fontFamily: fonts.bold, fontSize: moderateScale(16) },
  footerRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: moderateScale(6),
    marginTop: moderateScale(18),
  },
  footerText: { color: colors.textSecondary, fontFamily: fonts.regular },
});
