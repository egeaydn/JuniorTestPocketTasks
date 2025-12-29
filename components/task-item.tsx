import { useThemeColor } from '@/hooks/use-theme-color';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedText } from './themed-text';

export type Task = {
  id: string;
  text: string;
  completed: boolean;
};

type TaskItemProps = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({ light: '#FFFFFF', dark: '#1C1C1E' }, 'background');
  const completedColor = useThemeColor({ light: '#999', dark: '#666' }, 'text');
  const checkboxColor = useThemeColor({ light: '#34C759', dark: '#32D74B' }, 'tint');
  const deleteColor = useThemeColor({ light: '#FF3B30', dark: '#FF453A' }, 'text');

  return (
    <View style={[styles.cardWrapper]}>
      <View style={[styles.container, { backgroundColor: cardBg }]}>
        <TouchableOpacity 
          style={styles.checkboxContainer} 
          onPress={() => onToggle(task.id)}
          activeOpacity={0.6}
        >
          <View style={[
            styles.checkbox, 
            { borderColor: task.completed ? checkboxColor : textColor + '40' },
            task.completed && { backgroundColor: checkboxColor }
          ]}>
            {task.completed && (
              <ThemedText style={styles.checkmark}>✓</ThemedText>
            )}
          </View>
          <ThemedText 
            style={[
              styles.taskText,
              task.completed && { 
                textDecorationLine: 'line-through', 
                color: completedColor,
                opacity: 0.5
              }
            ]}
          >
            {task.text}
          </ThemedText>
        </TouchableOpacity>
        
        <TouchableOpacity 
          onPress={() => onDelete(task.id)}
          style={[styles.deleteButton, { backgroundColor: deleteColor + '15' }]}
          activeOpacity={0.6}
        >
          <ThemedText style={[styles.deleteText, { color: deleteColor }]}>✕</ThemedText>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardWrapper: {
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 16,
    minHeight: 70,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2.5,
    marginRight: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  taskText: {
    fontSize: 16,
    flex: 1,
    lineHeight: 22,
  },
  deleteButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  deleteText: {
    fontSize: 18,
    fontWeight: '600',
  },
});
