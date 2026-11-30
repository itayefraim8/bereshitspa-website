import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ExternalLink } from '@/components/external-link';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const attractions = [
  {
    name: 'טיילת בטומי',
    description: 'מסלול הליכה לאורך חוף הים השחור.',
    mapQuery: 'Batumi Boulevard, Batumi, Georgia',
  },
  {
    name: 'הפסל של עלי ונינו',
    description: 'פסל נע של שתי דמויות על קו המים.',
    mapQuery: 'Ali and Nino Statue, Batumi, Georgia',
  },
  {
    name: 'כיכר אירופה',
    description: 'כיכר מרכזית המוקפת במבנים היסטוריים, ובה פסל מדיאה.',
    mapQuery: 'Europe Square, Batumi, Georgia',
  },
];

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <ThemedText accessibilityRole="header" type="title" style={styles.heading}>
          אטרקציות בבטומי
        </ThemedText>
        {attractions.map(({ name, description, mapQuery }) => (
          <ThemedView key={mapQuery} style={styles.card}>
            <ThemedText accessibilityRole="header" type="subtitle" style={styles.rightAligned}>
              {name}
            </ThemedText>
            <ThemedText style={styles.rightAligned}>{description}</ThemedText>
            <ExternalLink
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`}
              accessibilityLabel={`פתיחת מפה עבור ${name}`}
              style={styles.mapLink}
            >
              <ThemedText lightColor="#126052" darkColor="#9ce6ce" style={styles.rightAligned}>
                פתיחה במפה
              </ThemedText>
            </ExternalLink>
          </ThemedView>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { width: '100%', maxWidth: 800, alignSelf: 'center', padding: 20, gap: 16 },
  heading: { lineHeight: 42, textAlign: 'right' },
  rightAligned: { textAlign: 'right' },
  card: { padding: 20, borderRadius: 16, gap: 6 },
  mapLink: { alignSelf: 'flex-end', paddingVertical: 10 },
});
