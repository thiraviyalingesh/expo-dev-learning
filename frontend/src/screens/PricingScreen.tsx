import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Card from '../components/Card';
import Button from '../components/Button';
import Colors from '../constants/Colors';

export default function PricingScreen({ navigation }: any) {
  const plans = [
    {
      name: 'Basic Plan',
      price: '₹299',
      period: '/month',
      features: [
        '100 mock tests',
        'Basic analytics',
        'Email support',
        'Mobile app access',
        'Study materials',
      ],
      popular: false,
      color: Colors.textSecondary,
    },
    {
      name: 'Popular Plan',
      price: '₹799',
      period: '/3 months',
      originalPrice: '₹897',
      savings: 'Save ₹98',
      features: [
        'Unlimited mock tests',
        'Advanced analytics',
        'Priority support',
        'All platform access',
        'Video solutions',
        'Performance tracking',
      ],
      popular: true,
      color: Colors.primary,
    },
    {
      name: 'Premium Plan',
      price: '₹2,499',
      period: '/year',
      originalPrice: '₹3,588',
      savings: 'Save ₹1,089',
      features: [
        'Everything in Popular',
        'Live doubt sessions',
        '1-on-1 mentorship',
        'Exclusive study groups',
        'Early access to tests',
        'Personalized study plan',
        'Certificate on completion',
      ],
      popular: false,
      color: Colors.secondary,
    },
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
        <Text style={styles.pageTitle}>Choose Your Plan</Text>
        <Text style={styles.pageSubtitle}>
          Affordable pricing for every student's dream
        </Text>
      </LinearGradient>

      {/* Pricing Cards */}
      <View style={styles.pricingSection}>
        {plans.map((plan, index) => (
          <Card
            key={index}
            style={[
              styles.pricingCard,
              plan.popular && styles.popularCard,
            ]}
          >
            {plan.popular && (
              <View style={styles.popularBadge}>
                <Text style={styles.popularText}>MOST POPULAR</Text>
              </View>
            )}

            <View style={styles.planHeader}>
              <Text style={[styles.planName, { color: plan.color }]}>
                {plan.name}
              </Text>
              <View style={styles.priceContainer}>
                <Text style={styles.price}>{plan.price}</Text>
                <Text style={styles.period}>{plan.period}</Text>
              </View>
              {plan.originalPrice && (
                <View style={styles.savingsContainer}>
                  <Text style={styles.originalPrice}>{plan.originalPrice}</Text>
                  <Text style={styles.savings}>{plan.savings}</Text>
                </View>
              )}
            </View>

            <View style={styles.featuresContainer}>
              {plan.features.map((feature, idx) => (
                <View key={idx} style={styles.featureRow}>
                  <Text style={styles.checkIcon}>✓</Text>
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
            </View>

            <Button
              title="Get Started"
              onPress={() => navigation.navigate('Login')}
              variant={plan.popular ? 'primary' : 'outline'}
              style={styles.planButton}
            />
          </Card>
        ))}
      </View>

      {/* FAQ Section */}
      <View style={styles.faqSection}>
        <Text style={styles.faqTitle}>Frequently Asked Questions</Text>

        <Card style={styles.faqCard}>
          <Text style={styles.faqQuestion}>Can I change my plan later?</Text>
          <Text style={styles.faqAnswer}>
            Yes! You can upgrade or downgrade your plan anytime from your dashboard.
          </Text>
        </Card>

        <Card style={styles.faqCard}>
          <Text style={styles.faqQuestion}>Do you offer refunds?</Text>
          <Text style={styles.faqAnswer}>
            We offer a 7-day money-back guarantee if you're not satisfied with our service.
          </Text>
        </Card>

        <Card style={styles.faqCard}>
          <Text style={styles.faqQuestion}>Are there any hidden charges?</Text>
          <Text style={styles.faqAnswer}>
            No hidden charges! The price you see is what you pay. All taxes included.
          </Text>
        </Card>
      </View>

      {/* CTA Section */}
      <View style={styles.ctaSection}>
        <Card style={styles.ctaCard}>
          <Text style={styles.ctaTitle}>Still have questions?</Text>
          <Text style={styles.ctaText}>
            Our team is here to help you choose the right plan
          </Text>
          <Button
            title="Contact Support"
            onPress={() => navigation.navigate('Contact')}
            variant="secondary"
            style={styles.ctaButton}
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
  pricingSection: {
    paddingVertical: 60,
    paddingHorizontal: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 24,
    maxWidth: 1200,
    marginHorizontal: 'auto',
  },
  pricingCard: {
    flex: 1,
    minWidth: 300,
    padding: 32,
    position: 'relative',
  },
  popularCard: {
    borderWidth: 3,
    borderColor: Colors.primary,
    transform: [{ scale: 1.05 }],
  },
  popularBadge: {
    position: 'absolute',
    top: -12,
    left: '50%',
    transform: [{ translateX: -60 }],
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 12,
  },
  popularText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  planHeader: {
    marginBottom: 24,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.backgroundDark,
    paddingBottom: 20,
  },
  planName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  price: {
    fontSize: 48,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  period: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginLeft: 4,
  },
  savingsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 8,
  },
  originalPrice: {
    fontSize: 16,
    color: Colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  savings: {
    fontSize: 14,
    color: Colors.success,
    fontWeight: '600',
  },
  featuresContainer: {
    marginBottom: 24,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  checkIcon: {
    fontSize: 18,
    color: Colors.success,
    marginRight: 12,
  },
  featureText: {
    fontSize: 14,
    color: Colors.textSecondary,
    flex: 1,
    lineHeight: 20,
  },
  planButton: {
    width: '100%',
  },
  faqSection: {
    paddingVertical: 60,
    paddingHorizontal: 20,
    maxWidth: 800,
    marginHorizontal: 'auto',
  },
  faqTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: 40,
  },
  faqCard: {
    marginBottom: 16,
    padding: 24,
  },
  faqQuestion: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  faqAnswer: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  ctaSection: {
    paddingVertical: 40,
    paddingHorizontal: 20,
    backgroundColor: Colors.backgroundDark,
  },
  ctaCard: {
    maxWidth: 600,
    marginHorizontal: 'auto',
    padding: 40,
    alignItems: 'center',
  },
  ctaTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 12,
    textAlign: 'center',
  },
  ctaText: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 24,
    textAlign: 'center',
  },
  ctaButton: {
    minWidth: 200,
  },
});
