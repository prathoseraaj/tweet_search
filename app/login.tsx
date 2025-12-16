import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { authService } from '@/services/auth';
import { useTheme } from '@/context/ThemeContext';

export default function Login() {
  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { theme } = useTheme();

  const isDark = theme === 'dark';

  const handleLogin = async () => {
    if (!emailOrUsername || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    const result = await authService.login(emailOrUsername, password);
    setLoading(false);

    if (result.success) {
      router.replace("/(tabs)/home" as any);
    } else {
      Alert.alert('Error', result.message);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1"
    >
      <ScrollView 
        contentContainerStyle={{ flexGrow: 1 }}
        className={`${isDark ? 'bg-[#15202B]' : 'bg-white'}`}
      >
        <View className="flex-1 justify-center px-8">
          <View className="mb-12">
            <Text className={`text-4xl font-bold mb-2 ${isDark ? 'text-[#E7E9EA]' : 'text-[#0F1419]'}`}>
              Welcome Back
            </Text>
            <Text className={`text-base ${isDark ? 'text-[#71767B]' : 'text-[#536471]'}`}>
              Sign in to continue
            </Text>
          </View>

          <View>
            <View className="mb-4">
              <Text className={`text-sm font-medium mb-2 ${isDark ? 'text-[#E7E9EA]' : 'text-[#0F1419]'}`}>
                Email or Username
              </Text>
              <TextInput
                className={`px-4 py-4 rounded-xl text-base ${
                  isDark 
                    ? 'bg-[#1E2732] text-[#E7E9EA] border border-[#2F3336]' 
                    : 'bg-[#F7F9F9] text-[#0F1419] border border-[#E1E8ED]'
                }`}
                placeholder="Enter your email or username"
                placeholderTextColor={isDark ? '#71767B' : '#536471'}
                value={emailOrUsername}
                onChangeText={setEmailOrUsername}
                autoCapitalize="none"
              />
            </View>

            <View className="mb-4">
              <Text className={`text-sm font-medium mb-2 ${isDark ? 'text-[#E7E9EA]' : 'text-[#0F1419]'}`}>
                Password
              </Text>
              <TextInput
                className={`px-4 py-4 rounded-xl text-base ${
                  isDark 
                    ? 'bg-[#1E2732] text-[#E7E9EA] border border-[#2F3336]' 
                    : 'bg-[#F7F9F9] text-[#0F1419] border border-[#E1E8ED]'
                }`}
                placeholder="Enter your password"
                placeholderTextColor={isDark ? '#71767B' : '#536471'}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>

            <TouchableOpacity
              className="bg-[#1D9BF0] py-4 rounded-xl mt-6"
              onPress={handleLogin}
              disabled={loading}
            >
              <Text className="text-white text-center font-semibold text-base">
                {loading ? 'Signing in...' : 'Sign In'}
              </Text>
            </TouchableOpacity>

            <View className="flex-row justify-center mt-6">
              <Text className={`${isDark ? 'text-[#71767B]' : 'text-[#536471]'}`}>
                Don't have an account?{' '}
              </Text>
              <TouchableOpacity onPress={() => router.push("/register" as any)}>
                <Text className="text-[#1D9BF0] font-semibold">Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
