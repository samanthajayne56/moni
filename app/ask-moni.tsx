import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { SafeAreaView, StatusBar, Text, TextInput, TouchableOpacity, View } from "react-native";

import { CircleButton, MascotHero, moniColors } from "@/components/moni-ui";

const prompts = [
  { text: "How can I increase my profit?", icon: "trending-up" as const },
  { text: "What are my biggest expenses?", icon: "briefcase" as const },
  { text: "Can I afford to hire right now?", icon: "search-circle-outline" as const },
];

export default function AskMoniScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: moniColors.lavender }}>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={{ flex: 1, paddingHorizontal: 22, paddingTop: 18, paddingBottom: 18 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 28,
            }}
          >
            <CircleButton icon="chevron-back" onPress={() => router.back()} />
            <Text style={{ color: moniColors.ink, fontSize: 16, fontWeight: "900" }}>Ask Moni</Text>
            <CircleButton icon="options-outline" />
          </View>

          <Text
            style={{
              color: moniColors.ink,
              fontSize: 28,
              lineHeight: 35,
              fontWeight: "900",
              textAlign: "center",
              letterSpacing: 0,
              marginBottom: 24,
            }}
          >
            Your AI financial{"\n"}advisor, in your pocket.
          </Text>

          <MascotHero />

          <View
            style={{
              borderRadius: 22,
              backgroundColor: "#FFFFFF",
              padding: 24,
              marginTop: -2,
              shadowColor: "#20094D",
              shadowOpacity: 0.08,
              shadowRadius: 18,
              shadowOffset: { width: 0, height: 10 },
              elevation: 8,
            }}
          >
            <Text
              style={{
                color: moniColors.ink,
                fontSize: 18,
                lineHeight: 24,
                fontWeight: "900",
                marginBottom: 14,
              }}
            >
              {"Hi Alex! I'm Moni."}
            </Text>
            <Text
              style={{
                color: moniColors.ink,
                fontSize: 17,
                lineHeight: 25,
                fontWeight: "700",
              }}
            >
              I can help you understand your finances, spot opportunities, and plan for growth. What
              would you like to know?
            </Text>
          </View>

          <View style={{ marginTop: 18 }}>
            {prompts.map((prompt) => (
              <TouchableOpacity
                activeOpacity={0.86}
                key={prompt.text}
                style={{
                  minHeight: 56,
                  borderRadius: 24,
                  backgroundColor: "#FFFFFF",
                  flexDirection: "row",
                  alignItems: "center",
                  paddingHorizontal: 22,
                  marginBottom: 12,
                }}
              >
                <Ionicons name={prompt.icon} size={22} color={moniColors.purple} />
                <Text
                  style={{
                    color: moniColors.ink,
                    fontSize: 15,
                    fontWeight: "800",
                    flex: 1,
                    marginLeft: 16,
                  }}
                >
                  {prompt.text}
                </Text>
                <Ionicons name="chevron-forward" size={20} color="rgba(16, 7, 53, 0.46)" />
              </TouchableOpacity>
            ))}
          </View>

          <View style={{ flex: 1 }} />

          <View
            style={{
              height: 56,
              borderRadius: 28,
              backgroundColor: "#FFFFFF",
              flexDirection: "row",
              alignItems: "center",
              paddingLeft: 20,
              paddingRight: 7,
              shadowColor: "#20094D",
              shadowOpacity: 0.08,
              shadowRadius: 18,
              shadowOffset: { width: 0, height: 8 },
              elevation: 8,
            }}
          >
            <TextInput
              placeholder="Ask Moni anything..."
              placeholderTextColor="rgba(16, 7, 53, 0.52)"
              style={{
                flex: 1,
                color: moniColors.ink,
                fontSize: 16,
                fontWeight: "700",
              }}
            />
            <TouchableOpacity
              activeOpacity={0.88}
              style={{
                width: 46,
                height: 46,
                borderRadius: 23,
                backgroundColor: moniColors.purple,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons name="paper-plane-outline" size={23} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
          <Text
            style={{
              color: "rgba(16, 7, 53, 0.48)",
              fontSize: 11,
              fontWeight: "700",
              textAlign: "center",
              marginTop: 12,
            }}
          >
            Moni can make mistakes. Please double check important info.
          </Text>
        </View>
      </SafeAreaView>
    </View>
  );
}
