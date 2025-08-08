import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Question, Discipline } from '../types';
import { questionBank, getAllDisciplines } from '../data/questions';

export default function ReviewScreen() {
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedQuestions, setExpandedQuestions] = useState<Set<number>>(new Set());

  const allDisciplines = ['All', ...getAllDisciplines()];

  const filteredQuestions = useMemo(() => {
    let filtered = questionBank;

    // Filter by discipline
    if (selectedDiscipline !== 'All') {
      filtered = filtered.filter(q => q.discipline === selectedDiscipline);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(q => 
        q.question.toLowerCase().includes(query) ||
        q.discipline.toLowerCase().includes(query) ||
        Object.values(q.options).some(option => 
          option.toLowerCase().includes(query)
        )
      );
    }

    return filtered.sort((a, b) => {
      if (a.discipline === b.discipline) {
        return a.id - b.id;
      }
      return a.discipline.localeCompare(b.discipline);
    });
  }, [selectedDiscipline, searchQuery]);

  const toggleQuestionExpansion = (questionId: number) => {
    setExpandedQuestions(prev => {
      const newSet = new Set(prev);
      if (newSet.has(questionId)) {
        newSet.delete(questionId);
      } else {
        newSet.add(questionId);
      }
      return newSet;
    });
  };

  const expandAll = () => {
    setExpandedQuestions(new Set(filteredQuestions.map(q => q.id)));
  };

  const collapseAll = () => {
    setExpandedQuestions(new Set());
  };

  const getOptionStyle = (option: 'A' | 'B' | 'C' | 'D', correctAnswer: 'A' | 'B' | 'C' | 'D') => {
    if (option === correctAnswer) {
      return [styles.option, styles.correctOption];
    }
    return styles.option;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Review Questions</Text>
        <Text style={styles.subtitle}>
          {filteredQuestions.length} question{filteredQuestions.length !== 1 ? 's' : ''}
          {selectedDiscipline !== 'All' && ` in ${selectedDiscipline}`}
        </Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search questions..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          clearButtonMode="while-editing"
        />
      </View>

      {/* Discipline Filter */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.disciplineFilter}>
        {allDisciplines.map((discipline) => (
          <TouchableOpacity
            key={discipline}
            style={[
              styles.disciplineChip,
              selectedDiscipline === discipline && styles.disciplineChipSelected
            ]}
            onPress={() => setSelectedDiscipline(discipline)}
          >
            <Text style={[
              styles.disciplineChipText,
              selectedDiscipline === discipline && styles.disciplineChipTextSelected
            ]}>
              {discipline}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.actionButton} onPress={expandAll}>
          <Text style={styles.actionButtonText}>Expand All</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={collapseAll}>
          <Text style={styles.actionButtonText}>Collapse All</Text>
        </TouchableOpacity>
      </View>

      {/* Questions List */}
      <ScrollView style={styles.questionsContainer} showsVerticalScrollIndicator={false}>
        {filteredQuestions.map((question, index) => {
          const isExpanded = expandedQuestions.has(question.id);
          
          return (
            <View key={question.id} style={styles.questionCard}>
              <TouchableOpacity
                style={styles.questionHeader}
                onPress={() => toggleQuestionExpansion(question.id)}
              >
                <View style={styles.questionHeaderContent}>
                  <Text style={styles.questionNumber}>Q{index + 1}</Text>
                  <View style={styles.questionInfo}>
                    <Text style={styles.disciplineTag}>{question.discipline}</Text>
                    <Text style={styles.questionText} numberOfLines={isExpanded ? undefined : 2}>
                      {question.question}
                    </Text>
                  </View>
                  <Text style={styles.expandIcon}>{isExpanded ? '▼' : '▶'}</Text>
                </View>
              </TouchableOpacity>

              {isExpanded && (
                <View style={styles.questionDetails}>
                  <View style={styles.optionsContainer}>
                    {Object.entries(question.options).map(([key, value]) => (
                      <View
                        key={key}
                        style={getOptionStyle(key as 'A' | 'B' | 'C' | 'D', question.correctAnswer)}
                      >
                        <View style={styles.optionContent}>
                          <Text style={styles.optionLetter}>{key}.</Text>
                          <Text style={styles.optionText}>{value}</Text>
                          {key === question.correctAnswer && (
                            <Text style={styles.correctIcon}>✓</Text>
                          )}
                        </View>
                      </View>
                    ))}
                  </View>
                  
                  <View style={styles.answerSection}>
                    <Text style={styles.answerLabel}>Correct Answer:</Text>
                    <Text style={styles.answerText}>
                      {question.correctAnswer}. {question.options[question.correctAnswer]}
                    </Text>
                  </View>
                </View>
              )}
            </View>
          );
        })}

        {filteredQuestions.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No questions found</Text>
            <Text style={styles.emptyStateSubtext}>
              Try adjusting your search or filter criteria
            </Text>
          </View>
        )}

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  searchInput: {
    backgroundColor: 'white',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  disciplineFilter: {
    paddingHorizontal: 15,
    marginBottom: 15,
    maxHeight: 50,
  },
  disciplineChip: {
    backgroundColor: 'white',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    minWidth: 80,
    alignItems: 'center',
  },
  disciplineChipSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  disciplineChipText: {
    fontSize: 12,
    color: '#333',
    fontWeight: '500',
    textAlign: 'center',
  },
  disciplineChipTextSelected: {
    color: 'white',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  actionButton: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  actionButtonText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
  questionsContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  questionCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  questionHeader: {
    padding: 15,
  },
  questionHeaderContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  questionNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
    marginRight: 15,
    minWidth: 30,
  },
  questionInfo: {
    flex: 1,
  },
  disciplineTag: {
    fontSize: 12,
    color: '#666',
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    alignSelf: 'flex-start',
    marginBottom: 8,
    fontWeight: '500',
  },
  questionText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
    lineHeight: 22,
  },
  expandIcon: {
    fontSize: 16,
    color: '#666',
    marginLeft: 10,
  },
  questionDetails: {
    paddingHorizontal: 15,
    paddingBottom: 15,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    marginTop: 10,
    paddingTop: 15,
  },
  optionsContainer: {
    marginBottom: 15,
  },
  option: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  correctOption: {
    backgroundColor: '#e8f5e8',
    borderColor: '#4CAF50',
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionLetter: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginRight: 10,
    minWidth: 25,
  },
  optionText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
    lineHeight: 22,
  },
  correctIcon: {
    fontSize: 18,
    color: '#4CAF50',
    fontWeight: 'bold',
    marginLeft: 10,
  },
  answerSection: {
    backgroundColor: '#f0f8ff',
    borderRadius: 8,
    padding: 15,
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  answerLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 5,
  },
  answerText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
    lineHeight: 22,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  bottomPadding: {
    height: 20,
  },
});