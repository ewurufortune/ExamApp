import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Discipline } from '../../types';
import { getAllDisciplines, getQuestionsByDiscipline } from '../../data/questions';

interface ProgressData {
  discipline: Discipline;
  totalQuestions: number;
  studiedQuestions: number;
  correctAnswers: number;
  accuracy: number;
  isWeakPoint: boolean;
  level: number;
}

export default function ProgressScreen() {
  const [progressData, setProgressData] = useState<ProgressData[]>([]);
  const [overallStats, setOverallStats] = useState({
    totalXP: 1250,
    currentLevel: 8,
    xpToNextLevel: 250,
    totalCorrect: 347,
    totalStudied: 423,
    currentStreak: 12,
    bestStreak: 28
  });

  useEffect(() => {
    loadProgressData();
  }, []);

  const loadProgressData = () => {
    const allDisciplines = getAllDisciplines() as Discipline[];
    
    const mockProgressData: ProgressData[] = allDisciplines.map((discipline) => {
      const totalQuestions = getQuestionsByDiscipline(discipline).length;
      const studiedQuestions = Math.floor(totalQuestions * (0.3 + Math.random() * 0.7));
      const correctAnswers = Math.floor(studiedQuestions * (0.5 + Math.random() * 0.4));
      const accuracy = studiedQuestions > 0 ? (correctAnswers / studiedQuestions) * 100 : 0;
      
      return {
        discipline,
        totalQuestions,
        studiedQuestions,
        correctAnswers,
        accuracy: Math.round(accuracy),
        isWeakPoint: accuracy < 70,
        level: Math.floor(accuracy / 10) + 1
      };
    });

    setProgressData(mockProgressData);
  };

  const getLevelColor = (level: number) => {
    if (level >= 9) return '#4CAF50';
    if (level >= 7) return '#FF9800';
    if (level >= 5) return '#2196F3';
    return '#f44336';
  };

  const getXPForLevel = (level: number) => {
    return level * 150;
  };

  const weakPoints = progressData.filter(p => p.isWeakPoint);
  const strongPoints = progressData.filter(p => !p.isWeakPoint && p.accuracy >= 80);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        <Text style={styles.title}>Your Progress</Text>
        <Text style={styles.subtitle}>Track your learning journey and identify areas for improvement</Text>

        {/* Overall Stats */}
        <View style={styles.overallStatsContainer}>
          <Text style={styles.sectionTitle}>Overall Performance</Text>
          
          <View style={styles.levelCard}>
            <View style={styles.levelHeader}>
              <Text style={styles.levelTitle}>Level {overallStats.currentLevel}</Text>
              <Text style={styles.xpText}>{overallStats.totalXP} XP</Text>
            </View>
            <View style={styles.xpBar}>
              <View style={[
                styles.xpBarFill, 
                { width: `${(overallStats.xpToNextLevel / getXPForLevel(overallStats.currentLevel + 1)) * 100}%` }
              ]} />
            </View>
            <Text style={styles.xpToNext}>
              {overallStats.xpToNextLevel} XP to Level {overallStats.currentLevel + 1}
            </Text>
          </View>

          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{overallStats.totalCorrect}</Text>
              <Text style={styles.statLabel}>Correct</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{overallStats.totalStudied}</Text>
              <Text style={styles.statLabel}>Studied</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>
                {Math.round((overallStats.totalCorrect / overallStats.totalStudied) * 100)}%
              </Text>
              <Text style={styles.statLabel}>Accuracy</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{overallStats.currentStreak}</Text>
              <Text style={styles.statLabel}>Streak</Text>
            </View>
          </View>
        </View>

        {/* Weak Points Alert */}
        {weakPoints.length > 0 && (
          <View style={styles.alertSection}>
            <Text style={styles.alertTitle}>⚠️ Areas Need Attention ({weakPoints.length})</Text>
            {weakPoints.map((item, index) => (
              <View key={index} style={styles.weakPointItem}>
                <Text style={styles.weakPointName}>{item.discipline}</Text>
                <Text style={styles.weakPointScore}>{item.accuracy}%</Text>
              </View>
            ))}
          </View>
        )}

        {/* Strong Points */}
        {strongPoints.length > 0 && (
          <View style={styles.successSection}>
            <Text style={styles.successTitle}>🎯 Strong Areas ({strongPoints.length})</Text>
            {strongPoints.map((item, index) => (
              <View key={index} style={styles.strongPointItem}>
                <Text style={styles.strongPointName}>{item.discipline}</Text>
                <Text style={styles.strongPointScore}>{item.accuracy}%</Text>
              </View>
            ))}
          </View>
        )}

        {/* Detailed Progress */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Discipline Progress</Text>
          
          {progressData.map((item, index) => (
            <View key={index} style={styles.progressItem}>
              <View style={styles.progressHeader}>
                <Text style={styles.disciplineName}>{item.discipline}</Text>
                <View style={styles.levelBadge} backgroundColor={getLevelColor(item.level)}>
                  <Text style={styles.levelBadgeText}>L{item.level}</Text>
                </View>
              </View>
              
              <View style={styles.progressStats}>
                <Text style={styles.progressStat}>
                  {item.studiedQuestions}/{item.totalQuestions} studied
                </Text>
                <Text style={styles.progressStat}>
                  {item.correctAnswers} correct ({item.accuracy}%)
                </Text>
              </View>
              
              <View style={styles.progressBarContainer}>
                <View style={styles.progressBar}>
                  <View style={[
                    styles.progressBarFill,
                    { 
                      width: `${(item.studiedQuestions / item.totalQuestions) * 100}%`,
                      backgroundColor: item.isWeakPoint ? '#ff4444' : '#4CAF50'
                    }
                  ]} />
                </View>
                <Text style={styles.progressPercentage}>
                  {Math.round((item.studiedQuestions / item.totalQuestions) * 100)}%
                </Text>
              </View>
              
              <View style={styles.accuracyBar}>
                <Text style={styles.accuracyLabel}>Accuracy:</Text>
                <View style={styles.accuracyBarTrack}>
                  <View style={[
                    styles.accuracyBarFill,
                    { 
                      width: `${item.accuracy}%`,
                      backgroundColor: item.accuracy >= 80 ? '#4CAF50' : 
                                      item.accuracy >= 70 ? '#FF9800' : '#ff4444'
                    }
                  ]} />
                </View>
                <Text style={styles.accuracyPercentage}>{item.accuracy}%</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Achievements */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Achievements</Text>
          <View style={styles.achievementsList}>
            <View style={styles.achievement}>
              <Text style={styles.achievementIcon}>🔥</Text>
              <View style={styles.achievementContent}>
                <Text style={styles.achievementTitle}>Hot Streak!</Text>
                <Text style={styles.achievementDesc}>12 correct answers in a row</Text>
              </View>
            </View>
            <View style={styles.achievement}>
              <Text style={styles.achievementIcon}>📚</Text>
              <View style={styles.achievementContent}>
                <Text style={styles.achievementTitle}>Study Master</Text>
                <Text style={styles.achievementDesc}>100 questions studied this week</Text>
              </View>
            </View>
            <View style={styles.achievement}>
              <Text style={styles.achievementIcon}>🎯</Text>
              <View style={styles.achievementContent}>
                <Text style={styles.achievementTitle}>Perfect Score</Text>
                <Text style={styles.achievementDesc}>100% accuracy in Hematology</Text>
              </View>
            </View>
          </View>
        </View>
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
  overallStatsContainer: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  levelCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },
  levelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  levelTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  xpText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  xpBar: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginBottom: 8,
  },
  xpBarFill: {
    height: '100%',
    backgroundColor: '#007AFF',
    borderRadius: 4,
  },
  xpToNext: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
  },
  statCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    minWidth: '22%',
    flex: 1,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
  },
  alertSection: {
    backgroundColor: '#fff3cd',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#856404',
    marginBottom: 10,
  },
  weakPointItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5,
  },
  weakPointName: {
    fontSize: 14,
    color: '#856404',
    flex: 1,
  },
  weakPointScore: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#856404',
  },
  successSection: {
    backgroundColor: '#d4edda',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },
  successTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#155724',
    marginBottom: 10,
  },
  strongPointItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5,
  },
  strongPointName: {
    fontSize: 14,
    color: '#155724',
    flex: 1,
  },
  strongPointScore: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#155724',
  },
  section: {
    marginBottom: 30,
  },
  progressItem: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  disciplineName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  levelBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  levelBadgeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: 'white',
  },
  progressStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  progressStat: {
    fontSize: 12,
    color: '#666',
  },
  progressBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#e0e0e0',
    borderRadius: 3,
    marginRight: 10,
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressPercentage: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
    minWidth: 35,
    textAlign: 'right',
  },
  accuracyBar: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  accuracyLabel: {
    fontSize: 12,
    color: '#666',
    marginRight: 10,
  },
  accuracyBarTrack: {
    flex: 1,
    height: 4,
    backgroundColor: '#e0e0e0',
    borderRadius: 2,
    marginRight: 10,
  },
  accuracyBarFill: {
    height: '100%',
    borderRadius: 2,
  },
  accuracyPercentage: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
    minWidth: 35,
    textAlign: 'right',
  },
  achievementsList: {
    gap: 12,
  },
  achievement: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  achievementIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  achievementDesc: {
    fontSize: 14,
    color: '#666',
  },
});