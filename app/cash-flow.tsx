import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { SafeAreaView, ScrollView, StatusBar, Text, TouchableOpacity, View } from "react-native";

import { CircleButton, TinyChart, moniColors } from "@/components/moni-ui";

const features = [
  {
    title: "AI-powered predictions",
    body: "Moni analyzes your data to forecast your cash flow.",
    icon: "scan-outline" as const,
    bg: "#DDD2FF",
    color: moniColors.purple,
  },
  {
    title: "Scenario planning",
    body: "Model best, worst, and most likely outcomes in seconds.",
    icon: "analytics-outline" as const,
    bg: "#FFD3B3",
    color: moniColors.orange,
  },
  {
    title: "Stay one step ahead",
    body: "Get alerts before cash gets tight so you can take action early.",
    icon: "wallet-outline" as const,
    bg: "#E4DAFF",
    color: moniColors.purple,
  },
];

export default function CashFlowScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: moniColors.lavender }}>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 24,
            paddingTop: 18,
            paddingBottom: 28,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 24,
            }}
          >
            <CircleButton icon="chevron-back" onPress={() => router.back()} />
            <CircleButton icon="bookmark-outline" />
          </View>

          <Text
            style={{
              color: moniColors.purple,
              fontSize: 13,
              fontWeight: "900",
              marginTop: 6,
              marginBottom: 12,
            }}
          >
            FEATURE
          </Text>
          <Text
            style={{
              color: moniColors.ink,
              fontSize: 29,
              lineHeight: 36,
              fontWeight: "900",
              letterSpacing: 0,
            }}
          >
            Cash flow forecasting
          </Text>
          <Text
            style={{
              color: moniColors.ink,
              fontSize: 16,
              lineHeight: 23,
              fontWeight: "700",
              marginTop: 14,
              maxWidth: 305,
            }}
          >
            {"See what's ahead so you can plan with confidence and make smarter decisions."}
          </Text>

          <View
            style={{
              height: 190,
              borderRadius: 22,
              backgroundColor: "#FFFFFF",
              padding: 20,
              marginTop: 22,
              shadowColor: "#20094D",
              shadowOpacity: 0.08,
              shadowRadius: 18,
              shadowOffset: { width: 0, height: 10 },
              elevation: 8,
            }}
          >
            <Text style={{ color: moniColors.ink, fontSize: 13, fontWeight: "900" }}>
              Cash flow forecast
            </Text>
            <View style={{ marginTop: 8 }}>
              <TinyChart />
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  paddingLeft: 42,
                  marginTop: -2,
                }}
              >
                {["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"].map((month) => (
                  <Text
                    key={month}
                    style={{ color: moniColors.ink, fontSize: 9, fontWeight: "700" }}
                  >
                    {month}
                  </Text>
                ))}
              </View>
            </View>
            <View
              style={{
                position: "absolute",
                right: -4,
                bottom: 14,
                width: 138,
                height: 104,
                borderRadius: 20,
                backgroundColor: "#FFFFFF",
                padding: 18,
                shadowColor: "#20094D",
                shadowOpacity: 0.12,
                shadowRadius: 18,
                shadowOffset: { width: 0, height: 10 },
                elevation: 10,
              }}
            >
              <Text style={{ color: moniColors.ink, fontSize: 11, fontWeight: "800" }}>
                Next 3 months
              </Text>
              <Text
                numberOfLines={1}
                style={{
                  color: moniColors.ink,
                  fontSize: 20,
                  fontWeight: "900",
                  letterSpacing: 0,
                  marginTop: 8,
                }}
              >
                $22,430
              </Text>
              <Text style={{ color: moniColors.green, fontSize: 15, fontWeight: "900", marginTop: 8 }}>
                ↑ 10%
              </Text>
            </View>
          </View>

          <View style={{ marginTop: 24 }}>
            {features.map((feature) => (
              <View
                key={feature.title}
                style={{
                  minHeight: 72,
                  flexDirection: "row",
                  alignItems: "flex-start",
                  marginBottom: 12,
                }}
              >
                <View
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 15,
                    backgroundColor: feature.bg,
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: 17,
                  }}
                >
                  <Ionicons name={feature.icon} size={27} color={feature.color} />
                </View>
                <View style={{ flex: 1, paddingTop: 3 }}>
                  <Text style={{ color: moniColors.ink, fontSize: 16, fontWeight: "900" }}>
                    {feature.title}
                  </Text>
                  <Text
                    style={{
                      color: "rgba(16, 7, 53, 0.68)",
                      fontSize: 14,
                      lineHeight: 21,
                      fontWeight: "700",
                      marginTop: 5,
                    }}
                  >
                    {feature.body}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          <TouchableOpacity
            activeOpacity={0.88}
            onPress={() => router.push("/ask-moni")}
            style={{
              height: 64,
              borderRadius: 26,
              backgroundColor: moniColors.orange,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              marginTop: 4,
              shadowColor: moniColors.orange,
              shadowOpacity: 0.3,
              shadowRadius: 18,
              shadowOffset: { width: 0, height: 12 },
              elevation: 10,
            }}
          >
            <Text style={{ color: "#FFFFFF", fontSize: 19, fontWeight: "900", marginRight: 18 }}>
              Try it out
            </Text>
            <Ionicons name="arrow-forward" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
