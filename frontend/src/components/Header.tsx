import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, ScrollView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Colors from '../constants/Colors';

// Import web-specific CSS for responsive header
if (Platform.OS === 'web') {
  require('./Header.web.css');
}

export default function Header() {
  const navigation = useNavigation();
  const [menuVisible, setMenuVisible] = useState(false);
  const [dropdownVisible, setDropdownVisible] = useState(false);

  const mainNavItems = [
    { label: 'Quiz Topics', hasDropdown: true },
    { label: 'Test Series', screen: 'QuizTopics' },
    { label: 'Pricing', screen: 'Pricing' },
    { label: 'Services', screen: 'Services' },
    { label: 'Contact', screen: 'Contact' },
  ];

  const quizTopics = [
    { label: 'NEET', screen: 'QuizTopics' },
    { label: 'JEE Main', screen: 'QuizTopics' },
    { label: 'JEE Advanced', screen: 'QuizTopics' },
    { label: 'Olympiad', screen: 'QuizTopics' },
  ];

  const handleNavigation = (screen: string) => {
    setMenuVisible(false);
    setDropdownVisible(false);
    navigation.navigate(screen as never);
  };

  return (
    <View style={styles.header}>
      <View style={styles.container}>
        {/* LEFT: Logo */}
        <TouchableOpacity onPress={() => handleNavigation('Home')}>
          <Text style={styles.logo}>QuizBuzz</Text>
        </TouchableOpacity>

        {/* CENTER: Desktop Navigation */}
        <View style={styles.centerNav} dataSet={{ headerCenterNav: true }}>
          {mainNavItems.map((item, index) => (
            <View key={index}>
              {item.hasDropdown ? (
                <View>
                  <TouchableOpacity
                    style={styles.navItem}
                    onPress={() => setDropdownVisible(!dropdownVisible)}
                  >
                    <Text style={styles.navText}>{item.label} ▼</Text>
                  </TouchableOpacity>
                  {dropdownVisible && (
                    <View style={styles.dropdown}>
                      {quizTopics.map((topic, idx) => (
                        <TouchableOpacity
                          key={idx}
                          style={styles.dropdownItem}
                          onPress={() => handleNavigation(topic.screen)}
                        >
                          <Text style={styles.dropdownText}>{topic.label}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>
              ) : (
                <TouchableOpacity
                  style={styles.navItem}
                  onPress={() => item.screen && handleNavigation(item.screen)}
                >
                  <Text style={styles.navText}>{item.label}</Text>
                </TouchableOpacity>
              )}
            </View>
          ))}
        </View>

        {/* RIGHT: Search + Login/Signup Button */}
        <View style={styles.rightSection} dataSet={{ headerRightSection: true }}>
          <TouchableOpacity style={styles.searchBox}>
            <Text style={styles.searchIcon}>🔍</Text>
            <Text style={styles.searchPlaceholder}>Search</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.loginSignupButton}
            onPress={() => handleNavigation('Login')}
          >
            <Text style={styles.loginSignupText}>Login / Signup</Text>
          </TouchableOpacity>
        </View>

        {/* Mobile Hamburger */}
        <TouchableOpacity
          style={styles.hamburger}
          onPress={() => setMenuVisible(true)}
          dataSet={{ headerHamburger: true }}
        >
          <View style={styles.hamburgerLine} />
          <View style={styles.hamburgerLine} />
          <View style={styles.hamburgerLine} />
        </TouchableOpacity>
      </View>

      {/* Mobile Menu Modal */}
      <Modal
        visible={menuVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setMenuVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.mobileMenu}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setMenuVisible(false)}
            >
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>

            <ScrollView>
              {mainNavItems.map((item, index) => (
                <View key={index}>
                  {item.hasDropdown ? (
                    <View>
                      <Text style={styles.mobileMenuItem}>{item.label}</Text>
                      {quizTopics.map((topic, idx) => (
                        <TouchableOpacity
                          key={idx}
                          style={styles.mobileSubItem}
                          onPress={() => handleNavigation(topic.screen)}
                        >
                          <Text style={styles.mobileMenuText}> → {topic.label}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  ) : (
                    <TouchableOpacity
                      style={styles.mobileMenuItem}
                      onPress={() => item.screen && handleNavigation(item.screen)}
                    >
                      <Text style={styles.mobileMenuText}>{item.label}</Text>
                    </TouchableOpacity>
                  )}
                </View>
              ))}
              <TouchableOpacity
                style={styles.mobileMenuItem}
                onPress={() => handleNavigation('Login')}
              >
                <Text style={styles.mobileMenuText}>Login</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.mobileMenuItem}
                onPress={() => handleNavigation('Signup')}
              >
                <Text style={styles.mobileMenuText}>Signup</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: Colors.background.primary,
    shadowColor: Colors.shadow.medium,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    maxWidth: 1400,
    marginHorizontal: 'auto',
    width: '100%',
  },
  logo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.brand.primary,
    minWidth: 150,
  },
  // CENTER NAVIGATION
  centerNav: {
    flexDirection: 'row',
    gap: 24,
    flex: 1,
    justifyContent: 'center',
    display: 'none', // Hidden on mobile, shown on desktop via media queries
  },
  navItem: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  navText: {
    fontSize: 15,
    color: Colors.text.primary,
    fontWeight: '500',
  },
  // RIGHT SECTION
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    display: 'none', // Hidden on mobile, shown on desktop
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background.tertiary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 6,
  },
  searchIcon: {
    fontSize: 16,
  },
  searchPlaceholder: {
    fontSize: 14,
    color: Colors.text.secondary,
  },
  loginSignupButton: {
    backgroundColor: Colors.brand.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  loginSignupText: {
    fontSize: 15,
    color: Colors.text.inverse,
    fontWeight: '600',
  },
  dropdown: {
    position: 'absolute',
    top: 40,
    left: 0,
    backgroundColor: Colors.white,
    borderRadius: 8,
    shadowColor: Colors.shadowDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    minWidth: 180,
    zIndex: 1000,
  },
  dropdownItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.backgroundDark,
  },
  dropdownText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  // MOBILE HAMBURGER
  hamburger: {
    padding: 8,
    display: 'flex', // Show on mobile by default
  },
  hamburgerLine: {
    width: 24,
    height: 3,
    backgroundColor: Colors.primary,
    marginVertical: 3,
    borderRadius: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  mobileMenu: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 20,
    paddingBottom: 40,
    maxHeight: '80%',
  },
  closeButton: {
    alignSelf: 'flex-end',
    padding: 20,
  },
  closeText: {
    fontSize: 24,
    color: Colors.textPrimary,
  },
  mobileMenuItem: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderBottomWidth: 1,
    borderBottomColor: Colors.backgroundDark,
  },
  mobileMenuText: {
    fontSize: 18,
    color: Colors.textPrimary,
  },
  mobileSubItem: {
    paddingVertical: 12,
    paddingLeft: 40,
    paddingRight: 24,
  },
});
