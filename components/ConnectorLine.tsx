import Animated, { FadeIn } from "react-native-reanimated";
import { moderateScale } from "../utils/responsive";

export function ConnectorLine() {
  return (
    <Animated.View
      entering={FadeIn.duration(300)}
      style={{
        width: moderateScale(2),
        height: moderateScale(20),
        backgroundColor: "#e5e7eb",
        marginVertical: moderateScale(6),
      }}
    />
  );
}
