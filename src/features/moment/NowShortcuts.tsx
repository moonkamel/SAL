import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import type { ComponentProps } from 'react';
import { Text, View } from 'react-native';

import { PressableScale } from '@/src/components/PressableScale';
import { useI18n } from '@/src/i18n';
import { agendaPeriods, isDaytime } from '@/src/lib/moment';
import { font, radius, spacing, TOUCH_TARGET } from '@/src/theme';
import { themedStyles, useColors } from '@/src/theme/tone';

type IconName = ComponentProps<typeof Ionicons>['name'];

/**
 * « Maintenant » : les visiteurs décident sur place, à la dernière minute. Quatre
 * raccourcis visibles d'emblée, sans passer par la recherche ni les filtres.
 */
export function NowShortcuts() {
  const colors = useColors();
  const styles = useStyles();
  const { t } = useI18n();
  // Le dimanche, « ce week-end » se résume à aujourd'hui : on propose la semaine prochaine.
  const later = agendaPeriods().includes('weekend') ? 'weekend' : 'nextweek';

  const items: { label: string; icon: IconName; onPress: () => void }[] = [
    {
      label: t('Manger maintenant'),
      icon: 'restaurant',
      onPress: () => router.push({ pathname: '/results', params: { q: t('restaurant'), open: '1' } }),
    },
    {
      label: t('Boire un verre'),
      icon: 'wine',
      onPress: () => router.push({ pathname: '/results', params: { q: t('bar'), open: '1' } }),
    },
    {
      label: isDaytime() ? t('Sorties du jour') : t('Sorties ce soir'),
      icon: 'ticket',
      onPress: () => router.push({ pathname: '/agenda', params: { when: 'today' } }),
    },
    {
      label: later === 'weekend' ? t('Ce week-end') : t('Semaine prochaine'),
      icon: 'calendar',
      onPress: () => router.push({ pathname: '/agenda', params: { when: later } }),
    },
  ];

  return (
    <View style={styles.grid}>
      {items.map((item) => (
        <PressableScale
          key={item.label}
          onPress={item.onPress}
          style={styles.tile}
          accessibilityRole="button"
          accessibilityLabel={item.label}
        >
          <Ionicons name={item.icon} size={20} color={colors.accent} />
          <Text style={styles.label} numberOfLines={2}>
            {item.label}
          </Text>
        </PressableScale>
      ))}
    </View>
  );
}

const useStyles = themedStyles((colors) => ({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  tile: {
    // Deux par ligne, quelle que soit la largeur de l'écran.
    flexBasis: '47%',
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: TOUCH_TARGET + 4,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderCurve: 'continuous',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  label: { flex: 1, color: colors.text, fontSize: font.small, fontWeight: '700' },
}));
