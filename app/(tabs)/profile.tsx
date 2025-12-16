import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { authService } from '@/services/auth';
import { useTheme } from '@/context/ThemeContext';

export default function ProfilePage() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  const handleLogout = async () => {
    await authService.logout();
    router.replace("/login" as any);
  };

  return (
    <View className={`flex-1 ${isDark ? 'bg-[#15202B]' : 'bg-white'}`}>
      {/* Header */}
      <View className={`px-4 pt-14 pb-4 ${isDark ? 'bg-[#15202B]' : 'bg-white'} border-b ${isDark ? 'border-[#2F3336]' : 'border-[#E1E8ED]'}`}>
        <Text className={`text-3xl font-bold ${isDark ? 'text-[#E7E9EA]' : 'text-[#0F1419]'}`}>
          Profile
        </Text>
      </View>

      <ScrollView className="flex-1">
        {/* Profile Header */}
        <View className="items-center py-8">
          <View className={`w-24 h-24 rounded-full items-center justify-center ${isDark ? 'bg-[#1E2732]' : 'bg-[#F7F9F9]'} border-4 ${isDark ? 'border-[#2F3336]' : 'border-[#E1E8ED]'}`}>
            <Ionicons name="person" size={48} color="#1D9BF0" />
          </View>
          <Text className={`text-2xl font-bold mt-4 ${isDark ? 'text-[#E7E9EA]' : 'text-[#0F1419]'}`}>
            User Profile
          </Text>
          <Text className={`text-base mt-1 ${isDark ? 'text-[#71767B]' : 'text-[#536471]'}`}>
            @tweetuser
          </Text>
        </View>

        {/* Settings Section */}
        <View className="px-4 mt-4">
          <Text className={`text-sm font-semibold mb-3 ${isDark ? 'text-[#71767B]' : 'text-[#536471]'}`}>
            SETTINGS
          </Text>

          {/* Theme Toggle */}
          <TouchableOpacity
            onPress={toggleTheme}
            className={`flex-row items-center justify-between p-4 rounded-xl mb-3 ${isDark ? 'bg-[#1E2732]' : 'bg-[#F7F9F9]'}`}
          >
            <View className="flex-row items-center">
              <Ionicons 
                name={isDark ? 'moon' : 'sunny'} 
                size={24} 
                color={isDark ? '#E7E9EA' : '#0F1419'} 
              />
              <Text className={`ml-4 text-base font-medium ${isDark ? 'text-[#E7E9EA]' : 'text-[#0F1419]'}`}>
                {isDark ? 'Dark Mode' : 'Light Mode'}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={isDark ? '#71767B' : '#536471'} />
          </TouchableOpacity>

          {/* Account Settings */}
          <TouchableOpacity
            className={`flex-row items-center justify-between p-4 rounded-xl mb-3 ${isDark ? 'bg-[#1E2732]' : 'bg-[#F7F9F9]'}`}
          >
            <View className="flex-row items-center">
              <Ionicons 
                name="settings-outline" 
                size={24} 
                color={isDark ? '#E7E9EA' : '#0F1419'} 
              />
              <Text className={`ml-4 text-base font-medium ${isDark ? 'text-[#E7E9EA]' : 'text-[#0F1419]'}`}>
                Account Settings
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={isDark ? '#71767B' : '#536471'} />
          </TouchableOpacity>

          {/* Privacy */}
          <TouchableOpacity
            className={`flex-row items-center justify-between p-4 rounded-xl mb-3 ${isDark ? 'bg-[#1E2732]' : 'bg-[#F7F9F9]'}`}
          >
            <View className="flex-row items-center">
              <Ionicons 
                name="lock-closed-outline" 
                size={24} 
                color={isDark ? '#E7E9EA' : '#0F1419'} 
              />
              <Text className={`ml-4 text-base font-medium ${isDark ? 'text-[#E7E9EA]' : 'text-[#0F1419]'}`}>
                Privacy & Security
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={isDark ? '#71767B' : '#536471'} />
          </TouchableOpacity>

          {/* Help */}
          <TouchableOpacity
            className={`flex-row items-center justify-between p-4 rounded-xl mb-3 ${isDark ? 'bg-[#1E2732]' : 'bg-[#F7F9F9]'}`}
          >
            <View className="flex-row items-center">
              <Ionicons 
                name="help-circle-outline" 
                size={24} 
                color={isDark ? '#E7E9EA' : '#0F1419'} 
              />
              <Text className={`ml-4 text-base font-medium ${isDark ? 'text-[#E7E9EA]' : 'text-[#0F1419]'}`}>
                Help & Support
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={isDark ? '#71767B' : '#536471'} />
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <View className="px-4 mt-8 mb-8">
          <TouchableOpacity
            onPress={handleLogout}
            className="bg-red-500 py-4 rounded-xl"
          >
            <View className="flex-row items-center justify-center">
              <Ionicons name="log-out-outline" size={24} color="white" />
              <Text className="text-white text-center font-semibold text-base ml-2">
                Logout
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
