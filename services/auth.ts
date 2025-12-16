import AsyncStorage from '@react-native-async-storage/async-storage';

export interface User {
  id: string;
  username: string;
  email: string;
  password: string;
}

const USERS_KEY = '@users';
const CURRENT_USER_KEY = '@currentUser';
const THEME_KEY = '@theme';

export const authService = {
  async register(username: string, email: string, password: string): Promise<{ success: boolean; message: string }> {
    try {
      const usersJson = await AsyncStorage.getItem(USERS_KEY);
      const users: User[] = usersJson ? JSON.parse(usersJson) : [];

      // Trim and lowercase for checking
      const trimmedUsername = username.trim().toLowerCase();
      const trimmedEmail = email.trim().toLowerCase();

      // Check if user already exists
      const userExists = users.find(u => 
        u.email.toLowerCase() === trimmedEmail || 
        u.username.toLowerCase() === trimmedUsername
      );
      
      if (userExists) {
        return { success: false, message: 'User already exists' };
      }

      const newUser: User = {
        id: Date.now().toString(),
        username: username.trim(),
        email: email.trim(),
        password,
      };

      users.push(newUser);
      await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
      
      return { success: true, message: 'Registration successful' };
    } catch (error) {
      return { success: false, message: 'Registration failed' };
    }
  },

  async login(emailOrUsername: string, password: string): Promise<{ success: boolean; message: string; user?: User }> {
    try {
      const usersJson = await AsyncStorage.getItem(USERS_KEY);
      const users: User[] = usersJson ? JSON.parse(usersJson) : [];

      // Trim and lowercase for case-insensitive comparison
      const input = emailOrUsername.trim().toLowerCase();

      const user = users.find(
        u => (u.email.toLowerCase() === input || u.username.toLowerCase() === input) && u.password === password
      );

      if (!user) {
        return { success: false, message: 'Invalid credentials' };
      }

      await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
      return { success: true, message: 'Login successful', user };
    } catch (error) {
      return { success: false, message: 'Login failed' };
    }
  },

  async logout(): Promise<void> {
    await AsyncStorage.removeItem(CURRENT_USER_KEY);
  },

  async getCurrentUser(): Promise<User | null> {
    try {
      const userJson = await AsyncStorage.getItem(CURRENT_USER_KEY);
      return userJson ? JSON.parse(userJson) : null;
    } catch (error) {
      return null;
    }
  },

  async isAuthenticated(): Promise<boolean> {
    const user = await this.getCurrentUser();
    return user !== null;
  },
};

export const themeService = {
  async getTheme(): Promise<'light' | 'dark'> {
    try {
      const theme = await AsyncStorage.getItem(THEME_KEY);
      return theme === 'light' ? 'light' : 'dark';
    } catch (error) {
      return 'dark';
    }
  },

  async setTheme(theme: 'light' | 'dark'): Promise<void> {
    await AsyncStorage.setItem(THEME_KEY, theme);
  },
};
