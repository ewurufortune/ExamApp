import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../contexts/ThemeContext';

export default function SettingsScreen() {
  const { theme, isDark, toggleTheme, setTheme, themeMode } = useTheme();

  const styles = createStyles(theme);

  const handleThemeChange = (mode: 'light' | 'dark' | 'system') => {
    setTheme(mode);
  };

  const resetProgress = () => {
    Alert.alert(
      'Reset Progress',
      'This will delete all your progress data including XP, levels, and statistics. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Reset', 
          style: 'destructive',
          onPress: () => {
            Alert.alert('Reset Complete', 'Your progress has been reset.');
          }
        }
      ]
    );
  };

  const exportData = () => {
    Alert.alert('Export Data', 'Feature coming soon! You\'ll be able to export your study progress and statistics.');
  };

  const aboutApp = () => {
    Alert.alert(
      'About Med Lab Study App',
      'Version 1.0.0\n\nA comprehensive medical laboratory study application designed to help students master essential concepts through interactive flashcards, practice quizzes, and exam simulations.\n\nDeveloped for medical laboratory science students.',
      [{ text: 'OK' }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>Customize your study experience</Text>

        {/* Theme Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          
          <View style={styles.themeOptions}>
            {[
              { key: 'light', label: 'Light Mode', icon: '☀️' },
              { key: 'dark', label: 'Dark Mode', icon: '🌙' },
              { key: 'system', label: 'System Default', icon: '📱' }
            ].map((option) => (
              <TouchableOpacity
                key={option.key}
                style={[
                  styles.themeOption,
                  themeMode === option.key && styles.themeOptionSelected
                ]}
                onPress={() => handleThemeChange(option.key as 'light' | 'dark' | 'system')}
              >
                <Text style={styles.themeIcon}>{option.icon}</Text>
                <Text style={[
                  styles.themeLabel,
                  themeMode === option.key && styles.themeLabelSelected
                ]}>
                  {option.label}
                </Text>
                {themeMode === option.key && (
                  <View style={styles.checkmark}>
                    <Text style={styles.checkmarkText}>✓</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Study Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Study Preferences</Text>
          
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Default Quiz Length</Text>
              <Text style={styles.settingValue}>10 questions</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Auto-advance Flashcards</Text>
              <Text style={styles.settingValue}>Off</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Sound Effects</Text>
              <Text style={styles.settingValue}>On</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Data Management */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data Management</Text>
          
          <TouchableOpacity style={styles.settingItem} onPress={exportData}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Export Progress Data</Text>
              <Text style={styles.settingDescription}>Download your study statistics</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.settingItem, styles.dangerItem]} onPress={resetProgress}>
            <View style={styles.settingInfo}>
              <Text style={[styles.settingLabel, styles.dangerLabel]}>Reset All Progress</Text>
              <Text style={styles.settingDescription}>Delete all XP, levels, and statistics</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Information</Text>
          
          <TouchableOpacity style={styles.settingItem} onPress={aboutApp}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>About</Text>
              <Text style={styles.settingDescription}>Version 1.0.0</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Privacy Policy</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Terms of Service</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Made with ❤️ for medical laboratory students
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: theme.colors.onSurface,
    marginBottom: 30,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 15,
  },
  themeOptions: {
    gap: 12,
  },
  themeOption: {
    backgroundColor: theme.colors.card,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: theme.colors.border,
  },
  themeOptionSelected: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.surface,
  },
  themeIcon: {
    fontSize: 20,
    marginRight: 15,
  },
  themeLabel: {
    fontSize: 16,
    color: theme.colors.text,
    flex: 1,
    fontWeight: '500',
  },
  themeLabelSelected: {
    color: theme.colors.primary,
    fontWeight: '600',
  },
  checkmark: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmarkText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  settingItem: {
    backgroundColor: theme.colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dangerItem: {
    backgroundColor: theme.dark ? '#2C1F1F' : '#FFF5F5',
    borderWidth: 1,
    borderColor: theme.dark ? '#4A2C2C' : '#FED7D7',
  },
  settingInfo: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.text,
    marginBottom: 2,
  },
  dangerLabel: {
    color: theme.colors.error,
  },
  settingDescription: {
    fontSize: 14,
    color: theme.colors.onSurface,
  },
  settingValue: {
    fontSize: 14,
    color: theme.colors.primary,
    fontWeight: '500',
  },
  settingArrow: {
    fontSize: 18,
    color: theme.colors.onSurface,
    marginLeft: 10,
  },
  footer: {
    paddingVertical: 30,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: theme.colors.onSurface,
    textAlign: 'center',
  },
});