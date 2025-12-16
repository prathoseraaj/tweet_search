import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/context/ThemeContext';

export default function HomePage() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const trendingHashtags = [
    { tag: 'ReactNative', tweets: '12.5K' },
    { tag: 'Flutter', tweets: '8.3K' },
    { tag: 'MobileDev', tweets: '15.2K' },
    { tag: 'JavaScript', tweets: '45.7K' },
    { tag: 'TypeScript', tweets: '23.1K' },
  ];

  return (
    <View className={`flex-1 ${isDark ? 'bg-[#15202B]' : 'bg-white'}`}>
      {/* Header */}
      <View className={`px-4 pt-14 pb-4 ${isDark ? 'bg-[#15202B]' : 'bg-white'} border-b ${isDark ? 'border-[#2F3336]' : 'border-[#E1E8ED]'}`}>
        <Text className={`text-3xl font-bold ${isDark ? 'text-[#E7E9EA]' : 'text-[#0F1419]'}`}>
          Home
        </Text>
      </View>

      <ScrollView className="flex-1 px-4 py-6">
        {/* Welcome Card */}
        <View className={`p-6 rounded-2xl mb-6 ${isDark ? 'bg-[#1E2732]' : 'bg-[#F7F9F9]'}`}>
          <View className="flex-row items-center mb-3">
            <Ionicons name="sparkles" size={24} color="#1D9BF0" />
            <Text className={`ml-2 text-xl font-bold ${isDark ? 'text-[#E7E9EA]' : 'text-[#0F1419]'}`}>
              Welcome to Tweet Search
            </Text>
          </View>
          <Text className={`text-base leading-6 ${isDark ? 'text-[#71767B]' : 'text-[#536471]'}`}>
            Discover trending tweets and search for hashtags across the platform.
          </Text>
        </View>

        {/* Trending Section */}
        <View className="mb-4">
          <Text className={`text-xl font-bold mb-4 ${isDark ? 'text-[#E7E9EA]' : 'text-[#0F1419]'}`}>
            Trending Hashtags
          </Text>
          
          {trendingHashtags.map((item, index) => (
            <TouchableOpacity
              key={index}
              className={`p-4 rounded-xl mb-3 ${isDark ? 'bg-[#1E2732]' : 'bg-[#F7F9F9]'}`}
            >
              <View className="flex-row justify-between items-center">
                <View className="flex-1">
                  <Text className={`text-lg font-semibold ${isDark ? 'text-[#E7E9EA]' : 'text-[#0F1419]'}`}>
                    #{item.tag}
                  </Text>
                  <Text className={`text-sm mt-1 ${isDark ? 'text-[#71767B]' : 'text-[#536471]'}`}>
                    {item.tweets} tweets
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={isDark ? '#71767B' : '#536471'} />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
