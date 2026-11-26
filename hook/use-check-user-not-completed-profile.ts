import { useAuth } from "@clerk/expo";
import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import { Alert } from "react-native";
import { useGetUserById } from "./use-user-id";

export default function useCheckUserNotCompletedProfile() {
  const { userId } = useAuth();
  const router = useRouter();

  const { data: user } = useGetUserById(userId || "");

  const alertShown = useRef(false);

  useEffect(() => {
    if (!user || user.isCompletedProfile || alertShown.current) {
      return;
    }

    alertShown.current = true;

    Alert.alert(
      "Complete your profile",
      "Please complete your profile to access this feature.",
      [
        {
          text: "Go to Profile",
          onPress: () => {
            router.push("/profile");
          },
        },
        {
          text: "Cancel",
          style: "cancel",
        },
      ],
      { cancelable: true },
    );
  }, [user, router]);
}
