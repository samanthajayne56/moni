import { createContext, ReactNode, useContext, useMemo, useState } from "react";

type AppSettings = {
  businessName: string;
  email: string;
  name: string;
  role: string;
  setBusinessName: (value: string) => void;
  setEmail: (value: string) => void;
  setName: (value: string) => void;
  setRole: (value: string) => void;
};

const AppSettingsContext = createContext<AppSettings | null>(null);

export function AppSettingsProvider({ children }: { children: ReactNode }) {
  const [name, setName] = useState("Alex Rivera");
  const [email, setEmail] = useState("alex@monistudio.com");
  const [role, setRole] = useState("Owner");
  const [businessName, setBusinessName] = useState("Moni Studio");

  const value = useMemo(
    () => ({
      businessName,
      email,
      name,
      role,
      setBusinessName,
      setEmail,
      setName,
      setRole,
    }),
    [businessName, email, name, role],
  );

  return <AppSettingsContext.Provider value={value}>{children}</AppSettingsContext.Provider>;
}

export function useAppSettings() {
  const settings = useContext(AppSettingsContext);

  if (!settings) {
    throw new Error("useAppSettings must be used inside AppSettingsProvider");
  }

  return settings;
}

export function getGreeting(date = new Date()) {
  const hour = date.getHours();

  if (hour >= 5 && hour < 12) {
    return "Good morning";
  }

  if (hour >= 12 && hour < 17) {
    return "Good afternoon";
  }

  if (hour >= 17 && hour < 22) {
    return "Good evening";
  }

  return "Good night";
}

export function getFirstName(name: string) {
  return name.trim().split(/\s+/)[0] || "there";
}
