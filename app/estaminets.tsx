import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Chip } from '@/src/components/Chip';
import { PlaceCard } from '@/src/components/PlaceCard';
import { useUserLocation } from '@/src/features/location/LocationProvider';
import { useI18n } from '@/src/i18n';
import { searchPlaces } from '@/src/lib/api';
import { font, fonts, radius, spacing } from '@/src/theme';
import { themedStyles, useColors } from '@/src/theme/tone';
import {
  ESTAMINET_DISHES,
  ESTAMINET_DRINKS,
  ESTAMINET_INTRO,
  ESTAMINET_TIPS,
  type EstaminetItem,
} from '@/shared/estaminets';
import type { PlaceSummary } from '@/shared/types';

const SHOWN = 6;

/** Rubrique « Estaminets » : la culture de la taverne flamande, puis les adresses autour de soi. */
export default function EstaminetsScreen() {
  const colors = useColors();
  const styles = useStyles();
  const insets = useSafeAreaInsets();
  const { t } = useI18n();
  const { refresh } = useUserLocation();
  const [sunday, setSunday] = useState(false);
  const [places, setPlaces] = useState<PlaceSummary[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setPlaces(null);
    setFailed(false);
    void refresh()
      .then((location) =>
        searchPlaces(
          { query: t('estaminet'), location, filters: sunday ? { openSunday: true } : {} },
          controller.signal,
        ),
      )
      .then((res) => {
        if (!controller.signal.aborted) setPlaces(res.places);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [sunday, refresh, t]);

  const seeAll = () =>
    router.push({ pathname: '/results', params: { q: t('estaminet'), ...(sunday ? { sunday: '1' } : {}) } });

  return (
    <ScrollView style={styles.screen} contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + spacing.xxl }]}>
      <Text style={styles.intro}>{t(ESTAMINET_INTRO)}</Text>

      <View style={styles.section}>
        <Text style={styles.heading}>{t('Les adresses')}</Text>
        <View style={styles.chips}>
          <Chip label={t('Ouvert le dimanche')} selected={sunday} onPress={() => setSunday((v) => !v)} />
        </View>
        {places === null && !failed ? (
          <ActivityIndicator color={colors.accent} style={{ alignSelf: 'flex-start' }} />
        ) : failed ? (
          <Text style={styles.muted}>{t('Le service est momentanément indisponible. Réessayez dans un instant.')}</Text>
        ) : places!.length === 0 ? (
          <Text style={styles.muted}>{t('Aucun estaminet trouvé avec ce filtre.')}</Text>
        ) : (
          <>
            {places!.slice(0, SHOWN).map((p) => (
              <PlaceCard
                key={p.id}
                place={p}
                compact
                onPress={() => router.push({ pathname: '/place/[id]', params: { id: p.id } })}
              />
            ))}
            <Pressable onPress={seeAll} style={styles.more} accessibilityRole="button">
              <Text style={styles.moreText}>{t('Voir tous les estaminets')} →</Text>
            </Pressable>
          </>
        )}
      </View>

      <Items title={t('Ce qu’on y mange')} icon="restaurant-outline" items={ESTAMINET_DISHES} />
      <Items title={t('Ce qu’on y boit')} icon="beer-outline" items={ESTAMINET_DRINKS} />

      <View style={[styles.section, styles.tips]}>
        <Text style={styles.heading}>{t('Les codes de l’estaminet')}</Text>
        {ESTAMINET_TIPS.map((tip) => (
          <View key={tip} style={styles.tip}>
            <Ionicons name="checkmark-circle-outline" size={20} color={colors.gold} />
            <Text style={styles.tipText}>{t(tip)}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

function Items({ title, icon, items }: { title: string; icon: 'restaurant-outline' | 'beer-outline'; items: EstaminetItem[] }) {
  const colors = useColors();
  const styles = useStyles();
  const { t } = useI18n();
  return (
    <View style={styles.section}>
      <View style={styles.headingRow}>
        <Ionicons name={icon} size={22} color={colors.gold} />
        <Text style={styles.heading}>{title}</Text>
      </View>
      <View style={styles.card}>
        {items.map((item, i) => (
          <Pressable
            key={item.name}
            disabled={!item.query}
            onPress={() => item.query && router.push({ pathname: '/results', params: { q: t(item.query) } })}
            style={({ pressed }) => [styles.item, i > 0 && styles.separator, pressed && { opacity: 0.7 }]}
            accessibilityRole={item.query ? 'button' : undefined}
          >
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={styles.itemName}>{t(item.name)}</Text>
              <Text style={styles.muted}>{t(item.text)}</Text>
            </View>
            {item.query && <Ionicons name="search" size={18} color={colors.accent} />}
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const useStyles = themedStyles((colors) => ({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.xl },
  intro: { color: colors.text, fontSize: font.body, lineHeight: 24 },
  section: { gap: spacing.md },
  headingRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  heading: { color: colors.text, fontFamily: fonts.display, fontSize: font.title },
  chips: { flexDirection: 'row', gap: spacing.sm },
  muted: { color: colors.textMuted, fontSize: font.small, lineHeight: 20 },
  more: { alignSelf: 'flex-start', paddingVertical: spacing.sm },
  moreText: { color: colors.accent, fontSize: font.body, fontWeight: '800' },
  card: { backgroundColor: colors.surface, borderRadius: radius.md, paddingHorizontal: spacing.lg },
  item: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.md },
  separator: { borderTopWidth: 1, borderTopColor: colors.border },
  itemName: { color: colors.text, fontSize: font.body, fontWeight: '800' },
  tips: { padding: spacing.lg, borderRadius: radius.md, backgroundColor: colors.goldTint, borderWidth: 1, borderColor: colors.gold },
  tip: { flexDirection: 'row', gap: spacing.md, alignItems: 'flex-start' },
  tipText: { flex: 1, color: colors.text, fontSize: font.small, lineHeight: 20 },
}));
