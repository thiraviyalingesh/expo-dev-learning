import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Alert } from 'react-native';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Card from '../components/Card';
import Button from '../components/Button';
import Colors from '../constants/Colors';

export default function ContactScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    if (!name || !email || !message) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }
    Alert.alert('Success', 'Thank you! We will get back to you soon.');
    // Clear form
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email Us',
      value: 'support@quizbuzz.com',
      description: 'We reply within 24 hours',
    },
    {
      icon: '📞',
      title: 'Call Us',
      value: '+91 98765 43210',
      description: 'Mon-Sat, 9 AM - 6 PM IST',
    },
    {
      icon: '📍',
      title: 'Visit Us',
      value: 'Bangalore, Karnataka',
      description: 'India - 560001',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Header />

      {/* Page Header */}
      <View style={styles.pageHeader}>
        <Text style={styles.pageTitle}>Get in Touch</Text>
        <Text style={styles.pageSubtitle}>
          Have questions? We're here to help!
        </Text>
      </View>

      {/* Contact Info Cards */}
      <View style={styles.contactInfoSection}>
        <View style={styles.contactInfoGrid}>
          {contactInfo.map((info, index) => (
            <Card key={index} style={styles.contactInfoCard}>
              <Text style={styles.contactIcon}>{info.icon}</Text>
              <Text style={styles.contactTitle}>{info.title}</Text>
              <Text style={styles.contactValue}>{info.value}</Text>
              <Text style={styles.contactDescription}>{info.description}</Text>
            </Card>
          ))}
        </View>
      </View>

      {/* Contact Form */}
      <View style={styles.formSection}>
        <View style={styles.formContainer}>
          <Card style={styles.formCard}>
            <Text style={styles.formTitle}>Send Us a Message</Text>
            <Text style={styles.formSubtitle}>
              Fill out the form below and we'll respond as soon as possible
            </Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Full Name *</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your name"
                value={name}
                onChangeText={setName}
                placeholderTextColor={Colors.textLight}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email Address *</Text>
              <TextInput
                style={styles.input}
                placeholder="your.email@example.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholderTextColor={Colors.textLight}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Phone Number</Text>
              <TextInput
                style={styles.input}
                placeholder="+91 98765 43210"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                placeholderTextColor={Colors.textLight}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Message *</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Tell us how we can help you..."
                value={message}
                onChangeText={setMessage}
                multiline
                numberOfLines={6}
                textAlignVertical="top"
                placeholderTextColor={Colors.textLight}
              />
            </View>

            <Button
              title="Send Message"
              onPress={handleSubmit}
              style={styles.submitButton}
            />
          </Card>

          {/* Additional Info */}
          <View style={styles.sideInfo}>
            <Card style={styles.infoCard}>
              <Text style={styles.infoTitle}>💬 Live Chat</Text>
              <Text style={styles.infoText}>
                Chat with our support team in real-time for quick assistance
              </Text>
              <Button
                title="Start Chat"
                onPress={() => Alert.alert('Chat', 'Live chat feature coming soon!')}
                variant="secondary"
                size="small"
                style={styles.infoButton}
              />
            </Card>

            <Card style={styles.infoCard}>
              <Text style={styles.infoTitle}>📚 Help Center</Text>
              <Text style={styles.infoText}>
                Browse our knowledge base for instant answers to common questions
              </Text>
              <Button
                title="Visit Help Center"
                onPress={() => Alert.alert('Help', 'Help center coming soon!')}
                variant="outline"
                size="small"
                style={styles.infoButton}
              />
            </Card>

            <Card style={styles.infoCard}>
              <Text style={styles.infoTitle}>🕐 Support Hours</Text>
              <Text style={styles.infoText}>
                Monday - Saturday{'\n'}
                9:00 AM - 6:00 PM IST{'\n\n'}
                Sunday: Closed
              </Text>
            </Card>
          </View>
        </View>
      </View>

      {/* FAQ Section */}
      <View style={styles.faqSection}>
        <Text style={styles.faqTitle}>Common Questions</Text>
        <View style={styles.faqGrid}>
          <Card style={styles.faqCard}>
            <Text style={styles.faqQuestion}>How do I reset my password?</Text>
            <Text style={styles.faqAnswer}>
              Click on "Forgot Password" on the login page and follow the instructions.
            </Text>
          </Card>
          <Card style={styles.faqCard}>
            <Text style={styles.faqQuestion}>Can I get a refund?</Text>
            <Text style={styles.faqAnswer}>
              Yes, we offer a 7-day money-back guarantee on all plans.
            </Text>
          </Card>
          <Card style={styles.faqCard}>
            <Text style={styles.faqQuestion}>How do I access mock tests?</Text>
            <Text style={styles.faqAnswer}>
              After logging in, navigate to Quiz Topics and select your exam category.
            </Text>
          </Card>
          <Card style={styles.faqCard}>
            <Text style={styles.faqQuestion}>Is technical support available?</Text>
            <Text style={styles.faqAnswer}>
              Yes! Our support team is available Mon-Sat, 9 AM - 6 PM IST.
            </Text>
          </Card>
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
  },
  contactInfoSection: {
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  contactInfoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 20,
    maxWidth: 1000,
    marginHorizontal: 'auto',
  },
  contactInfoCard: {
    flex: 1,
    minWidth: 250,
    padding: 32,
    alignItems: 'center',
  },
  contactIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  contactValue: {
    fontSize: 16,
    color: Colors.primary,
    fontWeight: '500',
    marginBottom: 4,
  },
  contactDescription: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  formSection: {
    paddingVertical: 60,
    paddingHorizontal: 20,
    backgroundColor: Colors.backgroundDark,
  },
  formContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 24,
    maxWidth: 1200,
    marginHorizontal: 'auto',
  },
  formCard: {
    flex: 2,
    minWidth: 300,
    padding: 32,
  },
  formTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  formSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 32,
    lineHeight: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.backgroundDark,
    borderRadius: 8,
    padding: 14,
    fontSize: 14,
    color: Colors.textPrimary,
    backgroundColor: Colors.white,
  },
  textArea: {
    height: 120,
    paddingTop: 14,
  },
  submitButton: {
    width: '100%',
    marginTop: 12,
  },
  sideInfo: {
    flex: 1,
    minWidth: 300,
    gap: 20,
  },
  infoCard: {
    padding: 24,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: 16,
  },
  infoButton: {
    width: '100%',
  },
  faqSection: {
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  faqTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: 40,
  },
  faqGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
    maxWidth: 1200,
    marginHorizontal: 'auto',
  },
  faqCard: {
    flex: 1,
    minWidth: 250,
    padding: 24,
  },
  faqQuestion: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  faqAnswer: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
});
