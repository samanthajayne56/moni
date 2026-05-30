import { router, Tabs } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  Easing,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const onboardingSteps = [
  {
    title: "Your business finances. Under control.",
    subtitle: "AI financial advice and insights to help you grow with confidence.",
    button: "Get started",
  },
  {
    title: "Meet your AI financial advisor.",
    subtitle: "Ask Moni what you can afford, what changed, and what to do next.",
    button: "Continue",
  },
  {
    title: "See tomorrow's cash flow today.",
    subtitle: "Forecast income, expenses, tax, and runway before problems happen.",
    button: "Continue",
  },
  {
    title: "Make smarter money decisions.",
    subtitle: "Get clear recommendations before hiring, spending, saving, or scaling.",
    button: "Create account",
  },
];

const setupSteps = [
  {
    title: "Create your account",
    subtitle: "Add an email and password to create a secure Moni preview account.",
    button: "Create account",
  },
  {
    title: "Business details",
    subtitle: "Tell Moni who you are building for so your dashboard feels useful from day one.",
    button: "Continue",
  },
  {
    title: "Financial goals",
    subtitle: "Choose the outcomes you want Moni to prioritize when building your dashboard.",
    button: "Generate dashboard",
  },
  {
    title: "Generating your dashboard",
    subtitle: "Moni is preparing a calm financial workspace using your account and business details.",
    button: "Go to dashboard",
  },
];

const professionOptions = [
  "Creative services",
  "Retail",
  "Consulting",
  "Technology",
  "Hospitality",
  "Healthcare",
  "Construction",
  "Real estate",
  "Education",
  "Fitness",
  "Beauty",
  "Legal",
  "Accounting",
  "Marketing",
  "Manufacturing",
  "Transport",
  "E-commerce",
  "Non-profit",
  "Other",
];

const goalOptions = [
  "Improve cash flow",
  "Plan runway",
  "Prepare for hiring",
  "Reduce expenses",
  "Save for tax",
  "Increase profit",
  "Manage invoices",
  "Forecast growth",
  "Control spending",
];

export default function HomeScreen() {
  const [currentStep, setCurrentStep] = useState(0);
  const [setupStep, setSetupStep] = useState(0);
  const [isSetupFlow, setIsSetupFlow] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("Creative services");
  const [customProfession, setCustomProfession] = useState("");
  const [selectedGoals, setSelectedGoals] = useState([goalOptions[0]]);
  const [dashboardReady, setDashboardReady] = useState(false);
  const loadingSpin = useRef(new Animated.Value(0)).current;

  const step = isSetupFlow ? setupSteps[setupStep] : onboardingSteps[currentStep];
  const isFirstStep = !isSetupFlow && currentStep === 0;
  const canGoBack = isSetupFlow || currentStep > 0;
  const totalSteps = onboardingSteps.length + setupSteps.length;
  const progressStep = isSetupFlow ? onboardingSteps.length + setupStep : currentStep;
  const isFinalStep = isSetupFlow && setupStep === setupSteps.length - 1;
  const isAccountStep = isSetupFlow && setupStep === 0;
  const isAccountReady = email.trim().includes("@") && password.length >= 6;
  const isPrimaryDisabled = isAccountStep && !isAccountReady;
  const isGeneratingDashboard = isSetupFlow && setupStep === 3 && !dashboardReady;
  const loadingRotation = loadingSpin.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  useEffect(() => {
    if (!isSetupFlow || setupStep !== 3) {
      setDashboardReady(false);
      loadingSpin.stopAnimation();
      loadingSpin.setValue(0);
      return;
    }

    setDashboardReady(false);
    loadingSpin.setValue(0);

    const animation = Animated.loop(
      Animated.timing(loadingSpin, {
        toValue: 1,
        duration: 950,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    const timer = setTimeout(() => {
      setDashboardReady(true);
      animation.stop();
    }, 2600);

    animation.start();

    return () => {
      clearTimeout(timer);
      animation.stop();
    };
  }, [isSetupFlow, loadingSpin, setupStep]);

  const handlePrimaryAction = () => {
    if (isPrimaryDisabled) {
      Alert.alert("Create account", "Enter an email and a password with at least 6 characters.");
      return;
    }

    if (isFinalStep) {
      router.push("/dashboard");
      return;
    }

    if (!isSetupFlow && currentStep === onboardingSteps.length - 1) {
      setIsSetupFlow(true);
      setSetupStep(0);
      return;
    }

    if (isSetupFlow) {
      setSetupStep((previousStep) => previousStep + 1);
      return;
    }

    setCurrentStep((previousStep) => previousStep + 1);
  };

  const toggleGoal = (goal: string) => {
    setSelectedGoals((currentGoals) => {
      if (currentGoals.includes(goal)) {
        return currentGoals.length === 1
          ? currentGoals
          : currentGoals.filter((currentGoal) => currentGoal !== goal);
      }

      return [...currentGoals, goal];
    });
  };

  const handleBackAction = () => {
    if (isSetupFlow && setupStep === 0) {
      setIsSetupFlow(false);
      setCurrentStep(onboardingSteps.length - 1);
      return;
    }

    if (isSetupFlow) {
      setSetupStep((previousStep) => previousStep - 1);
      return;
    }

    setCurrentStep((previousStep) => previousStep - 1);
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#25106A",
        overflow: "hidden",
      }}
    >
      <Tabs.Screen
        options={{
          tabBarStyle: { display: "none" },
        }}
      />
      <StatusBar barStyle="light-content" />

      <View
        style={{
          position: "absolute",
          top: -120,
          left: -90,
          width: 360,
          height: 360,
          borderRadius: 180,
          backgroundColor: "rgba(72, 38, 171, 0.76)",
        }}
      />
      <View
        style={{
          position: "absolute",
          top: -40,
          right: -150,
          width: 370,
          height: 370,
          borderRadius: 185,
          backgroundColor: "rgba(37, 16, 106, 0.62)",
        }}
      />
      <View
        style={{
          position: "absolute",
          bottom: -210,
          left: -120,
          width: 520,
          height: 520,
          borderRadius: 260,
          backgroundColor: "rgba(19, 8, 68, 0.64)",
        }}
      />
      <View
        style={{
          position: "absolute",
          bottom: 28,
          right: -130,
          width: 300,
          height: 300,
          borderRadius: 150,
          backgroundColor: "rgba(91, 45, 206, 0.28)",
        }}
      />

      <View
        style={{
          position: "absolute",
          top: 116,
          left: 36,
          width: 12,
          height: 12,
          borderRadius: 6,
          backgroundColor: "#B45F2C",
        }}
      />
      <View
        style={{
          position: "absolute",
          top: 119,
          left: 46,
          width: 70,
          height: 1,
          backgroundColor: "rgba(255, 126, 43, 0.24)",
          transform: [{ rotate: "3deg" }],
        }}
      />
      <View
        style={{
          position: "absolute",
          top: 92,
          right: 112,
          width: 26,
          height: 26,
          borderRadius: 8,
          borderWidth: 3,
          borderColor: "rgba(113, 67, 239, 0.95)",
          transform: [{ rotate: "-15deg" }],
        }}
      />
      <View
        style={{
          position: "absolute",
          top: 140,
          right: -30,
          width: 170,
          height: 170,
          borderRadius: 85,
          borderWidth: 1,
          borderColor: "rgba(255, 123, 42, 0.38)",
        }}
      />
      <View
        style={{
          position: "absolute",
          top: 260,
          right: 50,
          width: 12,
          height: 12,
          borderRadius: 6,
          backgroundColor: "#B45F2C",
        }}
      />
      <View
        style={{
          position: "absolute",
          top: 256,
          right: -24,
          width: 96,
          height: 1,
          backgroundColor: "rgba(255, 123, 42, 0.28)",
          transform: [{ rotate: "32deg" }],
        }}
      />

      <SafeAreaView
        style={{
          flex: 1,
          paddingHorizontal: 30,
          paddingTop: 10,
          paddingBottom: 28,
        }}
      >
        <View
          style={{
            flex: 1,
          }}
        >
          {canGoBack ? (
            <TouchableOpacity
              activeOpacity={0.82}
              onPress={handleBackAction}
              style={{
                position: "absolute",
                top: isSetupFlow ? 8 : 12,
                left: 24,
                zIndex: 5,
                width: isSetupFlow ? 40 : 44,
                height: isSetupFlow ? 40 : 44,
                borderRadius: isSetupFlow ? 20 : 22,
                backgroundColor: "rgba(255, 255, 255, 0.10)",
                borderWidth: 1,
                borderColor: "rgba(255, 255, 255, 0.14)",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <View
                style={{
                  width: isSetupFlow ? 13 : 15,
                  height: isSetupFlow ? 13 : 15,
                  borderLeftWidth: 4,
                  borderBottomWidth: 4,
                  borderColor: "#FFFFFF",
                  transform: [{ rotate: "45deg" }],
                  marginLeft: 4,
                }}
              />
            </TouchableOpacity>
          ) : null}

          <View
            style={{
              alignItems: isSetupFlow ? "flex-start" : "center",
              marginTop: isSetupFlow ? 48 : 76,
              marginBottom: isFirstStep ? 58 : isSetupFlow ? 44 : 46,
              paddingLeft: isSetupFlow ? 78 : 0,
            }}
          >
            <Text
              style={{
                color: "#FFFFFF",
                fontSize: isSetupFlow ? 34 : 78,
                lineHeight: isSetupFlow ? 42 : 88,
                fontWeight: "900",
                letterSpacing: 0,
                textShadowColor: "rgba(13, 5, 45, 0.22)",
                textShadowOffset: { width: 0, height: isSetupFlow ? 4 : 10 },
                textShadowRadius: isSetupFlow ? 8 : 18,
              }}
            >
              Moni
            </Text>
            {!isSetupFlow ? (
              <View
                style={{
                  position: "absolute",
                  top: -2,
                  right: 72,
                  width: 23,
                  height: 23,
                  transform: [{ rotate: "45deg" }],
                }}
              >
                <View
                  style={{
                    position: "absolute",
                    top: 7,
                    left: 0,
                    width: 23,
                    height: 9,
                    borderRadius: 5,
                    backgroundColor: "#FF7A22",
                  }}
                />
                <View
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 7,
                    width: 9,
                    height: 23,
                    borderRadius: 5,
                    backgroundColor: "#FF7A22",
                  }}
                />
              </View>
            ) : null}
          </View>

          <View
            style={{
              marginLeft: isSetupFlow ? 0 : 18,
              maxWidth: isSetupFlow ? 340 : 318,
              alignSelf: isSetupFlow ? "center" : "auto",
              width: isSetupFlow ? "100%" : undefined,
            }}
          >
            {isFirstStep ? (
              <>
                <Text
                  style={{
                    color: "#FFFFFF",
                    fontSize: 31,
                    lineHeight: 38,
                    fontWeight: "800",
                    letterSpacing: 0,
                  }}
                >
                  Your business{"\n"}finances.
                </Text>
                <Text
                  style={{
                    color: "#FF7A22",
                    fontSize: 31,
                    lineHeight: 38,
                    fontWeight: "800",
                    letterSpacing: 0,
                  }}
                >
                  Under control.
                </Text>
              </>
            ) : (
              <Text
                style={{
                  color: "#FFFFFF",
                  fontSize: isSetupFlow ? 34 : 31,
                  lineHeight: isSetupFlow ? 40 : 38,
                  fontWeight: "800",
                  letterSpacing: 0,
                  maxWidth: isSetupFlow ? 340 : 314,
                  textAlign: isSetupFlow ? "center" : "left",
                }}
              >
                {step.title}
              </Text>
            )}
            <Text
              style={{
                color: "rgba(255, 255, 255, 0.88)",
                fontSize: 17,
                lineHeight: 25,
                fontWeight: "500",
                marginTop: isSetupFlow ? 14 : 18,
                maxWidth: isSetupFlow ? 330 : 302,
                textAlign: isSetupFlow ? "center" : "left",
              }}
            >
              {step.subtitle}
            </Text>

            {isSetupFlow ? (
              <View
                style={{
                  marginTop: 22,
                  width: "100%",
                  borderRadius: isAccountStep ? 24 : 28,
                  backgroundColor: isAccountStep ? "#FFFFFF" : "rgba(255, 255, 255, 0.10)",
                  borderWidth: 1,
                  borderColor: isAccountStep
                    ? "rgba(255, 255, 255, 0.72)"
                    : "rgba(255, 255, 255, 0.14)",
                  padding: isAccountStep ? 18 : 16,
                }}
              >
                {setupStep === 0 ? (
                  <View>
                    <Text
                      style={{
                        color: "#160A3F",
                        fontSize: 14,
                        fontWeight: "900",
                        marginBottom: 8,
                      }}
                    >
                      Email
                    </Text>
                    <TextInput
                      autoCapitalize="none"
                      autoCorrect={false}
                      keyboardType="email-address"
                      onChangeText={setEmail}
                      placeholder="Email address"
                      placeholderTextColor="rgba(22, 10, 63, 0.38)"
                      value={email}
                      style={{
                        color: "#160A3F",
                        fontSize: 15,
                        fontWeight: "800",
                        height: 50,
                        borderRadius: 16,
                        backgroundColor: "#F3F0FF",
                        paddingHorizontal: 16,
                        marginBottom: 14,
                      }}
                    />
                    <Text
                      style={{
                        color: "#160A3F",
                        fontSize: 14,
                        fontWeight: "900",
                        marginBottom: 8,
                      }}
                    >
                      Password
                    </Text>
                    <TextInput
                      autoCapitalize="none"
                      autoCorrect={false}
                      onChangeText={setPassword}
                      placeholder="Password"
                      placeholderTextColor="rgba(22, 10, 63, 0.38)"
                      secureTextEntry
                      value={password}
                      style={{
                        color: "#160A3F",
                        fontSize: 15,
                        fontWeight: "800",
                        height: 50,
                        borderRadius: 16,
                        backgroundColor: "#F3F0FF",
                        paddingHorizontal: 16,
                        marginBottom: 12,
                      }}
                    />
                    <Text
                      style={{
                        color: "rgba(22, 10, 63, 0.56)",
                        fontSize: 12,
                        lineHeight: 17,
                        fontWeight: "700",
                      }}
                    >
                      Use at least 6 characters. This is still a local preview only.
                    </Text>
                  </View>
                ) : null}

                {setupStep === 1 ? (
                  <View>
                    <TextInput
                      onChangeText={setBusinessName}
                      placeholder="Business name"
                      placeholderTextColor="rgba(255, 255, 255, 0.48)"
                      value={businessName}
                      style={{
                        color: "#FFFFFF",
                        fontSize: 15,
                        fontWeight: "700",
                        height: 46,
                        borderRadius: 18,
                        backgroundColor: "rgba(255, 255, 255, 0.09)",
                        paddingHorizontal: 14,
                        marginBottom: 10,
                      }}
                    />
                    <Text
                      style={{
                        color: "rgba(255, 255, 255, 0.72)",
                        fontSize: 13,
                        fontWeight: "800",
                        marginBottom: 10,
                      }}
                    >
                      Profession
                    </Text>
                    <ScrollView
                      showsVerticalScrollIndicator={false}
                      style={{
                        maxHeight: 190,
                      }}
                      contentContainerStyle={{
                        flexDirection: "row",
                        flexWrap: "wrap",
                        gap: 8,
                        paddingBottom: 2,
                      }}
                    >
                      {professionOptions.map((type) => {
                        const isSelected = type === businessType;

                        return (
                          <TouchableOpacity
                            key={type}
                            activeOpacity={0.82}
                            onPress={() => setBusinessType(type)}
                            style={{
                              borderRadius: 18,
                              backgroundColor: isSelected
                                ? "rgba(255, 122, 34, 0.24)"
                                : "rgba(255, 255, 255, 0.09)",
                              borderWidth: 1,
                              borderColor: isSelected
                                ? "rgba(255, 122, 34, 0.58)"
                                : "rgba(255, 255, 255, 0.08)",
                              paddingHorizontal: 12,
                              paddingVertical: 10,
                            }}
                          >
                            <Text
                              style={{
                                color: "#FFFFFF",
                                fontSize: 13,
                                fontWeight: "800",
                              }}
                            >
                              {type}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </ScrollView>
                    {businessType === "Other" ? (
                      <TextInput
                        onChangeText={setCustomProfession}
                        placeholder="Type your profession"
                        placeholderTextColor="rgba(255, 255, 255, 0.48)"
                        value={customProfession}
                        style={{
                          color: "#FFFFFF",
                          fontSize: 15,
                          fontWeight: "700",
                          height: 46,
                          borderRadius: 18,
                          backgroundColor: "rgba(255, 255, 255, 0.09)",
                          paddingHorizontal: 14,
                          marginTop: 10,
                        }}
                      />
                    ) : null}
                  </View>
                ) : null}

                {setupStep === 2 ? (
                  <View>
                    <ScrollView
                      showsVerticalScrollIndicator={false}
                      style={{
                        maxHeight: 238,
                      }}
                      contentContainerStyle={{
                        flexDirection: "row",
                        flexWrap: "wrap",
                        gap: 8,
                        paddingBottom: 2,
                      }}
                    >
                      {goalOptions.map((goal) => {
                        const isSelected = selectedGoals.includes(goal);

                        return (
                          <TouchableOpacity
                            key={goal}
                            activeOpacity={0.82}
                            onPress={() => toggleGoal(goal)}
                            style={{
                              borderRadius: 18,
                              backgroundColor: isSelected
                                ? "rgba(255, 122, 34, 0.24)"
                                : "rgba(255, 255, 255, 0.09)",
                              borderWidth: 1,
                              borderColor: isSelected
                                ? "rgba(255, 122, 34, 0.58)"
                                : "rgba(255, 255, 255, 0.08)",
                              paddingHorizontal: 12,
                              paddingVertical: 11,
                            }}
                          >
                            <Text
                              style={{
                                color: "#FFFFFF",
                                fontSize: 13,
                                fontWeight: "800",
                              }}
                            >
                              {goal}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </ScrollView>
                  </View>
                ) : null}

                {setupStep === 3 ? (
                  <View
                    style={{
                      alignItems: "center",
                      paddingVertical: 6,
                    }}
                  >
                    {dashboardReady ? (
                      <View
                        style={{
                          width: 68,
                          height: 68,
                          borderRadius: 34,
                          backgroundColor: "rgba(56, 217, 150, 0.18)",
                          borderWidth: 2,
                          borderColor: "rgba(56, 217, 150, 0.52)",
                          alignItems: "center",
                          justifyContent: "center",
                          marginBottom: 14,
                          shadowColor: "#38D996",
                          shadowOpacity: 0.28,
                          shadowRadius: 16,
                          shadowOffset: { width: 0, height: 8 },
                          transform: [{ scale: 1.04 }],
                        }}
                      >
                        <View
                          style={{
                            width: 29,
                            height: 16,
                            borderLeftWidth: 5,
                            borderBottomWidth: 5,
                            borderColor: "#38D996",
                            transform: [{ rotate: "-45deg" }],
                          }}
                        />
                      </View>
                    ) : (
                      <Animated.View
                        style={{
                          width: 64,
                          height: 64,
                          borderRadius: 32,
                          borderWidth: 5,
                          borderColor: "rgba(255, 122, 34, 0.24)",
                          borderTopColor: "#FF7A22",
                          marginBottom: 14,
                          transform: [{ rotate: loadingRotation }],
                        }}
                      />
                    )}
                    <Text
                      style={{
                        color: "#FFFFFF",
                        fontSize: 16,
                        lineHeight: 22,
                        textAlign: "center",
                        fontWeight: "700",
                      }}
                    >
                      Creating a dashboard for {businessName || "your business"} focused on{" "}
                      {selectedGoals.join(", ").toLowerCase()}.
                    </Text>
                    <Text
                      style={{
                        color: "rgba(255, 255, 255, 0.58)",
                        fontSize: 13,
                        lineHeight: 18,
                        textAlign: "center",
                        fontWeight: "700",
                        marginTop: 10,
                      }}
                    >
                      {dashboardReady
                        ? "Your dashboard preview is ready."
                        : "Analysing your business profile..."}
                    </Text>
                  </View>
                ) : null}
              </View>
            ) : null}
          </View>

          {!isSetupFlow ? (
            <View
              style={{
                position: "absolute",
                left: -44,
                right: -44,
                bottom: 186,
                height: 218,
              }}
            >
            <View
              style={{
                position: "absolute",
                bottom: -42,
                left: -50,
                width: 165,
                height: 155,
                borderTopLeftRadius: 90,
                borderTopRightRadius: 20,
                backgroundColor: "rgba(81, 53, 196, 0.58)",
                transform: [{ rotate: "-30deg" }],
              }}
            />
            <View
              style={{
                position: "absolute",
                bottom: -18,
                left: -14,
                width: 116,
                height: 168,
                borderTopLeftRadius: 80,
                borderTopRightRadius: 28,
                backgroundColor: "rgba(91, 59, 216, 0.76)",
                transform: [{ rotate: "-42deg" }],
              }}
            />
            <View
              style={{
                position: "absolute",
                bottom: -20,
                right: 3,
                width: 106,
                height: 158,
                borderTopLeftRadius: 30,
                borderTopRightRadius: 80,
                backgroundColor: "rgba(80, 48, 192, 0.76)",
                transform: [{ rotate: "34deg" }],
              }}
            />
            <View
              style={{
                position: "absolute",
                bottom: -40,
                right: -38,
                width: 148,
                height: 158,
                borderTopLeftRadius: 20,
                borderTopRightRadius: 90,
                backgroundColor: "rgba(60, 38, 159, 0.62)",
                transform: [{ rotate: "29deg" }],
              }}
            />

            <View
              style={{
                position: "absolute",
                bottom: 0,
                left: isFirstStep ? 82 : 104,
                width: isFirstStep ? 196 : 166,
                height: isFirstStep ? 188 : 160,
                borderTopLeftRadius: isFirstStep ? 98 : 83,
                borderTopRightRadius: isFirstStep ? 98 : 83,
                borderBottomLeftRadius: 28,
                borderBottomRightRadius: 28,
                backgroundColor: "#7F5BFF",
                overflow: "hidden",
                shadowColor: "#09031E",
                shadowOpacity: 0.36,
                shadowRadius: 28,
                shadowOffset: { width: 0, height: 22 },
                elevation: 18,
              }}
            >
              <View
                style={{
                  position: "absolute",
                  top: 18,
                  left: 24,
                  width: 94,
                  height: 68,
                  borderRadius: 48,
                  backgroundColor: "rgba(255, 255, 255, 0.14)",
                }}
              />
              <View
                style={{
                  position: "absolute",
                  top: 26,
                  left: 34,
                  width: 40,
                  height: 24,
                  borderRadius: 18,
                  backgroundColor: "rgba(255, 255, 255, 0.18)",
                  transform: [{ rotate: "-28deg" }],
                }}
              />
              <View
                style={{
                  position: "absolute",
                  top: isFirstStep ? 72 : 62,
                  left: isFirstStep ? 62 : 52,
                  width: 13,
                  height: 22,
                  borderRadius: 8,
                  backgroundColor: "#0F0636",
                }}
              />
              <View
                style={{
                  position: "absolute",
                  top: isFirstStep ? 72 : 62,
                  right: isFirstStep ? 42 : 38,
                  width: 13,
                  height: 22,
                  borderRadius: 8,
                  backgroundColor: "#0F0636",
                }}
              />
              <View
                style={{
                  position: "absolute",
                  top: isFirstStep ? 103 : 90,
                  left: isFirstStep ? 82 : 68,
                  width: 38,
                  height: 26,
                  borderBottomLeftRadius: 19,
                  borderBottomRightRadius: 19,
                  borderTopLeftRadius: 6,
                  borderTopRightRadius: 6,
                  backgroundColor: "#0F0636",
                }}
              />
              <View
                style={{
                  position: "absolute",
                  top: isFirstStep ? 105 : 92,
                  left: isFirstStep ? 96 : 82,
                  width: 12,
                  height: 9,
                  borderBottomLeftRadius: 8,
                  borderBottomRightRadius: 8,
                  backgroundColor: "#FFFFFF",
                }}
              />
            </View>

            <View
              style={{
                position: "absolute",
                bottom: isFirstStep ? 84 : 74,
                right: isFirstStep ? 78 : 92,
                width: isFirstStep ? 48 : 42,
                height: isFirstStep ? 88 : 74,
                borderRadius: 26,
                backgroundColor: "#7F5BFF",
                transform: [{ rotate: "22deg" }],
              }}
            />
            {!isFirstStep ? (
              <View
                style={{
                  position: "absolute",
                  bottom: 96,
                  left: 54,
                  width: 92,
                  height: 70,
                  borderRadius: 24,
                  backgroundColor: "rgba(255, 255, 255, 0.10)",
                  borderWidth: 1,
                  borderColor: "rgba(255, 255, 255, 0.13)",
                  paddingHorizontal: 13,
                  paddingVertical: 12,
                  justifyContent: "space-between",
                }}
              >
                <View
                  style={{
                    width: 34,
                    height: 7,
                    borderRadius: 4,
                    backgroundColor: "rgba(255, 255, 255, 0.60)",
                  }}
                />
                <View
                  style={{
                    width: 66,
                    height: 10,
                    borderRadius: 5,
                    backgroundColor: progressStep === 2 ? "#38D996" : "#FF7A22",
                  }}
                />
                <View
                  style={{
                    width: 48,
                    height: 7,
                    borderRadius: 4,
                    backgroundColor: "rgba(255, 255, 255, 0.24)",
                  }}
                />
              </View>
            ) : null}

            <View
              style={{
                position: "absolute",
                bottom: -30,
                left: 0,
                right: 0,
                height: 84,
                borderTopLeftRadius: 150,
                borderTopRightRadius: 150,
                backgroundColor: "#1F0B60",
              }}
            />
            <View
              style={{
                position: "absolute",
                bottom: -54,
                left: -40,
                right: -40,
                height: 102,
                borderTopLeftRadius: 170,
                borderTopRightRadius: 170,
                backgroundColor: "#18064C",
              }}
            />
            </View>
          ) : (
            <View
              style={{
                position: "absolute",
                right: 8,
                bottom: 178,
                width: 86,
                height: 86,
                borderRadius: 43,
                backgroundColor: "rgba(127, 91, 255, 0.30)",
                alignItems: "center",
                justifyContent: "center",
                borderWidth: 1,
                borderColor: "rgba(255, 255, 255, 0.12)",
              }}
            >
              <View
                style={{
                  width: 56,
                  height: 56,
                  borderTopLeftRadius: 28,
                  borderTopRightRadius: 28,
                  borderBottomLeftRadius: 12,
                  borderBottomRightRadius: 12,
                  backgroundColor: "#7F5BFF",
                  overflow: "hidden",
                }}
              >
                <View
                  style={{
                    position: "absolute",
                    top: 10,
                    left: 10,
                    width: 24,
                    height: 18,
                    borderRadius: 12,
                    backgroundColor: "rgba(255, 255, 255, 0.14)",
                  }}
                />
                <View
                  style={{
                    position: "absolute",
                    top: 28,
                    left: 18,
                    width: 6,
                    height: 11,
                    borderRadius: 4,
                    backgroundColor: "#0F0636",
                  }}
                />
                <View
                  style={{
                    position: "absolute",
                    top: 28,
                    right: 14,
                    width: 6,
                    height: 11,
                    borderRadius: 4,
                    backgroundColor: "#0F0636",
                  }}
                />
              </View>
            </View>
          )}

          <View
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: isSetupFlow ? 20 : 0,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
                gap: 9,
                marginBottom: 27,
              }}
            >
              {Array.from({ length: totalSteps }).map((_, index) => (
                <View
                  key={`progress-${index}`}
                  style={{
                    width: index === progressStep ? 22 : 9,
                    height: 9,
                    borderRadius: 5,
                    backgroundColor:
                      index === progressStep ? "#FF7A22" : "rgba(118, 92, 232, 0.82)",
                  }}
                />
              ))}
            </View>

            {!isGeneratingDashboard ? (
              <TouchableOpacity
                activeOpacity={0.88}
                onPress={handlePrimaryAction}
                style={{
                  height: 64,
                  borderRadius: 32,
                  backgroundColor: isPrimaryDisabled ? "rgba(255, 121, 33, 0.42)" : "#FF7921",
                  alignItems: "center",
                  justifyContent: "center",
                  shadowColor: "#FF7921",
                  shadowOpacity: isPrimaryDisabled ? 0.12 : 0.42,
                  shadowRadius: 18,
                  shadowOffset: { width: 0, height: 12 },
                  elevation: 12,
                }}
              >
                <Text
                  style={{
                    color: isPrimaryDisabled ? "rgba(255, 255, 255, 0.62)" : "#FFFFFF",
                    fontSize: 19,
                    fontWeight: "800",
                    letterSpacing: 0,
                  }}
                >
                  {step.button}  →
                </Text>
              </TouchableOpacity>
            ) : (
              <View
                style={{
                  height: 64,
                }}
              />
            )}

            <View
              style={{
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
                marginTop: 28,
              }}
            >
              <Text
                style={{
                  color: "rgba(255, 255, 255, 0.86)",
                  fontSize: 15,
                  fontWeight: "600",
                }}
              >
                Already have an account?{" "}
              </Text>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => Alert.alert("Log in", "Login flow coming soon.")}
              >
                <Text
                  style={{
                    color: "#FF8A2F",
                    fontSize: 15,
                    fontWeight: "800",
                  }}
                >
                  Log in
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}
