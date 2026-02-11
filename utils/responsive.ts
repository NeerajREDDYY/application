import { Dimensions } from "react-native";

// Guideline sizes tuned for Nothing Phone 3a class devices
const guidelineBaseWidth = 411;
const guidelineBaseHeight = 915;

const getWindowSize = () => Dimensions.get("window");

const scale = (size: number) => (getWindowSize().width / guidelineBaseWidth) * size;
const verticalScale = (size: number) => (getWindowSize().height / guidelineBaseHeight) * size;
const moderateScale = (size: number, factor = 0.5) => size + (scale(size) - size) * factor;

export { scale, verticalScale, moderateScale };
