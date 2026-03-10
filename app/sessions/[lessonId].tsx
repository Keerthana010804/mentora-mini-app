import { Button, Card } from '@/components/ui';
import { api } from '@/services/api';
import { Lesson, Session } from '@/types';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function SessionsScreen() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { lessonId } = useLocalSearchParams<{ lessonId: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    loadData();
  }, [lessonId]);

  const loadData = async () => {
    try {
      const [sessionData, lessons] = await Promise.all([
        api.getSessionsByLesson(lessonId),
        api.getLessons()
      ]);
      setSessions(sessionData);
      const currentLesson = lessons.find(l => l.id === lessonId);
      setLesson(currentLesson || null);
    } catch (error) {
      Alert.alert('Error', 'Failed to load sessions');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSessionPress = (session: Session) => {
    router.push(`/sessions/detail/${session.id}` as any);
  };

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
        <Text style={styles.title}>{lesson?.name || 'Sessions'}</Text>
        <Button title="Back" onPress={() => router.back()} variant="secondary" size="small" />
      </View>

      <ScrollView style={styles.content}>
        {isLoading ? (
          <Text style={styles.loadingText}>Loading sessions...</Text>
        ) : sessions.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No sessions available</Text>
          </View>
        ) : (
          sessions.map((session) => (
            <Card key={session.id} onPress={() => handleSessionPress(session)}>
              <View style={styles.sessionCard}>
                <Text style={styles.sessionTopic}>{session.topic}</Text>
                <Text style={styles.sessionDate}>Date: {session.date}</Text>
                <Text style={styles.sessionSummary} numberOfLines={2}>
                  {session.summary}
                </Text>
              </View>
            </Card>
          ))
        )}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  loadingText: {
    textAlign: 'center',
    color: '#666',
    fontStyle: 'italic',
    marginTop: 32,
  },
  emptyState: {
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
  },
  sessionCard: {
    padding: 4,
  },
  sessionTopic: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  sessionDate: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  sessionSummary: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});
