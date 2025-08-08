import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import PracticeQuizScreen from '../../screens/PracticeQuizScreen';
import { Discipline } from '../../types';
import { getAllDisciplines } from '../../data/questions';

export default function QuizScreen() {
  const [selectedMode, setSelectedMode] = useState<'menu' | 'quiz'>('menu');
  const [selectedDisciplines, setSelectedDisciplines] = useState<Discipline[]>([]);
  const [questionCount, setQuestionCount] = useState(10);
  const [timeLimit, setTimeLimit] = useState(30);
  const [timed, setTimed] = useState(false);
  
  const allDisciplines = getAllDisciplines() as Discipline[];
  const questionOptions = [5, 10, 15, 20, 25];
  const timeOptions = [15, 30, 45, 60, 90];

  const handleDisciplineToggle = (discipline: Discipline) => {
    setSelectedDisciplines(prev => 
      prev.includes(discipline)
        ? prev.filter(d => d !== discipline)
        : [...prev, discipline]
    );
  };

  const startQuiz = () => {
    setSelectedMode('quiz');
  };

  const backToMenu = () => {
    setSelectedMode('menu');
  };

  if (selectedMode === 'quiz') {
    return (
      <View style={{ flex: 1 }}>
        <TouchableOpacity style={styles.backButton} onPress={backToMenu}>
          <Text style={styles.backButtonText}>← Back to Menu</Text>
        </TouchableOpacity>
        <PracticeQuizScreen 
          selectedDisciplines={selectedDisciplines.length > 0 ? selectedDisciplines : allDisciplines}
          questionCount={questionCount}
          timeLimit={timeLimit}
          timed={timed}
        />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        <Text style={styles.title}>Practice Quiz</Text>
        <Text style={styles.subtitle}>Test your knowledge with timed or untimed quizzes</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Disciplines</Text>
          <View style={styles.disciplineGrid}>
            {allDisciplines.map((discipline) => (
              <TouchableOpacity
                key={discipline}
                style={[
                  styles.disciplineChip,
                  selectedDisciplines.includes(discipline) && styles.disciplineChipSelected
                ]}
                onPress={() => handleDisciplineToggle(discipline)}
              >
                <Text style={[
                  styles.disciplineChipText,
                  selectedDisciplines.includes(discipline) && styles.disciplineChipTextSelected
                ]}>
                  {discipline}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quiz Settings</Text>
          
          <View style={styles.settingGroup}>
            <Text style={styles.settingLabel}>Number of Questions</Text>
            <View style={styles.optionGrid}>
              {questionOptions.map((count) => (
                <TouchableOpacity
                  key={count}
                  style={[
                    styles.optionChip,
                    questionCount === count && styles.optionChipSelected
                  ]}
                  onPress={() => setQuestionCount(count)}
                >
                  <Text style={[
                    styles.optionChipText,
                    questionCount === count && styles.optionChipTextSelected
                  ]}>
                    {count}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.settingGroup}>
            <View style={styles.timedToggle}>
              <Text style={styles.settingLabel}>Timed Quiz</Text>
              <TouchableOpacity
                style={[styles.toggleButton, timed && styles.toggleButtonActive]}
                onPress={() => setTimed(!timed)}
              >
                <View style={[styles.toggleCircle, timed && styles.toggleCircleActive]} />
              </TouchableOpacity>
            </View>
            
            {timed && (
              <>
                <Text style={styles.settingSubLabel}>Time per Question (seconds)</Text>
                <View style={styles.optionGrid}>
                  {timeOptions.map((time) => (
                    <TouchableOpacity
                      key={time}
                      style={[
                        styles.optionChip,
                        timeLimit === time && styles.optionChipSelected
                      ]}
                      onPress={() => setTimeLimit(time)}
                    >
                      <Text style={[
                        styles.optionChipText,
                        timeLimit === time && styles.optionChipTextSelected
                      ]}>
                        {time}s
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </>
            )}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quiz Features</Text>
          <View style={styles.featureList}>
            <Text style={styles.feature}>⏱️ Optional time limits</Text>
            <Text style={styles.feature}>📈 Detailed score breakdown</Text>
            <Text style={styles.feature}>🎯 Discipline-specific results</Text>
            <Text style={styles.feature}>🔍 Immediate answer feedback</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.startButton} onPress={startQuiz}>
          <Text style={styles.startButtonText}>
            Start Quiz ({questionCount} questions{timed ? `, ${timeLimit}s each` : ', untimed'})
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
    backgroundColor: '#007AFF',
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
    marginBottom: 30,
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
  disciplineGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  disciplineChip: {
    backgroundColor: 'white',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  disciplineChipSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  disciplineChipText: {
    fontSize: 12,
    color: '#333',
    fontWeight: '500',
  },
  disciplineChipTextSelected: {
    color: 'white',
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
  settingSubLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
    marginTop: 10,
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
    minWidth: 50,
    alignItems: 'center',
  },
  optionChipSelected: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  optionChipText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  optionChipTextSelected: {
    color: 'white',
  },
  timedToggle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  toggleButton: {
    width: 50,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#ddd',
    padding: 2,
    justifyContent: 'center',
  },
  toggleButtonActive: {
    backgroundColor: '#4CAF50',
  },
  toggleCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'white',
    transform: [{ translateX: 0 }],
  },
  toggleCircleActive: {
    transform: [{ translateX: 22 }],
  },
  featureList: {
    gap: 8,
  },
  feature: {
    fontSize: 16,
    color: '#333',
  },
  startButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 18,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  startButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});