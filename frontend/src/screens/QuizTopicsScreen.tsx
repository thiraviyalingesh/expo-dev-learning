import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Card from '../components/Card';
import Button from '../components/Button';
import Colors from '../constants/Colors';

export default function QuizTopicsScreen({ navigation }: any) {
  const examCategories = [
    {
      name: 'NEET',
      icon: '⚕️',
      description: 'Medical entrance exam preparation',
      subjects: ['Physics', 'Chemistry', 'Biology'],
      tests: 500,
      color: Colors.accent,
    },
    {
      name: 'JEE Main',
      icon: '🎓',
      description: 'Engineering entrance exam preparation',
      subjects: ['Physics', 'Chemistry', 'Mathematics'],
      tests: 600,
      color: Colors.primary,
    },
    {
      name: 'JEE Advanced',
      icon: '🏆',
      description: 'IIT entrance exam preparation',
      subjects: ['Physics', 'Chemistry', 'Mathematics'],
      tests: 400,
      color: Colors.secondary,
    },
    {
      name: 'Olympiad',
      icon: '🏅',
      description: 'Science & Math Olympiad preparation',
      subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology'],
      tests: 300,
      color: Colors.accentOrange,
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Header />

      {/* Page Header */}
      <View style={styles.pageHeader}>
        <Text style={styles.pageTitle}>Explore Quiz Topics</Text>
        <Text style={styles.pageSubtitle}>
          Choose your exam and start practicing with our comprehensive test series
        </Text>
      </View>

      {/* Exam Categories */}
      <View style={styles.section}>
        {examCategories.map((category, index) => (
          <Card key={index} style={styles.categoryCard}>
            <View style={styles.categoryHeader}>
              <View style={[styles.iconContainer, { backgroundColor: category.color + '20' }]}>
                <Text style={styles.categoryIcon}>{category.icon}</Text>
              </View>
              <View style={styles.categoryInfo}>
                <Text style={styles.categoryName}>{category.name}</Text>
                <Text style={styles.categoryDescription}>{category.description}</Text>
              </View>
              <TouchableOpacity>
                <Text style={styles.arrowIcon}>→</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.categoryDetails}>
              <View style={styles.subjectsContainer}>
                <Text style={styles.detailLabel}>Subjects:</Text>
                <View style={styles.subjectTags}>
                  {category.subjects.map((subject, idx) => (
                    <View key={idx} style={[styles.subjectTag, { borderColor: category.color }]}>
                      <Text style={[styles.subjectText, { color: category.color }]}>
                        {subject}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>

              <View style={styles.statsRow}>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>{category.tests}+</Text>
                  <Text style={styles.statLabel}>Tests Available</Text>
                </View>
                <Button
                  title="Start Practicing"
                  onPress={() => alert(`Starting ${category.name} tests`)}
                  size="small"
                  style={styles.startButton}
                />
              </View>
            </View>
          </Card>
        ))}
      </View>

      {/* Additional Info Section */}
      <View style={styles.infoSection}>
        <Card style={styles.infoCard}>
          <Text style={styles.infoTitle}>📚 What You Get</Text>
          <View style={styles.infoList}>
            <Text style={styles.infoItem}>✓ Exam pattern-based questions</Text>
            <Text style={styles.infoItem}>✓ Detailed solutions & explanations</Text>
            <Text style={styles.infoItem}>✓ Performance analytics</Text>
            <Text style={styles.infoItem}>✓ Time-bound practice tests</Text>
            <Text style={styles.infoItem}>✓ All India ranking</Text>
          </View>
          <Button
            title="View Pricing Plans"
            onPress={() => navigation.navigate('Pricing')}
            style={styles.pricingButton}
          />
        </Card>
      </View>

      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  pageHeader: {
    paddingVertical: 60,
    paddingHorizontal: 20,
    backgroundColor: Colors.white,
    alignItems: 'center',
  },
  pageTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 12,
    textAlign: 'center',
  },
  pageSubtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    maxWidth: 600,
  },
  section: {
    paddingVertical: 40,
    paddingHorizontal: 20,
    maxWidth: 900,
    marginHorizontal: 'auto',
    width: '100%',
  },
  categoryCard: {
    marginBottom: 24,
    padding: 24,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  categoryIcon: {
    fontSize: 32,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  categoryDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  arrowIcon: {
    fontSize: 24,
    color: Colors.textSecondary,
  },
  categoryDetails: {
    borderTopWidth: 1,
    borderTopColor: Colors.backgroundDark,
    paddingTop: 20,
  },
  subjectsContainer: {
    marginBottom: 20,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  subjectTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  subjectTag: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
  },
  subjectText: {
    fontSize: 12,
    fontWeight: '500',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  startButton: {
    minWidth: 150,
  },
  infoSection: {
    paddingVertical: 40,
    paddingHorizontal: 20,
    backgroundColor: Colors.backgroundDark,
  },
  infoCard: {
    maxWidth: 600,
    marginHorizontal: 'auto',
    padding: 32,
  },
  infoTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 20,
    textAlign: 'center',
  },
  infoList: {
    marginBottom: 24,
  },
  infoItem: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 12,
    lineHeight: 24,
  },
  pricingButton: {
    width: '100%',
  },
});
