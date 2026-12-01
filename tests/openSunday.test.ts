import { describe, expect, it } from 'vitest';

import { opensOnSunday } from '@/server/places';
import { passesFilters, rankPlaces } from '@/server/search';
import type { PlaceSummary } from '@/shared/types';

describe('ouvert le dimanche', () => {
  it('lit les créneaux Google des 7 prochains jours (0 = dimanche)', () => {
    expect(opensOnSunday({ periods: [{ open: { day: 6 } }, { open: { day: 0 } }] })).toBe(true);
    expect(opensOnSunday({ periods: [{ open: { day: 1 } }, { open: { day: 6 } }] })).toBe(false);
    expect(opensOnSunday({ openNow: true })).toBeUndefined();
    expect(opensOnSunday(undefined)).toBeUndefined();
  });

  it('écarte les lieux fermés ou aux horaires inconnus', () => {
    const base = { address: '', location: { lat: 50.6368, lng: 3.0635 } };
    const places = [
      { ...base, id: 'a', name: 'Ouvert', openSunday: true },
      { ...base, id: 'b', name: 'Fermé', openSunday: false },
      { ...base, id: 'c', name: 'Inconnu' },
    ];
    const req = { query: 'estaminet', location: base.location, filters: { openSunday: true } };
    expect(rankPlaces(places, req).map((p) => p.id)).toEqual(['a']);
    expect(rankPlaces(places, { ...req, filters: {} })).toHaveLength(3);
    const sponsored = { ...places[2], distanceMeters: 0, walkMinutes: 0, sponsored: true, score: 1 } as PlaceSummary;
    expect(passesFilters(sponsored, { openSunday: true })).toBe(false);
  });
});
