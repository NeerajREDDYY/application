import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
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

export default function SignupScreen() {
  const { login } = useAuth();
  const navigation = useNavigation<any>();
  const { colors } = useTheme();
  const t = useT();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = () => {
    if (name.trim().length < 2) {
      setError(t("signup_error_name"));
      return;
    }
    if (!isValidEmail(email)) {
      setError(t("signup_error_email"));
      return;
    }
    if (password.length < 6) {
      setError(t("signup_error_password"));
      return;
    }
    if (password !== confirmPassword) {
      setError(t("signup_error_match"));
      return;
    }
    if (!agree) {
      setError(t("signup_error_terms"));
      return;
    }
    setError("");
    login();
  };

  return (
    <SafeAreaView style={styles(colors).safe}>
      <ScrollView contentContainerStyle={styles(colors).container} keyboardShouldPersistTaps="handled">
        <View style={styles(colors).headerIcon}>
          <Ionicons name="people" size={moderateScale(36)} color={colors.primary} />
        </View>
        <Text style={styles(colors).title}>{t("signup_title")}</Text>
        <Text style={styles(colors).subtitle}>{t("signup_subtitle")}</Text>

        <View style={styles(colors).card}>
          <Text style={styles(colors).label}>{t("signup_full_name")}</Text>
          <View style={styles(colors).inputRow}>
            <Ionicons name="person-outline" size={moderateScale(18)} color={colors.textSecondary} />
            <TextInput
              placeholder="John Doe"
              value={name}
              onChangeText={setName}
              style={styles(colors).input}
              placeholderTextColor={colors.textSecondary}
            />
          </View>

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

          <Text style={styles(colors).label}>{t("signup_confirm_password")}</Text>
          <View style={styles(colors).inputRow}>
            <Ionicons name="lock-closed-outline" size={moderateScale(18)} color={colors.textSecondary} />
            <TextInput
              placeholder="????????"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              style={styles(colors).input}
              placeholderTextColor={colors.textSecondary}
            />
          </View>

          <Pressable style={styles(colors).termsRow} onPress={() => setAgree(!agree)}>
            <View style={[styles(colors).checkbox, agree && styles(colors).checkboxChecked]}>
              {agree ? <Ionicons name="checkmark" size={moderateScale(12)} color="#fff" /> : null}
            </View>
            <Text style={styles(colors).termsText}>
              {t("signup_terms")}
            </Text>
          </Pressable>

          {error ? <Text style={styles(colors).error}>{error}</Text> : null}

          <Pressable style={styles(colors).primaryBtn} onPress={handleSignup}>
            <Text style={styles(colors).primaryText}>{t("signup_create")}</Text>
          </Pressable>
        </View>

        <View style={styles(colors).footerRow}>
          <Text style={styles(colors).footerText}>{t("signup_have_account")}</Text>
          <Pressable onPress={() => navigation.navigate("Login")}>
            <Text style={styles(colors).link}>{t("login_sign_in")}</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = (colors: ReturnType<typeof getThemeColors>) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { padding: moderateScale(20), paddingBottom: moderateScale(32), alignItems: "center" },
  headerIcon: {
    width: moderateScale(72),
    height: moderateScale(72),
    borderRadius: moderateScale(22),
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    marginTop: moderateScale(12),
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: {
    fontSize: moderateScale(26),
    fontFamily: fonts.bold,
    color: colors.textPrimary,
    marginTop: moderateScale(12),
  },
  subtitle: {
    fontSize: moderateScale(12),
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    marginTop: moderateScale(6),
    marginBottom: moderateScale(20),
  },
  card: {
    width: "100%",
    backgroundColor: colors.surface,
    borderRadius: moderateScale(22),
    padding: moderateScale(20),
    borderWidth: 1,
    borderColor: colors.border,
  },
  label: { fontSize: moderateScale(12), fontFamily: fonts.medium, color: colors.textPrimary, marginBottom: moderateScale(8) },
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
    marginBottom: moderateScale(14),
  },
  input: { flex: 1, fontSize: moderateScale(14), fontFamily: fonts.regular, color: colors.textPrimary },
  termsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(10),
    marginTop: moderateScale(6),
  },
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
  termsText: { flex: 1, fontSize: moderateScale(12), fontFamily: fonts.regular, color: colors.textSecondary },
  error: {
    color: "#ef4444",
    marginTop: moderateScale(8),
    fontSize: moderateScale(12),
    fontFamily: fonts.regular,
  },
  primaryBtn: {
    backgroundColor: colors.primary,
    borderRadius: moderateScale(16),
    paddingVertical: moderateScale(14),
    alignItems: "center",
    marginTop: moderateScale(16),
  },
  primaryText: { color: "#ffffff", fontFamily: fonts.bold, fontSize: moderateScale(16) },
  footerRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: moderateScale(6),
    marginTop: moderateScale(18),
  },
  footerText: { color: colors.textSecondary, fontFamily: fonts.regular },
  link: { color: colors.primary, fontFamily: fonts.medium },
});
