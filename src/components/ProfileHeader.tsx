import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { personalInfo } from "../data";

// ProfileHeader component displays the profile picture, name, and bio
export default function ProfileHeader() {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <View style={[styles.imageContainer, { borderColor: theme.accent }]}>
        <Image
          source={require("../../assets/profile.jpg")}
          style={styles.profileImage}
          resizeMode="cover"
        />
      </View>

      <Text style={[styles.name, { color: theme.primary }]}>
        {personalInfo.name}
      </Text>

      <Text style={[styles.bio, { color: theme.secondary }]}>
        {personalInfo.bio}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  imageContainer: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 3,
    overflow: "hidden",
    marginBottom: 16,
  },
  profileImage: {
    width: "100%",
    height: "100%",
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  bio: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 16,
  },
});