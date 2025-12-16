import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { authService } from '@/services/auth';
import { useTheme } from '@/context/ThemeContext';

export default function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { theme } = useTheme();

  const isDark = theme === 'dark';

  const handleRegister = async () => {
    if (!username || !email || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    const result = await authService.register(username, email, password);
    setLoading(false);

    if (result.success) {
      Alert.alert('Success', 'Account created successfully!', [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]);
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
        <View className="flex-1 justify-center px-8 py-12">
          <View className="mb-8">
            <Text className={`text-4xl font-bold mb-2 ${isDark ? 'text-[#E7E9EA]' : 'text-[#0F1419]'}`}>
              Create Account
            </Text>
            <Text className={`text-base ${isDark ? 'text-[#71767B]' : 'text-[#536471]'}`}>
              Sign up to get started
            </Text>
          </View>

          <View>
            <View className="mb-4">
              <Text className={`text-sm font-medium mb-2 ${isDark ? 'text-[#E7E9EA]' : 'text-[#0F1419]'}`}>
                Username
              </Text>
              <TextInput
                className={`px-4 py-4 rounded-xl text-base ${
                  isDark 
                    ? 'bg-[#1E2732] text-[#E7E9EA] border border-[#2F3336]' 
                    : 'bg-[#F7F9F9] text-[#0F1419] border border-[#E1E8ED]'
                }`}
                placeholder="Choose a username"
                placeholderTextColor={isDark ? '#71767B' : '#536471'}
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
              />
            </View>

            <View className="mb-4">
              <Text className={`text-sm font-medium mb-2 ${isDark ? 'text-[#E7E9EA]' : 'text-[#0F1419]'}`}>
                Email
              </Text>
              <TextInput
                className={`px-4 py-4 rounded-xl text-base ${
                  isDark 
                    ? 'bg-[#1E2732] text-[#E7E9EA] border border-[#2F3336]' 
                    : 'bg-[#F7F9F9] text-[#0F1419] border border-[#E1E8ED]'
                }`}
                placeholder="Enter your email"
                placeholderTextColor={isDark ? '#71767B' : '#536471'}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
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
                placeholder="Create a password"
                placeholderTextColor={isDark ? '#71767B' : '#536471'}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>

            <View className="mb-4">
              <Text className={`text-sm font-medium mb-2 ${isDark ? 'text-[#E7E9EA]' : 'text-[#0F1419]'}`}>
                Confirm Password
              </Text>
              <TextInput
                className={`px-4 py-4 rounded-xl text-base ${
                  isDark 
                    ? 'bg-[#1E2732] text-[#E7E9EA] border border-[#2F3336]' 
                    : 'bg-[#F7F9F9] text-[#0F1419] border border-[#E1E8ED]'
                }`}
                placeholder="Confirm your password"
                placeholderTextColor={isDark ? '#71767B' : '#536471'}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
              />
            </View>

            <TouchableOpacity
              className="bg-[#1D9BF0] py-4 rounded-xl mt-6"
              onPress={handleRegister}
              disabled={loading}
            >
              <Text className="text-white text-center font-semibold text-base">
                {loading ? 'Creating Account...' : 'Sign Up'}
              </Text>
            </TouchableOpacity>

            <View className="flex-row justify-center mt-6">
              <Text className={`${isDark ? 'text-[#71767B]' : 'text-[#536471]'}`}>
                Already have an account?{' '}
              </Text>
              <TouchableOpacity onPress={() => router.back()}>
                <Text className="text-[#1D9BF0] font-semibold">Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
