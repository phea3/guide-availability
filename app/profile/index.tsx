import AppBackgroundImage from "@/components/app-background-image";
import { GlassBubbles } from "@/components/app-bubble-card";
import AppIcon from "@/components/app-icon";
import AuthenticationModal from "@/components/authentication";
import { useProfileDetail } from "@/hook/use-profile-detail";
import { useGetUserById } from "@/hook/use-user-id";
import { useAuth } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import { Link, router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Image,
  Modal,
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import Toast from "react-native-toast-message";

export default function ProfilePage() {
  const { userId, signOut } = useAuth();

  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    username: "",
    email: "",
    phoneNumber: "",
    telegramLink: "",
    description: "",
    status: "",
    role: "",
  });

  const [editing, setEditing] = useState<string | null>(null);

  const { data: user, refetch, isRefetching } = useGetUserById(userId || "");

  const updateProfile = useProfileDetail();

  useEffect(() => {
    if (!user) return;

    const timeout = setTimeout(() => {
      setForm({
        fullName: user.fullName || "",
        username: user.username || "",
        email: user.email || "",
        phoneNumber: user.phoneNumber || "",
        telegramLink: user.telegramLink || "",
        description: user.description || "",
        status: user.status || "",
        role: user.role || "",
      });
    }, 0);

    return () => clearTimeout(timeout);
  }, [user]);

  // if (!isLoaded || isPending) {
  //   return <LoadingScreen />;
  // }

  const renderEditableRow = ({
    title,
    field,
    options,
    isDisabled,
  }: {
    title: string;
    isDisabled?: boolean;
    field: keyof typeof form;
    options?: string[];
  }) => {
    const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
      "Full Name": "person-outline",
      Username: "at-outline",
      Email: "mail-outline",
      Phone: "call-outline",
      Telegram: "paper-plane-outline",
      Description: "document-text-outline",
      Status: "radio-button-on-outline",
      Role: "briefcase-outline",
    };

    const isEditing = editing === field;
    const value = String(form[field] ?? "");
    const icon = icons[title] || "create-outline";

    return (
      <Pressable
        disabled={isDisabled}
        onPress={() => {
          if (!isDisabled) setEditing(field);
        }}
        className={`mb-3 rounded-2xl border p-4 ${
          isEditing
            ? "bg-[#C9A849]/10 border-[#C9A849]"
            : "bg-white/50 border-gray-100"
        } ${isDisabled ? "opacity-70" : ""}`}
      >
        <GlassBubbles />

        {/* Header */}
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center flex-1">
            <View className="h-10 w-10 items-center justify-center rounded-xl bg-[#C9A849]/15">
              <Ionicons name={icon} size={19} color="#B18D35" />
            </View>

            <View className="ml-3 flex-1">
              <Text className="text-xs font-semibold text-gray-400">
                {title}
              </Text>

              {!isEditing && (
                <Text
                  className="mt-1 text-base font-semibold text-gray-800"
                  numberOfLines={2}
                >
                  {value || "Not provided"}
                </Text>
              )}
            </View>
          </View>

          {/* Edit Icon */}
          {!isDisabled && (
            <View
              className={`h-9 w-9 items-center justify-center rounded-full ${
                isEditing ? "bg-[#C9A849]" : "bg-gray-100"
              }`}
            >
              <Ionicons
                name={isEditing ? "create" : "pencil-outline"}
                size={16}
                color={isEditing ? "white" : "#9CA3AF"}
              />
            </View>
          )}

          {isDisabled && (
            <Ionicons name="lock-closed-outline" size={17} color="#9CA3AF" />
          )}
        </View>

        {/* Editing Area */}
        {isEditing && (
          <View className="mt-4">
            {options ? (
              <View className="rounded-xl bg-white border border-[#C9A849]/40 overflow-hidden">
                <Picker
                  selectedValue={form[field]}
                  onValueChange={(value) => {
                    setForm((prev) => ({
                      ...prev,
                      [field]: value,
                    }));
                    setEditing(null);
                  }}
                >
                  {options.map((option) => (
                    <Picker.Item key={option} label={option} value={option} />
                  ))}
                </Picker>
              </View>
            ) : (
              <TextInput
                editable={!isDisabled}
                autoFocus
                value={value}
                onChangeText={(text) =>
                  setForm((prev) => ({
                    ...prev,
                    [field]: text,
                  }))
                }
                onBlur={() => setEditing(null)}
                multiline={field === "description"}
                textAlignVertical={field === "description" ? "top" : "center"}
                placeholder={`Enter ${title.toLowerCase()}`}
                placeholderTextColor="#9CA3AF"
                className={`rounded-xl bg-white border border-[#C9A849]/50 px-4 py-3 text-base text-gray-800 ${
                  field === "description" ? "min-h-24" : ""
                }`}
              />
            )}

            <Text className="mt-2 text-xs text-gray-400">
              {options
                ? "Select an option above"
                : "Tap outside to finish editing"}
            </Text>
          </View>
        )}
      </Pressable>
    );
  };

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout from your account?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            try {
              await signOut();
              router.replace("/register");
            } catch (error) {
              console.error("Logout error:", error);

              Toast.show({
                type: "error",
                text1: "Logout failed",
                text2: "Something went wrong. Please try again.",
              });
            }
          },
        },
      ],
      { cancelable: true },
    );
  };

  return (
    <AppBackgroundImage
      source={require("../../assets/images/pattern-background.png")}
      resizeMode="cover"
      className="flex-1"
    >
      <View className="absolute inset-0 bg-white/90" />

      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pt-14 pb-12"
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={async () => {
              await refetch();
            }}
          />
        }
      >
        {/* Header */}
        <View className="flex-row items-center justify-between mb-8">
          <View>
            <Text className="text-2xl font-extrabold text-gray-900">
              My Profile
            </Text>
            <Text className="text-sm text-gray-500 mt-1">
              Manage your personal account
            </Text>
          </View>

          <Pressable
            onPress={() => setShowLogoutModal(true)}
            className="h-12 w-12 items-center justify-center rounded-2xl bg-red-50 border border-red-100"
          >
            <Ionicons name="log-out-outline" size={23} color="#EF4444" />
          </Pressable>
        </View>

        {!userId || !user ? (
          <View className="rounded-[28px] bg-white/70 border border-white p-6">
            <Ionicons name="person-circle-outline" size={55} color="#C9A849" />

            <Text className="text-xl font-bold text-gray-900 mt-3">
              Account Profile
            </Text>

            <Text className="text-gray-500 mt-2">
              There is no user data available. Please log in or register to view
              your profile.
            </Text>
          </View>
        ) : (
          <>
            {/* Profile Hero Card */}
            <View className="items-center bg-white/70 border border-white/90 rounded-[30px]  p-6 mb-6">
              {/* Avatar */}
              <GlassBubbles />

              <View className="h-32 w-32 rounded-full border-[3px] border-[#C9A849] p-1 bg-white">
                <Image
                  source={
                    user?.imageUrl
                      ? { uri: user.imageUrl }
                      : require("../../assets/images/profile.jpg")
                  }
                  className="h-full w-full rounded-full"
                  resizeMode="cover"
                />
              </View>

              <Text className="text-2xl font-extrabold text-gray-900 mt-4">
                {user?.fullName || "Your Profile"}
              </Text>

              <Text className="text-gray-500 mt-1">
                @{user?.username || "username"}
              </Text>

              {/* Role Badge */}
              <View className="flex-row items-center mt-4 rounded-full bg-[#C9A849]/15 border border-[#C9A849]/30 px-5 py-2">
                <Ionicons name="ribbon-outline" size={17} color="#A88732" />

                <Text className="ml-2 font-bold text-[#A88732]">
                  {user?.role || "Member"}
                </Text>
              </View>

              {/* Account Status */}
              <View className="flex-row items-center mt-4">
                <View className="h-2 w-2 rounded-full bg-green-500 mr-2" />
                <Text className="text-xs font-semibold text-gray-500">
                  {user?.status || "Account"}
                </Text>
              </View>
            </View>

            {/* Guide Availability */}
            {user?.role === "Guide" && user.isCompletedProfile && (
              <View className="rounded-[24px] bg-white/65 border border-white/90 p-5 mb-6">
                <View className="flex-row items-center">
                  <AppIcon
                    name="calendar-outline"
                    size={25}
                    color="#C9A849"
                    container
                    backgroundColor="#F8F1DF"
                    containerSize={44}
                  />
                  <View className="flex-1 ml-3">
                    <Text className="font-bold text-gray-900 text-base">
                      Guide Availability
                    </Text>

                    <Text className="text-gray-500 text-xs mt-1">
                      Manage your working days and available times.
                    </Text>
                  </View>
                </View>

                <Link
                  href={{
                    pathname: "/guides/[id]",
                    params: { id: user.id },
                  }}
                  asChild
                >
                  <Pressable className="mt-5 rounded-2xl bg-black py-4 flex-row items-center justify-center">
                    <Text className="text-white font-bold">
                      Manage Availability
                    </Text>

                    <Ionicons
                      name="arrow-forward"
                      size={18}
                      color="white"
                      style={{ marginLeft: 8 }}
                    />
                  </Pressable>
                </Link>
              </View>
            )}

            {/* Account Information */}
            <View className="mb-4">
              <Text className="text-xl font-extrabold text-gray-900">
                Personal Information
              </Text>

              <Text className="text-sm text-gray-500 mt-1">
                Keep your account information up to date.
              </Text>
            </View>

            <View className="rounded-[26px] bg-white/70 border border-white/90 p-4 mb-5">
              <View className="flex-row items-center mb-4">
                <Text className="ml-2 font-bold text-gray-800">
                  Basic Information
                </Text>
              </View>

              {renderEditableRow({
                title: "Full Name",
                field: "fullName",
              })}

              {renderEditableRow({
                title: "Username",
                field: "username",
              })}

              {renderEditableRow({
                title: "Email",
                field: "email",
                isDisabled: true,
              })}

              {renderEditableRow({
                title: "Role",
                field: "role",
                options: ["Guide", "Agency"],
              })}
            </View>

            {/* Contact Information */}
            <View className="rounded-[26px] bg-white/70 border border-white/90 p-4 mb-5">
              <View className="flex-row items-center mb-4">
                <Text className="ml-2 font-bold text-gray-800">
                  Contact Information
                </Text>
              </View>

              {renderEditableRow({
                title: "Phone",
                field: "phoneNumber",
              })}

              {renderEditableRow({
                title: "Telegram",
                field: "telegramLink",
              })}

              {renderEditableRow({
                title: "Description",
                field: "description",
              })}
            </View>

            {/* Account Settings */}
            <View className="rounded-[26px] bg-white/70 border border-white/90 p-4 mb-6">
              <View className="flex-row items-center mb-4">
                <Text className="ml-2 font-bold text-gray-800">
                  Account Settings
                </Text>
              </View>

              {renderEditableRow({
                title: "Status",
                field: "status",
                options: ["Active", "Inactive"],
              })}
            </View>

            {/* Save Button */}
            <Pressable
              disabled={updateProfile.isPending}
              onPress={() => {
                if (!form.fullName || !form.username || !form.phoneNumber) {
                  Toast.show({
                    type: "error",
                    text1: "Update failed",
                    text2: !form.fullName
                      ? "Full Name is required."
                      : !form.username
                        ? "Username is required."
                        : "Phone number is required.",
                  });
                  return;
                }

                updateProfile.mutate(
                  {
                    ...form,
                    id: user?.id || "",
                  },
                  {
                    onSuccess: () => {
                      refetch();

                      Toast.show({
                        type: "success",
                        text1: "Success",
                        text2: "Profile updated successfully.",
                      });
                    },
                    onError: (err: any) => {
                      Toast.show({
                        type: "error",
                        text1: "Update failed",
                        text2: err?.message ?? "Something went wrong.",
                      });
                    },
                  },
                );
              }}
              className={`rounded-2xl py-4 mb-5 flex-row items-center justify-center ${
                updateProfile.isPending ? "bg-gray-500" : "bg-[#000]"
              }`}
            >
              <Ionicons name="save-outline" size={20} color="white" />

              <Text className="ml-2 text-center text-base font-bold text-white">
                {updateProfile.isPending ? "Saving Changes..." : "Save Changes"}
              </Text>
            </Pressable>

            <Text className="text-center text-xs text-gray-400">
              Your journey, your profile.
            </Text>
          </>
        )}
      </ScrollView>

      {/* Logout Modal */}

      <Modal
        transparent
        visible={showLogoutModal}
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setShowLogoutModal(false)}
      >
        <View className="flex-1 items-center justify-center bg-black/40 px-6">
          {/* Modal Card */}
          <View className="w-full max-w-sm overflow-hidden rounded-[30px] border border-white/80 bg-[#FFFEFA] p-6">
            {/* Icon */}
            <View className="items-center mb-5">
              <View className="h-20 w-20 items-center justify-center rounded-[26px] bg-red-50 border border-red-100">
                <AppIcon name="log-out-outline" size={34} color="#EF4444" />
              </View>
            </View>

            {/* Heading */}
            <Text className="text-center text-2xl font-extrabold text-gray-900">
              Leaving so soon?
            </Text>

            <Text className="mt-3 mb-8 text-center text-sm leading-6 text-gray-500">
              Are you sure you want to logout? You&apos;ll need to sign in again
              to access your account.
            </Text>

            {/* Actions */}
            <View className="gap-3">
              {/* Cancel */}
              <Pressable
                onPress={() => setShowLogoutModal(false)}
                className="rounded-2xl border border-[#E9DDBB] bg-[#FBF8F0] py-4"
              >
                <Text className="text-center font-bold text-[#A88732]">
                  Stay Logged In
                </Text>
              </Pressable>

              {/* Logout */}
              <Pressable
                onPress={handleLogout}
                className="flex-row items-center justify-center rounded-2xl bg-red-500 py-4"
              >
                <AppIcon name="log-out-outline" size={19} color="#FFFFFF" />

                <Text className="ml-2 font-bold text-white">Yes, Logout</Text>
              </Pressable>
            </View>

            {/* Footer */}
            <Text className="mt-6 text-center text-xs text-gray-400">
              Your journey is always waiting for you.
            </Text>
          </View>
        </View>
      </Modal>

      <AuthenticationModal />
    </AppBackgroundImage>
  );
}
