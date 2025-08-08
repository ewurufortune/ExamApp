import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import QuizQuestion from '../components/quiz/QuizQuestion';
import { Question, Discipline } from '../types';
import { getRandomQuestions, getAllDisciplines } from '../data/questions';

interface PracticeQuizScreenProps {
  selectedDisciplines?: Discipline[];
  questionCount?: number;
  timeLimit?: number; // seconds per question
  timed?: boolean;
}

const PracticeQuizScreen: React.FC<PracticeQuizScreenProps> = ({
  selectedDisciplines = getAllDisciplines() as Discipline[],
  questionCount = 10,
  timeLimit = 30,
  timed = false
}) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: { answer: string; isCorrect: boolean } }>({});
  const [isComplete, setIsComplete] = useState(false);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [endTime, setEndTime] = useState<Date | null>(null);

  useEffect(() => {
    initializeQuiz();
  }, [selectedDisciplines, questionCount]);

  const initializeQuiz = () => {
    const quizQuestions = getRandomQuestions(questionCount, selectedDisciplines);
    setQuestions(quizQuestions);
    setCurrentQuestionIndex(0);
    setAnswers({});
    setIsComplete(false);
    setStartTime(new Date());
    setEndTime(null);
  };

  const handleAnswer = (answer: 'A' | 'B' | 'C' | 'D', isCorrect: boolean) => {
    const questionId = questions[currentQuestionIndex].id;
    setAnswers(prev => ({
      ...prev,
      [questionId]: { answer, isCorrect }
    }));

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      completeQuiz();
    }
  };

  const completeQuiz = () => {
    setEndTime(new Date());
    setIsComplete(true);
  };

  const calculateResults = () => {
    const totalQuestions = questions.length;
    const correctAnswers = Object.values(answers).filter(a => a.isCorrect).length;
    const percentage = totalQuestions > 0 ? (correctAnswers / totalQuestions * 100).toFixed(1) : 0;
    
    const timeTaken = startTime && endTime 
      ? Math.round((endTime.getTime() - startTime.getTime()) / 1000)
      : 0;

    const disciplineStats = selectedDisciplines.map(discipline => {
      const disciplineQuestions = questions.filter(q => q.discipline === discipline);
      const correctInDiscipline = disciplineQuestions.filter(q => 
        answers[q.id]?.isCorrect
      ).length;
      
      return {
        discipline,
        total: disciplineQuestions.length,
        correct: correctInDiscipline,
        percentage: disciplineQuestions.length > 0 
          ? (correctInDiscipline / disciplineQuestions.length * 100).toFixed(1)
          : 0
      };
    }).filter(stat => stat.total > 0);

    return {
      totalQuestions,
      correctAnswers,
      percentage,
      timeTaken,
      disciplineStats
    };
  };

  const restartQuiz = () => {
    initializeQuiz();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (questions.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>Loading Quiz...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (isComplete) {
    const results = calculateResults();

    return (
      <SafeAreaView style={styles.container}>
        <ScrollView style={styles.resultsContainer}>
          <Text style={styles.resultsTitle}>Quiz Complete!</Text>
          
          <View style={styles.overallStatsContainer}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{results.correctAnswers}</Text>
              <Text style={styles.statLabel}>Correct</Text>
            </View>
            
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{results.totalQuestions - results.correctAnswers}</Text>
              <Text style={styles.statLabel}>Incorrect</Text>
            </View>
            
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{results.percentage}%</Text>
              <Text style={styles.statLabel}>Score</Text>
            </View>
            
            {results.timeTaken > 0 && (
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>{formatTime(results.timeTaken)}</Text>
                <Text style={styles.statLabel}>Time</Text>
              </View>
            )}
          </View>

          {results.disciplineStats.length > 1 && (
            <View style={styles.disciplineStatsContainer}>
              <Text style={styles.disciplineStatsTitle}>Breakdown by Discipline</Text>
              {results.disciplineStats.map((stat, index) => (
                <View key={index} style={styles.disciplineStat}>
                  <Text style={styles.disciplineName}>{stat.discipline}</Text>
                  <Text style={styles.disciplineScore}>
                    {stat.correct}/{stat.total} ({stat.percentage}%)
                  </Text>
                  <View style={styles.disciplineBar}>
                    <View 
                      style={[
                        styles.disciplineBarFill, 
                        { width: `${stat.percentage}%` }
                      ]} 
                    />
                  </View>
                </View>
              ))}
            </View>
          )}
          
          <TouchableOpacity style={styles.restartButton} onPress={restartQuiz}>
            <Text style={styles.restartButtonText}>Take Another Quiz</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.progressText}>
          Question {currentQuestionIndex + 1} of {questions.length}
        </Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
      </View>

      <QuizQuestion
        question={questions[currentQuestionIndex]}
        onAnswer={handleAnswer}
        timeLimit={timed ? timeLimit : undefined}
        showResult={true}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  progressText: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#eee',
    borderRadius: 3,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#007AFF',
    borderRadius: 3,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 18,
    color: '#666',
  },
  resultsContainer: {
    flex: 1,
    padding: 20,
  },
  resultsTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 30,
  },
  overallStatsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  statCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    minWidth: '45%',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  disciplineStatsContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 30,
  },
  disciplineStatsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  disciplineStat: {
    marginBottom: 15,
  },
  disciplineName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  disciplineScore: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  disciplineBar: {
    height: 6,
    backgroundColor: '#eee',
    borderRadius: 3,
  },
  disciplineBarFill: {
    height: '100%',
    backgroundColor: '#007AFF',
    borderRadius: 3,
  },
  restartButton: {
    backgroundColor: '#007AFF',
    borderRadius: 25,
    paddingVertical: 15,
    paddingHorizontal: 30,
    alignItems: 'center',
    marginBottom: 30,
  },
  restartButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default PracticeQuizScreen;