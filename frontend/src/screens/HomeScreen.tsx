import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Card from '../components/Card';
import Colors from '../constants/Colors';
import {
  UsersIcon,
  DocumentIcon,
  TrophyIcon,
  StarIcon,
  TargetIcon,
  ChartIcon,
  GraduationIcon,
  LightningIcon,
  MedicalIcon,
  CodeIcon,
  BriefcaseIcon,
  CpuIcon,
  FileTextIcon,
  QuoteIcon,
} from '../components/Icons';

export default function HomeScreen({ navigation }: any) {
  const stats = [
    { number: '100K+', label: 'Active Students', Icon: UsersIcon, color: Colors.brand.primary },
    { number: '5000+', label: 'Mock Tests', Icon: DocumentIcon, color: Colors.success.main },
    { number: '540+', label: 'Scored 99%ile', Icon: TrophyIcon, color: Colors.error.main },
    { number: '4.8', label: 'User Rating', Icon: StarIcon, color: Colors.warning.main },
  ];

  const features = [
    {
      Icon: TargetIcon,
      title: 'Exam-Like Experience',
      description: 'Practice with tests that mirror actual exam patterns and difficulty levels',
      color: Colors.brand2.cyan,
    },
    {
      Icon: ChartIcon,
      title: 'Advanced Analytics',
      description: 'Track your progress with detailed performance insights and weak area analysis',
      color: Colors.success.main,
    },
    {
      Icon: GraduationIcon,
      title: 'Expert Solutions',
      description: 'Learn from detailed video explanations by top educators and mentors',
      color: Colors.error.main,
    },
    {
      Icon: LightningIcon,
      title: 'Instant Results',
      description: 'Get immediate feedback with comprehensive explanations for every question',
      color: Colors.warning.main,
    },
  ];

  const exams = [
    { name: 'JEE Main', tests: '1000+', Icon: CodeIcon, color: Colors.brand2.cyan, students: '50K+' },
    { name: 'JEE Advanced', tests: '800+', Icon: CodeIcon, color: Colors.brand.primary, students: '30K+' },
    { name: 'NEET', tests: '1200+', Icon: MedicalIcon, color: Colors.success.main, students: '60K+' },
    { name: 'CAT', tests: '500+', Icon: BriefcaseIcon, color: Colors.error.main, students: '25K+' },
    { name: 'GATE', tests: '600+', Icon: CpuIcon, color: Colors.info.main, students: '20K+' },
    { name: 'SSC', tests: '900+', Icon: FileTextIcon, color: Colors.warning.main, students: '40K+' },
  ];

  const testimonials = [
    {
      name: 'Rahul Sharma',
      score: 'JEE Main - 99.8%ile',
      text: 'QuizBuzz helped me identify my weak areas and improve systematically. The mock tests were exactly like the real exam!',
      initial: 'RS',
    },
    {
      name: 'Priya Patel',
      score: 'NEET - 680/720',
      text: 'The detailed analytics and performance tracking made all the difference. I could see my progress every single day.',
      initial: 'PP',
    },
    {
      name: 'Arjun Kumar',
      score: 'JEE Advanced - AIR 245',
      text: 'Best platform for serious preparation. The video solutions by expert teachers cleared all my doubts.',
      initial: 'AK',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Header />

      {/* Hero Section - Brand Colors */}
      <LinearGradient
        colors={Colors.gradients.hero}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <View style={styles.heroContent}>
          <View style={styles.heroTextContainer}>
            <Text style={styles.heroSubheading}>India's #1 Mock Test Platform</Text>
            <Text style={styles.heroTitle}>
              Ace Your{'\n'}
              <Text style={styles.heroTitleHighlight}>Competitive Exams</Text>
            </Text>
            <Text style={styles.heroDescription}>
              Join 100,000+ students preparing for JEE, NEET, CAT, GATE and other competitive exams with our comprehensive mock test platform
            </Text>

            {/* Hero CTA Buttons */}
            <View style={styles.heroButtons}>
              <TouchableOpacity
                style={styles.primaryCTA}
                onPress={() => navigation.navigate('Login')}
              >
                <LinearGradient
                  colors={Colors.gradients.cta}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.gradientButton}
                >
                  <Text style={styles.primaryCTAText}>Start Free Trial</Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryCTA}
                onPress={() => navigation.navigate('Pricing')}
              >
                <Text style={styles.secondaryCTAText}>View Pricing →</Text>
              </TouchableOpacity>
            </View>

            {/* Trust Badges */}
            <View style={styles.trustBadges}>
              <Text style={styles.trustBadge}>✓ No Credit Card Required</Text>
              <Text style={styles.trustBadge}>✓ 7-Day Money Back</Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* Stats Section - Floating Cards with SVG Icons */}
      <View style={styles.statsWrapper}>
        <View style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <Card key={index} style={styles.statCard} elevated>
              <View style={[styles.statIcon, { backgroundColor: stat.color + '15' }]}>
                <stat.Icon size={40} color={stat.color} />
              </View>
              <Text style={[styles.statNumber, { color: stat.color }]}>{stat.number}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </Card>
          ))}
        </View>
      </View>

      {/* Features Section with SVG Icons */}
      <View style={styles.section}>
        <Text style={styles.sectionSubtitle}>WHY CHOOSE US</Text>
        <Text style={styles.sectionTitle}>Everything You Need to Succeed</Text>
        <View style={styles.featuresGrid}>
          {features.map((feature, index) => (
            <Card key={index} style={styles.featureCard} elevated>
              <View style={[styles.featureIcon, { backgroundColor: feature.color + '15' }]}>
                <feature.Icon size={48} color={feature.color} />
              </View>
              <Text style={styles.featureTitle}>{feature.title}</Text>
              <Text style={styles.featureDescription}>{feature.description}</Text>
            </Card>
          ))}
        </View>
      </View>

      {/* Exams Section - SVG Icons */}
      <View style={styles.examsSection}>
        <Text style={styles.sectionSubtitle}>POPULAR EXAMS</Text>
        <Text style={styles.sectionTitle}>Choose Your Exam</Text>
        <View style={styles.examsGrid}>
          {exams.map((exam, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => navigation.navigate('QuizTopics')}
            >
              <Card style={styles.examCard} elevated>
                <LinearGradient
                  colors={[exam.color, exam.color + 'cc']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.examHeader}
                >
                  <exam.Icon size={64} color="#FFFFFF" />
                </LinearGradient>
                <View style={styles.examBody}>
                  <Text style={styles.examName}>{exam.name}</Text>
                  <View style={styles.examStats}>
                    <View style={styles.examStat}>
                      <Text style={styles.examStatNumber}>{exam.tests}</Text>
                      <Text style={styles.examStatLabel}>Tests</Text>
                    </View>
                    <View style={styles.examStatDivider} />
                    <View style={styles.examStat}>
                      <Text style={styles.examStatNumber}>{exam.students}</Text>
                      <Text style={styles.examStatLabel}>Students</Text>
                    </View>
                  </View>
                  <TouchableOpacity style={styles.examButton}>
                    <Text style={[styles.examButtonText, { color: exam.color }]}>
                      Start Practicing →
                    </Text>
                  </TouchableOpacity>
                </View>
              </Card>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Testimonials Section */}
      <View style={styles.testimonialsSection}>
        <Text style={styles.sectionSubtitle}>SUCCESS STORIES</Text>
        <Text style={styles.sectionTitle}>What Our Students Say</Text>
        <View style={styles.testimonialsGrid}>
          {testimonials.map((testimonial, index) => (
            <Card key={index} style={styles.testimonialCard} elevated>
              <View style={styles.quoteIconWrapper}>
                <QuoteIcon size={64} color={Colors.brand2.cyan} />
              </View>
              <Text style={styles.testimonialText}>{testimonial.text}</Text>
              <View style={styles.testimonialFooter}>
                <View style={styles.testimonialAvatar}>
                  <Text style={styles.testimonialInitials}>{testimonial.initial}</Text>
                </View>
                <View>
                  <Text style={styles.testimonialName}>{testimonial.name}</Text>
                  <Text style={styles.testimonialScore}>{testimonial.score}</Text>
                </View>
              </View>
            </Card>
          ))}
        </View>
      </View>

      {/* Final CTA Section */}
      <View style={styles.finalCTA}>
        <LinearGradient
          colors={Colors.gradients.cta}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.finalCTAGradient}
        >
          <Text style={styles.finalCTATitle}>Ready to Start Your Journey?</Text>
          <Text style={styles.finalCTAText}>
            Join thousands of successful students today
          </Text>
          <TouchableOpacity
            style={styles.finalCTAButton}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.finalCTAButtonText}>Get Started Free</Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>

      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.secondary,
  },

  // HERO SECTION
  hero: {
    paddingTop: 80,
    paddingBottom: 120,
    paddingHorizontal: 20,
  },
  heroContent: {
    maxWidth: 1200,
    marginHorizontal: 'auto',
  },
  heroTextContainer: {
    maxWidth: 700,
  },
  heroSubheading: {
    fontSize: 14,
    color: Colors.brand2.cyan,
    fontWeight: '600',
    marginBottom: 16,
    letterSpacing: 1,
  },
  heroTitle: {
    fontSize: 56,
    fontWeight: 'bold',
    color: Colors.text.inverse,
    marginBottom: 20,
    lineHeight: 64,
  },
  heroTitleHighlight: {
    color: Colors.brand2.cyan,
  },
  heroDescription: {
    fontSize: 18,
    color: Colors.neutral[400],
    lineHeight: 28,
    marginBottom: 32,
  },
  heroButtons: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
    flexWrap: 'wrap',
  },
  primaryCTA: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  gradientButton: {
    paddingVertical: 16,
    paddingHorizontal: 32,
  },
  primaryCTAText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text.inverse,
  },
  secondaryCTA: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.neutral[400] + '33',
  },
  secondaryCTAText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.inverse,
  },
  trustBadges: {
    flexDirection: 'row',
    gap: 24,
    flexWrap: 'wrap',
  },
  trustBadge: {
    fontSize: 14,
    color: Colors.neutral[400],
  },

  // STATS SECTION
  statsWrapper: {
    marginTop: -60,
    paddingHorizontal: 20,
    marginBottom: 80,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 20,
    maxWidth: 1200,
    marginHorizontal: 'auto',
  },
  statCard: {
    flex: 1,
    minWidth: 200,
    padding: 32,
    alignItems: 'center',
    backgroundColor: Colors.background.primary,
    borderRadius: 16,
  },
  statIcon: {
    width: 80,
    height: 80,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  statNumber: {
    fontSize: 40,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 14,
    color: Colors.text.secondary,
    fontWeight: '500',
  },

  // FEATURES SECTION
  section: {
    paddingVertical: 80,
    paddingHorizontal: 20,
  },
  sectionSubtitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.brand2.cyan,
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: 2,
  },
  sectionTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: Colors.text.primary,
    textAlign: 'center',
    marginBottom: 60,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 24,
    maxWidth: 1200,
    marginHorizontal: 'auto',
  },
  featureCard: {
    flex: 1,
    minWidth: 250,
    padding: 32,
    backgroundColor: Colors.background.primary,
    borderRadius: 16,
  },
  featureIcon: {
    width: 88,
    height: 88,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  featureTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: 12,
  },
  featureDescription: {
    fontSize: 15,
    color: Colors.text.secondary,
    lineHeight: 24,
  },

  // EXAMS SECTION
  examsSection: {
    paddingVertical: 80,
    paddingHorizontal: 20,
    backgroundColor: Colors.background.primary,
  },
  examsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 24,
    maxWidth: 1200,
    marginHorizontal: 'auto',
  },
  examCard: {
    width: 320,
    backgroundColor: Colors.background.primary,
    borderRadius: 16,
    overflow: 'hidden',
  },
  examHeader: {
    height: 140,
    alignItems: 'center',
    justifyContent: 'center',
  },
  examBody: {
    padding: 24,
  },
  examName: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: 20,
    textAlign: 'center',
  },
  examStats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  examStat: {
    alignItems: 'center',
    flex: 1,
  },
  examStatNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text.primary,
  },
  examStatLabel: {
    fontSize: 12,
    color: Colors.text.secondary,
    marginTop: 4,
  },
  examStatDivider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.border.light,
  },
  examButton: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  examButtonText: {
    fontSize: 15,
    fontWeight: '600',
  },

  // TESTIMONIALS SECTION
  testimonialsSection: {
    paddingVertical: 80,
    paddingHorizontal: 20,
    backgroundColor: Colors.background.secondary,
  },
  testimonialsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 24,
    maxWidth: 1200,
    marginHorizontal: 'auto',
  },
  testimonialCard: {
    flex: 1,
    minWidth: 300,
    padding: 32,
    backgroundColor: Colors.background.primary,
    borderRadius: 16,
  },
  quoteIconWrapper: {
    marginBottom: -10,
  },
  testimonialText: {
    fontSize: 16,
    color: Colors.text.secondary,
    lineHeight: 26,
    marginBottom: 24,
    fontStyle: 'italic',
  },
  testimonialFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  testimonialAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.brand.primaryPale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  testimonialInitials: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.brand.primary,
  },
  testimonialName: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text.primary,
  },
  testimonialScore: {
    fontSize: 14,
    color: Colors.success.main,
    fontWeight: '600',
    marginTop: 4,
  },

  // FINAL CTA SECTION
  finalCTA: {
    marginHorizontal: 20,
    marginVertical: 80,
    borderRadius: 24,
    overflow: 'hidden',
  },
  finalCTAGradient: {
    paddingVertical: 64,
    paddingHorizontal: 32,
    alignItems: 'center',
  },
  finalCTATitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: Colors.text.inverse,
    marginBottom: 12,
    textAlign: 'center',
  },
  finalCTAText: {
    fontSize: 18,
    color: Colors.text.inverse,
    opacity: 0.9,
    marginBottom: 32,
    textAlign: 'center',
  },
  finalCTAButton: {
    backgroundColor: Colors.background.primary,
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 12,
  },
  finalCTAButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.brand2.cyan,
  },
});
