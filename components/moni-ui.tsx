import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import type { Href } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export const moniColors = {
  ink: "#100735",
  muted: "rgba(16, 7, 53, 0.62)",
  faint: "rgba(16, 7, 53, 0.36)",
  purple: "#4C28DB",
  violet: "#7F5BFF",
  lavender: "#F6F2FF",
  softLavender: "#EEE8FF",
  orange: "#FF7921",
  green: "#078A50",
  card: "#FFFFFF",
};

export function CircleButton({
  icon,
  onPress,
  size = 46,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  onPress?: () => void;
  size?: number;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.82}
      onPress={onPress}
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#20094D",
        shadowOpacity: 0.1,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 8 },
        elevation: 8,
      }}
    >
      <Ionicons name={icon} size={size * 0.46} color={moniColors.ink} />
    </TouchableOpacity>
  );
}

export function Sparkle({
  size = 26,
  color = moniColors.orange,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <View
      style={{
        width: size,
        height: size,
        transform: [{ rotate: "45deg" }],
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View
        style={{
          position: "absolute",
          width: size,
          height: size * 0.34,
          borderRadius: size,
          backgroundColor: color,
        }}
      />
      <View
        style={{
          position: "absolute",
          width: size * 0.34,
          height: size,
          borderRadius: size,
          backgroundColor: color,
        }}
      />
    </View>
  );
}

export function OrangeBubble({ size = 58 }: { size?: number }) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.38,
        backgroundColor: moniColors.orange,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: moniColors.orange,
        shadowOpacity: 0.28,
        shadowRadius: 18,
        shadowOffset: { width: 0, height: 10 },
        elevation: 10,
      }}
    >
      <Sparkle size={size * 0.42} color="#FFFFFF" />
      <View
        style={{
          position: "absolute",
          bottom: -7,
          left: size * 0.2,
          width: 20,
          height: 20,
          backgroundColor: moniColors.orange,
          transform: [{ rotate: "45deg" }],
          borderRadius: 4,
        }}
      />
    </View>
  );
}

export function MiniMascot({ scale = 1 }: { scale?: number }) {
  const width = 244 * scale;
  const height = 188 * scale;

  return (
    <View style={{ width, height }}>
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: 196 * scale,
          height: 188 * scale,
          borderTopLeftRadius: 98 * scale,
          borderTopRightRadius: 98 * scale,
          borderBottomLeftRadius: 28 * scale,
          borderBottomRightRadius: 28 * scale,
          backgroundColor: moniColors.violet,
          overflow: "hidden",
        }}
      >
        <View
          style={{
            position: "absolute",
            top: 18 * scale,
            left: 24 * scale,
            width: 94 * scale,
            height: 68 * scale,
            borderRadius: 48 * scale,
            backgroundColor: "rgba(255, 255, 255, 0.14)",
          }}
        />
        <View
          style={{
            position: "absolute",
            top: 26 * scale,
            left: 34 * scale,
            width: 40 * scale,
            height: 24 * scale,
            borderRadius: 18 * scale,
            backgroundColor: "rgba(255, 255, 255, 0.18)",
            transform: [{ rotate: "-28deg" }],
          }}
        />
        <View
          style={{
            position: "absolute",
            top: 72 * scale,
            left: 62 * scale,
            width: 13 * scale,
            height: 22 * scale,
            borderRadius: 8 * scale,
            backgroundColor: "#0F0636",
          }}
        />
        <View
          style={{
            position: "absolute",
            top: 72 * scale,
            right: 42 * scale,
            width: 13 * scale,
            height: 22 * scale,
            borderRadius: 8 * scale,
            backgroundColor: "#0F0636",
          }}
        />
        <View
          style={{
            position: "absolute",
            top: 103 * scale,
            left: 82 * scale,
            width: 38 * scale,
            height: 26 * scale,
            borderBottomLeftRadius: 19 * scale,
            borderBottomRightRadius: 19 * scale,
            borderTopLeftRadius: 6 * scale,
            borderTopRightRadius: 6 * scale,
            backgroundColor: "#0F0636",
          }}
        />
        <View
          style={{
            position: "absolute",
            top: 105 * scale,
            left: 96 * scale,
            width: 12 * scale,
            height: 9 * scale,
            borderBottomLeftRadius: 8 * scale,
            borderBottomRightRadius: 8 * scale,
            backgroundColor: "#FFFFFF",
          }}
        />
      </View>
      <View
        style={{
          position: "absolute",
          right: 0 * scale,
          bottom: 84 * scale,
          width: 48 * scale,
          height: 88 * scale,
          borderRadius: 26 * scale,
          backgroundColor: moniColors.violet,
          transform: [{ rotate: "22deg" }],
        }}
      />
    </View>
  );
}

export function MascotHero() {
  return (
    <View
      style={{
        alignSelf: "center",
        width: 230,
        height: 150,
        alignItems: "center",
        justifyContent: "flex-end",
      }}
    >
      <View style={{ position: "absolute", left: 6, top: 48 }}>
        <Sparkle size={16} color="#B8A7FF" />
      </View>
      <View style={{ position: "absolute", right: 8, top: 58 }}>
        <Sparkle size={16} color="#C7B9FF" />
      </View>
      <View style={{ position: "absolute", right: 52, top: 12 }}>
        <Sparkle size={14} color="#C7B9FF" />
      </View>
      <MiniMascot scale={0.72} />
      <View style={{ position: "absolute", right: 14, top: 0 }}>
        <OrangeBubble size={58} />
      </View>
    </View>
  );
}

export function TinyChart({
  dark = false,
  orangeDot = true,
}: {
  dark?: boolean;
  orangeDot?: boolean;
}) {
  const lineColor = dark ? "rgba(137, 110, 255, 0.82)" : moniColors.purple;
  const gridColor = dark ? "rgba(255,255,255,0.08)" : "rgba(16, 7, 53, 0.08)";
  const segments = [
    { left: 0, top: 72, width: 34, rotate: "-48deg" },
    { left: 29, top: 48, width: 33, rotate: "18deg" },
    { left: 58, top: 53, width: 42, rotate: "-37deg" },
    { left: 95, top: 30, width: 39, rotate: "22deg" },
    { left: 130, top: 38, width: 36, rotate: "-38deg" },
    { left: 160, top: 18, width: 36, rotate: "4deg" },
  ];

  return (
    <View style={{ height: 104, overflow: "hidden" }}>
      {[0, 1, 2, 3].map((line) => (
        <View
          key={line}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 18 + line * 23,
            height: 1,
            backgroundColor: gridColor,
          }}
        />
      ))}
      {segments.map((segment, index) => (
        <View
          key={index}
          style={{
            position: "absolute",
            left: segment.left,
            top: segment.top,
            width: segment.width,
            height: 3,
            borderRadius: 2,
            backgroundColor: lineColor,
            transform: [{ rotate: segment.rotate }],
          }}
        />
      ))}
      {orangeDot ? (
        <View
          style={{
            position: "absolute",
            right: 7,
            top: 11,
            width: 10,
            height: 10,
            borderRadius: 5,
            backgroundColor: moniColors.orange,
          }}
        />
      ) : null}
    </View>
  );
}

export function MoniBottomNav({ active = "Home" }: { active?: string }) {
  const tabs: {
    label: string;
    icon: keyof typeof Ionicons.glyphMap;
    path?: Href;
  }[] = [
    { label: "Home", icon: "home" as const, path: "/dashboard" },
    { label: "Transactions", icon: "scan-outline" as const, path: "/transactions" },
    { label: "Chat", icon: "chatbox-ellipses-outline" as const, path: "/ask-moni" },
    { label: "Forecast", icon: "analytics-outline" as const, path: "/cash-flow" },
  ];

  return (
    <View
      style={{
        height: 78,
        borderRadius: 32,
        backgroundColor: "#FFFFFF",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
        shadowColor: "#20094D",
        shadowOpacity: 0.1,
        shadowRadius: 22,
        shadowOffset: { width: 0, height: -6 },
        elevation: 12,
      }}
    >
      {tabs.map((tab) => (
        <NavButton key={tab.label} {...tab} active={active === tab.label} />
      ))}
    </View>
  );
}

function NavButton({
  active,
  icon,
  label,
  path,
}: {
  active: boolean;
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  path?: Href;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.78}
      onPress={() => {
        if (path && !active) {
          router.push(path);
        }
      }}
      style={{ alignItems: "center", justifyContent: "center", minWidth: 54 }}
    >
      <Ionicons
        name={icon}
        size={22}
        color={active ? moniColors.purple : "rgba(16, 7, 53, 0.46)"}
      />
      <Text
        style={{
          color: active ? moniColors.purple : "rgba(16, 7, 53, 0.56)",
          fontSize: 10,
          fontWeight: "800",
          marginTop: 4,
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}
