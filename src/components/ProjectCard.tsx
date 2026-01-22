import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Linking,
  StyleSheet,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { Project } from "../data";

type ProjectCardProps = {
  project: Project;
};

// ProjectCard component (single projects in a card layout)
export default function ProjectCard({ project }: ProjectCardProps) {
  const { theme } = useTheme();

  const openProjectLink = () => {
    if (project.link) {
      Linking.openURL(project.link);
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.card,
        {
          backgroundColor: theme.surface,
          borderColor: theme.border,
        },
      ]}
      onPress={openProjectLink}
      activeOpacity={project.link ? 0.7 : 1}
      disabled={!project.link}>
      <Image source={project.image} style={styles.projectImage} />

      <Text style={[styles.title, { color: theme.primary }]}>
        {project.title}
      </Text>

      <Text style={[styles.description, { color: theme.secondary }]}>
        {project.description}
      </Text>

      <View style={styles.techContainer}>
        {project.techStack.map((tech, index) => (
          <View
            key={index}
            style={[
              styles.techBadge,
              { backgroundColor: theme.background, borderColor: theme.accent },
            ]}>
            <Text style={[styles.techText, { color: theme.accent }]}>
              {tech}
            </Text>
          </View>
        ))}
      </View>

      {project.link && (
        <Text style={[styles.linkText, { color: theme.accent }]}>
          View Project
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 16,
    marginHorizontal: 20,
  },
  projectImage: {
    width: "100%",
    height: 180,
    borderRadius: 12,
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 12,
  },
  techContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 8,
  },
  techBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  techText: {
    fontSize: 12,
    fontWeight: "500",
  },
  linkText: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 8,
  },
});