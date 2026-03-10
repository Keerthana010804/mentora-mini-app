import { Button, Card } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/services/api';
import { Student } from '@/types';
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ParentDashboard() {
  const [students, setStudents] = useState<Student[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user, logout } = useAuth();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    loadStudents();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadStudents();
    }, [])
  );

  const loadStudents = async () => {
    try {
      setIsLoading(true);
      if (user) {
        const studentData = await api.getStudentsByParent(user.id);
        setStudents(studentData);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to load students');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateStudent = () => {
    router.push('/create-student');
  };

  const handleStudentPress = (student: Student) => {
    router.push(`/lessons/${student.id}` as any);
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
        <Text style={styles.title}>Parent Dashboard</Text>
        <Text style={styles.subtitle}>Welcome, {user?.name}</Text>
        <Button title="Logout" onPress={handleLogout} variant="secondary" size="small" />
      </View>

      <ScrollView style={styles.content}>
        <Card>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Students</Text>
            <Button title="Create Student" onPress={handleCreateStudent} size="small" />
          </View>
          
          {isLoading ? (
            <Text style={styles.loadingText}>Loading students...</Text>
          ) : students.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No students found</Text>
              <Text style={styles.emptySubtext}>Create your first student to get started</Text>
              <Button title="Create Student" onPress={handleCreateStudent} style={styles.emptyButton} />
            </View>
          ) : (
            students.map((student) => (
              <Card key={student.id} onPress={() => handleStudentPress(student)}>
                <View style={styles.studentCard}>
                  <Text style={styles.studentName}>{student.name} {student.surname}</Text>
                  <Text style={styles.studentInfo}>Email: {student.email}</Text>
                  <Text style={styles.studentInfo}>Date of Birth: {student.dateOfBirth}</Text>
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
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
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    marginBottom: 16,
  },
  emptyButton: {
    marginTop: 8,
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
    marginBottom: 2,
  },
});
