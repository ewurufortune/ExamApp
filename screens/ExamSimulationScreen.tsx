import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import QuizQuestion from '../components/quiz/QuizQuestion';
import { Question, Discipline } from '../types';
import { getRandomQuestions, getAllDisciplines } from '../data/questions';

interface ExamSimulationScreenProps {
  examDuration?: number; // in minutes
  totalQuestions?: number;
}

const ExamSimulationScreen: React.FC<ExamSimulationScreenProps> = ({
  examDuration = 60, // 60 minutes default
  totalQuestions = 50
}) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: { answer: string; isCorrect: boolean } }>({});
  const [isComplete, setIsComplete] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [timeLeft, setTimeLeft] = useState(examDuration * 60); // Convert to seconds
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [showReview, setShowReview] = useState(false);

  useEffect(() => {
    initializeExam();
  }, []);

  useEffect(() => {
    if (!isPaused && timeLeft > 0 && !isComplete) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleTimeUp();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [isPaused, timeLeft, isComplete]);

  const initializeExam = () => {
    const allDisciplines = getAllDisciplines() as Discipline[];
    const examQuestions = getRandomQuestions(totalQuestions, allDisciplines);
    setQuestions(examQuestions);
    setCurrentQuestionIndex(0);
    setAnswers({});
    setIsComplete(false);
    setShowReview(false);
    setStartTime(new Date());
    setTimeLeft(examDuration * 60);
    setIsPaused(false);
  };

  const handleTimeUp = () => {
    Alert.alert(
      'Time\'s Up!',
      'The exam time has ended. Your answers will be submitted automatically.',
      [{ text: 'OK', onPress: () => completeExam() }]
    );
  };

  const handleAnswer = (answer: 'A' | 'B' | 'C' | 'D', isCorrect: boolean) => {
    const questionId = questions[currentQuestionIndex].id;
    setAnswers(prev => ({
      ...prev,
      [questionId]: { answer, isCorrect }
    }));

    // Don't auto-advance in exam mode - let user navigate manually
  };

  const goToQuestion = (index: number) => {
    setCurrentQuestionIndex(index);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const submitExam = () => {
    const answeredCount = Object.keys(answers).length;
    const unansweredCount = questions.length - answeredCount;

    if (unansweredCount > 0) {
      Alert.alert(
        'Incomplete Exam',
        `You have ${unansweredCount} unanswered question(s). Do you want to submit anyway?`,
        [
          { text: 'Continue Exam', style: 'cancel' },
          { text: 'Submit', onPress: completeExam }
        ]
      );
    } else {
      completeExam();
    }
  };

  const completeExam = () => {
    setIsComplete(true);
    setIsPaused(true);
  };

  const calculateResults = () => {
    const totalQuestions = questions.length;
    const answeredQuestions = Object.keys(answers).length;
    const correctAnswers = Object.values(answers).filter(a => a.isCorrect).length;
    const percentage = totalQuestions > 0 ? (correctAnswers / totalQuestions * 100).toFixed(1) : 0;
    
    const timeTaken = examDuration * 60 - timeLeft;
    const timePerQuestion = answeredQuestions > 0 ? Math.round(timeTaken / answeredQuestions) : 0;

    const allDisciplines = getAllDisciplines() as Discipline[];
    const disciplineStats = allDisciplines.map(discipline => {
      const disciplineQuestions = questions.filter(q => q.discipline === discipline);
      const answeredInDiscipline = disciplineQuestions.filter(q => answers[q.id]).length;
      const correctInDiscipline = disciplineQuestions.filter(q => 
        answers[q.id]?.isCorrect
      ).length;
      
      return {
        discipline,
        total: disciplineQuestions.length,
        answered: answeredInDiscipline,
        correct: correctInDiscipline,
        percentage: disciplineQuestions.length > 0 
          ? (correctInDiscipline / disciplineQuestions.length * 100).toFixed(1)
          : 0
      };
    }).filter(stat => stat.total > 0);

    return {
      totalQuestions,
      answeredQuestions,
      correctAnswers,
      percentage,
      timeTaken,
      timePerQuestion,
      disciplineStats
    };
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimeColor = () => {
    const percentage = (timeLeft / (examDuration * 60)) * 100;
    if (percentage < 10) return '#ff4444';
    if (percentage < 25) return '#ff8800';
    return '#007AFF';
  };

  if (questions.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Preparing Exam...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (isComplete) {
    const results = calculateResults();

    return (
      <SafeAreaView style={styles.container}>
        <ScrollView style={styles.resultsContainer}>
          <Text style={styles.resultsTitle}>Exam Complete!</Text>
          
          <View style={styles.finalScoreContainer}>
            <Text style={styles.finalScore}>{results.percentage}%</Text>
            <Text style={styles.finalScoreLabel}>Final Score</Text>
          </View>

          <View style={styles.examStatsContainer}>
            <View style={styles.examStatRow}>
              <Text style={styles.examStatLabel}>Questions Answered:</Text>
              <Text style={styles.examStatValue}>
                {results.answeredQuestions}/{results.totalQuestions}
              </Text>
            </View>
            
            <View style={styles.examStatRow}>
              <Text style={styles.examStatLabel}>Correct Answers:</Text>
              <Text style={styles.examStatValue}>{results.correctAnswers}</Text>
            </View>
            
            <View style={styles.examStatRow}>
              <Text style={styles.examStatLabel}>Time Taken:</Text>
              <Text style={styles.examStatValue}>{formatTime(results.timeTaken)}</Text>
            </View>
            
            <View style={styles.examStatRow}>
              <Text style={styles.examStatLabel}>Avg. per Question:</Text>
              <Text style={styles.examStatValue}>{results.timePerQuestion}s</Text>
            </View>
          </View>

          <View style={styles.disciplineBreakdown}>
            <Text style={styles.disciplineBreakdownTitle}>Performance by Discipline</Text>
            {results.disciplineStats.map((stat, index) => (
              <View key={index} style={styles.disciplineResult}>
                <View style={styles.disciplineHeader}>
                  <Text style={styles.disciplineResultName}>{stat.discipline}</Text>
                  <Text style={styles.disciplineResultScore}>{stat.percentage}%</Text>
                </View>
                <Text style={styles.disciplineResultDetails}>
                  {stat.correct}/{stat.total} correct ({stat.answered}/{stat.total} answered)
                </Text>
                <View style={styles.disciplineResultBar}>
                  <View 
                    style={[
                      styles.disciplineResultBarFill, 
                      { 
                        width: `${stat.percentage}%`,
                        backgroundColor: parseFloat(stat.percentage) >= 70 ? '#4CAF50' : '#ff4444'
                      }
                    ]} 
                  />
                </View>
              </View>
            ))}
          </View>
          
          <TouchableOpacity style={styles.retakeButton} onPress={initializeExam}>
            <Text style={styles.retakeButtonText}>Retake Exam</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.examHeader}>
        <View style={styles.examInfo}>
          <Text style={styles.examTitle}>Medical Lab Exam</Text>
          <Text style={styles.questionCounter}>
            Question {currentQuestionIndex + 1} of {questions.length}
          </Text>
        </View>
        
        <View style={styles.timeContainer}>
          <Text style={[styles.timeLeft, { color: getTimeColor() }]}>
            {formatTime(timeLeft)}
          </Text>
          <TouchableOpacity 
            style={styles.pauseButton}
            onPress={() => setIsPaused(!isPaused)}
          >
            <Text style={styles.pauseButtonText}>{isPaused ? '▶️' : '⏸️'}</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.examContent}>
        <QuizQuestion
          question={questions[currentQuestionIndex]}
          onAnswer={handleAnswer}
          showResult={false}
        />
      </ScrollView>

      <View style={styles.examFooter}>
        <View style={styles.navigationButtons}>
          <TouchableOpacity 
            style={[styles.navButton, currentQuestionIndex === 0 && styles.navButtonDisabled]}
            onPress={previousQuestion}
            disabled={currentQuestionIndex === 0}
          >
            <Text style={styles.navButtonText}>Previous</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.reviewButton} onPress={() => setShowReview(!showReview)}>
            <Text style={styles.reviewButtonText}>
              {showReview ? 'Hide Review' : 'Review'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.navButton, currentQuestionIndex === questions.length - 1 && styles.navButtonDisabled]}
            onPress={nextQuestion}
            disabled={currentQuestionIndex === questions.length - 1}
          >
            <Text style={styles.navButtonText}>Next</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={submitExam}>
          <Text style={styles.submitButtonText}>Submit Exam</Text>
        </TouchableOpacity>
      </View>

      {showReview && (
        <View style={styles.reviewPanel}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {questions.map((_, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.reviewItem,
                  index === currentQuestionIndex && styles.reviewItemActive,
                  answers[questions[index].id] && styles.reviewItemAnswered
                ]}
                onPress={() => goToQuestion(index)}
              >
                <Text style={styles.reviewItemText}>{index + 1}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
  },
  examHeader: {
    backgroundColor: 'white',
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  examInfo: {
    flex: 1,
  },
  examTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  questionCounter: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeLeft: {
    fontSize: 20,
    fontWeight: 'bold',
    marginRight: 10,
  },
  pauseButton: {
    padding: 8,
  },
  pauseButtonText: {
    fontSize: 16,
  },
  examContent: {
    flex: 1,
  },
  examFooter: {
    backgroundColor: 'white',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  navigationButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  navButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 80,
    alignItems: 'center',
  },
  navButtonDisabled: {
    backgroundColor: '#ccc',
  },
  navButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  reviewButton: {
    backgroundColor: '#666',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  reviewButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: '#ff4444',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  submitButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  reviewPanel: {
    backgroundColor: 'white',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    maxHeight: 80,
  },
  reviewItem: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5,
  },
  reviewItemActive: {
    backgroundColor: '#007AFF',
  },
  reviewItemAnswered: {
    backgroundColor: '#4CAF50',
  },
  reviewItemText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  resultsContainer: {
    flex: 1,
    padding: 20,
  },
  resultsTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
    marginBottom: 30,
  },
  finalScoreContainer: {
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  finalScore: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  finalScoreLabel: {
    fontSize: 16,
    color: '#666',
    fontWeight: '600',
  },
  examStatsContainer: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
  },
  examStatRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  examStatLabel: {
    fontSize: 16,
    color: '#666',
  },
  examStatValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  disciplineBreakdown: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
  },
  disciplineBreakdownTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  disciplineResult: {
    marginBottom: 20,
  },
  disciplineHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  disciplineResultName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  disciplineResultScore: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  disciplineResultDetails: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  disciplineResultBar: {
    height: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
  },
  disciplineResultBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  retakeButton: {
    backgroundColor: '#007AFF',
    borderRadius: 25,
    paddingVertical: 15,
    alignItems: 'center',
    marginBottom: 30,
  },
  retakeButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default ExamSimulationScreen;