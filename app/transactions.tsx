import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView, ScrollView, StatusBar, Text, TextInput, TouchableOpacity, View } from "react-native";

import { MoniBottomNav, moniColors } from "@/components/moni-ui";

const summaryCards = [
  {
    label: "Money in",
    value: "$42,860",
    detail: "This month",
    icon: "arrow-down-circle-outline" as const,
    color: moniColors.green,
    tint: "rgba(7, 138, 80, 0.12)",
  },
  {
    label: "Money out",
    value: "$18,240",
    detail: "Across bank and cards",
    icon: "arrow-up-circle-outline" as const,
    color: moniColors.orange,
    tint: "#FFE0CB",
  },
  {
    label: "Unpaid invoices",
    value: "$9,800",
    detail: "4 open invoices",
    icon: "document-text-outline" as const,
    color: moniColors.purple,
    tint: moniColors.softLavender,
  },
  {
    label: "Needs review",
    value: "6",
    detail: "Review items",
    icon: "alert-circle-outline" as const,
    color: "#C85C17",
    tint: "rgba(255, 121, 33, 0.14)",
  },
];

const tabs = ["All", "Bank", "Cards", "Invoices", "Accounting", "Needs Review"];
const filters = ["Date", "Source", "Category", "Status"];

const activityGroups = [
  {
    date: "Today",
    items: [
      {
        name: "Stripe payout",
        source: "Stripe",
        category: "Sales",
        amount: "+$6,420",
        status: "Cleared",
        positive: true,
        flagged: false,
      },
      {
        name: "Figma annual plan",
        source: "Card",
        category: "Software",
        amount: "-$540",
        status: "Needs review",
        positive: false,
        flagged: true,
      },
      {
        name: "Federal tax payment",
        source: "Bank",
        category: "Tax",
        amount: "-$2,400",
        status: "Posted",
        positive: false,
        flagged: false,
      },
    ],
  },
  {
    date: "Yesterday",
    items: [
      {
        name: "Northstar Retail invoice",
        source: "Invoice",
        category: "Receivables",
        amount: "+$4,800",
        status: "Due soon",
        positive: true,
        flagged: true,
      },
      {
        name: "Gusto payroll",
        source: "Bank",
        category: "Payroll",
        amount: "-$7,950",
        status: "Cleared",
        positive: false,
        flagged: false,
      },
      {
        name: "QuickBooks journal entry",
        source: "QuickBooks",
        category: "Accounting",
        amount: "$0",
        status: "Synced",
        positive: true,
        flagged: false,
      },
    ],
  },
  {
    date: "May 11",
    items: [
      {
        name: "Cloud hosting group",
        source: "Card",
        category: "Infrastructure",
        amount: "-$1,280",
        status: "Needs review",
        positive: false,
        flagged: true,
      },
      {
        name: "Brightlane Studio",
        source: "Xero",
        category: "Revenue",
        amount: "+$3,600",
        status: "Matched",
        positive: true,
        flagged: false,
      },
      {
        name: "Adobe Creative Cloud",
        source: "Card",
        category: "Software",
        amount: "-$89",
        status: "Posted",
        positive: false,
        flagged: false,
      },
    ],
  },
  {
    date: "May 10",
    items: [
      {
        name: "City Bank transfer",
        source: "Bank",
        category: "Owner reserve",
        amount: "+$2,000",
        status: "Cleared",
        positive: true,
        flagged: false,
      },
      {
        name: "Vendor deposit",
        source: "Invoice",
        category: "Project cost",
        amount: "-$1,150",
        status: "Paid",
        positive: false,
        flagged: true,
      },
    ],
  },
];

const sourceColors: Record<string, { background: string; color: string }> = {
  Bank: { background: moniColors.softLavender, color: moniColors.purple },
  Card: { background: "#FFE0CB", color: moniColors.orange },
  Stripe: { background: "rgba(7, 138, 80, 0.12)", color: moniColors.green },
  Xero: { background: "#DCEEFF", color: "#1B74B8" },
  QuickBooks: { background: "rgba(7, 138, 80, 0.12)", color: moniColors.green },
  Invoice: { background: moniColors.softLavender, color: moniColors.purple },
};

export default function TransactionsScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: moniColors.lavender }}>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 22,
            paddingTop: 12,
            paddingBottom: 118,
          }}
        >
          <Text
            style={{
              color: moniColors.ink,
              fontSize: 32,
              lineHeight: 38,
              fontWeight: "900",
              letterSpacing: 0,
            }}
          >
            Activity
          </Text>
          <Text
            style={{
              color: moniColors.muted,
              fontSize: 16,
              lineHeight: 23,
              fontWeight: "700",
              marginTop: 6,
              marginBottom: 18,
            }}
          >
            All money movement across your business.
          </Text>

          <View
            style={{
              height: 54,
              borderRadius: 22,
              backgroundColor: "#FFFFFF",
              flexDirection: "row",
              alignItems: "center",
              paddingHorizontal: 18,
              marginBottom: 16,
              shadowColor: "#20094D",
              shadowOpacity: 0.05,
              shadowRadius: 12,
              shadowOffset: { width: 0, height: 7 },
              elevation: 4,
            }}
          >
            <Ionicons name="search" size={20} color="rgba(16, 7, 53, 0.44)" />
            <TextInput
              placeholder="Search money activity..."
              placeholderTextColor="rgba(16, 7, 53, 0.44)"
              style={{
                flex: 1,
                color: moniColors.ink,
                fontSize: 15,
                fontWeight: "700",
                marginLeft: 10,
              }}
            />
          </View>

          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 18 }}>
            {summaryCards.map((card) => (
              <SummaryCard key={card.label} card={card} />
            ))}
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 9, paddingRight: 8 }}
            style={{ marginBottom: 22 }}
          >
            {tabs.map((tab, index) => (
              <TouchableOpacity
                activeOpacity={0.82}
                key={tab}
                style={{
                  height: 38,
                  borderRadius: 19,
                  backgroundColor: index === 0 ? moniColors.purple : "#FFFFFF",
                  alignItems: "center",
                  justifyContent: "center",
                  paddingHorizontal: 16,
                }}
              >
                <Text
                  style={{
                    color: index === 0 ? "#FFFFFF" : moniColors.ink,
                    fontSize: 13,
                    fontWeight: "900",
                  }}
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 9, paddingRight: 8 }}
            style={{ marginBottom: 18 }}
          >
            {filters.map((filter) => (
              <TouchableOpacity
                activeOpacity={0.82}
                key={filter}
                style={{
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: "#FFFFFF",
                  flexDirection: "row",
                  alignItems: "center",
                  paddingHorizontal: 14,
                  borderWidth: 1,
                  borderColor: "rgba(16, 7, 53, 0.06)",
                }}
              >
                <Text style={{ color: moniColors.muted, fontSize: 13, fontWeight: "900" }}>
                  {filter}
                </Text>
                <Ionicons
                  name="chevron-down"
                  size={15}
                  color="rgba(16, 7, 53, 0.42)"
                  style={{ marginLeft: 6 }}
                />
              </TouchableOpacity>
            ))}
          </ScrollView>

          {activityGroups.map((group) => (
            <View key={group.date} style={{ marginBottom: 16 }}>
              <Text
                style={{
                  color: moniColors.ink,
                  fontSize: 17,
                  fontWeight: "900",
                  marginBottom: 10,
                }}
              >
                {group.date}
              </Text>
              {group.items.map((item) => (
                <ActivityItem key={`${group.date}-${item.name}`} item={item} />
              ))}
            </View>
          ))}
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
          <MoniBottomNav active="Transactions" />
        </View>
      </SafeAreaView>
    </View>
  );
}

function SummaryCard({ card }: { card: (typeof summaryCards)[number] }) {
  return (
    <View
      style={{
        width: "48.5%",
        minHeight: 118,
        borderRadius: 24,
        backgroundColor: "#FFFFFF",
        padding: 16,
        shadowColor: "#20094D",
        shadowOpacity: 0.05,
        shadowRadius: 14,
        shadowOffset: { width: 0, height: 8 },
        elevation: 4,
      }}
    >
      <View
        style={{
          width: 38,
          height: 38,
          borderRadius: 15,
          backgroundColor: card.tint,
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 12,
        }}
      >
        <Ionicons name={card.icon} size={21} color={card.color} />
      </View>
      <Text style={{ color: moniColors.muted, fontSize: 12, fontWeight: "900" }}>{card.label}</Text>
      <Text
        style={{
          color: moniColors.ink,
          fontSize: 22,
          lineHeight: 28,
          fontWeight: "900",
          letterSpacing: 0,
          marginTop: 2,
        }}
      >
        {card.value}
      </Text>
      <Text style={{ color: moniColors.faint, fontSize: 11, fontWeight: "800", marginTop: 3 }}>
        {card.detail}
      </Text>
    </View>
  );
}

function ActivityItem({ item }: { item: (typeof activityGroups)[number]["items"][number] }) {
  const source = sourceColors[item.source] ?? sourceColors.Bank;

  return (
    <TouchableOpacity
      activeOpacity={0.86}
      style={{
        borderRadius: 24,
        backgroundColor: "#FFFFFF",
        padding: 16,
        marginBottom: 10,
        borderWidth: item.flagged ? 1 : 0,
        borderColor: item.flagged ? "rgba(255, 121, 33, 0.22)" : "transparent",
        shadowColor: "#20094D",
        shadowOpacity: 0.05,
        shadowRadius: 14,
        shadowOffset: { width: 0, height: 8 },
        elevation: 4,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "flex-start" }}>
        <View
          style={{
            width: 44,
            height: 44,
            borderRadius: 18,
            backgroundColor: item.flagged ? "rgba(255, 121, 33, 0.14)" : moniColors.softLavender,
            alignItems: "center",
            justifyContent: "center",
            marginRight: 13,
          }}
        >
          <Ionicons
            name={item.flagged ? "alert-circle-outline" : item.positive ? "arrow-down" : "arrow-up"}
            size={21}
            color={item.flagged ? moniColors.orange : moniColors.purple}
          />
        </View>
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: "row", alignItems: "flex-start" }}>
            <View style={{ flex: 1, paddingRight: 10 }}>
              <Text
                style={{
                  color: moniColors.ink,
                  fontSize: 16,
                  lineHeight: 20,
                  fontWeight: "900",
                }}
              >
                {item.name}
              </Text>
              <View style={{ flexDirection: "row", alignItems: "center", marginTop: 8, gap: 8 }}>
                <View
                  style={{
                    borderRadius: 12,
                    backgroundColor: source.background,
                    paddingHorizontal: 9,
                    paddingVertical: 5,
                  }}
                >
                  <Text style={{ color: source.color, fontSize: 11, fontWeight: "900" }}>
                    {item.source}
                  </Text>
                </View>
                <Text style={{ color: moniColors.faint, fontSize: 12, fontWeight: "800" }}>
                  {item.category}
                </Text>
              </View>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text
                style={{
                  color: item.positive ? moniColors.green : moniColors.ink,
                  fontSize: 16,
                  fontWeight: "900",
                }}
              >
                {item.amount}
              </Text>
              <Text
                style={{
                  color: item.status === "Needs review" ? moniColors.orange : moniColors.faint,
                  fontSize: 11,
                  fontWeight: "900",
                  marginTop: 7,
                }}
              >
                {item.status}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}
