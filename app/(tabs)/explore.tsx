import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';
import { ScrollView, StyleSheet, View } from 'react-native';

export default function ExploreScreen() {
  const cardBg = useThemeColor({ light: '#FFFFFF', dark: '#1C1C1E' }, 'background');
  const accentColor = useThemeColor({ light: '#007AFF', dark: '#0A84FF' }, 'tint');
  const tipBg = useThemeColor({ light: '#FFF9E6', dark: '#2A2817' }, 'background');

  return (
    <ThemedView style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <ThemedText type="title" style={styles.title}>💡 Rehber</ThemedText>
          <ThemedText style={styles.headerSubtitle}>Pocket Tasks'ı keşfedin</ThemedText>
        </View>

        <View style={styles.content}>
          <View style={[styles.welcomeCard, { backgroundColor: cardBg }]}>
            <ThemedText style={styles.welcomeEmoji}>✨</ThemedText>
            <ThemedText type="subtitle" style={styles.welcomeTitle}>Hoş Geldiniz!</ThemedText>
            <ThemedText style={styles.welcomeText}>
              Görevlerinizi düzenleyin, önceliklendirin ve başarılarınızı takip edin
            </ThemedText>
          </View>

          <View style={styles.guideSection}>
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionBadge, { backgroundColor: accentColor + '20' }]}>
                <ThemedText style={[styles.sectionBadgeText, { color: accentColor }]}>KULLANIM</ThemedText>
              </View>
            </View>
            
            <View style={[styles.guideCard, { backgroundColor: cardBg }]}>
              <View style={styles.guideItem}>
                <View style={[styles.iconCircle, { backgroundColor: '#34C759' + '15' }]}>
                  <ThemedText style={styles.guideEmoji}>➕</ThemedText>
                </View>
                <View style={styles.guideTextContainer}>
                  <ThemedText style={styles.guideTitle}>Görev Ekle</ThemedText>
                  <ThemedText style={styles.guideText}>
                    Görevler sekmesinden yeni görevler oluşturun
                  </ThemedText>
                </View>
              </View>

              <View style={styles.guideDivider} />

              <View style={styles.guideItem}>
                <View style={[styles.iconCircle, { backgroundColor: '#007AFF' + '15' }]}>
                  <ThemedText style={styles.guideEmoji}>✓</ThemedText>
                </View>
                <View style={styles.guideTextContainer}>
                  <ThemedText style={styles.guideTitle}>Tamamla</ThemedText>
                  <ThemedText style={styles.guideText}>
                    Checkbox'a tıklayarak tamamlandı işareti koyun
                  </ThemedText>
                </View>
              </View>

              <View style={styles.guideDivider} />

              <View style={styles.guideItem}>
                <View style={[styles.iconCircle, { backgroundColor: '#FF3B30' + '15' }]}>
                  <ThemedText style={styles.guideEmoji}>✕</ThemedText>
                </View>
                <View style={styles.guideTextContainer}>
                  <ThemedText style={styles.guideTitle}>Sil</ThemedText>
                  <ThemedText style={styles.guideText}>
                    Silme butonuna basarak görevi kaldırın
                  </ThemedText>
                </View>
              </View>
            </View>
          </View>

          <View style={[styles.tipCard, { backgroundColor: tipBg }]}>
            <ThemedText style={styles.tipEmoji}>💡</ThemedText>
            <View style={styles.tipContent}>
              <ThemedText style={styles.tipTitle}>Verimlilik İpucu</ThemedText>
              <ThemedText style={styles.tipText}>
                Görevlerinizi küçük, yönetilebilir adımlara bölün. Her gün en az bir görevi tamamlamaya çalışın!
              </ThemedText>
            </View>
          </View>

          <View style={[styles.featureCard, { backgroundColor: cardBg }]}>
            <ThemedText style={styles.featureEmoji}>🎯</ThemedText>
            <ThemedText style={styles.featureTitle}>Hedeflerinize Ulaşın</ThemedText>
            <ThemedText style={styles.featureText}>
              Günlük görevlerinizi takip edin ve ilerlemenizi görün. Küçük adımlar büyük başarılara dönüşür!
            </ThemedText>
          </View>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 24,
  },
  title: {
    marginBottom: 4,
    fontSize: 34,
  },
  headerSubtitle: {
    fontSize: 15,
    opacity: 0.6,
  },
  content: {
    paddingHorizontal: 20,
  },
  welcomeCard: {
    alignItems: 'center',
    padding: 18,
    borderRadius: 20,
    marginBottom: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  welcomeEmoji: {
    fontSize: 46,
    textAlign: 'center',
    lineHeight: 90,
  },
  welcomeTitle: {
    marginBottom: 10,
    fontSize: 22,
  },
  welcomeText: {
    textAlign: 'center',
    opacity: 0.7,
    fontSize: 15,
    lineHeight: 22,
  },
  guideSection: {
    marginBottom: 24,
  },
  sectionHeader: {
    marginBottom: 12,
  },
  sectionBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  sectionBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  guideCard: {
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  guideItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  guideDivider: {
    height: 1,
    backgroundColor: '#E5E5EA',
    marginVertical: 16,
    opacity: 0.3,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  guideEmoji: {
    fontSize: 22,
  },
  guideTextContainer: {
    flex: 1,
    paddingTop: 2,
  },
  guideTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  guideText: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.7,
  },
  tipCard: {
    flexDirection: 'row',
    padding: 20,
    borderRadius: 16,
    alignItems: 'flex-start',
    marginBottom: 20,
    shadowColor: '#FFC107',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  tipEmoji: {
    fontSize: 28,
    marginRight: 14,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  tipText: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.8,
  },
  featureCard: {
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  featureEmoji: {
    fontSize: 38,
    marginBottom: 12,
    paddingTop: 4,
    textAlign: 'center',
    lineHeight: 90,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  featureText: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.7,
    textAlign: 'center',
  },
});
