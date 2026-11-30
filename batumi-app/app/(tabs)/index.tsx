import { Link } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <ThemedText accessibilityRole="header" style={styles.title}>לגלות את בטומי</ThemedText>
          <ThemedText style={styles.description}>
            מהטיילת על הים השחור ועד לכיכרות העיר העתיקה. בחרו מקום להתחיל בו את הטיול.
          </ThemedText>
          <Link href="/explore" style={styles.button}>לכל האטרקציות</Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { width: '100%', maxWidth: 800, alignSelf: 'center', padding: 20 },
  hero: { backgroundColor: '#123c43', borderRadius: 24, padding: 28, gap: 20 },
  title: {
    color: '#fff',
    fontSize: 38,
    lineHeight: 48,
    fontWeight: 'bold',
    textAlign: 'right',
  },
  description: { color: '#e0f2ed', textAlign: 'right' },
  button: {
    alignSelf: 'flex-end',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#d4f3df',
    color: '#123c43',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    overflow: 'hidden',
  },
});
