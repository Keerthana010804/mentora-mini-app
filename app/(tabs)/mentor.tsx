import { Button, Card } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/services/api';
import { Lesson, Student } from '@/types';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function MentorDashboard() {
  const [students, setStudents] = useState<Student[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user, logout } = useAuth();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      if (user) {
        const [studentData, lessonData] = await Promise.all([
          api.getStudentsByMentor(user.id),
          api.getLessons()
        ]);
        setStudents(studentData);
        setLessons(lessonData);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to load data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStudentPress = (student: Student) => {
    router.push(`/lessons/${student.id}` as any);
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
        <Text style={styles.title}>Mentor Dashboard</Text>
        <Text style={styles.subtitle}>Welcome, {user?.name}</Text>
        <Button title="Logout" onPress={handleLogout} variant="secondary" size="small" />
      </View>

      <ScrollView style={styles.content}>
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>My Students</Text>
          
          {isLoading ? (
            <Text style={styles.loadingText}>Loading students...</Text>
          ) : students.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No students assigned</Text>
            </View>
          ) : (
            students.map((student) => (
              <Card key={student.id} onPress={() => handleStudentPress(student)}>
                <View style={styles.studentCard}>
                  <Text style={styles.studentName}>{student.name} {student.surname}</Text>
                  <Text style={styles.studentInfo}>Email: {student.email}</Text>
                </View>
              </Card>
            ))
          )}
        </Card>

        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>All Lessons</Text>
          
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
  section: {
    marginBottom: 16,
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
  studentCard: {
    padding: 4,
  },
  studentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  studentInfo: {
    fontSize: 14,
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
