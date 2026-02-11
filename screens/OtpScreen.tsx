import { View, Text, TextInput, Pressable, StyleSheet, SafeAreaView } from "react-native";
import { useAuth } from "../context/AuthContext";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useState } from "react";
import { getThemeColors } from "../theme/colors";
import { fonts } from "../theme/typography";
import { useTheme } from "../theme/ThemeContext";
import { moderateScale } from "../utils/responsive";
import { useT } from "../context/LanguageContext";

export default function OtpScreen() {
  const [otp, setOtp] = useState("");
  const { login } = useAuth();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const contact = route.params?.contact;
  const { colors } = useTheme();
  const t = useT();

  const verifyOtp = () => {
    if (otp !== "123456") {
      alert(t("otp_invalid"));
      return;
    }

    const isNewUser = true;

    if (isNewUser) navigation.navigate("Signup");
    else login();
  };

  return (
    <SafeAreaView style={styles(colors).safe}>
      <View style={styles(colors).container}>
        <Text style={styles(colors).title}>{t("otp_title")}</Text>
        {contact ? (
          <Text style={styles(colors).sub}>{t("otp_subtitle", { contact })}</Text>
        ) : null}

        <TextInput
          keyboardType="number-pad"
          value={otp}
          onChangeText={setOtp}
          maxLength={6}
          style={styles(colors).input}
          placeholder="??????"
          placeholderTextColor={colors.textSecondary}
        />

        <Pressable onPress={verifyOtp} style={styles(colors).btn}>
          <Text style={styles(colors).btnText}>{t("otp_verify")}</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = (colors: ReturnType<typeof getThemeColors>) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, justifyContent: "center", padding: moderateScale(24) },
  title: { fontSize: moderateScale(22), fontFamily: fonts.bold, color: colors.textPrimary },
  sub: { marginTop: moderateScale(8), color: colors.textSecondary, fontFamily: fonts.regular },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: moderateScale(14),
    marginTop: moderateScale(20),
    borderRadius: moderateScale(10),
    color: colors.textPrimary,
    fontFamily: fonts.medium,
  },
  btn: {
    marginTop: moderateScale(24),
    backgroundColor: colors.primary,
    padding: moderateScale(14),
    borderRadius: moderateScale(12),
  },
  btnText: { color: "#ffffff", textAlign: "center", fontSize: moderateScale(16), fontFamily: fonts.bold },
});
