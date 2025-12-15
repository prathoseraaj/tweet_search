import { useEffect } from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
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
        router.replace("/home" as any);
      } else {
        router.replace("/login" as any);
      }
    }, 1000);
  };

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#1D9BF0" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#15202B',
  },
});
