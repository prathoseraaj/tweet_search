import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, ActivityIndicator, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { tweetService, Tweet } from '@/services/tweets';
import { authService } from '@/services/auth';
import { useTheme } from '@/context/ThemeContext';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [tweets, setTweets] = useState<Tweet[]>([]);
  const [loading, setLoading] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const isDark = theme === 'dark';

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      return;
    }

    setLoading(true);
    const results = await tweetService.searchByHashtag(searchQuery);
    setTweets(results);
    setLoading(false);
  };

  const handleLogout = async () => {
    await authService.logout();
    router.replace("/login" as any);
  };

  const renderTweetCard = ({ item }: { item: Tweet }) => (
    <View className={`mx-4 mb-4 p-4 rounded-2xl ${isDark ? 'bg-dark-card' : 'bg-light-card'}`}>
      <View className="flex-row items-center mb-3">
        <View className={`w-12 h-12 rounded-full items-center justify-center ${isDark ? 'bg-dark-border' : 'bg-light-border'}`}>
          <Ionicons name="person" size={24} color={isDark ? '#71767B' : '#536471'} />
        </View>
        <View className="ml-3 flex-1">
          <Text className={`font-bold text-base ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
            {item.username}
          </Text>
          <Text className={`text-sm ${isDark ? 'text-dark-textSecondary' : 'text-light-textSecondary'}`}>
            {item.handle}
          </Text>
        </View>
      </View>

      <Text className={`text-base mb-3 leading-6 ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
        {item.content}
      </Text>

      <View className="flex-row flex-wrap mb-3">
        {item.hashtags.map((tag, index) => (
          <Text key={index} className="text-primary mr-2 mb-1">
            #{tag}
          </Text>
        ))}
      </View>

      <View className="flex-row justify-between items-center pt-3 border-t" style={{ borderTopColor: isDark ? '#2F3336' : '#E1E8ED' }}>
        <TouchableOpacity className="flex-row items-center">
          <Ionicons name="heart-outline" size={20} color={isDark ? '#71767B' : '#536471'} />
          <Text className={`ml-2 ${isDark ? 'text-dark-textSecondary' : 'text-light-textSecondary'}`}>
            {item.likes}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity className="flex-row items-center">
          <Ionicons name="repeat-outline" size={20} color={isDark ? '#71767B' : '#536471'} />
          <Text className={`ml-2 ${isDark ? 'text-dark-textSecondary' : 'text-light-textSecondary'}`}>
            {item.retweets}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Ionicons name="share-outline" size={20} color={isDark ? '#71767B' : '#536471'} />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View className={`flex-1 ${isDark ? 'bg-dark-bg' : 'bg-light-bg'}`}>
      {/* Header */}
      <View className={`px-4 pt-14 pb-4 ${isDark ? 'bg-dark-bg' : 'bg-light-bg'}`}>
        <View className="flex-row justify-between items-center mb-6">
          <Text className={`text-3xl font-bold ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
            Tweet Search
          </Text>
          <View className="flex-row items-center">
            <TouchableOpacity onPress={toggleTheme} className="mr-4 p-2">
              <Ionicons 
                name={isDark ? 'moon' : 'sunny'} 
                size={24} 
                color={isDark ? '#E7E9EA' : '#0F1419'} 
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleLogout} className="p-2">
              <Ionicons name="person-circle" size={28} color={isDark ? '#E7E9EA' : '#0F1419'} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Search Bar */}
        <View className={`rounded-2xl p-1 ${isDark ? 'bg-dark-card border border-dark-border' : 'bg-light-card border border-light-border'}`}>
          <View className="flex-row items-center">
            <View className="flex-1 flex-row items-center px-4 py-2">
              <Ionicons name="search" size={20} color={isDark ? '#71767B' : '#536471'} />
              <TextInput
                className={`flex-1 ml-3 text-base ${isDark ? 'text-dark-text' : 'text-light-text'}`}
                placeholder="Enter hashtag (e.g., #Flutter)"
                placeholderTextColor={isDark ? '#71767B' : '#536471'}
                value={searchQuery}
                onChangeText={setSearchQuery}
                onSubmitEditing={handleSearch}
              />
            </View>
            <TouchableOpacity
              className="bg-primary px-6 py-3 rounded-xl mr-1"
              onPress={handleSearch}
            >
              <Text className="text-white font-semibold">Search Tweets</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Results */}
      {loading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#1D9BF0" />
        </View>
      ) : tweets.length > 0 ? (
        <View className="flex-1">
          <Text className={`text-2xl font-bold px-4 py-4 ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
            Recent Search Results
          </Text>
          <FlatList
            data={tweets}
            renderItem={renderTweetCard}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        </View>
      ) : searchQuery ? (
        <View className="flex-1 justify-center items-center px-8">
          <Ionicons name="search" size={64} color={isDark ? '#71767B' : '#536471'} />
          <Text className={`text-xl font-semibold mt-4 ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
            No tweets found
          </Text>
          <Text className={`text-center mt-2 ${isDark ? 'text-dark-textSecondary' : 'text-light-textSecondary'}`}>
            Try searching for a different hashtag
          </Text>
        </View>
      ) : (
        <View className="flex-1 justify-center items-center px-8">
          <Ionicons name="search" size={64} color={isDark ? '#71767B' : '#536471'} />
          <Text className={`text-xl font-semibold mt-4 ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
            Search for tweets
          </Text>
          <Text className={`text-center mt-2 ${isDark ? 'text-dark-textSecondary' : 'text-light-textSecondary'}`}>
            Enter a hashtag to find related tweets
          </Text>
        </View>
      )}
    </View>
  );
}
