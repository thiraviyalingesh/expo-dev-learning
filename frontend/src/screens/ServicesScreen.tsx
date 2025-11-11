import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Card from '../components/Card';
import Button from '../components/Button';
import Colors from '../constants/Colors';

export default function ServicesScreen({ navigation }: any) {
  const services = [
    {
      icon: '📱',
      title: 'Mobile App',
      description: 'Practice anytime, anywhere with our mobile apps for iOS and Android',
      features: ['Offline mode', 'Push notifications', 'Seamless sync'],
      color: Colors.primary,
      status: 'Available',
    },
    {
      icon: '💬',
      title: 'WhatsApp Integration',
      description: 'Get instant updates and notifications directly on WhatsApp',
      features: ['Test reminders', 'Result notifications', 'Quick support'],
      color: Colors.success,
      status: 'Coming Soon',
    },
    {
      icon: '📸',
      title: 'Instagram Tools',
      description: 'Follow us for daily quiz questions, tips, and study materials',
      features: ['Daily quizzes', 'Study tips', 'Success stories'],
      color: Colors.accentPink,
      status: 'Available',
    },
    {
      icon: '📊',
      title: 'Performance Analytics',
      description: 'Track your progress with detailed analytics and insights',
      features: ['Score trends', 'Subject analysis', 'Weak area identification'],
      color: Colors.info,
      status: 'Available',
    },
    {
      icon: '🎥',
      title: 'Video Solutions',
      description: 'Watch detailed video explanations for difficult questions',
      features: ['Expert teachers', 'Step-by-step solutions', 'Multiple approaches'],
      color: Colors.error,
      status: 'Premium',
    },
    {
      icon: '👥',
      title: 'Study Groups',
      description: 'Join virtual study groups and collaborate with peers',
      features: ['Group discussions', 'Shared resources', 'Peer learning'],
      color: Colors.secondary,
      status: 'Coming Soon',
    },
  ];

  const additionalFeatures = [
    '✓ Personalized study plans',
    '✓ Live doubt clearing sessions',
    '✓ All India rankings',
    '✓ Performance certificates',
    '✓ Expert mentorship',
    '✓ Regular updates & new tests',
  ];

  return (
    <ScrollView style={styles.container}>
      <Header />

      {/* Page Header */}
      <LinearGradient
        colors={[Colors.gradientStart, Colors.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.pageHeader}
      >
        <Text style={styles.pageTitle}>Our Services</Text>
        <Text style={styles.pageSubtitle}>
          Everything you need to excel in competitive exams
        </Text>
      </LinearGradient>

      {/* Services Grid */}
      <View style={styles.servicesSection}>
        <View style={styles.servicesGrid}>
          {services.map((service, index) => (
            <Card key={index} style={styles.serviceCard}>
              <View style={[styles.iconContainer, { backgroundColor: service.color + '20' }]}>
                <Text style={styles.serviceIcon}>{service.icon}</Text>
              </View>

              <View style={styles.statusBadge}>
                <Text
                  style={[
                    styles.statusText,
                    service.status === 'Available' && { color: Colors.success },
                    service.status === 'Coming Soon' && { color: Colors.warning },
                    service.status === 'Premium' && { color: Colors.primary },
                  ]}
                >
                  {service.status}
                </Text>
              </View>

              <Text style={styles.serviceTitle}>{service.title}</Text>
              <Text style={styles.serviceDescription}>{service.description}</Text>

              <View style={styles.featuresContainer}>
                {service.features.map((feature, idx) => (
                  <View key={idx} style={styles.featureRow}>
                    <Text style={styles.featureBullet}>•</Text>
                    <Text style={styles.featureText}>{feature}</Text>
                  </View>
                ))}
              </View>

              <Button
                title={service.status === 'Available' ? 'Learn More' : 'Notify Me'}
                onPress={() => navigation.navigate('Contact')}
                variant={service.status === 'Available' ? 'primary' : 'outline'}
                size="small"
                style={styles.serviceButton}
              />
            </Card>
          ))}
        </View>
      </View>

      {/* Additional Features Section */}
      <View style={styles.featuresSection}>
        <Card style={styles.featuresCard}>
          <Text style={styles.featuresTitle}>Additional Features Included</Text>
          <Text style={styles.featuresSubtitle}>
            All our plans come with these amazing features
          </Text>
          <View style={styles.featuresList}>
            {additionalFeatures.map((feature, index) => (
              <Text key={index} style={styles.additionalFeature}>
                {feature}
              </Text>
            ))}
          </View>
          <Button
            title="View Pricing Plans"
            onPress={() => navigation.navigate('Pricing')}
            style={styles.pricingButton}
          />
        </Card>
      </View>

      {/* CTA Section */}
      <View style={styles.ctaSection}>
        <Text style={styles.ctaTitle}>Ready to Get Started?</Text>
        <Text style={styles.ctaText}>
          Join thousands of students who are already using QuizBuzz to achieve their dreams
        </Text>
        <View style={styles.ctaButtons}>
          <Button
            title="Sign Up Now"
            onPress={() => navigation.navigate('Login')}
            size="large"
          />
          <Button
            title="Contact Sales"
            onPress={() => navigation.navigate('Contact')}
            variant="outline"
            size="large"
          />
        </View>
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
    alignItems: 'center',
  },
  pageTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: 12,
    textAlign: 'center',
  },
  pageSubtitle: {
    fontSize: 16,
    color: Colors.white,
    opacity: 0.9,
    textAlign: 'center',
  },
  servicesSection: {
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 24,
    maxWidth: 1200,
    marginHorizontal: 'auto',
  },
  serviceCard: {
    flex: 1,
    minWidth: 300,
    padding: 28,
    position: 'relative',
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  serviceIcon: {
    fontSize: 40,
  },
  statusBadge: {
    position: 'absolute',
    top: 20,
    right: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
    backgroundColor: Colors.backgroundDark,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  serviceTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  serviceDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: 16,
  },
  featuresContainer: {
    marginBottom: 20,
  },
  featureRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  featureBullet: {
    fontSize: 16,
    color: Colors.primary,
    marginRight: 8,
  },
  featureText: {
    fontSize: 14,
    color: Colors.textSecondary,
    flex: 1,
  },
  serviceButton: {
    width: '100%',
  },
  featuresSection: {
    paddingVertical: 60,
    paddingHorizontal: 20,
    backgroundColor: Colors.backgroundDark,
  },
  featuresCard: {
    maxWidth: 800,
    marginHorizontal: 'auto',
    padding: 40,
  },
  featuresTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 12,
    textAlign: 'center',
  },
  featuresSubtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 32,
  },
  featuresList: {
    marginBottom: 32,
  },
  additionalFeature: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 12,
    lineHeight: 24,
  },
  pricingButton: {
    width: '100%',
  },
  ctaSection: {
    paddingVertical: 80,
    paddingHorizontal: 20,
    backgroundColor: Colors.white,
    alignItems: 'center',
  },
  ctaTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 16,
    textAlign: 'center',
  },
  ctaText: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 32,
    maxWidth: 600,
  },
  ctaButtons: {
    flexDirection: 'row',
    gap: 16,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
});
