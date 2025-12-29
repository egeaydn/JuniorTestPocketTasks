import { TaskItem, type Task } from '@/components/task-item';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskText, setNewTaskText] = useState('');
  
  const textColor = useThemeColor({}, 'text');
  const buttonColor = useThemeColor({ light: '#007AFF', dark: '#0A84FF' }, 'tint');
  const cardBg = useThemeColor({ light: '#FFFFFF', dark: '#1C1C1E' }, 'background');
  const progressBg = useThemeColor({ light: '#E5E5EA', dark: '#38383A' }, 'background');

  const addTask = () => {
    if (newTaskText.trim()) {
      const newTask: Task = {
        id: Date.now().toString(),
        text: newTaskText.trim(),
        completed: false,
      };
      setTasks([newTask, ...tasks]);
      setNewTaskText('');
    }
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;
  const progressPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <ThemedView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <ThemedText type="title" style={styles.title}>📝 Pocket Tasks</ThemedText>
            <ThemedText style={styles.subtitle}>Görevlerinizi kolayca yönetin</ThemedText>
          </View>
          
          {totalCount > 0 && (
            <View style={[styles.statsCard, { backgroundColor: cardBg }]}>
              <View style={styles.statsRow}>
                <ThemedText style={styles.statsLabel}>İlerleme</ThemedText>
                <ThemedText style={styles.statsValue}>
                  {completedCount}/{totalCount}
                </ThemedText>
              </View>
              <View style={[styles.progressBar, { backgroundColor: progressBg }]}>
                <View 
                  style={[
                    styles.progressFill, 
                    { width: `${progressPercentage}%`, backgroundColor: buttonColor }
                  ]} 
                />
              </View>
            </View>
          )}
        </View>

        <View style={[styles.inputCard, { backgroundColor: cardBg }]}>
          <TextInput
            style={[styles.input, { color: textColor }]}
            placeholder="Yeni bir görev yazın..."
            placeholderTextColor={textColor + '50'}
            value={newTaskText}
            onChangeText={setNewTaskText}
            onSubmitEditing={addTask}
          />
          <TouchableOpacity 
            style={[styles.addButton, { backgroundColor: buttonColor }]}
            onPress={addTask}
            activeOpacity={0.7}
          >
            <ThemedText style={styles.addButtonText}>+</ThemedText>
          </TouchableOpacity>
        </View>

        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <ThemedText style={styles.emptyEmoji}>🎯</ThemedText>
              <ThemedText style={styles.emptyText}>
                Henüz görev yok
              </ThemedText>
              <ThemedText style={styles.emptySubtext}>
                Yukarıdan yeni görev ekleyerek başlayın!
              </ThemedText>
            </View>
          }
          style={styles.list}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  titleContainer: {
    marginBottom: 16,
  },
  title: {
    marginBottom: 4,
    fontSize: 34,
  },
  subtitle: {
    fontSize: 15,
    opacity: 0.6,
  },
  statsCard: {
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statsLabel: {
    fontSize: 15,
    opacity: 0.7,
    fontWeight: '600',
  },
  statsValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  inputCard: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 12,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  addButtonText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    marginTop: 80,
  },
  emptyEmoji: {
    fontSize: 80,
    marginBottom: 20,
    lineHeight: 90,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: 15,
    opacity: 0.5,
    textAlign: 'center',
  },
});
