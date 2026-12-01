import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { GradientButton } from '@/src/components/GradientButton';
import { StopRow } from '@/src/features/discover/StopRow';
import { useI18n } from '@/src/i18n';
import { font, fonts, radius, spacing } from '@/src/theme';
import { themedStyles, useColors } from '@/src/theme/tone';
import { findTour } from '@/shared/discover';
import { type GuideItem, NOEL_BEYOND, NOEL_ESSENTIALS, NOEL_FACTS, NOEL_FOOD, NOEL_INTRO } from '@/shared/noel';

/**
 * Le guide de Noël à Lille : l'essentiel pratique, le parcours, les saveurs du Nord,
 * des anecdotes d'histoire et des idées pour prolonger. Tout est dans l'app : lisible
 * sans connexion.
 */
export default function NoelScreen() {
  const colors = useColors();
  const styles = useStyles();
  const insets = useSafeAreaInsets();
  const { t } = useI18n();
  const tour = findTour('noel');

  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ paddingBottom: insets.bottom + spacing.xxl }}>
      <LinearGradient colors={['#3A1720', '#6E1F1A', '#A8361C']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hero}>
        <View style={styles.badge}>
          <Ionicons name="sparkles" size={14} color="#F3D27A" />
          <Text style={styles.badgeText}>{t('Le guide complet')}</Text>
        </View>
        <Text style={styles.heroTitle}>{t('Noël à Lille')}</Text>
        <Text style={styles.heroText}>{t(NOEL_INTRO)}</Text>
      </LinearGradient>

      <View style={styles.body}>
        <Section title={t('L’essentiel')}>
          <ItemList items={NOEL_ESSENTIALS} />
        </Section>

        {tour && (
          <Section title={t('Le parcours de Noël')}>
            <Text style={styles.muted}>{t('Six étapes à pied, environ 2 km : du marché au dîner en estaminet.')}</Text>
            {tour.days[0]!.stops.map((s, i) => (
              <StopRow key={s.id} stop={s} index={i + 1} />
            ))}
            <GradientButton
              title={t('Voir le parcours sur la carte')}
              icon="map"
              onPress={() => router.push({ pathname: '/tour/[id]', params: { id: 'noel' } })}
            />
          </Section>
        )}

        <Section title={t('À goûter')}>
          <ItemList items={NOEL_FOOD} />
        </Section>

        <Section title={t('Le saviez-vous ?')}>
          {NOEL_FACTS.map((f) => (
            <View key={f.title} style={styles.fact}>
              <Ionicons name="bulb-outline" size={20} color={colors.gold} />
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={styles.factTitle}>{t(f.title)}</Text>
                <Text style={styles.factText}>{t(f.text)}</Text>
              </View>
            </View>
          ))}
        </Section>

        <Section title={t('Prolonger les fêtes')}>
          <ItemList items={NOEL_BEYOND} />
        </Section>
      </View>
    </ScrollView>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  const styles = useStyles();
  return (
    <View style={styles.section}>
      <Text style={styles.heading}>{title}</Text>
      {children}
    </View>
  );
}

function ItemList({ items }: { items: GuideItem[] }) {
  const colors = useColors();
  const styles = useStyles();
  const { t } = useI18n();
  return (
    <View style={styles.card}>
      {items.map((item, i) => (
        <Pressable
          key={item.title}
          disabled={!item.query}
          onPress={() => item.query && router.push({ pathname: '/results', params: { q: t(item.query) } })}
          style={({ pressed }) => [styles.item, i > 0 && styles.separator, pressed && { opacity: 0.7 }]}
          accessibilityRole={item.query ? 'button' : undefined}
          accessibilityHint={item.query ? t('Voir les adresses') : undefined}
        >
          <Ionicons name={item.icon} size={22} color={colors.gold} style={{ marginTop: 2 }} />
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={styles.itemTitle}>{t(item.title)}</Text>
            <Text style={styles.muted}>{t(item.text)}</Text>
            {item.query && <Text style={styles.link}>{t('Voir les adresses')} →</Text>}
          </View>
        </Pressable>
      ))}
    </View>
  );
}

const useStyles = themedStyles((colors) => ({
  screen: { flex: 1, backgroundColor: colors.background },
  hero: { padding: spacing.xl, paddingTop: spacing.xl, gap: spacing.md },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  // Texte toujours clair : posé sur le dégradé rouge sombre, de jour comme de nuit.
  badgeText: { color: '#F3D27A', fontSize: font.tiny, fontWeight: '800', letterSpacing: 1, textTransform: 'uppercase' },
  heroTitle: { color: '#FFFFFF', fontFamily: fonts.display, fontSize: font.hero },
  heroText: { color: 'rgba(255, 255, 255, 0.92)', fontSize: font.body, lineHeight: 24 },
  body: { padding: spacing.lg, gap: spacing.xl },
  section: { gap: spacing.md },
  heading: { color: colors.text, fontFamily: fonts.display, fontSize: font.title },
  muted: { color: colors.textMuted, fontSize: font.small, lineHeight: 20 },
  card: { backgroundColor: colors.surface, borderRadius: radius.md, paddingHorizontal: spacing.lg },
  item: { flexDirection: 'row', gap: spacing.md, paddingVertical: spacing.md },
  separator: { borderTopWidth: 1, borderTopColor: colors.border },
  itemTitle: { color: colors.text, fontSize: font.body, fontWeight: '800' },
  link: { color: colors.accent, fontSize: font.small, fontWeight: '800', marginTop: 2 },
  fact: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.goldTint,
    borderWidth: 1,
    borderColor: colors.gold,
  },
  factTitle: { color: colors.text, fontSize: font.body, fontWeight: '800' },
  factText: { color: colors.text, fontSize: font.small, lineHeight: 20 },
}));
