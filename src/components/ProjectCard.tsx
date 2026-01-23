import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Linking,
  StyleSheet,
  Dimensions,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { Project } from "../data";

type ProjectCardProps = {
  project: Project;
};

const { width } = Dimensions.get("window");
const CARD_WIDTH = width - 40;

export default function ProjectCard({ project }: ProjectCardProps) {
  const { theme } = useTheme();

  const openProjectLink = () => {
    if (project.link) {
      Linking.openURL(project.link);
    }
  };

  // limit tech stack to 3 items
  const displayedTech = project.techStack.slice(0, 3);

  return (
    <TouchableOpacity
      style={[
        styles.card,
        {
          backgroundColor: theme.surface,
        },
      ]}
      onPress={openProjectLink}
      activeOpacity={project.link ? 0.9 : 1}
      disabled={!project.link}>
      <Image source={project.image} style={styles.projectImage} />

      <View style={styles.contentContainer}>
        <Text style={[styles.title, { color: theme.primary }]}>
          {project.title}
        </Text>

        <Text
          style={[styles.description, { color: theme.secondary }]}
          numberOfLines={3}>
          {project.description}
        </Text>
      </View>

      <View style={[styles.footer, { backgroundColor: theme.secondary }]}>
        {displayedTech.map((tech, index) => (
          <View key={index} style={styles.techItem}>
            <Text style={styles.techText}>{tech}</Text>
          </View>
        ))}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    borderRadius: 16,
    marginBottom: 24,
    marginHorizontal: 20,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  projectImage: {
    width: "100%",
    height: 180,
    resizeMode: "cover",
  },
  contentContainer: {
    padding: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
    textAlign: "center",
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    textAlign: "center",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 14,
  },
  techItem: {
    flex: 1,
    alignItems: "center",
  },
  techText: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "600",
  },
});