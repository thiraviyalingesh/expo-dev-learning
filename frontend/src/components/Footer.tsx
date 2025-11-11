import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import Colors from '../constants/Colors';

export default function Footer() {
  const handlePress = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <View style={styles.footer}>
      <View style={styles.container}>
        {/* Brand Section */}
        <View style={styles.section}>
          <Text style={styles.logo}>QuizBuzz</Text>
          <Text style={styles.tagline}>
            Prepare for JEE, NEET & competitive exams with our comprehensive mock tests
          </Text>
        </View>

        {/* Quick Links */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Links</Text>
          <TouchableOpacity style={styles.linkItem}>
            <Text style={styles.link}>About Us</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.linkItem}>
            <Text style={styles.link}>Pricing</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.linkItem}>
            <Text style={styles.link}>Contact</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.linkItem}>
            <Text style={styles.link}>FAQ</Text>
          </TouchableOpacity>
        </View>

        {/* Exams */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular Exams</Text>
          <TouchableOpacity style={styles.linkItem}>
            <Text style={styles.link}>JEE Main</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.linkItem}>
            <Text style={styles.link}>JEE Advanced</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.linkItem}>
            <Text style={styles.link}>NEET</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.linkItem}>
            <Text style={styles.link}>Olympiad</Text>
          </TouchableOpacity>
        </View>

        {/* Contact Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Us</Text>
          <Text style={styles.contactText}>Email: support@quizbuzz.com</Text>
          <Text style={styles.contactText}>Phone: +91 98765 43210</Text>
          <View style={styles.socialIcons}>
            <TouchableOpacity style={styles.socialIcon}>
              <Text style={styles.socialText}>📘</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialIcon}>
              <Text style={styles.socialText}>📸</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialIcon}>
              <Text style={styles.socialText}>💬</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Copyright */}
      <View style={styles.copyright}>
        <Text style={styles.copyrightText}>
          © 2025 QuizBuzz. All rights reserved.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    backgroundColor: Colors.textPrimary,
    paddingTop: 40,
    paddingBottom: 20,
  },
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    maxWidth: 1200,
    marginHorizontal: 'auto',
    gap: 30,
  },
  section: {
    flex: 1,
    minWidth: 200,
    marginBottom: 20,
  },
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: 12,
  },
  tagline: {
    fontSize: 14,
    color: Colors.textLight,
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.white,
    marginBottom: 16,
  },
  linkItem: {
    marginBottom: 12,
  },
  link: {
    fontSize: 14,
    color: Colors.textLight,
  },
  contactText: {
    fontSize: 14,
    color: Colors.textLight,
    marginBottom: 8,
  },
  socialIcons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  socialIcon: {
    width: 40,
    height: 40,
    backgroundColor: Colors.primaryDark,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialText: {
    fontSize: 20,
  },
  copyright: {
    marginTop: 30,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: Colors.textSecondary,
    alignItems: 'center',
  },
  copyrightText: {
    fontSize: 14,
    color: Colors.textLight,
  },
});
