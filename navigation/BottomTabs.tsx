import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../screens/HomeScreen";
import FamilyTreeScreen from "../screens/FamilyTreeScreen";
import { MessagesScreen } from "../screens/MessagesScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import { FeedScreen } from "../screens/FeedScreen";
import { getThemeColors } from "../theme/colors";
import { fonts } from "../theme/typography";
import { useTheme } from "../theme/ThemeContext";
import { moderateScale } from "../utils/responsive";
import { useT } from "../context/LanguageContext";

const Tab = createBottomTabNavigator();



export function BottomTabs() {
  const { colors } = useTheme();
  const t = useT();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          height: moderateScale(76),
          paddingTop: moderateScale(8),
          paddingBottom: moderateScale(12),
          borderTopWidth: 0,
          backgroundColor: colors.surface,
          shadowColor: colors.shadow,
          shadowOpacity: 0.08,
          shadowRadius: moderateScale(16),
          shadowOffset: { width: 0, height: moderateScale(-2) },
          elevation: 12,
        },
        tabBarLabelStyle: {
          fontSize: moderateScale(11),
          fontFamily: fonts.medium,
        },
        tabBarLabel: (() => {
          const labels: Record<string, string> = {
            Home: t("tab_home"),
            Tree: t("tab_tree"),
            Messages: t("tab_messages"),
            Feed: t("tab_feed"),
            Profile: t("tab_profile"),
          };
          return labels[route.name] ?? route.name;
        })(),
        tabBarIcon: ({ color, size, focused }) => {
          const icons: Record<string, { filled: any; outline: any }> = {
            Home: { filled: "home", outline: "home-outline" },
            Tree: { filled: "people", outline: "people-outline" },
            Messages: { filled: "chatbubbles", outline: "chatbubbles-outline" },
            Feed: { filled: "newspaper", outline: "newspaper-outline" },
            Profile: { filled: "person", outline: "person-outline" },
          };
          const icon = icons[route.name] || icons.Home;
          return <Ionicons name={focused ? icon.filled : icon.outline} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Tree" component={FamilyTreeScreen} />
      <Tab.Screen name="Messages" component={MessagesScreen} />
      <Tab.Screen name="Feed" component={FeedScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
