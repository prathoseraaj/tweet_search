import { StyleSheet } from 'react-native';

export const colors = {
  primary: '#1D9BF0',
  dark: {
    bg: '#15202B',
    card: '#1E2732',
    border: '#2F3336',
    text: '#E7E9EA',
    textSecondary: '#71767B',
  },
  light: {
    bg: '#FFFFFF',
    card: '#F7F9F9',
    border: '#E1E8ED',
    text: '#0F1419',
    textSecondary: '#536471',
  },
};

export const createStyles = (isDark: boolean) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: isDark ? colors.dark.bg : colors.light.bg,
  },
  text: {
    color: isDark ? colors.dark.text : colors.light.text,
  },
  textSecondary: {
    color: isDark ? colors.dark.textSecondary : colors.light.textSecondary,
  },
  card: {
    backgroundColor: isDark ? colors.dark.card : colors.light.card,
    borderRadius: 16,
    padding: 16,
  },
  input: {
    backgroundColor: isDark ? colors.dark.card : colors.light.card,
    borderColor: isDark ? colors.dark.border : colors.light.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: isDark ? colors.dark.text : colors.light.text,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
