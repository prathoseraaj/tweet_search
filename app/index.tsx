import React, { useEffect } from "react";
import { View, ActivityIndicator } from "react-native";
import { router } from "expo-router";
import { authService } from "@/services/auth";

export default function Index() {
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const isAuthenticated = await authService.isAuthenticated();
    
    // Small delay to show loading
    setTimeout(() => {
      if (isAuthenticated) {
        router.replace("/(tabs)/home" as any);
      } else {
        router.replace("/login" as any);
      }
    }, 1000);
  };

  return (
    <View className="flex-1 justify-center items-center bg-[#15202B]">
      <ActivityIndicator size="large" color="#1D9BF0" />
    </View>
  );
}
