import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { BottomTabs } from "./BottomTabs";
import { FamilyMapScreen } from "../screens/FamilyMapScreen";
import LeaderboardScreen from "../screens/LeaderboardScreen";

const Stack = createNativeStackNavigator();

export function MainStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={BottomTabs} />
      <Stack.Screen name="FamilyMap" component={FamilyMapScreen} />
      <Stack.Screen name="Board" component={LeaderboardScreen} />
    </Stack.Navigator>
  );
}
