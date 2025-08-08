import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FlashCardScreen from '../../screens/FlashCardScreen';
import { Discipline } from '../../types';
import { getAllDisciplines } from '../../data/questions';

export default function StudyScreen() {
  const [selectedMode, setSelectedMode] = useState<'menu' | 'flashcard'>('menu');
  const [selectedDisciplines, setSelectedDisciplines] = useState<Discipline[]>([]);
  
  const allDisciplines = getAllDisciplines() as Discipline[];

  const handleDisciplineToggle = (discipline: Discipline) => {
    setSelectedDisciplines(prev => 
      prev.includes(discipline)
        ? prev.filter(d => d !== discipline)
        : [...prev, discipline]
    );
  };

  const startFlashcards = () => {
    const disciplines = selectedDisciplines.length > 0 ? selectedDisciplines : allDisciplines;
    setSelectedMode('flashcard');
  };

  const backToMenu = () => {
    setSelectedMode('menu');
  };

  if (selectedMode === 'flashcard') {
    return (
      <View style={{ flex: 1 }}>
        <TouchableOpacity style={styles.backButton} onPress={backToMenu}>
          <Text style={styles.backButtonText}>← Back to Menu</Text>
        </TouchableOpacity>
        <FlashCardScreen selectedDisciplines={selectedDisciplines.length > 0 ? selectedDisciplines : allDisciplines} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        <Text style={styles.title}>Study Mode</Text>
        <Text style={styles.subtitle}>Master medical lab concepts with interactive flashcards</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Disciplines</Text>
          <Text style={styles.sectionSubtitle}>Choose which areas to focus on (leave empty for all)</Text>
          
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
          <Text style={styles.sectionTitle}>Study Features</Text>
          <View style={styles.featureList}>
            <Text style={styles.feature}>📚 Tap-to-reveal flashcards</Text>
            <Text style={styles.feature}>✅ Track correct/incorrect answers</Text>
            <Text style={styles.feature}>📊 Real-time progress tracking</Text>
            <Text style={styles.feature}>🔄 Randomized question order</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.startButton} onPress={startFlashcards}>
          <Text style={styles.startButtonText}>
            Start Studying
            {selectedDisciplines.length > 0 && ` (${selectedDisciplines.length} disciplines)`}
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
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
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
  featureList: {
    gap: 8,
  },
  feature: {
    fontSize: 16,
    color: '#333',
  },
  startButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 18,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  startButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});