import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Question } from '../../types';

interface FlashCardProps {
  question: Question;
  onCorrect: () => void;
  onIncorrect: () => void;
  showResult?: boolean;
}

const { width } = Dimensions.get('window');

const FlashCard: React.FC<FlashCardProps> = ({ 
  question, 
  onCorrect, 
  onIncorrect, 
  showResult = false 
}) => {
  const [isRevealed, setIsRevealed] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const handleTap = () => {
    if (!isRevealed) {
      setIsRevealed(true);
    }
  };

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswer(answer);
    const isCorrect = answer === question.correctAnswer;
    
    setTimeout(() => {
      if (isCorrect) {
        onCorrect();
      } else {
        onIncorrect();
      }
      // Reset for next card
      setIsRevealed(false);
      setSelectedAnswer(null);
    }, 1000);
  };

  const getOptionColor = (option: string) => {
    if (!selectedAnswer) return '#f0f0f0';
    if (option === question.correctAnswer) return '#4CAF50';
    if (option === selectedAnswer && option !== question.correctAnswer) return '#f44336';
    return '#f0f0f0';
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.card} 
        onPress={handleTap}
        activeOpacity={0.8}
      >
        <View style={styles.cardContent}>
          <Text style={styles.discipline}>{question.discipline}</Text>
          <Text style={styles.questionText}>{question.question}</Text>
          
          {!isRevealed && (
            <View style={styles.tapHint}>
              <Text style={styles.tapHintText}>Tap to reveal answer options</Text>
            </View>
          )}
          
          {isRevealed && (
            <View style={styles.optionsContainer}>
              {Object.entries(question.options).map(([key, value]) => (
                <TouchableOpacity
                  key={key}
                  style={[
                    styles.option,
                    { backgroundColor: getOptionColor(key) }
                  ]}
                  onPress={() => handleAnswerSelect(key)}
                  disabled={selectedAnswer !== null}
                >
                  <Text style={styles.optionText}>
                    {key}. {value}
                  </Text>
                </TouchableOpacity>
              ))}
              
              {selectedAnswer && (
                <View style={styles.resultContainer}>
                  <Text style={[
                    styles.resultText,
                    selectedAnswer === question.correctAnswer 
                      ? styles.correctText 
                      : styles.incorrectText
                  ]}>
                    {selectedAnswer === question.correctAnswer ? 'Correct!' : 'Incorrect!'}
                  </Text>
                  <Text style={styles.correctAnswerText}>
                    Correct answer: {question.correctAnswer}. {question.options[question.correctAnswer]}
                  </Text>
                </View>
              )}
            </View>
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    width: width - 40,
    minHeight: 400,
    maxHeight: '80%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardContent: {
    flexGrow: 1,
  },
  discipline: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
    marginBottom: 15,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  questionText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 20,
    lineHeight: 24,
  },
  tapHint: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    borderRadius: 10,
    padding: 30,
    borderStyle: 'dashed',
    borderWidth: 2,
    borderColor: '#ccc',
  },
  tapHintText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  optionsContainer: {
    marginTop: 20,
  },
  option: {
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
  resultContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
  },
  resultText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  correctText: {
    color: '#4CAF50',
  },
  incorrectText: {
    color: '#f44336',
  },
  correctAnswerText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});

export default FlashCard;