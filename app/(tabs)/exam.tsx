import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ExamSimulationScreen from '../../screens/ExamSimulationScreen';

export default function ExamScreen() {
  const [selectedMode, setSelectedMode] = useState<'menu' | 'exam'>('menu');
  const [examDuration, setExamDuration] = useState(60);
  const [totalQuestions, setTotalQuestions] = useState(50);
  
  const durationOptions = [30, 45, 60, 90, 120];
  const questionOptions = [25, 50, 75, 100];

  const startExam = () => {
    Alert.alert(
      'Start Exam Simulation',
      `You are about to start a ${examDuration}-minute exam with ${totalQuestions} questions. Once started, the timer cannot be paused. Are you ready?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Start Exam', onPress: () => setSelectedMode('exam') }
      ]
    );
  };

  const backToMenu = () => {
    Alert.alert(
      'Exit Exam',
      'Are you sure you want to exit the exam? Your progress will be lost.',
      [
        { text: 'Continue Exam', style: 'cancel' },
        { text: 'Exit', onPress: () => setSelectedMode('menu') }
      ]
    );
  };

  if (selectedMode === 'exam') {
    return (
      <View style={{ flex: 1 }}>
        <TouchableOpacity style={styles.backButton} onPress={backToMenu}>
          <Text style={styles.backButtonText}>← Exit Exam</Text>
        </TouchableOpacity>
        <ExamSimulationScreen 
          examDuration={examDuration}
          totalQuestions={totalQuestions}
        />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        <Text style={styles.title}>Exam Simulation</Text>
        <Text style={styles.subtitle}>Full-length practice exam with comprehensive scoring</Text>

        <View style={styles.warningBox}>
          <Text style={styles.warningTitle}>⚠️ Important Notes</Text>
          <Text style={styles.warningText}>• Timer starts immediately and cannot be paused</Text>
          <Text style={styles.warningText}>• Questions are drawn from all disciplines</Text>
          <Text style={styles.warningText}>• You can navigate between questions freely</Text>
          <Text style={styles.warningText}>• Submit before time runs out</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Exam Settings</Text>
          
          <View style={styles.settingGroup}>
            <Text style={styles.settingLabel}>Exam Duration (minutes)</Text>
            <View style={styles.optionGrid}>
              {durationOptions.map((duration) => (
                <TouchableOpacity
                  key={duration}
                  style={[
                    styles.optionChip,
                    examDuration === duration && styles.optionChipSelected
                  ]}
                  onPress={() => setExamDuration(duration)}
                >
                  <Text style={[
                    styles.optionChipText,
                    examDuration === duration && styles.optionChipTextSelected
                  ]}>
                    {duration}min
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.settingGroup}>
            <Text style={styles.settingLabel}>Total Questions</Text>
            <View style={styles.optionGrid}>
              {questionOptions.map((count) => (
                <TouchableOpacity
                  key={count}
                  style={[
                    styles.optionChip,
                    totalQuestions === count && styles.optionChipSelected
                  ]}
                  onPress={() => setTotalQuestions(count)}
                >
                  <Text style={[
                    styles.optionChipText,
                    totalQuestions === count && styles.optionChipTextSelected
                  ]}>
                    {count}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.examPreview}>
          <Text style={styles.previewTitle}>Exam Preview</Text>
          <View style={styles.previewStats}>
            <View style={styles.previewStat}>
              <Text style={styles.previewStatValue}>{totalQuestions}</Text>
              <Text style={styles.previewStatLabel}>Questions</Text>
            </View>
            <View style={styles.previewStat}>
              <Text style={styles.previewStatValue}>{examDuration}min</Text>
              <Text style={styles.previewStatLabel}>Duration</Text>
            </View>
            <View style={styles.previewStat}>
              <Text style={styles.previewStatValue}>
                {Math.round((examDuration * 60) / totalQuestions)}s
              </Text>
              <Text style={styles.previewStatLabel}>Per Question</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Exam Features</Text>
          <View style={styles.featureList}>
            <Text style={styles.feature}>⏰ Real-time countdown timer</Text>
            <Text style={styles.feature}>🔄 Free navigation between questions</Text>
            <Text style={styles.feature}>📊 Comprehensive performance analysis</Text>
            <Text style={styles.feature}>📈 Discipline-wise breakdown</Text>
            <Text style={styles.feature}>🎯 Professional exam simulation</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.startButton} onPress={startExam}>
          <Text style={styles.startButtonText}>
            🚀 Start Exam Simulation
          </Text>
          <Text style={styles.startButtonSubtext}>
            {totalQuestions} questions • {examDuration} minutes
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  backButton: {
    backgroundColor: '#ff4444',
    padding: 15,
    alignItems: 'center',
  },
  backButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  warningBox: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffeaa7',
    borderWidth: 1,
    borderRadius: 10,
    padding: 15,
    marginBottom: 30,
  },
  warningTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#856404',
    marginBottom: 8,
  },
  warningText: {
    fontSize: 14,
    color: '#856404',
    marginBottom: 4,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  settingGroup: {
    marginBottom: 20,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  optionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  optionChip: {
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    minWidth: 70,
    alignItems: 'center',
  },
  optionChipSelected: {
    backgroundColor: '#ff4444',
    borderColor: '#ff4444',
  },
  optionChipText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  optionChipTextSelected: {
    color: 'white',
  },
  examPreview: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  previewTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  previewStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  previewStat: {
    alignItems: 'center',
  },
  previewStatValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ff4444',
    marginBottom: 4,
  },
  previewStatLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  featureList: {
    gap: 8,
  },
  feature: {
    fontSize: 16,
    color: '#333',
  },
  startButton: {
    backgroundColor: '#ff4444',
    paddingVertical: 20,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  startButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  startButtonSubtext: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 14,
    fontWeight: '500',
  },
});