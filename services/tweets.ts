export interface Tweet {
  id: string;
  username: string;
  handle: string;
  content: string;
  hashtags: string[];
  timestamp: string;
  likes: number;
  retweets: number;
}

// Mock tweet data
const mockTweets: Tweet[] = [
  {
    id: '1',
    username: 'Jane Doe',
    handle: '@janedoe',
    content: 'Just started learning Flutter for mobile dev!',
    hashtags: ['Flutter', 'CrossPlatform'],
    timestamp: '2h ago',
    likes: 42,
    retweets: 12,
  },
  {
    id: '2',
    username: 'John Smith',
    handle: '@johnsmith',
    content: 'Flutter is amazing for building cross-platform apps! The hot reload feature is a game changer.',
    hashtags: ['Flutter', 'MobileDev'],
    timestamp: '4h ago',
    likes: 156,
    retweets: 34,
  },
  {
    id: '3',
    username: 'Sarah Johnson',
    handle: '@sarahj',
    content: 'Building my first Flutter app and loving it! The widget tree makes so much sense.',
    hashtags: ['Flutter', 'LearningToCode'],
    timestamp: '6h ago',
    likes: 89,
    retweets: 21,
  },
  {
    id: '4',
    username: 'Mike Wilson',
    handle: '@mikew',
    content: 'React Native vs Flutter? Both are great, but Flutter has my heart!',
    hashtags: ['Flutter', 'ReactNative', 'CrossPlatform'],
    timestamp: '8h ago',
    likes: 203,
    retweets: 67,
  },
  {
    id: '5',
    username: 'Emily Chen',
    handle: '@emilyc',
    content: 'Just deployed my first cross-platform app! Works perfectly on both iOS and Android.',
    hashtags: ['CrossPlatform', 'AppDevelopment'],
    timestamp: '10h ago',
    likes: 312,
    retweets: 89,
  },
  {
    id: '6',
    username: 'David Lee',
    handle: '@davidlee',
    content: 'The React Native community is incredible! So many helpful resources.',
    hashtags: ['ReactNative', 'Community'],
    timestamp: '12h ago',
    likes: 145,
    retweets: 43,
  },
  {
    id: '7',
    username: 'Lisa Anderson',
    handle: '@lisaa',
    content: 'Cross-platform development is the future of mobile apps! One codebase, multiple platforms.',
    hashtags: ['CrossPlatform', 'MobileDev', 'Tech'],
    timestamp: '14h ago',
    likes: 267,
    retweets: 78,
  },
  {
    id: '8',
    username: 'Tom Brown',
    handle: '@tombrown',
    content: 'Flutter widgets are so customizable! Creating beautiful UIs has never been easier.',
    hashtags: ['Flutter', 'UIDesign'],
    timestamp: '16h ago',
    likes: 94,
    retweets: 28,
  },
  {
    id: '9',
    username: 'Rachel Green',
    handle: '@rachelg',
    content: 'React Native with Expo makes development so smooth! Highly recommend for beginners.',
    hashtags: ['ReactNative', 'Expo', 'MobileDev'],
    timestamp: '18h ago',
    likes: 178,
    retweets: 52,
  },
  {
    id: '10',
    username: 'Alex Martinez',
    handle: '@alexm',
    content: 'Just finished a cross-platform app course. Ready to build amazing apps!',
    hashtags: ['CrossPlatform', 'LearningToCode', 'MobileDev'],
    timestamp: '20h ago',
    likes: 223,
    retweets: 61,
  },
];

export const tweetService = {
  async searchByHashtag(hashtag: string): Promise<Tweet[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Remove # if present
    const cleanHashtag = hashtag.replace('#', '').toLowerCase();

    if (!cleanHashtag) {
      return [];
    }

    // Filter tweets by hashtag
    return mockTweets.filter(tweet =>
      tweet.hashtags.some(tag => tag.toLowerCase().includes(cleanHashtag))
    );
  },

  async getAllTweets(): Promise<Tweet[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockTweets;
  },
};
