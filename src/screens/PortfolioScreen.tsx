import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useTheme } from "../context/ThemeContext";
import { projects } from "../data";
import ProfileHeader from "../components/ProfileHeader";
import SkillsList from "../components/SkillsList";
import ContactInfo from "../components/ContactInfo";
import ProjectCard from "../components/ProjectCard";
import ThemeToggle from "../components/ThemeToggle";

// main portfolio screen (here is where we display all portfolio sections)
// uses flatlist to render projects for better performance
export default function PortfolioScreen() {
  const { theme, isDark } = useTheme();

  // header component for flatlist (includes profile, skills, and contact)
  const ListHeader = () => (
    <>
      <View style={styles.topBar}>
        <Text style={[styles.logo, { color: theme.accent }]}>Portfolio</Text>
        <ThemeToggle />
      </View>

      <ProfileHeader />

      <View style={[styles.divider, { backgroundColor: theme.border }]} />

      <SkillsList />

      <View style={[styles.divider, { backgroundColor: theme.border }]} />

      <ContactInfo />

      <View style={[styles.divider, { backgroundColor: theme.border }]} />

      <Text style={[styles.sectionTitle, { color: theme.primary }]}>
        My Projects
      </Text>
    </>
  );

  // footer component for flatlist (adds bottom padding)
  const ListFooter = () => <View style={styles.footer} />;

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar style={isDark ? "light" : "dark"} />

      <FlatList
        data={projects}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProjectCard project={item} />}
        ListHeaderComponent={ListHeader}
        ListFooterComponent={ListFooter}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingTop: 10,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  logo: {
    fontSize: 24,
    fontWeight: "bold",
  },
  divider: {
    height: 1,
    marginHorizontal: 20,
    marginVertical: 8,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
    textAlign: "center",
  },
  footer: {
    height: 40,
  },
});