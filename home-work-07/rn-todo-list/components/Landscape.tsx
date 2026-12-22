import Svg, { Circle, Defs, G, LinearGradient, Path, Rect, Stop } from "react-native-svg";
import { StyleSheet, View } from "react-native";

// Небо і три плани гір розтягуються разом з карткою.
export function Landscape() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Svg height="100%" width="100%" viewBox="0 0 360 145" preserveAspectRatio="xMidYMid slice">
        <Defs>
          <LinearGradient id="dusk" x1="0" y1="0" x2="1" y2="0.7">
            <Stop offset="0" stopColor="#423595" />
            <Stop offset=".5" stopColor="#7056D8" />
            <Stop offset="1" stopColor="#C695EC" />
          </LinearGradient>
        </Defs>
        <Rect width="360" height="145" fill="url(#dusk)" />
        <Circle cx="274" cy="69" r="53" fill="#FFE4B7" opacity={0.12} />
        <Circle cx="274" cy="69" r="41" fill="#FFE4B7" opacity={0.18} />
        <Circle cx="274" cy="69" r="31" fill="#FFDE92" />
        <Path d="M136 114 Q170 88 192 80 L211 68 Q224 60 240 73 Q264 86 282 81 L315 65 Q325 57 342 61 L365 47 V148 H130Z" fill="#A989EB" />
        <Path d="M0 130 C96 104 111 136 178 96 Q207 81 235 92 Q275 108 319 77 L365 67 V148 H0Z" fill="#7354C7" />
        <Path d="M-3 111 Q23 103 64 120 Q120 139 179 113 T286 108 Q320 103 365 75 V148 H-3Z" fill="#4A399D" />
        <Path d="M-2 132 Q48 116 120 137 C220 167 299 95 361 99 V150 H-2Z" fill="#302872" />
        <G fill="#302872">
          {[300, 313, 325, 338, 352, 360].map((x, i) => (
            <Path key={x} transform={'translate(' + x + ' ' + (111 - i * 2) + ') scale(' + [0.5,0.84,0.64,1.13,0.75,0.97][i] + ')'}
              d="M0 -46 L-7 -26 H-4 L-10 -14 H-6 L-13 0 H-2 V6 H2 V0 H13 L6 -14 H10 L4 -26 H7Z" />
          ))}
        </G>
        <Path d="M219 18 l1.8 5.2 5.2 1.8-5.2 1.8-1.8 5.2-1.8-5.2-5.2-1.8 5.2-1.8Z M318 19l1 3 3 1-3 1-1 3-1-3-3-1 3-1Z" fill="#FFF4C8" />
        <G fill="#FEF2FF">
          <Circle cx="173" cy="48" r="1.5" /><Circle cx="185" cy="21" r="1" />
          <Circle cx="242" cy="41" r="1" /><Circle cx="339" cy="39" r="1.5" />
          <Circle cx="282" cy="17" r="1" /><Circle cx="202" cy="53" r="1" />
        </G>
      </Svg>
    </View>
  );
}
