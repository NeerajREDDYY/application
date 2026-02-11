import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import uuid from "react-native-uuid";
import { getThemeColors } from "../theme/colors";
import { fonts } from "../theme/typography";
import { useTheme } from "../theme/ThemeContext";
import { moderateScale } from "../utils/responsive";
import { useT } from "./LanguageContext";
import VoiceButton from "../components/VoiceButton";

type Person = {
  id: string;
  data: { fn: string; ln: string; gender: "M" | "F"; age?: string };
  rels: {
    spouses: string[];
    children: string[];
    father?: string;
    mother?: string;
  };
  main?: boolean;
};

type FamilyTreeEditorProps = {
  selected: Person | null;
  tree: Person[];
  setTree: React.Dispatch<React.SetStateAction<Person[]>>;
  onRemove?: () => void;
  onClose?: () => void;
};
export default function FamilyTreeEditor({ selected, tree, setTree, onRemove, onClose }: FamilyTreeEditorProps) {
  const [fn, setFn] = useState("");
  const [ln, setLn] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<"M" | "F">("M");
  const [activeField, setActiveField] = useState<"fn" | "ln" | "age" | null>(null);
  const [isListening, setIsListening] = useState(false);

  const { colors } = useTheme();
  const t = useT();

  if (!selected) return null;

  const isMain = Boolean(selected.main);

  const handleVoiceResult = (text: string) => {
    if (activeField === "fn") setFn(text);
    else if (activeField === "ln") setLn(text);
    else if (activeField === "age") setAge(text.replace(/[^0-9]/g, ''));
  };

  const addPerson = (type: "child" | "spouse" | "father" | "mother", overrideGender?: "M" | "F") => {
    const id = uuid.v4().toString();
    const baseGender = overrideGender ?? gender;
    const newGender = type === "father" ? "M" : type === "mother" ? "F" : baseGender;

    const newPerson: Person = {
      id,
      data: { fn, ln, gender: newGender, age },
      rels: { spouses: [], children: [] },
    };

    setTree(prev => {
      const updated = [...prev, newPerson];

      return updated.map(p => {
        if (p.id !== selected.id) return p;

        if (type === "child") {
          p.rels.children.push(id);
          const parentGender = selected.data.gender;
          newPerson.rels.father = parentGender === "M" ? selected.id : undefined;
          newPerson.rels.mother = parentGender === "F" ? selected.id : undefined;
        }

        if (type === "spouse") {
          p.rels.spouses.push(id);
          newPerson.rels.spouses.push(p.id);
        }

        if (type === "father") {
          p.rels.father = id;
          newPerson.rels.children.push(p.id);
        }

        if (type === "mother") {
          p.rels.mother = id;
          newPerson.rels.children.push(p.id);
        }

        return p;
      });
    });

    // Reset form
    setFn("");
    setLn("");
    setAge("");
  };

  const removePerson = () => {
    if (!selected || isMain) return;
    const removeId = selected.id;
    setTree(prev =>
      prev
        .filter(person => person.id !== removeId)
        .map(person => ({
          ...person,
          rels: {
            ...person.rels,
            spouses: person.rels.spouses.filter(id => id !== removeId),
            children: person.rels.children.filter(id => id !== removeId),
            father: person.rels.father === removeId ? undefined : person.rels.father,
            mother: person.rels.mother === removeId ? undefined : person.rels.mother,
          },
        }))
    );
    onRemove?.();
  };

  return (
    <View style={styles(colors).panel}>
      <View style={styles(colors).panelHeader}>
        <View>
          <Text style={styles(colors).title}>{t("editor_title")}</Text>
          <Text style={styles(colors).subtitle}>{t("editor_subtitle", { first: selected.data.fn, last: selected.data.ln })}</Text>
        </View>
        <View style={styles(colors).headerActions}>
          <VoiceButton
            onResult={handleVoiceResult}
            isListening={isListening}
            setIsListening={setIsListening}
          />
          <Ionicons name="git-branch" size={moderateScale(20)} color={colors.primary} />
          {onClose ? (
            <TouchableOpacity
              onPress={onClose}
              style={styles(colors).closeButton}
              accessibilityRole="button"
              accessibilityLabel={t("editor_close")}
            >
              <Ionicons name="close" size={moderateScale(16)} color={colors.textPrimary} />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      <View style={styles(colors).inputRow}>
        <Ionicons name="person-outline" size={moderateScale(16)} color={colors.textSecondary} />
        <TextInput
          placeholder={t("editor_first_name")}
          value={fn}
          onChangeText={setFn}
          onFocus={() => setActiveField("fn")}
          style={styles(colors).input}
          placeholderTextColor={colors.textSecondary}
        />
      </View>
      <View style={styles(colors).inputRow}>
        <Ionicons name="person-outline" size={moderateScale(16)} color={colors.textSecondary} />
        <TextInput
          placeholder={t("editor_last_name")}
          value={ln}
          onChangeText={setLn}
          onFocus={() => setActiveField("ln")}
          style={styles(colors).input}
          placeholderTextColor={colors.textSecondary}
        />
      </View>
      <View style={styles(colors).inputRow}>
        <Ionicons name="calendar-outline" size={moderateScale(16)} color={colors.textSecondary} />
        <TextInput
          placeholder="Age"
          value={age}
          onChangeText={setAge}
          onFocus={() => setActiveField("age")}
          keyboardType="numeric"
          style={styles(colors).input}
          placeholderTextColor={colors.textSecondary}
        />
      </View>

      <View style={styles(colors).row}>
        <TouchableOpacity onPress={() => setGender("M")} style={[styles(colors).choice, gender === "M" && styles(colors).choiceActive]}>
          <Text style={[styles(colors).choiceText, gender === "M" && styles(colors).choiceTextActive]}>{t("editor_male")}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setGender("F")} style={[styles(colors).choice, gender === "F" && styles(colors).choiceActive]}>
          <Text style={[styles(colors).choiceText, gender === "F" && styles(colors).choiceTextActive]}>{t("editor_female")}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles(colors).row}>
        <TouchableOpacity style={styles(colors).actionHalf} onPress={() => addPerson("child")}>
          <Text style={styles(colors).actionText}>{t("editor_add_child")}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles(colors).actionHalf} onPress={() => addPerson("spouse")}>
          <Text style={styles(colors).actionText}>{t("editor_add_spouse")}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles(colors).row}>
        <TouchableOpacity style={styles(colors).actionHalf} onPress={() => addPerson("father")}>
          <Text style={styles(colors).actionText}>{t("editor_add_father")}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles(colors).actionHalf} onPress={() => addPerson("mother")}>
          <Text style={styles(colors).actionText}>{t("editor_add_mother")}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={removePerson}
        disabled={isMain}
        style={[styles(colors).dangerBtn, isMain && styles(colors).dangerDisabled]}
      >
        <Text style={[styles(colors).dangerText, isMain && styles(colors).dangerTextDisabled]}>
          {isMain ? t("editor_remove_disabled") : t("editor_remove")}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = (colors: ReturnType<typeof getThemeColors>) => StyleSheet.create({
  panel: {
    position: "absolute",
    bottom: moderateScale(20),
    left: moderateScale(20),
    right: moderateScale(20),
    backgroundColor: colors.surface,
    padding: moderateScale(14),
    borderRadius: moderateScale(18),
    borderWidth: 1,
    borderColor: colors.border,
  },
  panelHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: moderateScale(10),
  },
  headerActions: { flexDirection: "row", alignItems: "center", gap: moderateScale(8) },
  closeButton: {
    width: moderateScale(28),
    height: moderateScale(28),
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: { fontFamily: fonts.bold, fontSize: moderateScale(15), color: colors.textPrimary },
  subtitle: {
    fontSize: moderateScale(12),
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    marginTop: moderateScale(2),
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(8),
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceAlt,
    borderRadius: moderateScale(12),
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(8),
    marginBottom: moderateScale(8),
  },
  input: { flex: 1, fontSize: moderateScale(13), fontFamily: fonts.regular, color: colors.textPrimary },
  row: { flexDirection: "row", justifyContent: "space-between" },
  choice: {
    width: "48%",
    paddingVertical: moderateScale(10),
    borderRadius: moderateScale(10),
    backgroundColor: colors.surfaceAlt,
    alignItems: "center",
    marginBottom: moderateScale(8),
    borderWidth: 1,
    borderColor: colors.border,
  },
  choiceActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  choiceText: { fontSize: moderateScale(12), fontFamily: fonts.medium, color: colors.textPrimary },
  choiceTextActive: { color: "#ffffff" },
  actionHalf: {
    marginTop: moderateScale(6),
    backgroundColor: colors.primary,
    paddingVertical: moderateScale(10),
    borderRadius: moderateScale(10),
    alignItems: "center",
    width: "48%",
  },
  actionText: { color: "#fff", fontFamily: fonts.bold },
  dangerBtn: {
    marginTop: moderateScale(10),
    borderRadius: moderateScale(12),
    paddingVertical: moderateScale(12),
    alignItems: "center",
    backgroundColor: "#ef4444",
  },
  dangerDisabled: {
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dangerText: { color: "#ffffff", fontFamily: fonts.bold },
  dangerTextDisabled: { color: colors.textSecondary },
});
