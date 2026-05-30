import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { SafeAreaView, ScrollView, StatusBar, Text, TouchableOpacity, View } from "react-native";

import { getFirstName, getGreeting, useAppSettings } from "@/components/app-settings";
import {
  MiniMascot,
  MoniBottomNav,
  OrangeBubble,
  TinyChart,
  moniColors,
} from "@/components/moni-ui";

const overviewRows = [
  {
    label: "Income",
    value: "$18,400",
    change: "12.4%",
    icon: "trending-up" as const,
    tone: "#EEE8FF",
    iconColor: moniColors.purple,
  },
  {
    label: "Expenses",
    value: "$5,649",
    change: "3.7%",
    icon: "download-outline" as const,
    tone: "#FFE0CB",
    iconColor: moniColors.orange,
    down: true,
  },
  {
    label: "Profit",
    value: "$12,750",
    change: "8.5%",
    icon: "wallet-outline" as const,
    tone: "#EEE8FF",
    iconColor: moniColors.purple,
  },
];

export default function DashboardScreen() {
  const { name } = useAppSettings();
  const [now, setNow] = useState(() => new Date());
  const greeting = getGreeting(now);
  const firstName = getFirstName(name);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60_000);

    return () => clearInterval(timer);
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: moniColors.lavender }}>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 22,
            paddingTop: 6,
            paddingBottom: 118,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "flex-end",
              marginBottom: 14,
            }}
          >
            <TouchableOpacity
              activeOpacity={0.84}
              onPress={() => router.push("/account-settings")}
              style={{
                width: 54,
                height: 54,
                borderRadius: 27,
                backgroundColor: "#BCAEFF",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              <MiniMascot scale={0.27} />
            </TouchableOpacity>
          </View>

          <Text
            style={{
              color: moniColors.ink,
              fontSize: 28,
              lineHeight: 34,
              fontWeight: "900",
              letterSpacing: 0,
            }}
          >
            {greeting}, {firstName}
          </Text>
          <Text
            style={{
              color: moniColors.ink,
              fontSize: 16,
              fontWeight: "600",
              marginTop: 6,
              marginBottom: 20,
            }}
          >
            {"Here's how your business is doing."}
          </Text>

          <View
            style={{
              height: 164,
              borderRadius: 24,
              backgroundColor: "#25106A",
              paddingHorizontal: 22,
              paddingTop: 22,
              overflow: "hidden",
              shadowColor: "#25106A",
              shadowOpacity: 0.18,
              shadowRadius: 24,
              shadowOffset: { width: 0, height: 14 },
              elevation: 12,
            }}
          >
            <View
              style={{
                position: "absolute",
                right: -18,
                bottom: 5,
                width: 176,
                opacity: 0.92,
              }}
            >
              <TinyChart dark />
            </View>
            <Text style={{ color: "#FFFFFF", fontSize: 14, fontWeight: "600" }}>
              Total balance{" "}
              <Text style={{ color: "rgba(255,255,255,0.42)", fontWeight: "900" }}>i</Text>
            </Text>
            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 38,
                lineHeight: 48,
                fontWeight: "900",
                letterSpacing: 0,
                marginTop: 8,
              }}
            >
              $13,250
            </Text>
            <View
              style={{
                alignSelf: "flex-start",
                borderRadius: 18,
                backgroundColor: "rgba(21, 136, 110, 0.94)",
                paddingHorizontal: 13,
                paddingVertical: 8,
                marginTop: 10,
              }}
            >
              <Text style={{ color: "#FFFFFF", fontSize: 13, fontWeight: "800" }}>
                ↑ 8.5% vs last month
              </Text>
            </View>
          </View>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: 22,
              marginBottom: 12,
            }}
          >
            <Text style={{ color: moniColors.ink, fontSize: 18, fontWeight: "900" }}>Overview</Text>
            <TouchableOpacity activeOpacity={0.78} style={{ flexDirection: "row", gap: 5 }}>
              <Text style={{ color: moniColors.purple, fontSize: 13, fontWeight: "900" }}>
                This month
              </Text>
              <Ionicons name="chevron-down" size={15} color={moniColors.purple} />
            </TouchableOpacity>
          </View>

          {overviewRows.map((row) => (
            <TouchableOpacity
              activeOpacity={0.86}
              key={row.label}
              onPress={() => row.label === "Profit" && router.push("/ask-moni")}
              style={{
                minHeight: 76,
                borderRadius: 24,
                backgroundColor: "#FFFFFF",
                flexDirection: "row",
                alignItems: "center",
                paddingHorizontal: 17,
                marginBottom: 10,
                shadowColor: "#20094D",
                shadowOpacity: 0.05,
                shadowRadius: 12,
                shadowOffset: { width: 0, height: 8 },
                elevation: 4,
              }}
            >
              <View
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 24,
                  backgroundColor: row.tone,
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 16,
                }}
              >
                <Ionicons name={row.icon} size={24} color={row.iconColor} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ color: moniColors.ink, fontSize: 13, fontWeight: "700" }}>
                  {row.label}
                </Text>
                <Text
                  style={{
                    color: moniColors.ink,
                    fontSize: 21,
                    fontWeight: "900",
                    letterSpacing: 0,
                    marginTop: 2,
                  }}
                >
                  {row.value}
                </Text>
              </View>
              <Text style={{ color: moniColors.green, fontSize: 14, fontWeight: "900" }}>
                {row.down ? "↓" : "↑"} {row.change}
              </Text>
              <Ionicons
                name="chevron-forward"
                size={20}
                color="rgba(16, 7, 53, 0.42)"
                style={{ marginLeft: 18 }}
              />
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            activeOpacity={0.88}
            onPress={() => router.push("/insights-feed")}
            style={{
              minHeight: 134,
              borderRadius: 24,
              backgroundColor: "#EDE8FF",
              padding: 20,
              flexDirection: "row",
              alignItems: "center",
              marginTop: 10,
              marginBottom: 34,
              overflow: "hidden",
            }}
          >
            <View style={{ width: 108, alignItems: "center" }}>
              <MiniMascot scale={0.48} />
              <View style={{ position: "absolute", right: 0, top: 0 }}>
                <OrangeBubble size={31} />
              </View>
            </View>
            <View style={{ flex: 1, paddingLeft: 10 }}>
              <Text style={{ color: moniColors.ink, fontSize: 16, fontWeight: "900" }}>
                AI insight
              </Text>
              <Text
                style={{
                  color: moniColors.ink,
                  fontSize: 14,
                  lineHeight: 20,
                  fontWeight: "700",
                  marginTop: 7,
                }}
              >
                {"You're on track! Your profit is up 8.5% compared to last month."}
              </Text>
              <Text
                style={{
                  color: moniColors.purple,
                  fontSize: 15,
                  fontWeight: "900",
                  marginTop: 10,
                }}
              >
                View insight  →
              </Text>
            </View>
          </TouchableOpacity>

        </ScrollView>
        <View
          pointerEvents="box-none"
          style={{
            position: "absolute",
            left: 22,
            right: 22,
            bottom: 18,
          }}
        >
          <MoniBottomNav active="Home" />
        </View>
      </SafeAreaView>
    </View>
  );
}
