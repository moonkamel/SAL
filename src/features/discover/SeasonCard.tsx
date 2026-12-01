import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Text, View } from 'react-native';

import { PressableScale } from '@/src/components/PressableScale';
import { useI18n } from '@/src/i18n';
import { font, fonts, radius, spacing } from '@/src/theme';
import { themedStyles, useColors } from '@/src/theme/tone';
import { currentSeason } from '@/shared/discover';

/**
 * Accueil, en saison (marché de Noël) : le rendez-vous qui fait venir les visiteurs,
 * avec son guide complet (accès, affluence, saveurs, histoire), lisible hors ligne.
 */
export function SeasonCard() {
  const colors = useColors();
  const styles = useStyles();
  const { t } = useI18n();
  const season = currentSeason(new Date());
  // Seuls les rendez-vous qui ont leur guide sont mis en avant sur l'accueil.
  const guide = season?.guide;
  if (!season || !guide) return null;

  return (
    <PressableScale
      onPress={() => router.push(guide)}
      style={styles.card}
      accessibilityRole="button"
      accessibilityLabel={t('{name} : le guide complet', { name: t(season.name) })}
    >
      <View style={styles.badge}>
        <Ionicons name={season.icon} size={14} color={colors.gold} />
        <Text style={styles.badgeText}>{t('En ce moment')}</Text>
      </View>
      <Text style={styles.title}>{t(season.name)}</Text>
      <Text style={styles.text} numberOfLines={2}>
        {t(season.text)}
      </Text>
      <View style={styles.footer}>
        <Text style={styles.when}>{t(season.when)}</Text>
        <Text style={styles.action} numberOfLines={1}>
          {t('Le guide complet')} →
        </Text>
      </View>
    </PressableScale>
  );
}

const useStyles = themedStyles((colors) => ({
  card: {
    gap: spacing.xs,
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderCurve: 'continuous',
    borderWidth: 1,
    borderColor: colors.gold,
    backgroundColor: colors.surfaceRaised,
    boxShadow: colors.cardShadow,
  },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  badgeText: { color: colors.gold, fontSize: font.tiny, fontWeight: '800', letterSpacing: 1, textTransform: 'uppercase' },
  title: { color: colors.text, fontFamily: fonts.display, fontSize: font.title },
  text: { color: colors.textMuted, fontSize: font.small, lineHeight: 20 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: spacing.xs, gap: spacing.sm },
  when: { flexShrink: 1, color: colors.textFaint, fontSize: font.tiny + 1 },
  // Ne se coupe jamais : c'est la date qui passe sur deux lignes.
  action: { flexShrink: 0, color: colors.accent, fontSize: font.small, fontWeight: '800' },
}));
