import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useAppSettings } from "@/components/app-settings";
import { CircleButton, MiniMascot, moniColors } from "@/components/moni-ui";

const avatarOptions = [
  { id: "moni", label: "Moni", color: "#BCAEFF" },
  { id: "logo", label: "Logo", color: "#25106A" },
  { id: "initials", label: "AR", color: "#FF7921" },
];

const alertOptions = [
  { label: "Cash flow warnings", key: "cash" },
  { label: "Weekly insight digest", key: "digest" },
  { label: "Large expense alerts", key: "expense" },
];

export default function AccountSettingsScreen() {
  const { businessName, email, name, role, setBusinessName, setEmail, setName, setRole } =
    useAppSettings();
  const [avatar, setAvatar] = useState("moni");
  const [cashAlerts, setCashAlerts] = useState(true);
  const [digestAlerts, setDigestAlerts] = useState(true);
  const [expenseAlerts, setExpenseAlerts] = useState(false);

  const switches: Record<string, [boolean, (value: boolean) => void]> = {
    cash: [cashAlerts, setCashAlerts],
    digest: [digestAlerts, setDigestAlerts],
    expense: [expenseAlerts, setExpenseAlerts],
  };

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
              marginBottom: 26,
            }}
          >
            <CircleButton icon="chevron-back" onPress={() => router.back()} />
            <Text style={{ color: moniColors.ink, fontSize: 16, fontWeight: "900" }}>
              Account
            </Text>
            <CircleButton
              icon="checkmark"
              onPress={() => Alert.alert("Saved", "Your settings have been saved locally.")}
            />
          </View>

          <Text
            style={{
              color: moniColors.ink,
              fontSize: 30,
              lineHeight: 36,
              fontWeight: "900",
              letterSpacing: 0,
            }}
          >
            Account settings
          </Text>
          <Text
            style={{
              color: moniColors.muted,
              fontSize: 16,
              lineHeight: 23,
              fontWeight: "700",
              marginTop: 8,
              marginBottom: 22,
            }}
          >
            Manage your profile, business details, alerts, and how Moni appears in your workspace.
          </Text>

          <SettingsCard>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <AvatarPreview avatar={avatar} />
              <View style={{ flex: 1, marginLeft: 16 }}>
                <Text style={styles.sectionTitle}>Profile image</Text>
                <Text style={styles.helperText}>Use Moni, your logo, or initials across the app.</Text>
              </View>
            </View>
            <View style={{ flexDirection: "row", gap: 10, marginTop: 18 }}>
              {avatarOptions.map((option) => (
                <TouchableOpacity
                  activeOpacity={0.84}
                  key={option.id}
                  onPress={() => setAvatar(option.id)}
                  style={{
                    flex: 1,
                    minHeight: 50,
                    borderRadius: 18,
                    backgroundColor: avatar === option.id ? moniColors.purple : moniColors.softLavender,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text
                    style={{
                      color: avatar === option.id ? "#FFFFFF" : moniColors.ink,
                      fontSize: 13,
                      fontWeight: "900",
                    }}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity
              activeOpacity={0.82}
              onPress={() =>
                Alert.alert(
                  "Upload logo",
                  "Logo upload needs a native file picker. The visual settings are ready for it.",
                )
              }
              style={styles.secondaryButton}
            >
              <Ionicons name="image-outline" size={20} color={moniColors.purple} />
              <Text style={styles.secondaryButtonText}>Upload custom logo</Text>
            </TouchableOpacity>
          </SettingsCard>

          <SettingsCard>
            <Text style={styles.sectionTitle}>Personal details</Text>
            <Field label="Name" onChangeText={setName} value={name} />
            <Field label="Email" keyboardType="email-address" onChangeText={setEmail} value={email} />
            <Field label="Role" onChangeText={setRole} value={role} />
          </SettingsCard>

          <SettingsCard>
            <Text style={styles.sectionTitle}>Business profile</Text>
            <Field label="Business name" onChangeText={setBusinessName} value={businessName} />
            <Field label="Industry" defaultValue="Creative services" />
            <View style={{ flexDirection: "row", gap: 10 }}>
              <View style={{ flex: 1 }}>
                <Field label="Currency" defaultValue="USD" />
              </View>
              <View style={{ flex: 1 }}>
                <Field label="Tax region" defaultValue="US" />
              </View>
            </View>
          </SettingsCard>

          <SettingsCard>
            <Text style={styles.sectionTitle}>Notifications</Text>
            {alertOptions.map((option) => {
              const [enabled, setEnabled] = switches[option.key];

              return (
                <View
                  key={option.key}
                  style={{
                    minHeight: 54,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderBottomWidth: option.key === "expense" ? 0 : 1,
                    borderBottomColor: "rgba(16, 7, 53, 0.08)",
                  }}
                >
                  <Text style={{ color: moniColors.ink, fontSize: 15, fontWeight: "800" }}>
                    {option.label}
                  </Text>
                  <Switch
                    onValueChange={setEnabled}
                    value={enabled}
                    trackColor={{ false: "#DED7F2", true: "#BFB2FF" }}
                    thumbColor={enabled ? moniColors.purple : "#FFFFFF"}
                  />
                </View>
              );
            })}
          </SettingsCard>

          <SettingsCard>
            <Text style={styles.sectionTitle}>Connected data</Text>
            <ConnectionRow label="Bank account" value="Connected" icon="card-outline" positive />
            <ConnectionRow label="Accounting" value="QuickBooks" icon="receipt-outline" positive />
            <ConnectionRow label="Invoices" value="Not connected" icon="document-text-outline" />
          </SettingsCard>

          <SettingsCard>
            <Text style={styles.sectionTitle}>Security</Text>
            <ActionRow label="Change password" icon="lock-closed-outline" />
            <ActionRow label="Two-factor authentication" icon="shield-checkmark-outline" value="Off" />
            <ActionRow label="Export my data" icon="download-outline" />
            <TouchableOpacity activeOpacity={0.82} style={styles.dangerRow}>
              <Ionicons name="log-out-outline" size={21} color="#C63E3E" />
              <Text style={{ color: "#C63E3E", fontSize: 15, fontWeight: "900", marginLeft: 12 }}>
                Log out
              </Text>
            </TouchableOpacity>
          </SettingsCard>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function AvatarPreview({ avatar }: { avatar: string }) {
  if (avatar === "logo") {
    return (
      <View style={styles.avatarFrame}>
        <View
          style={{
            width: 58,
            height: 58,
            borderRadius: 18,
            backgroundColor: "#25106A",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text style={{ color: "#FFFFFF", fontSize: 22, fontWeight: "900" }}>M</Text>
        </View>
      </View>
    );
  }

  if (avatar === "initials") {
    return (
      <View style={[styles.avatarFrame, { backgroundColor: "#FFE0CB" }]}>
        <Text style={{ color: moniColors.orange, fontSize: 24, fontWeight: "900" }}>AR</Text>
      </View>
    );
  }

  return (
    <View style={styles.avatarFrame}>
      <MiniMascot scale={0.34} />
    </View>
  );
}

function SettingsCard({ children }: { children: React.ReactNode }) {
  return (
    <View
      style={{
        borderRadius: 24,
        backgroundColor: "#FFFFFF",
        padding: 18,
        marginBottom: 14,
        shadowColor: "#20094D",
        shadowOpacity: 0.06,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 8 },
        elevation: 5,
      }}
    >
      {children}
    </View>
  );
}

function Field({
  defaultValue,
  keyboardType,
  label,
  onChangeText,
  value,
}: {
  defaultValue?: string;
  keyboardType?: "default" | "email-address";
  label: string;
  onChangeText?: (value: string) => void;
  value?: string;
}) {
  return (
    <View style={{ marginTop: 14 }}>
      <Text style={{ color: moniColors.muted, fontSize: 12, fontWeight: "900", marginBottom: 8 }}>
        {label}
      </Text>
      <TextInput
        autoCapitalize="none"
        defaultValue={defaultValue}
        keyboardType={keyboardType}
        onChange={(event) => onChangeText?.(event.nativeEvent.text)}
        onChangeText={onChangeText}
        value={value}
        style={{
          minHeight: 48,
          borderRadius: 16,
          backgroundColor: moniColors.lavender,
          color: moniColors.ink,
          fontSize: 15,
          fontWeight: "800",
          paddingHorizontal: 14,
        }}
      />
    </View>
  );
}

function ConnectionRow({
  icon,
  label,
  positive = false,
  value,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  positive?: boolean;
  value: string;
}) {
  return (
    <View style={styles.row}>
      <View style={styles.rowIcon}>
        <Ionicons name={icon} size={21} color={moniColors.purple} />
      </View>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={{ color: positive ? moniColors.green : moniColors.faint, fontSize: 13, fontWeight: "900" }}>
        {value}
      </Text>
    </View>
  );
}

function ActionRow({
  icon,
  label,
  value,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value?: string;
}) {
  return (
    <TouchableOpacity activeOpacity={0.82} style={styles.row}>
      <View style={styles.rowIcon}>
        <Ionicons name={icon} size={21} color={moniColors.purple} />
      </View>
      <Text style={styles.rowLabel}>{label}</Text>
      {value ? <Text style={styles.rowValue}>{value}</Text> : null}
      <Ionicons name="chevron-forward" size={19} color="rgba(16, 7, 53, 0.38)" />
    </TouchableOpacity>
  );
}

const styles = {
  avatarFrame: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: "#BCAEFF",
    alignItems: "center" as const,
    justifyContent: "center" as const,
    overflow: "hidden" as const,
  },
  dangerRow: {
    minHeight: 52,
    flexDirection: "row" as const,
    alignItems: "center" as const,
    borderTopWidth: 1,
    borderTopColor: "rgba(16, 7, 53, 0.08)",
    marginTop: 4,
  },
  helperText: {
    color: moniColors.muted,
    fontSize: 13,
    fontWeight: "700" as const,
    lineHeight: 19,
    marginTop: 4,
  },
  row: {
    minHeight: 56,
    flexDirection: "row" as const,
    alignItems: "center" as const,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(16, 7, 53, 0.08)",
  },
  rowIcon: {
    width: 38,
    height: 38,
    borderRadius: 14,
    backgroundColor: moniColors.softLavender,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    marginRight: 12,
  },
  rowLabel: {
    flex: 1,
    color: moniColors.ink,
    fontSize: 15,
    fontWeight: "800" as const,
  },
  rowValue: {
    color: moniColors.faint,
    fontSize: 13,
    fontWeight: "900" as const,
    marginRight: 8,
  },
  secondaryButton: {
    minHeight: 50,
    borderRadius: 18,
    backgroundColor: moniColors.lavender,
    flexDirection: "row" as const,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    marginTop: 12,
  },
  secondaryButtonText: {
    color: moniColors.purple,
    fontSize: 14,
    fontWeight: "900" as const,
    marginLeft: 8,
  },
  sectionTitle: {
    color: moniColors.ink,
    fontSize: 17,
    fontWeight: "900" as const,
  },
};
