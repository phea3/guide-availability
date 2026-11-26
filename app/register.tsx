import AppBackgroundImage from "@/components/app-background-image";
import { useRegister } from "@/hook/use-register";
import { useAuth } from "@clerk/expo";
import { useSignInWithApple } from "@clerk/expo/apple";
import { useSignInWithGoogle } from "@clerk/expo/google";
import { useHostedAuth } from "@clerk/expo/hosted-auth";
import { AntDesign, Ionicons } from "@expo/vector-icons";
import Constants from "expo-constants";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

export default function Register() {
  const { isLoaded, isSignedIn, getToken } = useAuth();

  const register = useRegister();

  // Native Google Sign-In
  const { startGoogleAuthenticationFlow } = useSignInWithGoogle();

  // Expo Go browser/hosted authentication
  const { startHostedAuth } = useHostedAuth();

  // Apple native authentication
  const { startAppleAuthenticationFlow } = useSignInWithApple();

  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState<"Guide" | "Agency">("Guide");
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);

  /**
   * Expo Go does not contain Clerk's native Google Sign-In module.
   *
   * Expo Go:
   *   -> Hosted/browser OAuth
   *
   * Development build:
   *   -> Native Google Sign-In
   */
  const isExpoGo = Constants.appOwnership === "expo";

  useEffect(() => {
    if (isLoaded && isSignedIn && !isRegistering) {
      router.replace("/home");
    }
  }, [isLoaded, isSignedIn, isRegistering]);

  /**
   * Register the authenticated Clerk user with your backend.
   */
  const registerUser = async () => {
    const token = await getToken({
      skipCache: true,
    });

    if (!token) {
      throw new Error("Unable to get authentication token.");
    }

    await register.mutateAsync({
      data: {
        // fullName: fullName.trim(),
        role,
      },
      token,
    });
  };

  /**
   * Google registration
   *
   * Expo Go:
   *   Uses Clerk Hosted Auth / browser.
   *
   * Development build:
   *   Uses native Google Sign-In.
   */
  const handleGoogleRegister = async () => {
    if (!isLoaded) return;

    setIsRegistering(true);
    setError("");
    setIsPending(true);

    try {
      if (isExpoGo) {
        /**
         * Expo Go cannot use:
         *
         * startGoogleAuthenticationFlow()
         *
         * because ClerkGoogleSignIn is a native module.
         *
         * Hosted auth opens Google in the browser and
         * redirects back into the Expo app.
         */
        await startHostedAuth();

        /**
         * Hosted authentication handles the session.
         *
         * Wait a little for Clerk to update the session,
         * then retrieve the token.
         */
        let token: string | null = null;

        for (let attempt = 0; attempt < 5; attempt++) {
          await new Promise((resolve) => setTimeout(resolve, 500));

          token = await getToken({
            skipCache: true,
          });

          if (token) break;
        }

        if (!token) {
          throw new Error(
            "Authentication succeeded, but no Clerk session token was available.",
          );
        }

        await registerUser();

        setIsRegistering(false);
        router.replace("/home");

        return;
      }

      /**
       * Development build / native app
       */
      const { createdSessionId, setActive } =
        await startGoogleAuthenticationFlow({
          unsafeMetadata: {
            // fullName: fullName.trim(),
            role,
          },
        });

      if (!createdSessionId || !setActive) {
        throw new Error("Google authentication did not create a session.");
      }

      await setActive({
        session: createdSessionId,
      });

      await registerUser();

      setIsRegistering(false);
      router.replace("/home");
    } catch (err: any) {
      setIsRegistering(false);

      if (
        err?.code === "SIGN_IN_CANCELLED" ||
        err?.code === "-5" ||
        err?.code === "ERR_REQUEST_CANCELED"
      ) {
        return;
      }

      console.error("Google authentication error:", err);

      setError(err?.message || "Google registration failed. Please try again.");
    } finally {
      setIsPending(false);
    }
  };

  /**
   * Apple registration
   *
   * Apple is only available on iOS.
   * This remains native, so use a development build for it.
   */
  const handleAppleRegister = async () => {
    if (!isLoaded) return;

    setIsRegistering(true);
    setError("");
    setIsPending(true);

    try {
      const { createdSessionId, setActive } =
        await startAppleAuthenticationFlow({
          unsafeMetadata: {
            // fullName: fullName.trim(),
            role,
          },
        });

      if (!createdSessionId || !setActive) {
        throw new Error("Apple authentication did not create a session.");
      }

      await setActive({
        session: createdSessionId,
      });

      // await registerUser();

      setIsRegistering(false);
      router.replace("/home");
    } catch (err: any) {
      setIsRegistering(false);

      if (err?.code === "ERR_REQUEST_CANCELED") {
        return;
      }

      console.error("Apple authentication error:", err);

      setError(err?.message || "Apple registration failed. Please try again.");
    } finally {
      setIsPending(false);
    }
  };

  if (!isLoaded) {
    return null;
  }

  return (
    <AppBackgroundImage
      source={require("../assets/images/auth-background.png")}
      resizeMode="cover"
      className="flex-1"
    >
      {/* Background overlay */}
      <View className="absolute inset-0 bg-white/50" />

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerClassName="flex-grow justify-center px-6 py-10"
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Logo */}
          <View className="items-center mb-8">
            <Image
              source={require("../assets/images/trimmed-image.png")}
              resizeMode="contain"
              className="w-48 h-14"
            />

            <Text className="text-gray-500 mt-3 text-sm">
              Discover. Connect. Explore.
            </Text>
          </View>

          {/* Glass Card */}
          <View className="bg-white/65 border border-white/90 rounded-[28px] p-6">
            {/* Heading */}
            <Text className="text-3xl font-extrabold text-gray-900">
              Create Account
            </Text>

            <Text className="text-gray-500 mt-2 mb-7">
              Join our community and start your journey.
            </Text>

            {/* Role Selection */}
            <Text className="text-sm font-bold text-gray-700 mb-3">
              I want to join as
            </Text>

            <View className="flex-row gap-3 mb-6">
              {(["Guide", "Agency"] as const).map((item) => {
                const selected = role === item;

                return (
                  <Pressable
                    key={item}
                    onPress={() => setRole(item)}
                    disabled={isPending}
                    className={`flex-1 rounded-2xl p-4 border ${
                      selected
                        ? "bg-[#C9A849]/15 border-[#C9A849]"
                        : "bg-white/60 border-gray-200"
                    }`}
                  >
                    <Text
                      className={`text-center font-bold ${
                        selected ? "text-[#A88732]" : "text-gray-600"
                      }`}
                    >
                      {item}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {/* Error */}
            {!!error && (
              <View className="bg-red-50 border border-red-100 rounded-xl p-3 mb-4">
                <Text className="text-red-500 text-sm">{error}</Text>
              </View>
            )}

            {/* Google */}
            <Pressable
              onPress={handleGoogleRegister}
              disabled={isPending}
              className={`bg-white border border-gray-200 rounded-2xl py-4 flex-row items-center justify-center ${
                isPending ? "opacity-50" : ""
              }`}
            >
              <AntDesign name="google" size={20} color="#DB4437" />
              <Text className="text-gray-800 font-semibold ml-2">
                Continue with Google
              </Text>
            </Pressable>

            {/* Divider */}
            <View className="flex-row items-center my-6">
              <View className="flex-1 h-px bg-gray-200" />
              <Text className="mx-4 text-xs font-semibold text-gray-400">
                OR CONTINUE WITH
              </Text>
              <View className="flex-1 h-px bg-gray-200" />
            </View>

            {/* Apple */}
            {Platform.OS === "ios" && (
              <Pressable
                onPress={handleAppleRegister}
                disabled={isPending}
                className={`bg-black rounded-2xl py-4 flex-row items-center justify-center ${
                  isPending ? "opacity-50" : ""
                }`}
              >
                <Ionicons name="logo-apple" size={22} color="white" />
                <Text className="text-white font-semibold ml-2">
                  Continue with Apple
                </Text>
              </Pressable>
            )}

            {/* Loading */}
            {isPending && (
              <Text className="text-center text-gray-500 text-xs mt-4">
                Please wait...
              </Text>
            )}

            <View nativeID="clerk-captcha" />
          </View>

          {/* Footer */}
          <Text className="text-center text-gray-400 text-xs mt-7">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </AppBackgroundImage>
  );
}
