import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { SafeAreaView, ScrollView, StatusBar, Text, TouchableOpacity, View } from "react-native";

import { getFirstName, useAppSettings } from "@/components/app-settings";
import { CircleButton, MiniMascot, moniColors } from "@/components/moni-ui";

type Urgency = "High" | "Medium" | "Low";

const urgencyStyles: Record<Urgency, { background: string; color: string; label: string }> = {
  High: {
    background: "rgba(255, 121, 33, 0.14)",
    color: "#C85C17",
    label: "High urgency",
  },
  Medium: {
    background: "rgba(76, 40, 219, 0.12)",
    color: moniColors.purple,
    label: "Medium urgency",
  },
  Low: {
    background: "rgba(7, 138, 80, 0.12)",
    color: moniColors.green,
    label: "Low urgency",
  },
};

const insights = [
  {
    category: "Cash flow",
    title: "Cash may tighten in 19 days",
    explanation:
      "Upcoming payroll and supplier payments are likely to push your available balance below your usual comfort range.",
    action: "Review the next two weeks of payments and delay non-essential spend where possible.",
    urgency: "High" as const,
    cta: "Review forecast",
    icon: "warning-outline" as const,
    accent: moniColors.orange,
    tint: "#FFE0CB",
  },
  {
    category: "Tax planning",
    title: "Set aside funds for quarterly tax",
    explanation:
      "Your current profit trend suggests your next tax payment may be higher than last quarter.",
    action: "Move 18% of this month’s profit into your tax reserve before making new commitments.",
    urgency: "Medium" as const,
    cta: "Set reserve",
    icon: "calculator-outline" as const,
    accent: moniColors.purple,
    tint: moniColors.softLavender,
  },
  {
    category: "Expenses",
    title: "Software costs are rising",
    explanation:
      "Recurring software spend is up 14% month over month, mainly from small tools added across the team.",
    action: "Check which tools are still active and consolidate overlapping subscriptions.",
    urgency: "Medium" as const,
    cta: "Inspect expenses",
    icon: "trending-up-outline" as const,
    accent: moniColors.purple,
    tint: moniColors.softLavender,
  },
  {
    category: "Invoices",
    title: "Two invoices may become late",
    explanation:
      "Two open invoices are approaching their due dates and represent $4,800 of expected cash inflow.",
    action: "Send a polite reminder today and offer a clear payment link.",
    urgency: "High" as const,
    cta: "Send reminders",
    icon: "time-outline" as const,
    accent: moniColors.orange,
    tint: "#FFE0CB",
  },
  {
    category: "Revenue",
    title: "Repeat clients are ready for outreach",
    explanation:
      "Three clients who usually reorder every 30 to 45 days have not booked their next project yet.",
    action: "Follow up with a simple offer or renewal note before the week ends.",
    urgency: "Low" as const,
    cta: "View clients",
    icon: "sparkles-outline" as const,
    accent: moniColors.green,
    tint: "rgba(7, 138, 80, 0.12)",
  },
  {
    category: "Subscriptions",
    title: "Clean up unused monthly plans",
    explanation:
      "Four small subscriptions have had no matching project activity in the last 60 days.",
    action: "Cancel or pause unused plans before the next billing cycle.",
    urgency: "Low" as const,
    cta: "Review plans",
    icon: "repeat-outline" as const,
    accent: moniColors.green,
    tint: "rgba(7, 138, 80, 0.12)",
  },
];

export default function InsightsFeedScreen() {
  const { name } = useAppSettings();
  const firstName = getFirstName(name);

  return (
    <View style={{ flex: 1, backgroundColor: moniColors.lavender }}>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 22,
            paddingTop: 18,
            paddingBottom: 34,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 22,
            }}
          >
            <CircleButton icon="chevron-back" onPress={() => router.back()} />
            <Text style={{ color: moniColors.ink, fontSize: 16, fontWeight: "900" }}>
              Insights
            </Text>
            <CircleButton icon="options-outline" />
          </View>

          <View
            style={{
              borderRadius: 26,
              backgroundColor: "#25106A",
              padding: 22,
              minHeight: 178,
              overflow: "hidden",
              marginBottom: 18,
              shadowColor: "#25106A",
              shadowOpacity: 0.16,
              shadowRadius: 22,
              shadowOffset: { width: 0, height: 12 },
              elevation: 10,
            }}
          >
            <View
              style={{
                position: "absolute",
                right: -26,
                bottom: -22,
                opacity: 0.28,
              }}
            >
              <MiniMascot scale={0.78} />
            </View>
            <Text
              style={{
                color: "rgba(255,255,255,0.72)",
                fontSize: 13,
                fontWeight: "900",
                marginBottom: 9,
              }}
            >
              AI-GENERATED RECOMMENDATIONS
            </Text>
            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 29,
                lineHeight: 35,
                fontWeight: "900",
                letterSpacing: 0,
                maxWidth: 272,
              }}
            >
              {firstName}, here are the actions worth your attention.
            </Text>
            <Text
              style={{
                color: "rgba(255,255,255,0.74)",
                fontSize: 14,
                lineHeight: 21,
                fontWeight: "700",
                marginTop: 12,
                maxWidth: 268,
              }}
            >
              Static preview data only. No accounts are connected yet.
            </Text>
          </View>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 12,
            }}
          >
            <Text style={{ color: moniColors.ink, fontSize: 18, fontWeight: "900" }}>
              Recommendation feed
            </Text>
            <Text style={{ color: moniColors.purple, fontSize: 13, fontWeight: "900" }}>
              {insights.length} insights
            </Text>
          </View>

          {insights.map((insight) => (
            <InsightCard key={insight.title} insight={insight} />
          ))}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function InsightCard({ insight }: { insight: (typeof insights)[number] }) {
  const urgency = urgencyStyles[insight.urgency];

  return (
    <View
      style={{
        borderRadius: 24,
        backgroundColor: "#FFFFFF",
        padding: 18,
        marginBottom: 14,
        shadowColor: "#20094D",
        shadowOpacity: 0.07,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 8 },
        elevation: 5,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "flex-start" }}>
        <View
          style={{
            width: 48,
            height: 48,
            borderRadius: 17,
            backgroundColor: insight.tint,
            alignItems: "center",
            justifyContent: "center",
            marginRight: 14,
          }}
        >
          <Ionicons name={insight.icon} size={24} color={insight.accent} />
        </View>
        <View style={{ flex: 1 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
            }}
          >
            <Text
              style={{
                color: moniColors.purple,
                fontSize: 12,
                fontWeight: "900",
                textTransform: "uppercase",
              }}
            >
              {insight.category}
            </Text>
            <View
              style={{
                borderRadius: 14,
                backgroundColor: urgency.background,
                paddingHorizontal: 10,
                paddingVertical: 6,
              }}
            >
              <Text style={{ color: urgency.color, fontSize: 11, fontWeight: "900" }}>
                {urgency.label}
              </Text>
            </View>
          </View>
          <Text
            style={{
              color: moniColors.ink,
              fontSize: 20,
              lineHeight: 25,
              fontWeight: "900",
              letterSpacing: 0,
              marginTop: 9,
            }}
          >
            {insight.title}
          </Text>
        </View>
      </View>

      <Text
        style={{
          color: "rgba(16, 7, 53, 0.70)",
          fontSize: 15,
          lineHeight: 22,
          fontWeight: "700",
          marginTop: 14,
        }}
      >
        {insight.explanation}
      </Text>

      <View
        style={{
          borderRadius: 18,
          backgroundColor: moniColors.lavender,
          padding: 14,
          marginTop: 14,
        }}
      >
        <Text
          style={{
            color: moniColors.faint,
            fontSize: 12,
            fontWeight: "900",
            marginBottom: 6,
            textTransform: "uppercase",
          }}
        >
          Recommended action
        </Text>
        <Text
          style={{
            color: moniColors.ink,
            fontSize: 14,
            lineHeight: 20,
            fontWeight: "800",
          }}
        >
          {insight.action}
        </Text>
      </View>

      <TouchableOpacity
        activeOpacity={0.86}
        style={{
          height: 50,
          borderRadius: 18,
          backgroundColor: moniColors.purple,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          marginTop: 14,
        }}
      >
        <Text style={{ color: "#FFFFFF", fontSize: 15, fontWeight: "900", marginRight: 8 }}>
          {insight.cta}
        </Text>
        <Ionicons name="arrow-forward" size={19} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}
