import { Button, Card } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/services/api';
import { Lesson } from '@/types';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function StudentDashboard() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user, logout } = useAuth();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    loadLessons();
  }, []);

  const loadLessons = async () => {
    try {
      const lessonData = await api.getLessons();
      setLessons(lessonData);
    } catch (error) {
      Alert.alert('Error', 'Failed to load lessons');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLessonClick = (lesson: Lesson) => {
    router.push(`/sessions/${lesson.id}` as any);
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
        <Text style={styles.title}>Student Dashboard</Text>
        <Text style={styles.subtitle}>Welcome, {user?.name}</Text>
        <Button title="Logout" onPress={handleLogout} variant="secondary" size="small" />
      </View>

      <ScrollView style={styles.content}>
        <Card>
          <Text style={styles.sectionTitle}>My Lessons</Text>
          
          {isLoading ? (
            <Text style={styles.loadingText}>Loading lessons...</Text>
          ) : lessons.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No lessons available</Text>
            </View>
          ) : (
            lessons.map((lesson) => (
              <Card key={lesson.id} onPress={() => handleLessonClick(lesson)}>
                <View style={styles.lessonCard}>
                  <Text style={styles.lessonName}>{lesson.name}</Text>
                  {lesson.description && (
                    <Text style={styles.lessonDescription}>{lesson.description}</Text>
                  )}
                </View>
              </Card>
            ))
          )}
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  loadingText: {
    textAlign: 'center',
    color: '#666',
    fontStyle: 'italic',
  },
  emptyState: {
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
  },
  lessonCard: {
    padding: 4,
  },
  lessonName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  lessonDescription: {
    fontSize: 14,
    color: '#666',
  },
});
