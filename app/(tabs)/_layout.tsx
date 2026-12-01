import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import type { ColorValue } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useI18n } from '@/src/i18n';
import { fonts } from '@/src/theme';
import { useColors } from '@/src/theme/tone';

type IconName = ComponentProps<typeof Ionicons>['name'];

/** Icône pleine quand l'onglet est actif, contour sinon. */
const icon =
  (name: string) =>
  ({ color, focused, size }: { color: ColorValue; focused: boolean; size: number }) => (
    <Ionicons name={(focused ? name : `${name}-outline`) as IconName} size={size} color={color as string} />
  );

/**
 * Onglets principaux, toujours à portée de pouce : l'accueil, l'agenda complet,
 * les parcours pour visiteurs et les favoris. Les fiches (lieu, événement,
 * itinéraire) s'ouvrent par-dessus, sans la barre.
 */
export default function TabsLayout() {
  const colors = useColors();
  const { t } = useI18n();
  const insets = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textMuted,
        // Hauteur fixe : icône et libellé ne sont jamais rognés, au-dessus de la barre de gestes.
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 62 + insets.bottom,
          paddingTop: 6,
          paddingBottom: insets.bottom + 6,
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '700' },
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.text,
        headerTitleStyle: { fontFamily: fonts.displayMedium, fontSize: 19 },
        headerShadowVisible: false,
        sceneStyle: { backgroundColor: colors.background },
      }}
    >
      <Tabs.Screen name="index" options={{ title: t('Accueil'), headerShown: false, tabBarIcon: icon('home') }} />
      <Tabs.Screen name="agenda" options={{ title: t('Agenda'), tabBarIcon: icon('calendar') }} />
      <Tabs.Screen name="discover" options={{ title: t('Découvrir'), headerTitle: t('Découvrir Lille'), tabBarIcon: icon('map') }} />
      <Tabs.Screen name="favorites" options={{ title: t('Favoris'), tabBarIcon: icon('heart') }} />
    </Tabs>
  );
}
