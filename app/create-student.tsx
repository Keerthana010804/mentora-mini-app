import { Button, Input } from '@/components/ui';
import { api } from '@/services/api';
import { CreateStudentData } from '@/types';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function CreateStudentScreen() {
  const [studentData, setStudentData] = useState<CreateStudentData>({
    name: '',
    surname: '',
    email: '',
    password: '',
    dateOfBirth: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleCreateStudent = async () => {
    // Validation
    if (!studentData.name || !studentData.surname || !studentData.email || 
        !studentData.password || !studentData.dateOfBirth) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (!studentData.email.includes('@')) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    if (studentData.password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters long');
      return;
    }

    setIsLoading(true);
    try {
      await api.createStudent(studentData);
      Alert.alert('Success', 'Student created successfully!');
      router.replace('/parent');
    } catch (error) {
      Alert.alert('Error', 'Failed to create student. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const updateField = (field: keyof CreateStudentData, value: string) => {
    setStudentData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView 
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
          <Text style={styles.title}>Create New Student</Text>
          <Text style={styles.subtitle}>Add a new student to your account</Text>
        </View>

        <View style={styles.form}>
          <Input
            label="Name"
            value={studentData.name}
            onChangeText={(text) => updateField('name', text)}
            placeholder="Enter student's first name"
          />
          
          <Input
            label="Surname"
            value={studentData.surname}
            onChangeText={(text) => updateField('surname', text)}
            placeholder="Enter student's last name"
          />
          
          <Input
            label="Email"
            value={studentData.email}
            onChangeText={(text) => updateField('email', text)}
            placeholder="Enter student's email"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          
          <Input
            label="Password"
            value={studentData.password}
            onChangeText={(text) => updateField('password', text)}
            placeholder="Enter a password"
            secureTextEntry
          />
          
          <Input
            label="Date of Birth"
            value={studentData.dateOfBirth}
            onChangeText={(text) => updateField('dateOfBirth', text)}
            placeholder="YYYY-MM-DD"
          />
          
          <Button
            title="Create Student"
            onPress={handleCreateStudent}
            loading={isLoading}
            style={styles.createButton}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    padding: 20,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  form: {
    width: '100%',
  },
  createButton: {
    marginTop: 24,
  },
});
