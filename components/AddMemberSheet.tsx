import BottomSheet from "@gorhom/bottom-sheet";
import { useRef, useMemo } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { moderateScale } from "../utils/responsive";
import { useT } from "../context/LanguageContext";

export function AddMemberSheet({ onAdd }: any) {
  const ref = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ["40%"], []);
  const t = useT();

  return (
    <>
      <Pressable
        onPress={() => ref.current?.expand()}
        style={{
          position: "absolute",
          bottom: moderateScale(24),
          right: moderateScale(24),
          backgroundColor: "#10b981",
          padding: moderateScale(16),
          borderRadius: moderateScale(30),
        }}
      >
        <Text style={{ color: "#fff", fontSize: moderateScale(20) }}>＋</Text>
      </Pressable>

      <BottomSheet ref={ref} snapPoints={snapPoints}>
        <View style={{ padding: moderateScale(20) }}>
          <Text style={{ fontSize: moderateScale(18), marginBottom: moderateScale(12) }}>
            {t("search_add_member_title")}
          </Text>

          <TextInput placeholder={t("search_name")} style={inputStyle} />
          <TextInput placeholder={t("search_relation")} style={inputStyle} />

          <Pressable
            onPress={() => ref.current?.close()}
            style={{
              marginTop: moderateScale(16),
              backgroundColor: "#10b981",
              padding: moderateScale(12),
              borderRadius: moderateScale(12),
            }}
          >
            <Text style={{ color: "#fff", textAlign: "center" }}>{t("common_add")}</Text>
          </Pressable>
        </View>
      </BottomSheet>
    </>
  );
}

const inputStyle = {
  borderWidth: 1,
  borderColor: "#e5e7eb",
  borderRadius: moderateScale(12),
  padding: moderateScale(12),
  marginBottom: moderateScale(12),
};
