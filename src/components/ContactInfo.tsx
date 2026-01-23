import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Linking,
  StyleSheet,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { personalInfo } from "../data";

// ContactInfo component displays email and social links
export default function ContactInfo() {
  const { theme } = useTheme();

  // function to open urls
  const openLink = (url: string) => {
    Linking.openURL(url);
  };

  // function to open email
  const openEmail = () => {
    Linking.openURL(`mailto:${personalInfo.email}`);
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.sectionTitle, { color: theme.primary }]}>
        Contact Me
      </Text>

      <TouchableOpacity
        style={[
          styles.contactItem,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}
        onPress={openEmail}
        activeOpacity={0.7}>
        <Text style={[styles.contactLabel, { color: theme.secondary }]}>
          Email
        </Text>
        <Text style={[styles.contactValue, { color: theme.accent }]}>
          {personalInfo.email}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.contactItem,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}
        onPress={() => openLink(personalInfo.github)}
        activeOpacity={0.7}>
        <Text style={[styles.contactLabel, { color: theme.secondary }]}>
          GitHub
        </Text>
        <Text style={[styles.contactValue, { color: theme.accent }]}>
          View Profile
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.contactItem,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}
        onPress={() => openLink(personalInfo.linkedin)}
        activeOpacity={0.7}>
        <Text style={[styles.contactLabel, { color: theme.secondary }]}>
          LinkedIn
        </Text>
        <Text style={[styles.contactValue, { color: theme.accent }]}>
          Connect with me
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  contactItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  contactLabel: {
    fontSize: 16,
  },
  contactValue: {
    fontSize: 14,
    fontWeight: "600",
  },
});