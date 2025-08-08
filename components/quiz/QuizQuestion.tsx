import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Question } from '../../types';

interface QuizQuestionProps {
  question: Question;
  onAnswer: (answer: 'A' | 'B' | 'C' | 'D', isCorrect: boolean) => void;
  timeLimit?: number; // seconds
  showResult?: boolean;
}

const QuizQuestion: React.FC<QuizQuestionProps> = ({ 
  question, 
  onAnswer, 
  timeLimit,
  showResult = true 
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [timeLeft, setTimeLeft] = useState(timeLimit || 0);
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    if (timeLimit && timeLimit > 0) {
      setTimeLeft(timeLimit);
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            if (!answered) {
              handleTimeout();
            }
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [timeLimit, answered]);

  const handleTimeout = () => {
    if (!answered) {
      setAnswered(true);
      onAnswer('A', false); // Default to A when timeout, marked as incorrect
    }
  };

  const handleAnswerSelection = (answer: 'A' | 'B' | 'C' | 'D') => {
    if (answered) return;
    
    setSelectedAnswer(answer);
    setAnswered(true);
    const isCorrect = answer === question.correctAnswer;
    
    setTimeout(() => {
      onAnswer(answer, isCorrect);
    }, showResult ? 1500 : 0);
  };

  const getOptionStyle = (option: 'A' | 'B' | 'C' | 'D') => {
    if (!answered || !selectedAnswer) {
      return styles.option;
    }

    if (option === question.correctAnswer) {
      return [styles.option, styles.correctOption];
    }

    if (option === selectedAnswer && option !== question.correctAnswer) {
      return [styles.option, styles.incorrectOption];
    }

    return [styles.option, styles.disabledOption];
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.discipline}>{question.discipline}</Text>
        {timeLimit && timeLimit > 0 && (
          <Text style={[
            styles.timer, 
            timeLeft < 10 ? styles.timerUrgent : undefined
          ]}>
            {formatTime(timeLeft)}
          </Text>
        )}
      </View>

      <Text style={styles.questionText}>{question.question}</Text>

      <View style={styles.optionsContainer}>
        {Object.entries(question.options).map(([key, value]) => (
          <TouchableOpacity
            key={key}
            style={getOptionStyle(key as 'A' | 'B' | 'C' | 'D')}
            onPress={() => handleAnswerSelection(key as 'A' | 'B' | 'C' | 'D')}
            disabled={answered}
          >
            <View style={styles.optionContent}>
              <Text style={styles.optionLetter}>{key}</Text>
              <Text style={styles.optionText}>{value}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {answered && showResult && (
        <View style={styles.resultContainer}>
          <Text style={[
            styles.resultText,
            selectedAnswer === question.correctAnswer 
              ? styles.correctText 
              : styles.incorrectText
          ]}>
            {selectedAnswer === question.correctAnswer ? 'Correct!' : 'Incorrect!'}
          </Text>
          {selectedAnswer !== question.correctAnswer && (
            <Text style={styles.explanationText}>
              Correct answer: {question.correctAnswer}. {question.options[question.correctAnswer]}
            </Text>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  discipline: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  timer: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  timerUrgent: {
    color: '#ff4444',
    backgroundColor: '#ffe6e6',
  },
  questionText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 30,
    lineHeight: 24,
  },
  optionsContainer: {
    gap: 15,
  },
  option: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  correctOption: {
    borderColor: '#4CAF50',
    backgroundColor: '#e8f5e8',
  },
  incorrectOption: {
    borderColor: '#f44336',
    backgroundColor: '#ffeaea',
  },
  disabledOption: {
    opacity: 0.6,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  optionLetter: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
    marginRight: 12,
    minWidth: 20,
  },
  optionText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  resultContainer: {
    marginTop: 30,
    padding: 20,
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
  },
  resultText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  correctText: {
    color: '#4CAF50',
  },
  incorrectText: {
    color: '#f44336',
  },
  explanationText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default QuizQuestion;